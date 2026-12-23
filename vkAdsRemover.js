// ==UserScript==
// @name         vkAdsRemover
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  hides ads on vk.ru
// @author       rrapcat
// @match        https://vk.ru/*
// @grant        none
// ==/UserScript==


const AD_SELECTORS = [
	"#ads_left", // реклама под навигационным меню
	"._ads_block_data_w", // реклама, встроенная в ленту и сообщества
	".mark_top_verified", // ^ то же самое
	"#feed_right_blocks_root", // рекомендации сообществ в ленте
	"#friends_right_blocks_root", // рекомендации друзей в ленте
	".MarketItemsFeedBlock", // рекомендации товаров в ленте
	".apps_feedRightAppsBlock", // реклама справа от ленты
	"#groups_filters_wrap", // рекомендации сообществ в сообществах
].join(", ");


(function() {
	"use strict";

	const observer = new MutationObserver(mutations => {
		for (const mutation of mutations) {
			for (const node of mutation.addedNodes) {
				if (node.nodeType !== Node.ELEMENT_NODE) {
					continue;
				}

				if (node.matches(AD_SELECTORS)) {
					node.remove();
					console.log("ad removed:", node);
					continue;
				}

				node.querySelectorAll(AD_SELECTORS).forEach(ad => {
					ad.remove();
					console.log("child ad removed:", ad);
				});
			}
		}
	});


	observer.observe(document, {
		childList: true,
		subtree: true
	});
})();


function hideAd(ad) {
	ad.style.position = "absolute";
	ad.style.left = "-50vw";
}