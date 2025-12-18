const {
  series
} = require('gulp');
const gulp = require('gulp');
const connect = require('gulp-connect');
const open = require('gulp-open');
const plumber = require('gulp-plumber');
const jshint = require('gulp-jshint');
const watch = require('gulp-watch');
const clean = require('gulp-clean');
const copy = require('gulp-copy');
const inline = require('gulp-inline');
const terser = require('gulp-terser');
const minifyCSS = require('gulp-clean-css');
const replace = require('gulp-replace');
const htmlmin = require('gulp-htmlmin');
const image = require('gulp-image');
const zip = require('gulp-zip');
const argv = require('yargs').argv
const jasmine = require('gulp-jasmine');
const notify = require('gulp-notify');
const del = require('del');
const os = require('os');
const args = require('yargs').argv;
const localIpV4Address = require("local-ipv4-address");
const sassCompiler = require('sass');
const sass = require('gulp-sass')(require('sass'));
const buffer = require('vinyl-buffer');
const imagemin = require('gulp-imagemin');
const merge = require('merge-stream');
const spritesmith = require('gulp.spritesmith');

var src = './src',
  dist = './dist',
  baseURL = (argv.production === undefined) ? src : dist,
  port = 8000 + Math.floor(Math.random() * 1000),
  uri = 'http://localhost:' + port,
  ipAddress = localIpV4Address().then(function(ipAddress) {
    return ipAddress;
  });

var uncompressedImgs = args.fullsize ? args.fullsize.split(',').map(function(img) {
  return '!' + dist + '/' + img;
}) : [];

function build(cb) {
  cb();
}

function csass(cb) {
  gulp.src('./sass/*.scss')
    .pipe(plumber({
      errorHandler: function(error) {
        console.log(error.message);
        this.emit('end');
      }
    }))

    .pipe(sass().on('error', sass.logError))
    .pipe(replace('sprites/', ''))
    .pipe(gulp.dest(src + '/css'))
    .pipe(connect.reload())
    .on('end', function() {
      cb();
    });

  cb();
}

function moveGeneratedImages(cb) {
  return gulp.src(src + '/img/sprites/**/*.png')
    .pipe(gulp.dest(src + '/img'));

  cb();
}

function cleanSprites(cb) {
  return del(src + '/img/sprites');
  cb();
}

function sprite(cb) {
  // Generate our spritesheet
  var spriteData = gulp.src('src/sprites/*.png').pipe(spritesmith({
    imgName: '../img/sprite.png',
    cssName: 'sprite.css'
  }));

  // Pipe image stream through image optimizer and onto disk
  var imgStream = spriteData.img
    // DEV: We must buffer our stream into a Buffer for `imagemin`
    .pipe(buffer())
    .pipe(imagemin())
    .pipe(gulp.dest('src/img/'));

  // Pipe CSS stream through CSS optimizer and onto disk
  var cssStream = spriteData.css
    .pipe(gulp.dest('src/css/'));

  // Return a merged stream to handle both `end` events
  return merge(imgStream, cssStream)
    .on('end', function() {
      gulp.src(src + '/*.html')
        .pipe(connect.reload());
    });
  cb();
}

function test(cb) {
  gulp.src('tests/test.js')
    .pipe(jasmine())
    .on('error', notify.onError({
      title: 'Jasmine Test Failed',
      message: 'One or more tests failed, see cli for details.'
    }));
  cb();
}

function makeConnection(cb) {
  connect.server({
    root: baseURL,
    livereload: true,
    port: port,
    host: ipAddress
  });
  cb();
}

function openWebpage(cb) {
  var options = {
    uri: uri,
    app: os.platform() === 'darwin' ? 'google chrome' : 'chrome'
  };
  gulp.src('./')
    .pipe(open(options));


  gulp.series(makeConnection);
  cb();
};

function html(cb) {
  gulp.src(src + '/*.html')
    .pipe(connect.reload());
  cb();
}


function lint(cb) {
  return gulp.src(src + '/js/*.js')
    .pipe(jshint())
    .pipe(jshint.reporter('default'))
    .pipe(connect.reload());
};


function dowatch(cb) {
  gulp.watch([src + '/*.html'], gulp.series(html));
  gulp.watch(['./sass/*.scss'], gulp.series(csass, moveGeneratedImages, cleanSprites));
  gulp.watch([src + '/js/*.js'], gulp.series(lint));
  gulp.watch(['src/sprites/*.png'], gulp.series(sprite));

  cb();
}

function cleanProject(cb) {
  return gulp.src([dist + '/**/*'], {
      read: false
    })
    .pipe(clean());
  cb();
}


function docopy(cb) {
  return gulp.src([src + '/*.{jpg,png}', src + '/img/**/*.{jpg,png,gif,svg}', src + '/manifest.js', src + '/fonts/**/*'], {
      allowEmpty: true
    })
    .pipe(copy(dist, {
      prefix: 2
    }));
}

function doinline(cb) {
  gulp.src(src + '/index.html')
    .pipe(inline({
      base: src,
      js: terser,
      css: minifyCSS,
      disabledTypes: ['img']
    }))
    .pipe(gulp.dest(dist))
    .on('end', function() {
      cb();
    });
}

function dohtmlmin(cb) {
  return gulp.src(dist + '/index.html')
    .pipe(htmlmin({
      collapseWhitespace: true,
      removeComments: true
    }))
    .pipe(gulp.dest(dist));

  cb();
}

function replacer(cb) {
  gulp.src([dist + '/index.html'])
    .pipe(replace('../img/', 'img/'))
    .pipe(replace('img/', './'))
    .pipe( replace( '../fonts/', './') )
    .pipe(gulp.dest(dist))
    .on('end', function() {
      cb();
    });
}

function imageCompress(cb) {
  gulp.src([dist + '/*.{jpg,png,svg,gif}'].concat(uncompressedImgs))
    .pipe(image({
      pngquant: true,
      optipng: false,
      zopflipng: false,
      jpegRecompress: true,
      jpegoptim: false,
      mozjpeg: false,
      gifsicle: true,
      svgo: true,
      concurrent: 10
    }))
    .pipe(gulp.dest(dist))
    .on('end', function() {
      cb();
    });
}

function compress(cb) {
  return gulp.src(dist + '/*')
    .pipe(zip('300x600.zip'))
    .pipe(gulp.dest('./'));

  cb();
}

function test(cb) {
  gulp.src('tests/test.js')
    .pipe(jasmine())
    .on('error', notify.onError({
      title: 'Jasmine Test Failed',
      message: 'One or more tests failed, see cli for details.'
    }));
  cb();
}

exports.default = series(csass, makeConnection, openWebpage, dowatch);
exports.sprite = sprite;
exports.build = series(cleanProject, docopy, csass, moveGeneratedImages, doinline, replacer, dohtmlmin, imageCompress, compress, test);