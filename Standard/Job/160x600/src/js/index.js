var initBanner = (function() {
	"use strict";
	var timeline;
	var width;
	var height;
	var scrollableHeight, copyDiff, addOrRemoveScrolling;
	
	function initBanner() {
		// Assign any variables here
		width = 300;
		height = 600;
		// takes all DOM els with ids and assigns them to a global var with the name of the id
		idsToVars();

		click_through.onmouseover = function () {
			gsap.set(cta_over, {display:"block"}, 0);
		};

		click_through.onmouseout = function () {
			gsap.set(cta_over, {display:"none"}, 0);
			
		};

		click_through.onclick = function () {
			window.open(window.clickTag);
		};

		initAnimation(); 

	}
	
	function initAnimation() {
		timeline = gsap.timeline({
			delay: 0.2
		});

		timeline
			.set(wrapper, {autoAlpha: 1}, 0)

			// F1 IN
			.from(bkg_txt_1, {duration:1, x:"-=311", ease:"power3.out"}, 0)
			.from(bkg_txt_2, {duration:1, x:"+=111", ease:"power3.out"}, 0)
			.from(bkg_txt_3, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_4, {duration:1, x:"+=51", ease:"power3.out"}, 0)
			.from(bkg_txt_5, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_6, {duration:1, x:"+=90", ease:"power3.out"}, 0)
			.from(bkg_txt_7, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_8, {duration:1, x:"+=90", ease:"power3.out"}, 0)
			.from(bkg_txt_9, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_10, {duration:1, x:"+=90", ease:"power3.out"}, 0)

			.from(bkg_txt_11, {duration:1, x:"-=311", ease:"power3.out"}, 0)
			.from(bkg_txt_12, {duration:1, x:"+=111", ease:"power3.out"}, 0)
			.from(bkg_txt_13, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_14, {duration:1, x:"+=51", ease:"power3.out"}, 0)
			.from(bkg_txt_15, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_16, {duration:1, x:"+=90", ease:"power3.out"}, 0)
			.from(bkg_txt_17, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_18, {duration:1, x:"+=90", ease:"power3.out"}, 0)
			.from(bkg_txt_19, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_20, {duration:1, x:"+=90", ease:"power3.out"}, 0)

			.from(man, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<1")
			.from(white_txt_1, {duration: 0.25, autoAlpha:0, x:"+=100", ease: "power3.Out"}, "<0.5")
			.from(white_txt_2, {duration: 0.25, autoAlpha:0, x:"-=100", ease: "power3.Out"}, "<0.35")
			.from(white_txt_3, {duration: 0.25, autoAlpha:0, x:"+=100", ease: "power3.Out"}, "<0.35")

			// OUT
			.to(white_txt_1, {duration: 0.01, autoAlpha:0, ease: "expo.Out"}, "<2.75")
			.to(".bkg_txt", {duration:0.25, autoAlpha:0, stagger:0.025}, "<")
			.to(white_txt_2, {duration: 0.01, autoAlpha:0, ease: "expo.Out"}, "<0.05")
			.to(white_txt_3, {duration: 0.01, autoAlpha:0, ease: "expo.Out"}, "<0.05")


			// EF IN
			.from(ef_logo, {duration: 0.5, autoAlpha:0, ease: "expo.Out"}, "<0.75")

			// EF IN
			.from(ef_txt, {duration: 0.5, autoAlpha:0, ease: "expo.Out"}, "<1")


		// Log duration of timeline
		console.log('Animation Duration: ' + timeline.duration() + 's');
	}


	function idsToVars() {
		[].forEach.call(document.querySelectorAll('*'), function(el) {
			if (el.id) window[el.id] = el;
		});
	}

	return initBanner;
})();
