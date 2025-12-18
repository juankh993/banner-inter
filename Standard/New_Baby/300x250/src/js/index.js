var initBanner = (function() {
	"use strict";
	var timeline;
	var width;
	var height;
	var scrollableHeight, copyDiff, addOrRemoveScrolling;
	
	function initBanner() {
		// Assign any variables here
		width = 300;
		height = 250;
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

			// .set(f1_woman, {display:"block"}, "<1.75")
			.from(f1_woman, {duration:0.5, autoAlpha:0, x:"-=25", ease:"power3.Out"}, "<0.5")
			.from(white_txt_1, {duration:0.5, autoAlpha:0, x:"-=25", ease:"power3.Out"}, "<0.5")
			.from(white_txt_2, {duration:0.5, autoAlpha:0, x:"-=25", ease:"power3.Out"}, "<0.5")

			// OUT
			.to([white_txt_1, white_txt_2], {duration:0.25, autoAlpha:0, stagger:0.1}, "<1.5")
			.to(".bkg_txt", {duration:0.1, autoAlpha:0, stagger:0.1}, "<")

			// F2 IN
			.from(f2_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<1")

			// OUT
			.to(f2_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<3")

			// EF IN
			.from(ef_logo, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<0.5")
			.from(ef_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<1")


		// Log duration of timelines
		console.log('Animation Duration: ' + timeline.duration() + 's');
	}


	function idsToVars() {
		[].forEach.call(document.querySelectorAll('*'), function(el) {
			if (el.id) window[el.id] = el;
		});
	}

	return initBanner;
})();
