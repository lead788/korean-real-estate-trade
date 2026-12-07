'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	analyzeTradeMarket: { path: "/rest/rtms_trade", method: "POST" },
	analyzeRentMarket: { path: "/rest/rtms_rent", method: "POST" },
	getLandTradePrice: { path: "/rest/land_rt_price", method: "POST" },
};

/** 매매 시장 분석 */
function analyzeTradeMarket(input, options) {
	return request(OPS.analyzeTradeMarket, input, options);
}

/** 전월세 시장 분석 */
function analyzeRentMarket(input, options) {
	return request(OPS.analyzeRentMarket, input, options);
}

/** 부동산 실거래가 조회 */
function getLandTradePrice(input, options) {
	return request(OPS.getLandTradePrice, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		analyzeTradeMarket: bind(analyzeTradeMarket),
		analyzeRentMarket: bind(analyzeRentMarket),
		getLandTradePrice: bind(getLandTradePrice),
	};
}

module.exports = analyzeTradeMarket;
module.exports.default = analyzeTradeMarket;
Object.assign(module.exports, { analyzeTradeMarket, analyzeRentMarket, getLandTradePrice, createClient, ApickError });
