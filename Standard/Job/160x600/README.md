# 160x600 Banner - generator-craft-banner v4

## Contents
* [Before You Begin](#before-you-begin----requirements)
* [Developing Your Banner](#developing-your-banner)
  * [Using Gulp](#using-gulp)
* [Reporting Issues](#reporting-issues)

***


## Before You Begin -- Requirements
 

Install [homebrew](https://docs.brew.sh/Installation)

```shell
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Install [nvm](https://github.com/nvm-sh/nvm) 

```shell
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

Update your .zshrc, .profile, or .bash_profile, depending on what kind of shell you are using. It will be the Home directory of your user account.

```shell
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" # This loads nvm
```

Verify your installation of nvm

```shell
command -v nvm
```

Install [nodejs](https://nodejs.org/en/) 

```shell
nvm install v14
```

Set your node version to 14

```shell
nvm use 14
```

List node versions

```shell
nvm ls
```

Install [gulp](http://gulpjs.com/) and [gulp CLI](https://github.com/gulpjs/gulp-cli) globally using the commands below. The links are purely for reference and educational purposes. 

```shell
npm install -g gulp
npm install -g gulp-cli
```

## Developing your Banner

### Using Gulp

Gulp tasks are used at the command line when locally developing a banner or compiling the banner for distribution. Further information can be found by exploring the banner project's `Gulpfile.js` file or by visiting the [gulp documentation](https://github.com/gulpjs/gulp/blob/master/docs/README.md)

#### *Default*

Run the gulp task `gulp` (or the default gulp task) when developing your banner. The banner will be served locally at port 8000 (usually http://localhost:8000). This task will watch for any changes in your code and will automatically recompile updated Sass to updated CSS. When you are done working on your banner, you can stop this task in the terminal using `ctrl-c`.

```shell
gulp
```

#### *Build*

`build` minifies and concatenates the `src` folder, compresses image assets, generates a build for deployment in the `dist` folder, and compresses to a zip file in the main project folder.

```shell
gulp build
```


#### *Tests*
There are 5 tests that are run on the dist folder whenever the gulp `build` task is run.
	1) The zipfile should be under the k weight set by the developer
	2) The static image dimensions matches the dimensions of the creative
	3) All assets that are in the dist folder are referenced at least once
		-to see which assets are not referenced, go to the test in tests.js, and uncomment // console.log(assets[i]); in the function assetCheck();
	4) There are less than 15 assets total
	5) There should be no http calls, only https


## Reporting Issues

If you encounter an unresolvable issue when using the generator or if you have specific feature requests, visit the [issue tracker](https://github.com/CraftNY/HTML5/issues). Please review the open issues to see if your issue or feature request has already been noted by someone else. If it hasn't, create a new issue by clicking the green "New issue" button at the top right of the page. **Submit one Github Issue per issue or feature request!** Provide a descriptive title and specific information pertaining to the issue or request in the provided comment field. New issues will be reviewed as soon as possible.
