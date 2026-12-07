# korean-real-estate-trade — 부동산 실거래가·전월세 시세 (Korean real estate trade and rent prices)

[![npm](https://img.shields.io/npm/v/korean-real-estate-trade.svg)](https://www.npmjs.com/package/korean-real-estate-trade) [![license](https://img.shields.io/npm/l/korean-real-estate-trade.svg)](LICENSE)

**부동산 매매 실거래가와 전월세 시장을 분석하는 Node.js 라이브러리.** Korean real-estate transaction prices and rent market analysis.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade) · [개발가이드](https://apick.app/dev_guide/rtms_trade?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-real-estate-trade
```

```js
const { analyzeTradeMarket } = require('korean-real-estate-trade');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await analyzeTradeMarket({ lawdCd: 'sample-lawdCd', dealYmd: 'sample-dealYmd' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await analyzeTradeMarket({ lawdCd: 'sample-lawdCd', dealYmd: 'sample-dealYmd' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**매매 시장 분석** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/rtms_trade/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lawdCd":"sample-lawdCd","dealYmd":"sample-dealYmd"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/rtms_trade \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lawdCd":"sample-lawdCd","dealYmd":"sample-dealYmd"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [매매 시장 분석 개발가이드](https://apick.app/dev_guide/rtms_trade?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-real-estate-trade` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-real-estate-trade').analyzeTradeMarket({'lawdCd':'sample-lawdCd','dealYmd':'sample-dealYmd'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { analyzeTradeMarket } = require('korean-real-estate-trade');

const result = await analyzeTradeMarket({ lawdCd: 'sample-lawdCd', dealYmd: 'sample-dealYmd' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `analyzeTradeMarket()` | 매매 시장 분석 | 50P |
| `analyzeRentMarket()` | 전월세 시장 분석 | 50P |
| `getLandTradePrice()` | 부동산 실거래가 조회 | 50P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `analyzeTradeMarket(input, options?)` — 매매 시장 분석

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 선택 | 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` |
| `dealYmd` | string | 선택 | 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` |
| `propertyType` | string | 선택 | 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). |
| `pageNo` | integer | 선택 | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. |
| `numOfRows` | integer | 선택 | 한 페이지에서 분석할 거래 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. |

### `analyzeRentMarket(input, options?)` — 전월세 시장 분석

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `lawdCd` | string | 선택 | 지역코드 5자리(법정동코드 앞 5자리)입니다. 숫자 외 문자는 지우고 읽으며, 숫자가 5자리가 아니면 조회 전에 실패합니다. 예: `11110` |
| `dealYmd` | string | 선택 | 계약년월 `YYYYMM`입니다. `2026-07`처럼 보내도 숫자만 남겨 읽습니다. `200601`부터 이번 달까지 받습니다. 예: `202607` |
| `propertyType` | string | 선택 | 부동산 유형입니다. 기본 `apt`(아파트)입니다. 아래 propertyType 허용값 표의 값을 씁니다(영문은 대소문자 구분 없음). |
| `includeTrade` | boolean | 선택 | 같은 단지의 매매가와 비교한 전세가율(`data.jeonse_ratio`)을 붙일지 정합니다. 기본 `true`입니다. `false`(또는 `0`)를 보내면 비교 없이 임대 분석만 돌려주며 요금은 같습니다. |
| `pageNo` | integer | 선택 | 페이지 번호입니다. 기본 `1`이며 1보다 작거나 숫자가 아니면 1로 처리합니다. |
| `numOfRows` | integer | 선택 | 한 페이지에서 분석할 계약 수입니다. 기본 `10`, 최대 `1000`이며 1000을 넘으면 1000으로 맞춥니다. |

### `getLandTradePrice(input, options?)` — 부동산 실거래가 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `addr1` | string | 필수 | 시·도 정식 명칭입니다. `서울특별시`, `부산광역시`, `대구광역시`, `인천광역시`, `광주광역시`, `대전광역시`, `울산광역시`, `세종특별자치시`, `경기도`, `충청북도`, `충청남도`, `전라남도`, `경상북도`, `경상남도`, `제주특별자치도`, `강원특별자치도`, `전북특별자치도` 중 하나입니다. 줄임말(`서울`)은 받지 않습니다. |
| `addr2` | string | 필수 | 시·군·구 이름입니다. 예: `금천구`. 동 이름(`가산동`)은 받지 않습니다. 정확한 이름을 모르면 아무 값이나 보내 `data.options`로 목록을 받으세요. |
| `type` | string | 필수 | 부동산 유형 코드 한 글자(대문자)입니다. `A`: 아파트, `B`: 연립/다세대, `C`: 단독/다가구, `D`: 오피스텔, `E`: 분양/입주권, `F`: 상업/업무용, `G`: 토지, `H`: 공장/창고 등. |
| `year` | string | 필수 | 계약 연도 4자리입니다. 1950부터 올해까지 받습니다. 예: `2025`. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**매매와 전월세는 어떻게 나뉘나요?**

`analyzeTradeMarket`은 매매, `analyzeRentMarket`은 전세·월세 시장을 분석하고, `getLandTradePrice`는 실거래가 내역을 조회합니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-public-price | [npm](https://www.npmjs.com/package/korean-public-price) | [GitHub](https://github.com/lead788/korean-public-price) |
| korean-court-auction | [npm](https://www.npmjs.com/package/korean-court-auction) | [GitHub](https://github.com/lead788/korean-court-auction) |

## 링크

- [개발가이드](https://apick.app/dev_guide/rtms_trade?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-real-estate-trade)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
