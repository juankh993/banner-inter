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
			.from(bkg_txt_7, {duration:1, x:"-=311", ease:"power3.out"}, 0)
			.from(bkg_txt_8, {duration:1, x:"+=111", ease:"power3.out"}, 0)
			.from(bkg_txt_9, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_10, {duration:1, x:"+=51", ease:"power3.out"}, 0)
			.from(bkg_txt_11, {duration:1, x:"-=211", ease:"power3.out"}, 0)
			.from(bkg_txt_13, {duration:1, x:"+=90", ease:"power3.out"}, 0)

			.set(f1_box, {display:"block"}, "<0.75")
			.set(white_txt_1, {display:"block"}, "<")
			
			// F2 IN
			.set(f2_box, {display:"block"}, "<0.75")
			.set(white_txt_2, {display:"block"}, "<")
			.set(white_txt_1, {display:"none"}, "<")

			// F3 IN
			.set(f3_box, {display:"block"}, "<0.75")
			.set(white_txt_3, {display:"block"}, "<")
			.set(white_txt_2, {display:"none"}, "<")

			// OUT
			.to([f1_box, f2_box, f3_box], {duration: 0.5, autoAlpha:0, ease: "expo.Out"}, "<2")
			.to(white_txt_3, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<")
			.to(".bkg_txt", {duration:0.1, autoAlpha:0, stagger:0.05}, "<")


			// F4 IN
			.from(ef_box, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<0.75")
			.from(f4_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<")
			.from(ef_logo, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<0.75")

			// OUT
			.to(f4_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<2")


			// EF IN
			.from(ef_txt, {duration: 0.25, autoAlpha:0, ease: "expo.Out"}, "<0.5")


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
