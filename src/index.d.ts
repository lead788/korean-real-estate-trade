export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface AnalyzeTradeMarketInput {
	/** 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` */
	lawdCd?: string;
	/** 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` */
	dealYmd?: string;
	/** 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). */
	propertyType?: string;
	/** 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. */
	pageNo?: number;
	/** 한 페이지에서 분석할 거래 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. */
	numOfRows?: number;
}
/** 매매 시장 분석 */
export function analyzeTradeMarket(input: AnalyzeTradeMarketInput, options?: ApickOptions): Promise<ApickResponse>;

export interface AnalyzeRentMarketInput {
	/** 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` */
	lawdCd?: string;
	/** 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` */
	dealYmd?: string;
	/** 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). */
	propertyType?: string;
	/** 같은 단지의 매매가와 비교한 전세가율(`data.jeonse_ratio`)을 붙일지 정합니다. 기본 `true`입니다. `false`(또는 `0`)를 보내면 비교 없이 임대 분석만 돌려주며 요금은 같습니다. */
	includeTrade?: boolean;
	/** 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. */
	pageNo?: number;
	/** 한 페이지에서 분석할 계약 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. */
	numOfRows?: number;
}
/** 전월세 시장 분석 */
export function analyzeRentMarket(input: AnalyzeRentMarketInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetLandTradePriceInput {
	/** 시·도 정식 명칭입니다. `서울특별시`, `부산광역시`, `대구광역시`, `인천광역시`, `광주광역시`, `대전광역시`, `울산광역시`, `세종특별자치시`, `경기도`, `충청북도`, `충청남도`, `전라남도`, `경상북도`, `경상남도`, `제주특별자치도`, `강원특별자치도`, `전북특별자치도` 중 하나입니다. 줄임말(`서울`)은 받지 않습니다. */
	addr1: string;
	/** 시·군·구 이름입니다. 예: `금천구`. 동 이름(`가산동`)은 받지 않습니다. 정확한 이름을 모르면 아무 값이나 보내 `data.options`로 목록을 받으세요. */
	addr2: string;
	/** 부동산 유형 코드 한 글자(대문자)입니다. `A`: 아파트, `B`: 연립/다세대, `C`: 단독/다가구, `D`: 오피스텔, `E`: 분양/입주권, `F`: 상업/업무용, `G`: 토지, `H`: 공장/창고 등. */
	type: string;
	/** 계약 연도 4자리입니다. 1950부터 올해까지 받습니다. 예: `2025`. */
	year: string;
}
/** 부동산 실거래가 조회 */
export function getLandTradePrice(input: GetLandTradePriceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	analyzeTradeMarket(input: AnalyzeTradeMarketInput, options?: ApickOptions): Promise<ApickResponse>;
	analyzeRentMarket(input: AnalyzeRentMarketInput, options?: ApickOptions): Promise<ApickResponse>;
	getLandTradePrice(input: GetLandTradePriceInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof analyzeTradeMarket;
export default main;
