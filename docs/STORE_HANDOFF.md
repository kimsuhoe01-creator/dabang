# 매장 노트북 인계 — 다방 테이블오더
## 2027-01-02 태블릿 v79 — b4849b0

- [배포 성공](https://github.com/kimsuhoe01-creator/dabang/actions/runs/53297473515). 콤보 음식 사진 전폭, 신메뉴 정사각 2열, 참숯불닭 다방치킨 첫 일반 카드와 숯불구이 표지. 주문 워커와 메뉴 데이터 변경 없음.
- [공개 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1) 독립 Chrome 세션 A-1에서 15개 섹션과 4언어의 변경 사진 5개 확인. 오류 0건, 이미지 검사 통과. 실제 주문 없음.
- 현장 기기별 갱신은 미확인. 진행 중 주문을 마친 뒤 이전 화면이 남은 기기만 앱을 닫고 다시 열기.
## 2027-01-02 박닌 일반 소주 매장가 통일

- 0432872에서 새로(수량확인8)만 160,000→150,000동으로 변경. 참이슬·처음처럼·진로·일반 선양과 동일. 선양 오크 170,000동 및 배달가 유지. 옛날 통닭 T01 290,000동 유지.
- CUKCUK POS 276건 중 변경가 1건. 게시 메뉴 109개와 옵션 292개 QR 대조 차이 없음. 이미지 검사 통과. [일반 Chrome 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1)에서 통닭 및 주류 가격 확인. 시크릿 창·현장 기기·실주문 미검증.
## 2027-01-01 박닌 판매가 적용 및 재검수

- 박닌 CUKCUK POS 276개 대조. 확정 본품 132개, 고유 옵션 53개 가격 변경. 기존 판매 상태 유지. 330 cc와 삶은 계란 1개 추가는 중복 이름 방지를 위해 띄어쓰기 조정. 미확정 POS 전용 품목 및 스페이스 종료 정책 유지.
- 0963197 반영 후 79af016 자동 동기화 성공. 공개 메뉴 109개와 QR의 메뉴별 옵션 292개를 ID와 금액으로 대조해 차이 없음. 로스트 반 마리 추가는 실제 옵션 +150,000, 순살 변경 +40,000 한 번 적용. [태블릿 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1)에서 순살 한 마리 380,000 / 430,000 및 스페셜 콤보 패밀리 590,000, 커플 290,000 확인.
- 배달K 박닌 10개 분류 69개 중 66개 본품가 변경. 31개 상품의 선택지 572개(유료 378개) 재조회. 기존 판매 상태 유지. 배달 전용가 유지, 튀김 11개 및 마늘소스는 POS 옵션으로 비교. 치즈스틱 준비중, 아메리카노 숨김 유지.
- 실주문 없음. 다음 정상 주문에서 POS 영수증과 주방 전표의 옵션명·수량·추가금 확인 필요.

## 2026-12-30 스페이스 제휴 종료

- 박닌 CUKCUK에서 새우버거 세트, 고구마베이컨 솔로피자와 전용 옵션 27개 삭제. 거래 이력이 있는 17개는 삭제가 차단되어 판매중지했다. 재활성화하지 않는다.
- 4320368에서 스페이스 피자 분류 8개와 치피 세트 M·L을 게시 대상에서 제외했다. 01b08ea 자동 동기화 후 109개 메뉴, 옵션 그룹 92개. 나머지 품목의 가격과 판매상태 및 옵션 연결 유지 확인. 이미지 검사 통과.
- 고객용 QR 기존 9개 분류 모두 대상 UUID 노출 0건. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1)에서 관련 메뉴와 분류가 사라졌다. 실주문 없음. 매장 물리 POS 화면은 직접 확인하지 않았다.

## 2026-12-29 박닌 통통 치즈스틱 게시 완료 및 새해 판매가 전환

- **현재 T17은 등록·게시 완료. 재등록 금지.** 094863f 반영 후 4b44383 공개 메뉴 119개에서 UUID 25b29a68-2bb3-496d-b4bd-8ef24777920b 단일 상품, 64,800동, available=true, 옵션 없음. 쿡쿡 QR 다방분식 목록과 UUID 상세 모두 확인. T17 단독 검색은 결과가 없을 수 있으므로 UUID와 전체 코드 `(T17) Phô mai que`를 대조한다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=ff726f5)에서 한국어·베트남어·영어·중국어 모두 신메뉴 및 다방분식 첫 번째, 사진 로드, 단품 1개 64,800동 확인. 실제 주문은 전송하지 않았다. 과거 배달 최초 전표 확인과 태블릿 게시 여부는 별개다.
- b53f73b, ff726f5 적용. 박닌 2027-01-01 00:00부터 공개 판매가와 옵션 추가금을 확인한다. 기존 동기화 및 Pages 반영 시간에 따라 지연될 수 있다. 쿡쿡 금액에 별도 세율을 곱하지 않는다. 장바구니 금액이 변경되면 재확인한다. 월요일 30% 프로모션은 정가 변경 시 새 가격으로 표시한다.
- 12/29 쿡쿡 QR 119개(8% 86개, 10% 33개) 및 옵션 389개 대조 시 금액 차이 없음. 테스트 130개와 이미지 감사 통과. 1/1 본사 실제 변경 및 현장 주방 출력은 별도 확인한다. 아래 검사의 64800은 12/29 기준으로, 실제 가격 변경 후에는 POS에서 확인한 새 가격을 사용한다.

## 2026-12-29 박닌 통통 치즈스틱 3개 대조 (등록 전 기록, 이후 게시 완료)

- 12월 27일 배달K 14562 주문 34건 중 치즈스틱 단품 2건을 대조했다. 두 최종 POS 영수증 모두 T17 한 단위, 공급가 60,000동과 세액 4,800동이다. 주문·전표 식별자는 매장 내부 인계에만 기록한다.
- 계좌이체 건은 영수증 수정 표시가 있고 배달비 다음 마지막 행에 T17이 있다. 현금 건은 수정 표시가 없고 배달비 앞에 있다. 최초 전송 시점의 누락 여부와 주방 출력은 운영 수집기 원문·변환 로그, 최초 전표 확인 전까지 미확정이다.
- 배달K 4621605 단품, 🍲다방분식🍤, 판매중·공개. CUKCUK 일반 (T17) Phô mai que, 25b29a68-2bb3-496d-b4bd-8ef24777920b, 다방분식, 64,800동, 활성. 8월 수집기 사본은 상품번호에서 itemId를 찾으며 미매핑 시 중단한다. 실제 운영본과 동일하다는 근거는 없다.
- 고객용 QR 9개 분류의 고유 107개, a60260f 레이아웃 및 게시 메뉴 각 118개에 T17 없음. QR 부재를 배달 누락 원인으로 단정하지 않는다. 이전 점검 시점에는 QR 등록 승인 전이었으며 실주문·재전송·메뉴 변경·배포 없음.
- e35cbfa [신메뉴 점검표](NEW_MENU_CHECK.md)와 검사 추가. 기존 H10 통과, 가격 불일치와 T17 미게시 검출. 이후 원본 QR·레이아웃 반영, 동기화, 아래 검사와 [안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1) 확인. 다음 실제 주문은 수정 전 POS와 주방 전표를 먼저 보존한다.

    node scripts/check-published-item.mjs "(T17) Phô mai que" 25b29a68-2bb3-496d-b4bd-8ef24777920b 64800

## 2026-12-21 매장 GPT Actions 전환 복구

- 기존 GPT Actions가 12월 11일 서비스 전환에서 자동 이전되지 않았다. 매장 계정 소유의 비공개 다방치킨 매장 운영 MCP 플러그인에 기존 API 도구 11개를 연결하고 별도 인증키를 사용한다.
- Site ID: appgprj_6b2922e363948191bc34ebd9a7d8416d. 플러그인: https://chatgpt.com/plugins/plugin_asdk_app_sites_edc84006683881919003247c146fcdc8 . API 키 평문은 Site의 비밀변수로 보관한다.

## 2026-12-21 치킨 나초·폴드 치킨 퀘사디아 판매 재개

- 두 메뉴의 태블릿 수동 품절을 한 번 해제하여 판매를 재개한다. 이후 매장 관리 작업은 그대로 적용된다.

## 2026-12-15 로스트 메뉴 3종 태블릿 판매 재개

- 12월 13일에 중지한 화덕통닭, 오리지널 로스트 반 마리, 고추바사삭 로스트 반 마리의 수동 판매 중지를 한 번 해제한다. 이후 매니저가 다시 중지할 수 있다.

## 2026-12-13 로스트 메뉴 3종 태블릿 판매 중지

- 화덕통닭, 오리지널 로스트 반 마리, 고추바사삭 로스트 반 마리를 재개 안내 전까지 태블릿 주문 서버의 수동 판매 중지로 설정한다. 자동 재개 시각은 없다. 매장 GPT의 기존 판매 재개 기능으로 개별 재개할 수 있다.

## 스페이스 피자 카테고리와 치피 세트 다시 표시

- 매장 요청으로 스페이스 피자 카테고리와 치피 세트 M·L(SPACE35·SPACE36)의 태블릿 숨김을 한 번 해제한다. 이후에는 매장 GPT로 노출을 다시 조정할 수 있다.

## 2026-12-12 치피 세트 태블릿 다시 숨김

- 앞서 다시 표시한 치피 세트 M·L (SPACE35·SPACE36)을 매장 요청으로 다시 숨긴다. 메뉴별 서버 숨김 상태를 한 번 갱신해 태블릿 노출과 주문을 차단한다. 이후 매장 GPT에서 다시 표시할 수 있다.

## 2026-12-12 치피 세트 태블릿 다시 표시

- 매장 요청으로 치피 세트 M·L (SPACE35·SPACE36)의 서버 숨김을 한 번 해제한다. 품절 상태와 매니저의 이후 숨김 작업은 별도로 유지된다. 스페이스 피자 카테고리의 숨김은 유지한다.
- Worker 테스트 122개와 메뉴 이미지 감사 118개를 통과했다.

## 2026-12-11 치피 세트 태블릿 숨김

- `세트` 카테고리의 `치피 세트 (M)` (`SPACE35`, `e1cf1187-b643-4b90-9f6f-9a7458eaf037`)과 `치피 세트 (L)` (`SPACE36`, `1ffd639e-dd8f-4185-9ab9-4b187835b21c`)만 태블릿에서 숨긴다. 다른 세트 메뉴와 앞서 숨긴 `스페이스 피자` 카테고리는 유지한다. CUKCUK 원본은 변경하지 않는다.
- 첫 요청에서 서버의 메뉴별 숨김 상태에 한 번 기록한다. 태블릿 목록에서 제외되고 주문 서버도 두 메뉴를 차단한다. 매니저 GPT의 메뉴 다시 표시로 개별 복구할 수 있다.
- 공개 미리보기에서 이전 `table-layout.js`가 캐시되어 `isTakeawayTable is not a function` 화면 오류를 확인했다. 스크립트 URL을 버전 지정하고 설치형 캐시를 `dabang-tablet-v73`으로 올려 새 레이아웃 스크립트를 받도록 했다.
- [메뉴 숨김 PR #45](https://github.com/kimsuhoe01-creator/dabang/pull/45)는 `d8d2cbe`, [화면 캐시 수정 PR #47](https://github.com/kimsuhoe01-creator/dabang/pull/47)은 `04c499b`로 배포했다. Worker 테스트 122개, 메뉴 이미지 감사 118개(누락·고아 0), 변경 공백 검사 통과. [Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/48767929458) 성공.
- 공개 판매상태 API에서 M·L 두 UUID가 모두 `hiddenMenuIds`와 `unavailableMenuIds`에 포함되고 `스페이스 피자` 카테고리 숨김도 유지된 것을 확인했다. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=04c499b) 새 브라우저에서 M·L 카드 없음, 다른 세트 메뉴 표시, 테이블 화면 정상, 브라우저 오류 0건을 확인했다. 실제 POS 주문은 제출하지 않았다.

## 2026-12-09 스페이스 피자 카테고리 태블릿 숨김

- 사장 요청으로 `스페이스 피자` 카테고리 전체를 태블릿에서 숨겼다. 현재 공개 메뉴의 피자 6개, 치즈 오븐 스파게티 1개, 파마산 치즈가루 1개 등 8개가 대상이다. 카테고리 탭과 메뉴 카드가 보이지 않으며 태블릿 주문 서버도 이 카테고리의 주문을 거절한다. 앞으로 같은 카테고리에 새 메뉴가 동기화되어도 숨김이 적용된다. CUKCUK 원본 8개 메뉴의 판매상태·가격은 변경하지 않았다.
- 서버 지속 상태에 카테고리 숨김을 한 번 기록하며, 카테고리 다시 표시 API로 복구할 수 있다. 카테고리 다시 표시를 해도 메뉴별 수동 품절·숨김은 유지된다. 매장 GPT용 OpenAPI 2.2.0에 카테고리 조회·숨김·다시 표시 작업을 추가했다. GPT에서 새 작업을 쓰려면 Actions 스키마를 다시 불러와야 한다.
- [PR #43](https://github.com/kimsuhoe01-creator/dabang/pull/43) 병합 `bac0d45`. [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/48314478334)와 [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/48314476853) 성공. 테스트 121개, 이미지 감사 118개 메뉴(누락·고아 0), 변경 공백 검사 통과. 설치형 태블릿 캐시 `dabang-tablet-v72`.
- 공개 가용성 API에서 `hiddenCategoryNames`에 `스페이스 피자`가 있는 것을 확인했다. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=bac0d45) 새 브라우저에서 8개 모두 숨김·주문 불가, 카테고리 탭/구역 없음, 장바구니 추가 0건, 브라우저 오류 0개를 확인했다. 실제 POS 주문은 제출하지 않았다.

## 2026-12-01 매니저 GPT의 모든 임시 품절 재개 가능

- 코드에 고정되어 있던 마지막 임시 품절 `선양 오크`(UUID `5e6c1f83-2f15-432a-b497-6d4747393196`)를 첫 서버 요청 때 관리 저장소로 한 번 이관한다. 기존 품절을 유지하면서 매니저 GPT의 `resumeDabangMenu`나 태블릿 관리자로 해제할 수 있다. 이관 완료 표시를 저장하므로 해제 후 다시 품절로 돌아가지 않는다. 펩시 제로 라임처럼 임시 품절 메뉴를 코드 목록에 추가하지 않는다.
- 태블릿은 판매상태 API를 읽기 전에는 메뉴를 주문 가능으로 표시하지 않는다. API를 읽지 못하면 네 언어로 상태 확인/연결 안내를 보여 준다. 설치형 캐시 `dabang-tablet-v71`.
- [PR #41](https://github.com/kimsuhoe01-creator/dabang/pull/41) 병합 `04afca9`. [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46657444696)와 [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46657442899) 성공. 테스트 119개, 이미지 감사 118메뉴(누락·고아 0), 변경 공백 검사 통과.
- 배포 후 공개 가용성 API에서 선양 오크 `manual=true`, `scheduled=false`, `unavailable=true`; 펩시 제로 라임 1.5L `manual=false`, `scheduled=false`, `unavailable=false`를 확인했다. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=04afca9) 새 브라우저에서 118메뉴, 같은 두 상태, 브라우저 오류 0개를 확인했다. 실제 POS 주문은 보내지 않았다.
- 매장 GPT의 기존 메뉴 검색·품절·판매 재개 Actions를 그대로 사용한다. 모든 게시 메뉴의 수동 품절을 바꿀 수 있지만 CUKCUK 원본 품절과 삿포로 1+1의 19시 행사 종료 같은 실제 일정 차단은 별도다. `effectiveAvailable`과 `blockedBy`로 최종 상태를 확인한다.

## 2026-12-01 펩시 제로 라임 1.5L 주문 차단 해제

- 메뉴 UUID `45a0262c-d9f7-4b8b-a937-542d81c32e95`, CUKCUK 코드 `수량확인15`, 가격 77,000동. 10월 20일 임시 품절 때 서버와 태블릿 오프라인 대체 목록에 넣은 고정 차단 ID가 남아 있었다. 서버는 이 목록을 `scheduledUnavailableMenuIds`에 합쳐 GPT API에서 `blockedBy: ["schedule"]`로 보여 줬으므로 수동 `resumeDabangMenu`로는 해제할 수 없었다. 별도의 판매 시간·요일 제한이 원인이 아니었다.
- 두 고정 목록에서 이 ID만 제거했다. 선양 오크의 기존 품절은 유지했다. CUKCUK 공개 카탈로그에서 해당 메뉴는 77,000동, `available: true`로 확인했고, 이 가용성 경로에 별도 Google 메뉴 데이터는 사용하지 않는다. 설치형 태블릿 캐시 `dabang-tablet-v70`.
- [PR #39](https://github.com/kimsuhoe01-creator/dabang/pull/39) 병합 `be5e7ab`. [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46655142622)와 [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46655139808) 성공. 테스트 117개, 이미지 감사 118메뉴(누락·고아 0), 변경 공백 검사 통과.
- 배포 후 실제 가용성 API에서 해당 ID는 수동·숨김·카테고리·스케줄 차단과 주문 불가 목록에 모두 없었다. 선양 오크 품절은 유지됐다. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=be5e7ab) 시크릿 브라우저에서 한국어 메뉴명·77,000동·주문 버튼 활성화·장바구니 77,000동·브라우저 오류 0개 확인. 실제 POS 주문은 제출하지 않았다.

## 2026-12-01 로스트 한 마리 선택과 연말 검정·빨강 화면

- 오리지널 로스트 반 마리(`Original Roast`, 183,600동)와 고추바사삭 로스트 반 마리(`Crispy Spicy Roast`, 237,600동)의 태블릿 옵션창에 `같은 맛 반마리 추가`를 넣었다. 한 마리 선택 시 태블릿 장바구니에는 1개로 보이고 CUKCUK 주문에는 기존 반마리 품목 수량 2개로 전송한다. 별도의 가상 옵션 ID는 전송하지 않는다. 순살 변경을 고르면 두 반마리 모두에 순살 추가금 43,200동씩 적용한다.
- 한 마리 가격은 오리지널 367,200동, 고추바사삭 475,200동이다. 순살 포함 가격은 각각 453,600동, 561,600동이다. CUKCUK 원본 메뉴·테이블 QR 옵션은 변경하지 않았다. 주방 영수증은 반마리 품목 수량 2개로 표시될 수 있다.
- 연말 화면의 초록색과 흐린 그라데이션을 제거하고 검정·빨강 중심으로 바꿨다. 크리스마스 전구는 헤더와 행사 상단 테두리에만 작게 넣었다. 설치형 태블릿 캐시 `dabang-tablet-v69`.
- [PR #37](https://github.com/kimsuhoe01-creator/dabang/pull/37) 병합 `13a9713`. [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46650811909)와 [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/46650809647) 성공. 테스트 117개, 이미지 감사 118메뉴(누락·고아 0), 변경 공백 검사 통과.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=13a9713) 시크릿 브라우저에서 검정 헤더·목록, 16개 구역, 오리지널 한 마리 367,200동과 고추바사삭 한 마리 순살 561,600동, CUKCUK 전송 수량 2개와 실제 순살 옵션 ID, 브라우저 오류 0개를 확인했다. 실제 POS 주문·주방 출력은 시험하지 않았다.

## 2026-11-26 포장 테이블 콤보 숨김과 테이블 정렬

- 태블릿에서 `take01`~`take05`를 선택하면 패밀리 콤보와 커플 콤보가 연말 행사, 세트, 추천 목록에 표시되지 않고 직접 선택도 막힌다. 주문 Worker도 포장 테이블의 두 콤보 전송을 거절한다. 일반 테이블에서는 계속 판매한다. CUKCUK 원본 메뉴의 판매 상태는 변경하지 않았다.
- 테이블 선택 화면에서 포장 `take01`~`take05`와 배달 `ship01`~`ship05`를 별도 구역으로 분리하고 번호순으로 정렬했다. 기존 브라우저에 저장된 테이블 배치에 두 종류가 섞여 있어도 분리된다. 설치형 태블릿 캐시 `dabang-tablet-v68`.
- [PR #35](https://github.com/kimsuhoe01-creator/dabang/pull/35) 병합 `493c206`. [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45841334472)와 [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45841333625) 성공. Worker/UI 테스트 116개, 이미지 감사 118개(누락·고아 0), 변경 공백 검사 통과.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=493c206) 시크릿 브라우저에서 포장·배달 각 1~5번 순서, `take05` 콤보 0개, 일반 `A-1` 콤보 2개, 브라우저 오류 0개를 확인했다. 실제 POS 주문은 제출하지 않았다.

## 2026-11-26 연말 콤보 상단 행사 화면

- 태블릿 한국어 표시를 `패밀리 콤보`로 바꿨다. CUKCUK 원본 품목 코드는 `COMBOFAMILY599`로 그대로이며 가격·주문 옵션도 유지한다. 현장 브라우저에 옛 로컬 이름 편집값이 남아 있어도 한국어 표시는 새 이름을 우선한다.
- 베트남 현지 시간 2026-11-26부터 12월 31일까지 네 언어 모두 `연말 할인` 행사 구역을 전체 메뉴 맨 앞에 보인다. 패밀리와 커플 콤보는 해당 구역에 한 번만 표시하고 일반 세트 목록에서는 중복하지 않는다. 2027-01-01부터 행사 화면과 크리스마스 테마는 자동으로 꺼지며 두 품목은 일반 세트 카테고리에 남는다. CUKCUK 판매가는 이 화면 일정과 별개다.
- 화면 전체에 짙은 녹색·빨강·금색의 연말 테마를 적용하고, 두 포스터를 사용한 큰 행사 카드에 원가 취소선, 24%/19% 할인율과 판매가를 강조했다. 로컬 안전 미리보기에서 한국어·베트남어 첫 화면 및 패밀리 콤보 선택창을 확인했다. 테스트 115개, 이미지 감사 118개(누락·고아 0), 변경 공백 검사 통과. 설치형 태블릿 캐시 `dabang-tablet-v67`.
- [PR #33](https://github.com/kimsuhoe01-creator/dabang/pull/33) 병합 커밋 `3561679`, [GitHub Pages](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45829883130), [주문 Worker](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45829884669), [CUKCUK 동기화](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45829884616) 성공. 동기화 데이터 커밋 `c77961a`의 [후속 Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45830036386)도 성공했다. [공개 시크릿 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=3561679a)에서 한국어 첫 화면의 행사 순서·두 포스터·이름·할인가를 확인했다. 공개 데이터는 118개 메뉴, 패밀리/커플 599,000동/289,000동과 옵션 그룹 7/8개, 두 이미지 HTTP 200을 확인했다. 실제 POS 주문은 보내지 않았다.

## 2026-11-26 가족·커플 콤보 등록과 태블릿 주문 연결

- CUKCUK 일반 메뉴와 테이블 QR에 가족 콤보 `COMBOFAMILY599` (UUID `185b4e50-fb4e-477e-8793-caf45dc7024c`, 599,000동, VAT 8%, bếp)와 커플 콤보 `COMBOCOUPLE289` (UUID `147fbd38-5b27-409d-b2a1-9abee13015e3`, 289,000동, VAT 8%, bếp)을 등록했다. 가족에는 반반치킨·어묵탕·주먹밥·콜라 4병, 커플에는 반마리치킨·어묵꼬치우동·콜라 2병이 메뉴명과 주방 설명에 포함된다. 포스터 두 장을 CUKCUK와 태블릿 이미지로 연결했다. CUKCUK QR 상세에서 두 코드·가격·판매 가능·옵션 ID를 확인했다.
- 가족 콤보는 뼈/순살/윙봉, 선택한 종류에 맞는 맛 2개, 기본/얼큰 어묵탕을 받는다. 커플 콤보는 뼈/순살/윙봉/짭코바 반마리, 해당 맛 1개 또는 짭코바 매운 단계 1~3, 기본/얼큰김치 우동을 받는다. 콜라는 별도 선택 없이 기본 구성으로 포함된다. CUKCUK의 옵션 묶음은 조건별로 나뉘지 않아 태블릿 화면이 맞는 맛만 보이고 주문 Worker가 맞지 않는 조합을 거절한다. 기본 어묵탕은 추가 옵션 없이 해석하고 얼큰 어묵탕은 실제 CUKCUK 옵션을 전송한다.
- 세트 카테고리 맨 위에 두 콤보를 배치하고 카드와 선택창에 기존가 790,000동/357,200동 취소선, 할인율 약 24%/19%, 판매가 599,000동/289,000동을 표시했다. 판매가만 주문 계산에 사용한다. 태블릿 로컬 `?preview=1`에서 포스터·가격·윙봉 전용 맛·짭코바 매운 단계·커플 장바구니 289,000동을 확인했다. 실제 POS 주문과 종이 영수증 출력은 현장에서 확인해야 한다.
- Worker/UI 테스트 113개, 메뉴 이미지 감사 118개(누락·고아 0), 변경 공백 검사 통과. 설치형 태블릿 캐시는 `dabang-tablet-v66`이다. [PR #31](https://github.com/kimsuhoe01-creator/dabang/pull/31) 병합 커밋 `8d73d18`, [주문 Worker 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45818793623), [GitHub Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45818793101), [CUKCUK 자동 동기화](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45818793629), 동기화 데이터 커밋 `91d1fb9`와 [후속 Pages 배포](https://github.com/kimsuhoe01-creator/dabang/actions/runs/45818993880) 모두 성공했다. [공개 시크릿 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=8d73d18)에서 두 포스터, 기존가 취소선, -24%/-19% 배지, 599,000동/289,000동을 확인했다. 공개 동기화 데이터는 118개 메뉴이며 가족 7그룹/22옵션, 커플 8그룹/27옵션이다. 실제 POS 주문·주방 출력은 전송하지 않았다.

## 2026-11-10 나초 태블릿 메뉴명 최종 변경

- 태블릿의 나초 메뉴를 한국어 `치킨 나초`, 베트남어 `Nachos gà phô mai`, 중국어 `鸡肉芝士玉米片`, 영어 `Chicken Nachos`로 표시한다. 설명도 닭고기·치즈·소스를 명시하도록 맞췄다. 앞선 `치즈 나초 플래터`와 임시 베트남어 `Nachos gà`를 대체한다.
- 실제 CUKCUK 품목 코드 `LOADEDNACHOS`, QR UUID `0d312c45-2769-4afa-8510-c3c941aab57d`, 가격 248,400동, 판매 상태와 주문 연결은 유지한다. 설치형 태블릿 캐시는 `dabang-tablet-v65`이다.
- 이름 변경 [PR #28](https://github.com/kimsuhoe01-creator/dabang/pull/28) 병합 `979e3a5`, 베트남어 이름 보강 [PR #29](https://github.com/kimsuhoe01-creator/dabang/pull/29) 병합 `28464a8`, [CUKCUK 동기화 #42829668169](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42829668169)의 게시 데이터 커밋 `514f935`가 적용됐다. [GitHub Pages #42829785542](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42829785542)와 [주문 Worker #42829668413](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42829668413)이 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=514f935)에서 한국어·베트남어 이름, 설명, 사진 로딩(깨진 이미지 0개), 장바구니 1개·248,400동을 확인했다. 실제 POS 주문은 전송하지 않았다. 전체 테스트 109개, 베트남어 수정 후 관련 테스트 18개 통과; 메뉴 이미지 감사 116개(누락·고아 0), 변경 공백 검사 통과. 게시 카탈로그에서 QR UUID·가격·판매중을 재확인했다.
- 매장 태블릿에서 새로고침 후 두 언어의 표시를 확인한다. 기존 브라우저의 개별 표시 설정이 남아 있으면 로컬 메뉴 설정을 점검한다.

## 2026-11-10 태블릿 메뉴 이름·카테고리 정리와 음성 주문 제거

- 한국어 `로디드 나쵸`를 손님이 알아보기 쉬운 `치즈 나초 플래터`로 바꾸고, `바삭한 나초칩에 고기·치즈·소스를 푸짐하게 올렸어요.`라는 설명을 붙였다. 가격 248,400동과 실제 CUKCUK 주문 품목 UUID `0d312c45-2769-4afa-8510-c3c941aab57d`는 유지했다. 다른 언어의 메뉴명도 유지했다.
- `신메뉴`는 닭갈비 한판·쯔란윙봉 반마리·군고구마·치즈 나초 플래터 4개만 남겼다. 기존 품목 15개를 성격에 맞는 카테고리로 옮겼다. 돈까스 3개는 새 `돈까스`, 아이스크림 2개는 새 `디저트` 카테고리로 분리했고, 나머지는 세트·다방치킨·통닭·안주·다방분식으로 이동했다. 태블릿에는 15개 카테고리가 보인다.
- 한국어 표시명을 `오리지널 로스트 반 마리`, `고추바사삭 로스트 반 마리`, `반마리 치킨 (뼈/순살)`, `선양 오크`로 정리했다. 음성 주문 버튼과 해당 화면·Worker 기능을 제거했다. 설치형 태블릿 캐시는 `dabang-tablet-v63`이다.
- [PR #26](https://github.com/kimsuhoe01-creator/dabang/pull/26) 기능 커밋 `4511d72`, 병합 커밋 `193925d`, [CUKCUK 동기화 #42826407791](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42826407791)의 게시 데이터 커밋 `a635dfa`가 적용됐다. [GitHub Pages #42826516670](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42826516670)와 [주문 Worker #42826407929](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42826407929)이 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=a635dfa)에서 신메뉴 4개, 새 카테고리, 요청한 이름 4개, 음성 주문 버튼 없음, 깨진 이미지 0개를 확인했다. 나초를 눌러 장바구니 1개·248,400동이 표시되는 것까지 확인했다. 실제 POS 주문은 전송하지 않았다. Worker/UI 테스트 109개 통과, 메뉴 이미지 감사 116개(누락·고아 0), 변경 공백 검사 통과.
- 매장 태블릿에서는 새로고침 후 메뉴 이름·분류를 확인한다. 기존 브라우저의 개별 표시 설정이 남아 있으면 관리 화면의 로컬 메뉴 설정을 살펴본다.

## 2026-11-10 군고구마 김치 추가 옵션 3곳 연결

- 사용자가 확정한 김치 추가 가격은 20,000동에 8% 부가세를 더한 **21,600동**이다. 기본 군고구마 가격 54,000동은 유지한다. 군고구마와 김치를 함께 고르면 **75,600동**이다.
- CUKCUK 일반 메뉴 `GOGUMA500600` 및 테이블 QR 메뉴에 선택형 `김치 추가 | Thêm kimchi | 加泡菜 | Add kimchi` 옵션을 연결했다. 최대 1개, 추가금 21,600동이며 실제 CUKCUK 추가 옵션 ID는 `6a0d8ef5-c6e1-4593-9e58-9d100ae2ebc4`이다. 공식 QR 상세에서 해당 ID·가격·판매 가능을 확인했다.
- 배달K 매장 14562의 상품 4567061에 `김치 추가` 옵션 그룹과 21,600동 선택지를 저장하고 다시 열어 확인했다. 배달K 관리자에서 상품은 `공개중`이지만 당시 판매 상태가 `준비중`으로 표시됐다. 이 상태는 이번 작업에서 바꾸지 않았다.
- 태블릿의 CUKCUK QR 옵션 연결을 배포했다. [PR #24](https://github.com/kimsuhoe01-creator/dabang/pull/24)의 기능 커밋 `2ebd405`, 병합 커밋 `489bda0`, [자동 동기화 #42816801305](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42816801305)의 게시 데이터 커밋 `eee5e9f`가 적용됐다. [GitHub Pages #42816901979](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42816901979)와 [주문 Worker #42816801328](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42816801328)이 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=eee5e9f)에서 신메뉴 상단 고구마 카드를 누르면 김치 선택창이 열리고, 선택 시 총액 75,600동과 장바구니 1개·75,600동이 표시됨을 확인했다. 실제 POS 주문은 보내지 않았다. Worker/UI 테스트 122개 통과, 메뉴 이미지 감사 116개(누락·고아 0), 변경 공백 검사 통과.
- 첫 실제 판매 시 태블릿에서 김치 추가를 선택한 주문이 CUKCUK POS와 주방 영수증에 `군고구마`와 `김치 추가`로 찍히는지 현장에서 확인한다. 배달K에서 판매를 시작하려면 상품의 `준비중` 상태도 매장 운영에 맞게 확인한다.

## 2026-11-10 호박고구마 카드 오른쪽 귀여운 고구마 그림

- 신메뉴 첫 카드 오른쪽 빈 공간에 작은 군고구마 그림을 넣었다. 투명 배경 WebP 그림은 `assets/featured/goguma-cute-sticker-v2.webp`이며 좁은 화면에서도 카드 문구와 가격을 가리지 않게 배치했다. 설치형 태블릿 캐시는 `dabang-tablet-v62`다.
- [PR #23](https://github.com/kimsuhoe01-creator/dabang/pull/23) 기능 커밋 `7a24244`, 병합 커밋 `5d260a6`이 배포됐다. [GitHub Pages #42814551529](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42814551529)와 [주문 Worker #42814552471](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42814552471)이 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=5d260a6)에서 그림과 54,000동 가격, 13개 카테고리, 깨진 이미지 0개 및 브라우저 오류 0개를 확인했다. 매장 태블릿에서는 새로고침 후 그림 위치를 눈으로 확인한다.

## 2026-11-10 호박고구마 카드 사진·문구 경계 개선

- 신메뉴 상단 호박고구마 카드의 사진과 글 배경을 나누던 직선 경계를 없앴다. 사진 오른쪽을 따뜻한 붉은 배경으로 점차 흐리게 연결하고, 좁은 화면에서는 사진 아래쪽으로 같은 효과를 적용했다. 메뉴명·가격·주문 동작은 그대로 유지했다. 설치형 태블릿 캐시는 `dabang-tablet-v61`이다.
- 변경 커밋 `0c12505`는 [PR #21](https://github.com/kimsuhoe01-creator/dabang/pull/21)로 병합됐고 병합 커밋은 `25746e0`이다. [GitHub Pages #42812782802](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42812782802)와 [주문 Worker #42812783592](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42812783592)가 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=25746e0)에서 카드의 사진·한글 문구·54,000동 가격과 사진의 자연스러운 연결을 화면으로 확인했다. 노출 카테고리 13개, 고구마 사진 1280픽셀 로딩, 깨진 이미지 0개를 확인했다. 로컬 Worker/UI 테스트 121개 통과, 메뉴 이미지 감사 116개(누락·고아 0), 변경 공백 검사 통과. 실제 주문은 보내지 않았다.
- 매장 태블릿에서 새로고침 후 신메뉴 첫 카드의 사진과 글이 자연스럽게 이어지는지만 현장 확인한다.

## 2026-11-10 군고구마·로디드 나쵸 주방 출력 대상과 나쵸 신메뉴

- CUKCUK `Danh mục > Bếp/Bar > bếp`에서 사용 장치 `Máy in`, 출력 시점 `In sau khi gửi yêu cầu chế biến`을 확인했다. 조리 메뉴 153개 목록에 `군고구마 500~600g | Khoai lang nướng 500-600g`와 `로디드 나쵸 | Nachos phủ topping`이 모두 있다. 두 일반 메뉴의 `Chế biến tại`도 `bếp`으로 저장 후 재확인했다. 주문이 CUKCUK에서 조리 요청으로 전송되면 이 주방 프린터의 출력 대상이다. 실제 종이 출력은 현장 주문 전까지 미검증이다.
- 이전에 제안한 세금 포함 248,400동을 사용자가 확정했다. CUKCUK에 코드 `LOADEDNACHOS`, 신메뉴, 단위 `Phần`, 판매가 248,400동, VAT 8%, 주방 `bếp`으로 새로 저장했다. 테이블 QR의 `Chọn món`에도 같은 상품을 추가하고 목록에서 가격 248,400동을 재확인했다. 공식 QR 메뉴 응답의 실제 UUID는 `0d312c45-2769-4afa-8510-c3c941aab57d`이고, 품절 아님을 확인했다.
- 기존에 편집한 메뉴 사진을 UUID 이미지로 연결했다. 태블릿 신메뉴의 고구마 다음 위치에 4개 언어 표시명과 248,400동 주문 상품을 추가했다. 설치형 캐시는 `dabang-tablet-v60`이다.
- 기능 커밋 `903b444`는 [PR #19](https://github.com/kimsuhoe01-creator/dabang/pull/19)로 병합됐다. [CUKCUK 자동 동기화 #42810165673](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42810165673) 성공 후 게시 데이터 커밋 `4aa8f5d`에서도 나초 UUID·248,400동·판매 가능·4개 언어가 유지됐다. [GitHub Pages #42810258519](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42810258519)와 [주문 Worker #42810165493](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42810165493) 배포가 성공했다.
- [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=4aa8f5d)에서 신메뉴 19개 중 나초 사진이 1254×1254 픽셀로 로드되고, 메뉴를 눌러 장바구니 248,400동으로 담기는 것을 확인했다. 13개 노출 카테고리의 제목과 메뉴가 표시되고 브라우저 경고·오류는 없었다. 로컬 검사: Worker/UI 테스트 121개 통과, 메뉴 이미지 감사 116개(누락·고아 0), 변경 공백 검사 통과.
- 첫 실제 판매 주문에서 POS 접수 후 직원이 `Xác nhận`과 `Gửi bếp/bar`를 마쳤을 때 주방 영수증에 고구마·나초 이름과 수량이 찍히는지 확인한다. 실제 테스트 주문은 보내지 않았다.

## 2026-11-10 군고구마 신메뉴·배달K 가격·태블릿 QR 연동

- 배달K 매장 14562의 `🍠호구마!!500~600g` 상품 4567061을 50,000동에서 54,000동으로 수정하고 저장 후 다시 열어 확인했다. 쿠쿠의 8% 세율을 기준으로 50,000 × 1.08 = 54,000동이다.
- CUKCUK 일반 메뉴와 테이블 QR 메뉴에 `GOGUMA500600`을 `군고구마 500~600g | Khoai lang nướng 500-600g`, 54,000동, 8%, 신메뉴 카테고리로 등록했다. 실제 UUID는 `2ae7f6ee-1868-4a20-887f-57a762681b09`이다. QR 상세 API에서 `Success: true`, 54,000동, `IsOutOfStock: false`를 확인했다. 실제 POS 주문은 전송하지 않았다.
- 제공된 MBC 호박고구마 사진을 UUID 이미지로 연결하고, 태블릿 신메뉴 상단에 `호박고구마!!!` 카드와 4개 언어 문구·54,000동 주문 버튼을 표시했다. 새 상품이 쿠쿠 QR에는 보이나 Graph/API 동기화에 늦게 도착하는 경우에도 QR 목록에서 실제 ID를 찾아 게시하도록 자동 동기화를 보완했다. 설치형 캐시는 `dabang-tablet-v59`다.
- 기능 커밋 `0a8890a` ([PR #16](https://github.com/kimsuhoe01-creator/dabang/pull/16)). QR 메뉴 코드의 연속 공백 차이 때문에 첫 자동 동기화가 실패해 `59030b5` ([PR #17](https://github.com/kimsuhoe01-creator/dabang/pull/17))에서 비교를 보완했다. 이어진 [CUKCUK 자동 동기화 #42806250666](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42806250666)이 성공하고 게시 데이터 커밋 `ddd5b8b`에 군고구마 UUID·54,000동·판매 가능이 유지됐다.
- [GitHub Pages 배포 #42806338345](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42806338345)와 [주문 Worker 배포 #42805798776](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42805798776)가 성공했다. [공개 태블릿 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=ddd5b8b)에서 13개 노출 카테고리, 사진 로딩, 54,000동 장바구니, 브라우저 오류 0개를 확인했다. 로컬 안전 미리보기의 한국어·베트남어·중국어·영어 카드, Worker/UI 테스트 121개, 메뉴 이미지 감사 115개(누락·고아 0), 변경 공백 검사, QR 신메뉴 18개·세트 10개 대조가 통과했다. 주문 Worker `/health`도 `ok: true`다.
- 현장에서는 첫 실제 주문 1건의 태블릿 가격과 CUKCUK POS 반영을 확인한다.

## 2026-11-10 한신포차 세트 월요일 30% 행사

- CUKCUK 관리자 `Khuyến mại > Giảm giá món`에 기존 `한신포차세트` UUID `899a8524-b720-4828-b7fc-1f2472ce962a`만 대상으로 30% 자동 할인 행사를 저장하고 재열어 확인했다. 베트남 시간 2026-11-16부터 매주 월요일 16:00~23:00이며 종료일은 없다. 540,000동의 30% 할인가는 378,000동이다. 별도 상품을 만들거나 원본 가격을 바꾸지 않았다.
- 태블릿은 같은 시간에 한국어·베트남어·중국어·영어 행사 포스터를 메뉴 최상단에 표시하고, 클릭 시 기존 세트와 옵션 창을 연다. 해당 세트 카드·옵션 창·장바구니에 378,000동을 표시하며 행사 시간이 바뀌면 가격을 다시 계산한다. 행사 외 시간에는 정상가 540,000동을 표시한다.
- 주문 Worker는 태블릿 표시 가격과 서버의 행사 시간을 대조한다. CUKCUK 주문에는 원본 품목 UUID와 원래 단가 540,000동을 보내고 CUKCUK 결제 시 등록된 자동 할인이 적용되도록 한다. CUKCUK 테이블 QR 상세는 11월 10일 조회에서 원래 단가를 반환했으며, 실제 첫 월요일 결제 할인은 아직 검증할 수 없다.
- 기능 배포 커밋 `e54e9d8` (PR #14). [GitHub Pages 실행 #42789531471](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42789531471)과 [주문 Worker 실행 #42789532186](https://github.com/kimsuhoe01-creator/dabang/actions/runs/42789532186)이 성공했다. [공개 안전 미리보기](https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=e54e9d8)에서 화요일 정상가 540,000동, 공개 화면·서비스워커·4개 포스터 HTTP 200, 주문 Worker `/health` 정상 응답을 확인했다.
- 로컬 월요일 18:00 안전 미리보기에서 첫 포스터와 세트 옵션 창·장바구니 378,000동을 확인했다. Worker/UI 테스트 121개, 메뉴 이미지 감사 114개(누락·고아 0), 변경 공백 검사가 통과했다. 실제 POS 주문은 보내지 않았다. 첫 행사일인 2026-11-16에 실주문 1건의 CUKCUK 결제액이 378,000동으로 자동 할인되는지 현장에서 확인해야 한다.

## 2026-11-03 선양 오크 소주 태블릿 품절

- 공개 카탈로그에서 `선양 오크 소주` UUID `5e6c1f83-2f15-432a-b497-6d4747393196`, 174,900동, 주류 카테고리를 확인하고 이 품목만 태블릿 품절·주문 불가로 지정했다. `선양 소주` UUID `2d93c37e-8f59-4f39-a06d-cbaa6dab47f6`는 계속 주문 가능하다. CUKCUK 원본 판매상태는 변경하지 않았다.
- 주문 서버의 가용성 판정과 태블릿 오프라인 대체 화면에 같은 품절 ID를 반영하고 태블릿 셸 캐시를 `dabang-tablet-v57`로 올렸다. 판매 재개 요청 시 해당 ID를 두 품절 목록에서 제거하고 재배포해야 한다.
- 기능 커밋 `155c741`; Worker 배포와 GitHub Pages 배포 성공. 공개 가용성 API에서 오크는 `unavailable: true`, `hidden: false`, 일반 선양은 `unavailable: false`를 확인했다. 공개 HTML과 서비스워커에도 새 ID와 캐시 버전이 반영됐다.
- Worker/UI 테스트 119개 통과, 메뉴 114개 이미지 감사 누락·고아 0, `git diff --check` 통과. 실제 POS 주문은 전송하지 않았다. 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1

## 2026-10-08 닭갈비 한판 맛 선택 태블릿 연동

- CUKCUK 테이블 QR 상세에서 `DKG` 닭갈비 한판 UUID `8c69d754-43fd-404a-a645-e4fe01b81a8b`, 378,000동, 판매중을 재확인했다. 새 맛 선택 그룹은 필수·최대 1개이고 0동 선택지 `간장맛`(`f748f0ce-7069-42ad-91a8-03dd0fb0a1ba`)과 `매운맛`(`4b0d83fa-479d-4bd4-8e2e-3943a6a677e0`) 두 개다.
- 테이블 QR 상세를 자동 동기화 원본으로 연결하고, 태블릿 카탈로그가 한·베·중·영 옵션명과 실제 CUKCUK 추가 옵션 ID를 사용하도록 설정했다. 둘 중 하나를 반드시 고르는 규칙을 적용하며 기본 메뉴 가격과 다른 메뉴 옵션은 변경하지 않는다.
- 검증: Worker/UI 테스트 110개 통과, 113개 메뉴 이미지 감사 누락·고아 0. CUKCUK 실시간 상세를 넣은 인메모리 병합 검사에서 14개 카테고리·113개 메뉴·33개 옵션 템플릿, DKG 필수 1개·두 값 모두 0동을 확인했다. 옵션 누락 주문은 거절되고 두 맛을 고른 주문은 각각 올바른 CUKCUK 추가 옵션 ID로 매핑되는 것을 로컬에서 확인했다.
- 배포 확인: 연동 커밋 `f45b7f8`, 자동 동기화 데이터 커밋 `049b5ae`; CUKCUK 동기화, GitHub Pages, 주문 Worker 배포가 성공했다. 공개 카탈로그에서 DKG 판매중·378,000동·두 맛 필수 1개를 확인했다. 안전 미리보기에서 간장맛과 매운맛이 모두 보이고, 미선택 시 담기 비활성화, 매운맛 선택 시 장바구니에 옵션명·378,000동이 표시되는 것을 확인했다. 실제 POS 주문은 전송하지 않았다. 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1

## 2026-10-04 삿포로 1+1 새 CUKCUK 메뉴 테이블 주문 연결

- CUKCUK 전용 Chrome에서 관리자 계정에 로그인하고 `Bán hàng Online > Gọi món tại bàn > Thực đơn > Chọn món`에서 새 삿포로 코드 `SAPPORO11640ML三宝乐11640毫升` 한 항목만 추가했다. 테이블 주문 메뉴는 186개에서 187개로 늘었고, 코드 검색 결과 한 항목·가격 165,000동을 확인했다.
- 새 UUID `db070dd6-bb0e-4e00-bfe4-5e99cd796884`의 테이블 QR 상세 조회가 `Success: true`, `Data` 존재, `IsOutOfStock: false`로 바뀐 것을 확인했다. 실제 POS 주문은 하지 않았다.
- 태블릿 레이아웃과 카탈로그의 임시 주문 차단을 해제하고 Worker의 `테이블 주문 연결 준비 중` 문구를 제거했다. 매일 19:00 행사 종료 예약과 종료 안내는 유지한다.
- 로컬 검증: Worker/UI 테스트 109개 통과, 113개 메뉴 이미지 감사 누락·고아 0.
- 배포 확인: 연결 활성화 `a435b5a`, 자동 동기화 결과 `a6ca7f8`. 첫 동기화는 GitHub 실행 환경의 `graphapi.cukcuk.vn` 연결 시간 초과로 실패했으나 재실행이 성공했고, Worker와 GitHub Pages 배포도 성공했다. 공개 카탈로그는 새 삿포로 1+1 `available: true`, 165,000동을 반환했다. `preview=1` 안전 미리보기에서 판매 카드가 활성화되고 장바구니에 담기는 것을 확인했다. 실제 POS 주문은 전송하지 않았다. 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1

## 2026-10-03 삿포로 1+1 재등록 메뉴 연결 준비 (당시 상태, 10월 4일 해결)

- CUKCUK 일반 상품 목록에서 새 삿포로 1+1 품목 `db070dd6-bb0e-4e00-bfe4-5e99cd796884`, 코드 `SAPPORO11640ML三宝乐11640毫升`, 가격 165,000동, 활성 상태를 확인했다. 태블릿이 사용하던 옛 UUID `52c29562-ac31-42c7-9f24-956d348de02a`는 테이블 QR 상세에서 품절 상태다.
- 새 UUID는 현재 CUKCUK 테이블 QR 상세 API에서 결과가 없으므로 아직 실제 테이블 주문으로 전송할 수 없다. 관리자 `Bán hàng Online > Gọi món tại bàn > Thực đơn > Chọn món`에서 새 품목을 테이블 주문 메뉴에 추가하고, QR 상세 조회가 성공하는지 확인해야 한다.
- 태블릿 카탈로그·레이아웃·이미지 UUID를 새 품목에 맞췄고, 19:00 1+1 행사 종료 예약은 새 UUID와 구형 캐시의 옛 UUID 모두에 적용했다. CUKCUK QR 등록이 확인되기 전까지 새 품목은 태블릿에서 임시 주문 불가(`outOfStock: true`)로 둔다. 등록 뒤 이 값을 `false`로 바꿔 배포해야 한다.
- 임시 주문 불가 안내는 19:00 전에는 `테이블 주문 연결 준비 중`, 19:00 후에는 기존 `오늘의 1+1 행사 종료`로 표시한다. QR 등록 후 임시 안내와 차단을 제거해야 한다.
- 10월 3일 이전 자동 동기화 로그의 직접 오류는 옛 `(A01) Sapporo 1t1 640ml` 품목 누락이었다. 새 코드 반영 직후 첫 실행은 CUKCUK 조회의 일시적 `fetch failed`로 중단되어, 메뉴 동기화 워크플로의 CUKCUK 조회에 제한된 재시도와 호스트/오류 코드 진단을 추가했다.
- 검증: Worker/UI 테스트 109개 통과, 113개 메뉴 이미지 감사 누락·고아 0, 새 품목 QR 상세 `Data` 없음 확인. 실제 POS 주문은 하지 않았다.
- 배포: 연결 안전 조치 `4657eb5`, 자동 동기화 재시도 `c6b51ff`, 동기화 성공으로 만든 데이터 `40ae6be`, 임시 안내 `03c6d76`. CUKCUK 동기화·주문 Worker 배포 작업이 성공했고 공개 태블릿 안전 미리보기에서 새 삿포로 카드가 165,000동·주문 불가·`테이블 주문 연결 준비 중`으로 표시됨을 확인했다. 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=03c6d76

## 2026-09-16 닭갈비 한판 신메뉴 출시

- CUKCUK에 코드 `DKG`, 판매가 378,000동(VAT 8% 포함), 단위 `Set`, 주방 `bếp`으로 등록했다. 메뉴명은 `닭갈비 한판 | Dakgalbi gà xào cay | 辣炒鸡拼盘 | Dakgalbi Chicken Platter`이고 신메뉴 카테고리에 둔다.
- 태블릿은 닭갈비가 들어 있는 신메뉴 카테고리를 첫 진입 카테고리로 올리고, 닭갈비를 일반 카드 대신 첫 화면을 채우는 대형 원본 음식 사진 카드로 표시한다. 생성 이미지·생성 영상·영상 프레임은 사용하지 않는다.
- 대형 카드를 누르면 기존 메뉴 선택·장바구니·CUKCUK 주문 전송 흐름을 그대로 사용한다. 장바구니와 주문내역에도 닭갈비 포스터가 표시된다.
- 영상은 1280×720 H.264, 24fps, 6초, 무음, faststart, 약 1.86MB이며 설치형 태블릿 캐시는 `dabang-tablet-v47`이다. 테이블·언어 선택 후 영상 재생을 한 번 더 명시적으로 요청한다.
- 레이아웃은 14개 카테고리·113개 메뉴이며 `DKG`를 신메뉴 첫 항목으로 고정한다. 자동 동기화에서 실제 CUKCUK UUID `8c69d754-43fd-404a-a645-e4fe01b81a8b`, 판매중, 378,000동을 확인했고 이 UUID에 포스터 이미지를 연결했다. 전체 테스트 100개와 113개 메뉴 이미지 감사(누락·고아 0)를 통과했다.
- 안전 미리보기에서는 장바구니 연결까지만 검증하고 실제 CUKCUK/POS 주문은 보내지 않는다.
- 기능 커밋: `a8e8140` (`Launch Dakgalbi tablet feature`), CUKCUK 동기화 커밋: `cfd203d`, UUID 이미지 연결 커밋: `bf4ba6e` (`Map Dakgalbi menu image`).
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=bf4ba6e
- 원본 사진 포스터 교체·재생 재시도 보강: `86908ef` (`Use original Dakgalbi photo fallback`). 최신 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=86908ef

## 2026-09-05 삿포로 1+1 행사 종료 전용 안내

- 매일 19:00 이후 삿포로 1+1이 자동 주문 불가가 될 때 일반 품절 문구 대신 `오늘의 1+1 행사 종료 / 매일 19:00까지 이용하실 수 있어요. 내일 다시 만나요!`를 표시한다.
- 같은 의미의 베트남어·중국어·영어 문구도 함께 제공한다. 19:00 전에는 기존 해피아워 안내만 보이며, 재고 부족 등 다른 사유의 품절에는 일반 품절 안내가 유지된다.
- 매장 시간 19:02 공개 안전 미리보기에서 삿포로 1+1 카드가 비활성화되고 새 제목·설명이 정확히 표시되는 것을 확인했다. 실제 주문은 보내지 않았다.
- 기능 커밋: `e81f5c2` (`Show Sapporo event-ended notice`), Cloudflare Worker 버전: `942eb0fb-5a16-40a9-bbda-a7af656743f1`, 태블릿 캐시: `dabang-tablet-v45`.
- 검증: Worker/UI 전체 테스트 99개 통과, 메뉴 이미지 감사 112개·누락 0, `git diff --check`, 공개 `/health`, 19:00 자동 차단과 전용 문구를 확인했다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=e81f5c2

## 2026-09-05 매장 GPT 태블릿 숨김·다시 표시 연결

- 매장 계정의 비공개 `다방치킨 매장 운영 GPT`에 태블릿 전용 메뉴 숨김, 다시 표시, 최근 변경 이력 조회를 추가했다. 기존 매출 조회, 메뉴 검색·상태 확인, 품절·판매 재개도 그대로 유지한다.
- `안 보이게`, `숨겨`, `메뉴에서 빼`, `삭제해`라는 요청은 CUKCUK나 구글 원본 삭제로 보내지 않고 태블릿 전용 숨김으로 처리한다. 숨긴 메뉴는 화면에서 사라지고 서버의 최종 주문 검증에서도 차단된다.
- 품절과 숨김은 독립 상태다. 다시 표시해도 별도 품절은 유지되고, 판매 재개해도 태블릿 숨김은 유지되므로 한 작업이 다른 안전 상태를 실수로 풀지 않는다.
- 숨김 적용 전에 장바구니에 들어 있던 메뉴는 다음 상태 갱신 때 제거하고 한국어·베트남어·중국어·영어로 안내한다. 상태 서버가 잠시 실패하면 마지막으로 받은 숨김 상태를 유지한다.
- 새 GPT 작업은 `hideDabangMenuFromTablet`, `showDabangMenuOnTablet`, `getDabangMenuChangeHistory`이며, 쓰기 작업은 메뉴 검색·정확한 이름 확인·고유 요청번호·사용자 확인을 거친다. 기존 전용 인증키와 비공개 공개 범위는 변경하지 않았다.
- 실제 매장 GPT에서 `쥬시큘 태블릿에서 안 보이게 해 줘`를 실행해 성공했다. 공개 태블릿 안전 미리보기에서 음료 메뉴가 6개로 표시되고 쥬시큘이 보이지 않는 것을 확인했다. 최근 변경 이력 조회도 같은 숨김 기록을 반환했다. CUKCUK·구글 원본과 주문은 변경하지 않았다.
- 기능 커밋: `e4da652` (`Add tablet menu visibility controls`), Cloudflare Worker 버전: `7f83c17a-b6a9-4003-a8bd-f2042c7096fd`, OpenAPI 버전: `2.1.0`, 태블릿 캐시: `dabang-tablet-v44`.
- 검증: Worker 전체 테스트 98개 통과, 메뉴 이미지 감사 112개·누락 0, `git diff --check`, 공개 `/health`, 새 OpenAPI 경로 3개, 무인증 401, 태블릿 숨김·주문 차단 상태를 확인했다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=e4da652

## 2026-09-04 매장 GPT 품절·판매 재개 연결

- 기존 매장 GPT가 쓰던 인증 연결을 그대로 사용해 메뉴 검색, 현재 품절 상태 조회, 품절/일시 판매 중지, 판매 재개를 할 수 있게 했다.
- 개인 계정의 새 매장 GPT에는 별도 전용 인증키를 추가해 기존 매출 조회 GPT의 인증을 바꾸거나 끊지 않도록 했다. 저장소와 문서에는 새 키의 SHA-256 해시만 두고 평문은 남기지 않는다.
- GPT는 메뉴 이름을 먼저 검색한다. 같은 이름의 M/L 메뉴처럼 후보가 여러 개면 임의로 고르지 않고 매니저에게 정확히 어느 메뉴인지 묻는다.
- 품절은 `오늘 영업 종료까지`, `지정 시각까지`, `별도 안내 전까지` 중 하나로 저장할 수 있다. 자동 해제 시각은 베트남 매장 시간 기준이다.
- 판매 재개는 GPT가 만든 수동 품절만 해제한다. CUKCUK 원본 품절, 시간 예약 차단, 카테고리 휴무는 우회하지 않는다.
- 저장 요청에는 현재 메뉴의 정확한 이름과 고유 요청번호가 필요하다. 메뉴 데이터가 바뀌었거나 같은 요청이 재전송돼도 다른 메뉴를 잘못 바꾸거나 중복 처리하지 않는다.
- 동시에 여러 매니저 요청이 들어와도 한 건씩 저장해 다른 품절 기록이 사라지지 않게 했다. 변경 이력은 최근 100건만 제한 보관한다.
- GPT Actions 스키마 주소: https://dabang-cukcuk-order-api.kimsuhoe01.workers.dev/openapi.json
- 실제 매장 사용 문구와 GPT 설정 절차는 `docs/STORE_GPT_MENU_AVAILABILITY_SETUP.md`에 있다. 기존 인증키의 평문은 코드·문서에 저장하지 않았다.
- 기능 커밋: `0ed365e` (`Connect store GPT menu availability`)
- 전용 인증키 커밋: `43223b4` (`Add dedicated store GPT token`), GPT Actions 스키마 호환 커밋: `16335a0` (`Make GPT action schema importer compatible`)
- Cloudflare Worker 버전: `b005b01c-c8a5-4abf-a622-a595d460d931`
- 검증: Worker 전체 테스트 91개, 메뉴 이미지 감사 112개·누락 0, `git diff --check`, Worker 배포 전 문법·번들 검사를 통과했다. 공개 서버에서 `/health` 정상, OpenAPI 2.0.0, 무인증 요청 401, 현재 수동 품절 0개를 확인했다. 실제 메뉴 상태와 CUKCUK/POS 주문은 변경하지 않았다.
- 실제 사용 대상은 사장님 개인 ChatGPT 계정이 아니라 매장 전화번호의 Google 계정으로 가입한 별도 유료 ChatGPT 계정이다. 개인 계정의 이름 없는 GPT 초안은 생성·공유하지 않았고, 매장 계정 로그인 후 해당 계정에서 새 GPT를 구성해야 한다.

## 2026-08-31 테이블 실제 주문 내역 조회 버튼

- 태블릿 상단의 장바구니 왼쪽에 작은 영수증 모양 버튼을 추가했다. 이 버튼은 태블릿의 로컬 장바구니나 해당 기기의 기록이 아니라, 현재 선택된 테이블에 실제 등록된 CUKCUK/POS 누적 주문을 매번 새로 조회한다.
- 조회창에는 메뉴 사진·현재 언어의 메뉴명·선택 옵션·수량·항목 금액·테이블 전체 합계를 표시한다. 한국어·베트남어·중국어·영어 문구를 모두 제공하며 `주문 내역 새로고침`으로 현 상태를 다시 읽을 수 있다.
- 최초 구현은 CUKCUK 테이블 QR의 `GetOrderByTableID`만 조회해, QR로 들어온 D-3 주문은 보였지만 직원이 POS에서 직접 등록한 D-6 주문을 빈 테이블로 잘못 표시했다. 현장 POS 사진에서 D-6 합계 714,200동을 확인한 뒤 이 경로만으로는 부족하다고 판정했다.
- 새 API `GET /api/cukcuk/table-order`는 CUKCUK OpenPlatform의 오늘 활성 POS 주문을 테이블 ID·이름으로 먼저 조회하고, 활성 POS 주문이 없을 때만 테이블 QR 주문을 보조 조회한다. 목록·상세 GET/조회 호출만 사용하며 장바구니 갱신·주문 확정·POS 수정 호출은 하지 않는다.
- 수정 후 D-6에서 짭코바 반마리 216,000동, 국물닭발 291,600동, 펩시제로 1.5L 77,000동, 다방 떡볶이 129,600동과 각 옵션을 읽어 POS와 같은 합계 714,200동을 확인했다.
- 일부 브라우저가 요청 취소 신호를 처리하지 않더라도 `Promise.race`로 최대 8초 안에 반드시 오류·재시도 화면으로 전환된다. 설치형 태블릿 캐시는 `dabang-tablet-v42`다.
- 기능 커밋은 `d6b828b` (`Add current table order history`), 로딩 종료 보강은 `d37271c` (`Bound table order history loading`), POS 활성 주문 조회 수정은 `50cefbc` (`Read active POS table orders`)다. Cloudflare Worker 배포 버전은 `7f89ac9f-1d6d-4880-b9d8-79f44e590bc2`이며 `/health` 응답을 확인했다.
- 전체 회귀 테스트 72개, 메뉴 이미지 감사 112개·누락 0, `git diff --check`를 통과했다. 검증 중 새 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=50cefbc
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=50cefbc

## 2026-08-31 피자 사진 카드 확대 보정

- 직전 교체한 피자 사진이 카드 안에서 전체 이미지 맞춤으로 표시돼 음식이 작고 흐린 여백이 많이 남던 문제를 수정했다.
- 반반피자 일반도우·체다치즈·치즈크러스트·치즈바이트·리치골드, 고르곤졸라 피자와 치즈 오븐 스파게티까지 7개 사진을 중앙 `cover` 방식으로 표시한다. 음식이 카드 높이를 꽉 채우며 가로 가장자리만 조금 잘리도록 했다.
- 메뉴 이미지 자산 버전은 `20260831-pizza-fill-v11`, 설치형 태블릿 캐시는 `dabang-tablet-v39`다. 기능 커밋은 `39583b3` (`Fill pizza menu cards with larger photos`)이다.
- 전체 회귀 테스트 69개, 메뉴 이미지 감사 112개·누락 0, `git diff --check`를 통과했다. 1280×800 안전 미리보기에서 7개 이미지가 모두 로드되고 `object-fit:cover`, 여백 제거, 중앙 확대 표시되는 것을 확인했다. 실제 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=39583b3
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=39583b3

## 2026-08-31 피자·치즈오븐스파게티 사진 교체

- 사용자가 제공한 사진으로 고르곤졸라 피자, 반반피자 일반도우·체다치즈·치즈크러스트·치즈바이트·리치골드, 치즈 오븐 스파게티까지 총 7개 메뉴 이미지를 교체했다.
- 각 사진은 기존 메뉴 UUID 이미지 파일에 연결해 메뉴명·가격·CUKCUK 옵션·POS 전송 정보는 변경하지 않았다. PNG 원본은 웹 표시용 고품질 JPG로 변환했으며 피자 6장은 1280×720, 오븐 스파게티는 원본 비율 333×243을 유지했다.
- 메뉴 이미지 자산 버전은 `20260831-pizza-refresh-v10`, 설치형 태블릿 캐시는 `dabang-tablet-v38`이다. 기능 커밋은 `56e1804` (`Replace pizza and oven spaghetti photos`)이다.
- 전체 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, `git diff --check`를 통과했다. 1280×800 안전 미리보기에서 7개 카드의 이미지 로딩·중앙 배치·전체 피자 표시를 확인했으며 실제 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=56e1804
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=56e1804

## 2026-08-31 메뉴 조회 진행 표시·거짓 대기 안내 제거

- 공개 메뉴 조회 기능은 태블릿의 현재 메뉴를 즉시 읽어 완료됐지만, AI가 완료 결과를 받고도 `도구가 아직 실행 중`이라고 잘못 말하는 현장이 확인됐다.
- 조회 호출이 시작되면 상단에 회전 표시와 `실제 판매 메뉴를 확인하고 있습니다…`를 표시한다. 베트남어·중국어·영어에도 같은 진행 문구를 추가했다.
- 도구 결과에 `ok:true`, `status:"completed"`를 명시하고 `조회 완료, 지금 답변` 지침을 함께 반환한다. Realtime 지침에도 완료된 도구를 실행 중·대기 중이라고 말하거나 손님에게 기다리라고 하지 말고 즉시 결과로 답하도록 고정했다.
- 설치형 태블릿 캐시는 `dabang-tablet-v37`, 음성 자산은 `20260831-v12`다. 기능 커밋은 `fd9f5ef` (`Show grounded menu lookup progress`)이다.
- Cloudflare Worker 배포 버전은 `6eb5a770-7472-4535-9078-6ee017a6788c`이며 `/health` 응답을 확인했다.
- 전체 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, JavaScript 문법 검사와 `git diff --check`를 통과했다. 실제 마이크 대화와 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=fd9f5ef
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=fd9f5ef

## 2026-08-31 음성 AI의 미등록 메뉴 답변 차단

- 현장 대화에서 AI가 `토크보키`, `치즈 버터`처럼 공개 메뉴에 없는 이름을 추천하는 문제가 확인됐다. 주문 확정 경로는 UUID 검증을 했지만 일반 메뉴 문의·추천 답변은 Realtime 모델이 직접 말해 검증을 우회한 것이 원인이었다.
- `list_published_menu` 도구를 추가해 메뉴 종류·카테고리·추천·시그니처·판매 메뉴 질문에는 AI가 반드시 현재 공개 메뉴를 먼저 조회하게 했다.
- 조회 결과는 태블릿이 현재 표시 중인 카테고리와 판매 가능 메뉴에서 만들며, AI에는 `exactMenuNames`·`exactCategoryNames`만 그대로 말하고 번역·조합·근사 이름·추가 이름을 만들지 말라는 강한 제약을 적용했다. 일치 항목이 없으면 임의 메뉴를 말하지 않고 화면의 카테고리를 선택해 달라고 안내한다.
- Realtime 세션에 카테고리명을 포함한 실제 공개 카탈로그를 전달한다. 기존 주문 최종 UUID·옵션·가격 검증과 CUKCUK/POS 전송 흐름은 변경하지 않았다.
- 설치형 태블릿 캐시는 `dabang-tablet-v36`, 음성 자산은 `20260831-v11`이다. 기능 커밋은 `bc2fc07` (`Ground voice menu answers in published catalog`)이다.
- Cloudflare Worker 배포 버전은 `57056bf0-c8cf-47f2-82d8-889d45dd219a`이며 `/health` 응답을 확인했다.
- 전체 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, JavaScript 문법 검사와 `git diff --check`를 통과했다. 실제 마이크 대화와 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=bc2fc07
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=bc2fc07

## 2026-08-31 음성 청취 버튼 오조작 방지 배치

- 음성 청취 중 실제 다음 단계인 `말하기 완료`를 검은 테두리·노란 배경의 가장 큰 주 버튼으로 바꾸고, 안내문 바로 다음 위치에 배치했다.
- 기존에 검게 점멸하며 주 버튼처럼 보이던 `듣는 중 · 취소`는 움직임과 빛 효과를 없앤 작은 회색 `듣기 취소` 버튼으로 낮췄다. 버튼 순서는 안내 → 말하기 완료 → 듣기 취소 → 간격 → 장바구니다.
- 첫 대기 화면의 `직원에게 말하듯 메뉴판을 보면서 편하게 말씀해 주세요`는 오른쪽 정렬하고 빨간 화살표로 바로 옆 `음성 주문` 버튼을 가리키게 했다. 청취·추가 질문 중에는 화살표를 감춘다.
- 베트남어·중국어·영어의 취소 문구도 `청취 취소` 의미로 맞췄다. 설치형 태블릿 캐시는 `dabang-tablet-v35`, 음성 자산은 `20260831-v10`이다.
- 기능 커밋은 `f70bf27` (`Clarify voice listening controls`)이다. 1280×800 안전 미리보기에서 실제 표시 순서·색상·너비를 확인했고, 실제 마이크·POS 주문은 실행하지 않았다.
- 전체 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, JavaScript 문법 검사와 `git diff --check`를 통과했다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=f70bf27
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=f70bf27

## 2026-08-31 음성 답변 즉시 중단·버튼 최종 확인

- 손님이 AI의 질문을 눈으로 먼저 읽고 `답변 이어 말하기`를 누르면, 진행 중 응답을 취소하고 WebRTC 출력 음성 버퍼를 비운 뒤 재청취를 시작한다. 듣는 동안 원격 오디오도 음소거해 남은 답변이 이어 재생되지 않게 했다.
- 주문의 메뉴·옵션·수량이 모두 이해되면 AI가 전체 내용을 다시 읽으며 `네`라고 말하라고 요구하지 않는다. 곧바로 서버의 실제 메뉴 UUID·옵션 UUID·가격 검증을 거쳐 기존 주문 확인창을 연다.
- 최종 선택은 `이대로 주문하기`와 `다시 말하기` 두 버튼이다. `이대로 주문하기`만 기존 CUKCUK/POS 전송 함수를 실행하며, 검증 전 자동 전송은 없다. 베트남어·중국어·영어에도 같은 흐름과 문구를 적용했다.
- Realtime 함수 이름을 `prepare_order_review`로 바꾸고, 완성된 초안은 즉시 검토 화면으로 넘기며 애매하거나 필수 옵션이 빠진 경우에만 음성으로 한 가지씩 되묻게 했다.
- 설치형 태블릿 캐시는 `dabang-tablet-v34`, 음성 자산은 `20260831-v9`다. 기능 커밋은 `acaaee0` (`Stop voice playback and confirm orders with buttons`)이다.
- Cloudflare Worker 배포 버전은 `2a414c02-81c7-470c-8f4f-dd06a9d618ab`이며 `/health` 응답을 확인했다.
- 주문·태블릿 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, JavaScript 문법 검사와 `git diff --check`를 통과했다. 이번 검증에서는 실제 CUKCUK/POS 주문을 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=acaaee0
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=acaaee0

## 2026-08-31 GPT-Realtime-2.1 Mini 대화형 음성 주문 배포

- 음성 앞단을 단순 전사 세션에서 `gpt-realtime-2.1-mini` 대화 세션으로 교체했다. Worker 설정에도 `VOICE_REALTIME_MODEL=gpt-realtime-2.1-mini`와 최종 구조화 검증용 `VOICE_ORDER_MODEL=gpt-5.6-luna`를 명시적으로 고정했다.
- 손님이 처음 말한 뒤 AI가 같은 WebRTC 세션에서 음성으로 짧게 되묻고, 화면 상단에도 답변을 크게 표시한다. `답변 이어 말하기`를 누르면 새 세션을 만들지 않고 기존 주문 맥락을 유지한 채 마이크만 다시 켠다.
- AI는 공개 메뉴에 있는 메뉴명·옵션만 사용하고, 용량·맛·수량이 애매하면 관련 선택지만 한 번에 하나씩 질문한다. 주문이 완성되면 전체 주문을 요약하고 손님의 명시적인 확인을 받은 뒤에만 `finalize_order` 함수 호출을 할 수 있다.
- Realtime 모델의 함수 결과를 곧바로 POS에 보내지 않는다. 확정 요약은 기존 `gpt-5.6-luna` 구조화 출력과 서버의 메뉴 UUID·옵션 UUID·가격·수량 검증을 다시 통과해야 기존 장바구니 확인창에 들어간다. 이후 손님이 `맞아요 · 주문 전송`을 눌러야 기존 CUKCUK 경로가 실행된다.
- Realtime 모델의 음성 출력은 `marin`을 사용한다. 한 응답은 최대 두 문장으로 제한하고 메뉴 주문 이외의 대화를 하지 않도록 프롬프트를 제한했다. 한국어·베트남어·중국어·영어 선택값을 세션에 전달한다.
- 설치형 태블릿 캐시는 `dabang-tablet-v33`, 음성 자산은 `20260831-v8`이다. 기능 커밋은 `3c5963d` (`Upgrade voice ordering to Realtime 2.1 Mini`)다.
- Cloudflare Worker 배포 버전은 `e3ffdb38-5457-4471-b51a-c4d2a13278cd`다. `/health`는 `ok:true`, 새 언어 헤더를 포함한 CORS 사전 요청은 HTTP 204로 확인했다.
- Worker·태블릿 회귀 테스트 68개, 메뉴 이미지 감사 112개·누락 0, JavaScript 문법 검사와 `git diff --check`를 통과했다. 공개 안전 미리보기에서 v8 자산, 음성 버튼, 브라우저 오류 0을 확인했다.
- 마이크의 실제 매장 음성을 OpenAI로 보내는 현장 대화 시험은 매장 태블릿에서 진행한다. 안전 미리보기에서는 최종 주문 전송을 눌러도 POS로 가지 않으며, 이번 배포 검증 중 실제 CUKCUK/POS 주문은 제출하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=3c5963d
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=3c5963d

## 2026-08-31 음성 추가 질문 맥락 유지·상단 가독성 보정

- AI가 용량·맛처럼 빠진 옵션을 되물은 뒤 손님이 `640cc`처럼 짧게 답해도, 직전 주문 문장·AI 질문·이미 확정된 메뉴 초안을 함께 해석하도록 수정했다. 추가 질문은 최대 최근 4회만 짧게 전달하며 OpenAI 응답 저장은 계속 `store:false`다.
- 다음 발화는 새 주문이 아니라 직전 질문의 답변·수정·추가로 처리하고, 앞서 확정한 메뉴와 수량은 손님이 명시적으로 바꾸거나 취소하지 않는 한 유지한다.
- 실제 OpenAI 해석 API에 `사포로 생맥주 두 잔 주세요`의 후속 답변으로 `640cc`를 보낸 결과, 사포로 생맥주 UUID·640cc 실제 옵션 UUID·수량 2·추가 질문 0개로 정확히 확정됐다. POS 주문은 전송하지 않았다.
- 추가 질문은 일반 오류와 구분해 노란 고대비 AI 질문 카드, 16px 굵은 글씨, `답변 이어 말하기` 버튼으로 표시한다. 질문 중에는 준비 상태 문구를 숨기고 상단 높이와 질문 폭을 늘리며, 1040px 이하에서도 질문을 감추지 않는다.
- 한국어·베트남어·중국어·영어의 후속 답변 버튼 문구를 각각 제공하고 질문 영역에 `aria-live` 상태 안내를 추가했다.
- 공개 화면 검증에서 후속 해석이 기존 8초 제한을 근소하게 넘는 경우를 확인해 해석 제한을 12초로 조정했다. 음성 연결·듣기·처리·추가 질문 중에는 새 서비스워커가 설치돼도 주문 대화를 자동 새로고침하지 않고 완료 뒤 갱신한다.
- 직전 초안에 미확정 필수 옵션이 정확히 1개이고 손님의 짧은 답변이 공개 선택지 하나와 정확히 일치하면, 모델을 다시 호출하지 않고 서버가 그 실제 옵션 ID를 즉시 채운다. `640cc로 주세요` 회귀 테스트에서 사포로 생맥주 2잔과 640cc가 추가 모델 호출 없이 확정된다.
- 서비스워커 캐시는 `dabang-tablet-v31`, 음성 자산은 `20260831-v6`다.
- 기능 커밋: `7008a6d` (`Preserve voice clarification context`), `d8f6838` (`Keep voice follow-ups active through slow responses`), `572b795` (`Resolve exact voice option follow-ups`), `659f545` (`Keep the last resolved voice draft`)
- Cloudflare Worker 배포 버전: `d4ebfbb7-1bce-4a4d-ba9b-2069a13bbe81`
- 주문 Worker·태블릿 UI 전체 테스트 67개, 메뉴 이미지 감사 112개·누락 0, `git diff --check`를 통과했다.
- 공개 안전 미리보기에서 `사포로 생맥주 두 잔` → 용량 추가 질문 → `640cc` 한 번 답변 뒤 장바구니에 사포로 생맥주 2잔, 640cc, 합계 330,000동이 즉시 열린 것을 확인했다. 실제 POS 주문은 전송하지 않았다.
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=659f545
- 추가 질문 뒤 `답변 이어 말하기`를 눌러 마이크를 연결하고 듣는 동안에도 노란 AI 질문 카드를 그대로 유지한다. 손님은 질문과 선택지를 계속 보면서 답할 수 있고, 연결·듣기 상태는 버튼과 완료 버튼에서 확인한다. 서비스워커 캐시는 `dabang-tablet-v32`, 음성 자산은 `20260831-v7`이다.
- 질문 유지 커밋은 `d96b191` (`Keep voice clarification visible while listening`)이다. 공개 안전 미리보기에서 버튼이 `답변 이어 말하기`에서 `듣는 중 · 취소`로 바뀐 뒤에도 질문 문구·노란 카드·96px 상단 높이가 동일하게 유지되고 `음성 주문 보내기`가 표시되는 것을 확인했다.
- 질문 유지 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=d96b191

## 2026-08-30 CUKCUK 실제 테이블 QR 경로 기본 적용 완료

- 일반 POS 주문과 배달 주문은 주방 영수증이 정상 출력되지만, 기존 태블릿 주문은 OpenPlatform `orders/create`로 테이블에 직접 등록되어 주방 전송 이벤트가 발생하지 않는 현장을 확인했다. 현재 프린터 이름·드라이버·매장 출력 설정 문제로 보지 않는다.
- CUKCUK가 실제 테이블 QR에서 사용하는 순서를 읽기 전용으로 확인했다: `GetOrderByTableID` → 메뉴 상세 조회 → `self-order/update-cart` → `self-order/confirm-order`.
- 먼저 URL에 `transport=cukcuk-self-order`가 있을 때만 위 실제 QR 경로를 쓰도록 시험 기능을 추가했다. 현장 시험에서 POS 기기와 관리자 태블릿 모두 주문 알림을 정상 수신했다.
- 일반 메뉴와 돈까스 플레이트 옵션 메뉴를 대상으로 실서버 테이블·메뉴 조회 드라이런을 통과했다. 드라이런에서는 마지막 장바구니 전송·주문 확정 호출을 가짜 응답으로 차단해 실제 주문을 만들지 않았다.
- 현장 수신 성공 후 기존 매장 QR의 기본 전송 방식을 CUKCUK 실제 테이블 QR 경로로 변경했다. 별도 시험 파라미터가 없어도 `source=store-qr` 주소는 새 경로를 쓴다. 이전 OpenPlatform 직접등록 경로는 비상 복구용 `transport=graph` 파라미터로만 남겼다.
- 주방 영수증은 CUKCUK 관리자 확인 뒤 출력되는 매장의 기존 운용 흐름이며 사용자가 중복 재검증을 생략했다. 앱 쪽 검증 완료 기준은 POS 기기와 관리자 태블릿의 정상 주문 알림 수신이다.
- 전체 테스트 54개와 `git diff --check`를 통과했다. 서비스워커 캐시는 `dabang-tablet-v25`다.
- 시험 기능 커밋: `4aeedb0` (`Add native CUKCUK self-order test route`), 기본 적용 커밋: `a512eb5` (`Make CUKCUK self-order the live default`).
- 최종 매장 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr
- 최종 매장 QR: https://kimsuhoe01-creator.github.io/dabang/docs/assets/dabang-live-order-qr.png

> 최신 상태는 위 `2026-08-30 CUKCUK 실제 테이블 QR 경로 기본 적용 완료`다. 아래의 같은 날 보정·진행 상태와 2026-08-29 내용은 당시 기록으로 보존한다.

## 2026-08-30 옵션 주문·사포로 수량·주방 출력 확인

- 옵션 메뉴가 주문 전에 HTTP 400으로 거절되던 직접 원인을 수정했다. CUKCUK 동기화가 만드는 정상 옵션 템플릿 ID `cukcuk-detail:<UUID>:0`의 콜론을 주문 Worker가 잘못 금지하고 있었다. 메뉴별 공개 템플릿 목록과의 정확한 일치 검증은 그대로 유지한다.
- 돈까스 플레이트, 윙봉 떠까, 반반 윙봉, 튀김, 사리 추가, 사포로 생맥주처럼 CUKCUK 옵션을 쓰는 메뉴가 수정 대상이다. 공개 카탈로그의 실제 옵션 ID를 기준으로 검증하는 회귀 테스트를 추가했다.
- 사포로 생맥주 `A02`는 330cc·640cc·3300cc 각각에 독립적인 `− / 수량 / ＋` 선택을 제공한다. 한 용량 이상을 골라야 담을 수 있고, 용량별 수량은 별도 주문줄로 POS에 전달된다. 같은 용량을 다시 담으면 기존 줄에 합쳐지며 용량별 최대 수량은 99개다.
- 사용자 현장 관찰처럼 옵션 없는 메뉴는 POS에 등록될 수 있으나 주방 영수증은 별도 CUKCUK 단계다. 테이블 QR 주문은 직원이 POS의 온라인/테이블 주문에서 `Xác nhận`한 뒤 `Gửi bếp/bar`해야 주방·바로 전송된다. CUKCUK 공식 안내상 이 확인 단계의 자동 처리는 지원되지 않는다.
- `Xác nhận` 후에도 출력되지 않으면 `Danh mục → Bếp/Bar → Chọn món` 또는 메뉴의 `Chế biến tại`에서 주방 배정을 확인한다. 이어 출력 담당 POS 한 대의 `☰ → Thiết lập → Máy in và mẫu in → Bếp/Bar`를 확인한다.
- 진단 기록을 켠 매장 POS에서는 `Lịch sử gửi bếp/bar`의 `Chưa gửi`와 `Đã gửi`를 확인한다. `Chưa gửi`면 주문은 생성됐지만 주방 전송 전이고, `Đã gửi`인데 종이가 안 나오면 POS·프린터 연결 또는 출력 담당 설정 문제다.
- 주문 완료 문구도 POS 등록과 직원의 CUKCUK 확인·주방 전송을 구분하도록 한국어·베트남어·중국어·영어로 수정했다. 앱이 주방 자동 출력까지 완료했다고 오해할 문구는 제거했다.
- 기능 커밋: `b7b8175` (`Fix option orders and add Sapporo quantity controls`), 자동 CUKCUK 동기화 커밋: `d9947bf` (`Update CUKCUK published data`). 동기화 실행 `33317701834`가 성공했다.
- 주문 Worker 배포 버전: `f2699970-4942-4c65-98b4-44f59ba729c5`; `/health`는 `ok:true`로 응답했다.
- 전체 회귀 테스트 52개, 메뉴 이미지 감사, JavaScript·JSON 검사, `git diff --check`가 모두 통과했다. 메뉴 112, 이미지 매핑 133, 이미지 파일 161, 누락·고아 0이다.
- 공개 1280×800 안전 미리보기에서 사포로 330cc 2개와 640cc 1개의 합계 319,000동, 용량별 장바구니 두 줄, 돈까스 플레이트 필수 옵션, 브라우저 오류 0을 확인했다. Codex는 실제 주문을 제출하지 않았다.
- 현장 확인은 새 장바구니 한 건만 전송한다. POS에 주문이 보이면 다시 보내지 말고 해당 주문을 `Xác nhận`한 뒤 주방·바로 보낸다. 그래도 출력이 없으면 테이블 번호·전송 시각과 `Chưa gửi/Đã gửi` 상태를 기록한다.
- 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=d9947bf
- 매장 실주문 QR: https://kimsuhoe01-creator.github.io/dabang/docs/assets/dabang-live-order-qr.png
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=d9947bf

## 2026-08-30 실주문 400·전송중 안전 수정

- 현장 테스트 장바구니가 `전송 중…`에서 멈춘 시각의 Cloudflare 실시간 기록을 확인했다. 네 번의 POST가 모두 0.2초 안에 HTTP 400으로 끝났으므로 CUKCUK/POS가 느린 현상이 아니라 주문 Worker의 사전 검증 거절이었다.
- 같은 시각 CUKCUK 오늘 주문을 읽기 전용으로 대조했으며 화면 합계 `2,279,200 VND` 주문은 0건이었다. 실패한 테스트 주문과 중복 주문은 POS에 생성되지 않았다.
- 원인은 실주문 화면도 브라우저의 과거 편집용 `dabangTabletPreview` 데이터를 읽어 최신 공개 메뉴와 다른 옵션을 보낼 수 있었고, 화면은 서버의 구체적인 거절을 표시하지 못하던 구조였다.
- 실주문 모드는 이제 로컬 편집 초안을 완전히 무시하고 공개 카탈로그를 불러오기 전에는 담기·전송을 허용하지 않는다. 카탈로그 revision이 바뀌면 주문 서버가 POS 호출 전에 명확히 거절한다.
- 주문 화면은 동기 예외를 포함해 항상 `전송 중…`을 종료한다. 20초 안에 결과가 없으면 재전송을 막고 `POS 확인 필요`를 표시하며, 확실한 4xx 거절은 `POS로 전송되지 않음`과 새로고침·재선택 안내를 표시한다.
- 각 장바구니에 안정적인 `clientOrderId`를 붙이고 Durable Object에 처리 중·완료·결과 불명 상태를 기록한다. 같은 주문 ID는 CUKCUK에 두 번 보내지 않으며, 다른 장바구니가 같은 ID를 재사용하면 차단한다.
- 주문 Worker 배포 버전: `d2004d71-1aca-42cd-a3cc-2fdaf92790be`; `/health`는 `ok:true`로 응답했다.
- 태블릿·Worker 기능 커밋: `edf5ff3` (`Harden live order submission and recovery`), 서비스워커 캐시 `dabang-tablet-v22`.
- 전체 회귀 테스트 49개와 메뉴 이미지 감사가 통과했다. 메뉴 112, 매핑 133, 이미지 파일 161, 누락·고아 0이다.
- 공개 안전 미리보기에서 메뉴 카드 112개·카테고리 13개·브라우저 오류 0을 확인했고, 실주문 주소에서는 미리보기 배지가 숨겨진 것을 확인했다. Codex는 실제 주문 버튼을 누르지 않았다.
- 현장 확인 대기: 태블릿을 완전히 새로고침한 뒤 가장 저렴한 메뉴 1개를 한 번만 전송하고 POS·주방 수신을 확인한다. 결과가 불명확하면 다시 누르지 말고 테이블 번호와 시각을 기록한다.
- 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr&deploy=edf5ff3
- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=edf5ff3

## 2026-08-30 미리보기·실주문 링크 분리

- `preview=1` 주소는 주문 성공 화면만 모의 표시하고 주문 Worker를 호출하지 않는다. 따라서 POS·주방·CUKCUK에는 주문이 생성되지 않는다.
- 매장 실주문 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?deploy=3fc1ab1
- 매장 실주문 QR: https://kimsuhoe01-creator.github.io/dabang/docs/assets/dabang-live-order-qr.png
- QR에 저장된 주소는 `https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?source=store-qr`이며 `preview=1`이 없어 실제 주문 모드다.
- 안전 미리보기 주소: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=3fc1ab1
- 혼동 방지를 위해 미리보기에서는 상단에 `미리보기 · POS 전송 안 됨` 배지를 항상 표시하고, 장바구니 버튼·안내문·완료창에도 POS와 주방으로 전송되지 않는다고 한국어·베트남어·중국어·영어로 명확히 표시한다.
- 실제 주문 주소에는 경고 배지가 없고 기존처럼 `주문 전송` 버튼과 실제 전송 안내만 나온다.
- 주문 Worker `/health`는 `ok:true`로 응답했다. 이는 Worker 생존 확인이며 실제 POS 수신까지 보증하지 않으므로, 실주문 링크로 현장 주문 1건을 넣은 뒤 POS·주방 출력을 확인해야 한다.
- 서비스워커 캐시는 `dabang-tablet-v21`로 갱신했다.
- 전체 회귀 테스트 42개와 메뉴 이미지 감사가 통과했다. 로컬 브라우저에서 미리보기 완료까지 확인했으며, 실주문 화면에서는 장바구니까지만 확인하고 주문 전송 버튼은 누르지 않았다.
- 기능 커밋: `3fc1ab1` (`Make preview orders unmistakably non-live`)

## 2026-08-30 메뉴 카드 두 줄 압축 배치

- 매장 태블릿 1280×800 화면에서 메뉴 카드가 3열 정사각형으로 너무 크게 표시되던 레이아웃을 4열×2행 중심의 압축 배치로 바꿨다.
- 사진은 정사각형 대신 3:2 비율로 표시하고 카드·정보 영역·가격·담기 버튼의 세로 여백을 줄였다. 원본 메뉴 이미지 파일과 CUKCUK 데이터는 변경하지 않았다.
- 부제목이 없는 메뉴에 높이 58px의 빈 설명 요소를 만들던 동작을 제거했다. 실제 부제목은 최대 두 줄로 표시하고, 가격과 담기 버튼이 메뉴명에서 불필요하게 멀어지지 않도록 조정했다.
- 품절 덮개도 사진과 같은 3:2 비율로 바꿔 정보 영역을 침범하지 않도록 했다.
- 설치형 태블릿이 이전 CSS를 재사용하지 않도록 서비스워커 캐시를 `dabang-tablet-v20`으로 갱신했다.
- 1280×800 로컬 안전 미리보기에서 하이볼·신메뉴·주류를 확인했다. 설명이 긴 신메뉴 첫 8개도 두 행 모두 화면 안에 들어왔고, 두 번째 행의 가장 긴 카드는 화면 아래 63px를 남기고 끝났다.
- 전체 회귀 테스트 41개와 메뉴 이미지 감사(메뉴 112, 매핑 133, 파일 161, 누락·고아 0)가 통과했다. 브라우저 오류 0, 장바구니 0개이며 실제 주문·결제는 제출하지 않았다.
- 기능 커밋: `f729610` (`Compact tablet menu cards for two-row view`)
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=f729610

## 2026-08-30 투명 로고·베트남어 직원 화면

- 첫 테이블 선택 화면 왼쪽 상단에 검은 사각형이 없는 `#DA BANG CHICKEN` 투명 로고를 넣고, 그 아래에 `TABLE / ORDER`가 세로로 이어지도록 배치했다. 메뉴 카테고리 레일도 같은 투명 로고를 사용한다.
- 생성 도구가 원래 로고의 글자와 색을 바꾸는 결과를 내어 사용하지 않았다. 코드에 이미 보존돼 있던 검증된 투명 원본을 `assets/brand/dabang-logo-transparent.png`로 추출해 글자·수탉 심벌·색상을 그대로 유지했다.
- 직원 전용 동선을 베트남어로 고정했다: 테이블 선택 안내, 테이블 변경·재선택, 현재 테이블, 주문 준비 상태, 테이블 수·배달 구역명, CUKCUK 로딩·오류·재시도, 앱 설치·업데이트 안내와 재선택 확인창.
- 고객용 `언어를 선택해 주세요` 제목, 다국어 설명, 한국어·베트남어·중국어·영어 선택지는 요청대로 유지했다. 고객이 한국어를 골라도 직원 전용 상단 조작 문구는 베트남어로 유지된다.
- 설치형 태블릿이 이전 앱 셸을 재사용하지 않도록 서비스워커 캐시를 `dabang-tablet-v19`로 갱신했다.
- 직원 UI와 실제 PNG 알파 채널을 검사하는 회귀 테스트 2개를 추가했고 전체 40개 테스트가 모두 통과했다. 메뉴 이미지 감사도 메뉴 112, 매핑 133, 파일 161, 누락·고아 0으로 통과했다.
- 로컬 1280×800 안전 미리보기에서 테이블 선택 → 언어 선택 → 한국어 메뉴 진입을 확인했다. 브라우저 오류 0, 장바구니 0개이며 실제 주문·결제는 제출하지 않았다.
- 기능 커밋: `d6aaed2` (`Polish tablet staff setup and branding`)
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=d6aaed2

## 2026-08-30 선양 오크 실제 제품 사진 교체

- 사용자가 제공한 선양 오크 병 사진을 메뉴 UUID `5e6c1f83-2f15-432a-b497-6d4747393196`에 반영했다. 일반 선양 모델 사진과 더 이상 중복되지 않는다.
- 제품과 `Oak` 라벨을 바꾸거나 생성하지 않고 원본 픽셀을 중앙 정사각형으로 크롭해 1280×1280 JPG로 만들었다. 원본은 Git에서 제외되는 `work/original-menu-images-20260830/`에 보존했다.
- 설치형 태블릿의 이전 사진 캐시를 피하도록 이미지 리비전을 `20260830-sunyang-oak-photo-v9`, 서비스워커 캐시를 `dabang-tablet-v18`로 갱신했다.
- 이미지 감사는 메뉴 112, 매핑 133, 파일 161, 누락·고아 0으로 통과했고 회귀 테스트 38개도 모두 통과했다.
- 로컬 1280×800 안전 미리보기에서 병 전체와 `선양 / Oak` 라벨이 카드 안에 보이는 것을 확인했다. 브라우저 오류 0, 장바구니 0개이며 실제 주문은 제출하지 않았다.
- 이미지 배포 커밋: `3306a01` (`Replace Sunyang Oak menu photo`)
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=3306a01

## 2026-08-30 승인 메뉴 사진 6종·조미오징어 촬영 대기

- 사용자 검토에서 승인된 사진을 반마리치킨, 윙봉 반마리, 후라이드 치킨, 반반 윙봉, 로제 짭코바, 폴드 치킨 퀘사디아에 반영했다.
- 조미 오징어에는 생성 후보를 쓰지 않고 `이미지 준비 중 / Đang chuẩn bị hình ảnh / 图片准备中 / Photo coming soon` 안내 이미지를 넣었다. 메뉴의 판매상태·가격·CUKCUK 원본은 바꾸지 않았고, 실제 사진을 받으면 같은 UUID의 JPG만 교체하면 된다.
- 설치형 태블릿이 이전 사진을 재사용하지 않도록 이미지 리비전을 `20260830-approved-menu-photos-v8`, 서비스워커 캐시를 `dabang-tablet-v17`로 갱신했다.
- 이미지 감사 결과 메뉴 112, 매핑 133, 이미지 파일 161이며 누락 매핑·누락 파일·고아 파일은 모두 0이다.
- 주문·옵션·레이아웃 회귀 테스트 38개가 모두 통과했고 JavaScript 구문 검사와 `git diff --check`도 통과했다.
- 로컬 1280×800 안전 미리보기에서 변경 카드 7개를 직접 확인했다. 브라우저 오류 0, 장바구니 0개였으며 실제 주문·결제는 제출하지 않았다.
- 이미지 배포 커밋: `996c57e` (`Apply approved menu photo replacements`)
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=996c57e
- 남은 현장 확인: 사용자가 조미 오징어 실제 사진을 전달하면 카드용 크롭을 검토하고 현재 안내 이미지를 교체한다.

## 2026-08-30 소주 사진 머리 안전 보정

- 처음처럼은 기존 배포 JPG 자체에서 모델 머리가 잘려 있어, 머리 전체가 있는 같은 광고 원본으로 다시 제작했다. 정수리 위에 안전 여백을 두고 모델을 아래쪽에 배치했다.
- 선양 소주는 모델 머리, `SUNYANG SOJU` 상표, 병이 모두 보이는 세로 원본을 정사각형 카드 안에 축소·하단 배치했다.
- 기존 선양 오크 사진은 일반 선양과 동일한 파일이었으므로 같은 머리 안전 보정본을 적용했다. 별도 선양 오크 원본 사진은 아직 확보되지 않았다.
- 인물 얼굴이나 제품 라벨을 생성·재해석하지 않고 원본 광고 픽셀을 사용했다.
- 설치형 태블릿이 이전 JPG를 재사용하지 않도록 이미지 리비전을 `20260830-soju-head-safe-v7`, 서비스워커를 `dabang-tablet-v16`으로 갱신했다.
- 배포 커밋: `44b1b03` (`Fix soju model head crops`)
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=44b1b03
- 공개 1280×800 화면에서 처음처럼·선양·선양 오크의 머리와 상표가 잘리지 않는 것을 육안 확인했다. 세 파일 모두 1280×1280, 이미지 로딩 오류 0이다.
- 메뉴 112, 이미지 매핑 133, 이미지 파일 161, 누락·고아 0이며 주문 보호 테스트 38개가 모두 통과했다.
- 장바구니 0개를 유지했고 실제 주문·결제는 제출하지 않았다.

## 2026-08-30 추가 보정 상태

- 로컬 공용 기준 경로: `F:\Codex 공동작업\매장운영총괄`
- 이번 작업 트리: `F:\Codex 공동작업\매장운영총괄\work\dabang-visual-option-fix`
- 상태: **메뉴 사진 14개 추가 보정·복원, 반반피자 5개 옵션 수정, 사포로 1+1 안내를 `main`에 배포하고 공개 화면 확인 완료**
- 폐기된 이전 동기화 경로는 작업·인계 경로로 사용하거나 다시 만들지 않는다.

### 메뉴 사진 14개 추가 보정·복원

사용자가 지적한 카드 안 음식 크기와 중심 배치를 맞추고, 원본 복원을 요청한 메뉴는 생성 이미지 대신 검증된 이전 원본으로 되돌렸다.

- 크기·중앙 배치·배경 보정: 윙봉 떠까, 치피 세트 M, 치피 세트 L, 고추마늘간장 치킨, 후라이드 치킨
- 날개치킨 통일 보정: 간장 윙봉, 허니 윙봉, 레드 윙봉
- 인물·브랜드가 덜 잘리도록 여백 보정: 처음처럼, 선양 소주, 선양 오크 소주
- 이전 원본으로 정확히 복원: 마라 감자 웨지, 펩시 제로, 치즈 오븐 스파게티

음식·제품·인물 자체는 기존 원본 픽셀을 우선 사용했다. FLUX는 음식이 없는 빈 상판 배경 1장에만 사용했으며, `F:\Codex 공동작업\매장운영총괄\bfl.env`의 `BFL_API_KEY`를 실행 중에만 읽었다. 키 값은 메시지·로그·코드·Git에 출력하거나 저장하지 않았다.

### 반반피자 옵션·사포로 1+1

- 태블릿은 반반피자 `SPACE111`~`SPACE115`에서 공통 피자 맛 9개 중 **정확히 2개**를 골라야 장바구니 버튼이 활성화되도록 고정했다.
- CUKCUK 관리자에서도 위 5개 메뉴를 각각 저장한 뒤 다시 열어 `9개 선택지 / 최대 2개 / 필수`를 확인했다. CUKCUK의 필수 설정은 최소 1개를 뜻하므로, 정확히 2개 강제는 태블릿 쪽 검증이 보완한다.
- 사포로 1+1에는 한국어·베트남어·중국어·영어로 매일 18:00까지 진행하는 해피아워 안내를 추가했고, 태블릿에서는 경고색 부제목으로 표시한다.
- CUKCUK의 다른 반반·세트·토핑 옵션도 읽기 전용으로 폭넓게 점검했지만, 이번에는 반반피자 5개 외에 일괄 규칙 변경을 하지 않았다. 나머지는 품목별 의도를 사용자에게 다시 확인한 뒤 별도 반영한다.

### 이번 추가 보정 검증

- 메뉴 112, 이미지 매핑 133, 이미지 파일 161
- 이미지 매핑 누락 0, 파일 누락 0, 고아 이미지 0
- 옵션·레이아웃·주문 보호 테스트 38개 통과, 실패 0
- JavaScript 구문 검사와 `git diff --check` 통과
- 기능 배포 커밋: `4e8e679` (`Refine menu imagery and half-pizza options`)
- 배포 직후 자동 CUKCUK 동기화 커밋: `530ecee` (`Update CUKCUK published data`)
- 공개 태블릿: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=530ecee
- 공개 화면에서 이미지 리비전 `20260830-visual-option-fix-v6`, 사포로 해피아워 문구, 반반피자 0·1개 담기 비활성 및 2개 활성, 장바구니 0개를 확인했다.
- 주문 워커 상태: `{"ok":true,"service":"dabang-cukcuk-order-api"}`
- 실제 주문·결제는 제출하지 않았고, 주방 물리 영수증 출력도 시험하지 않았다.

처음처럼 사진은 원본 자체에서 머리 위쪽이 이미 일부 잘려 있어 새 얼굴이나 머리카락을 생성하지 않았다. 카드 크롭으로 더 잘리지 않도록 배치만 보정했으며, 완전한 전신·머리 사진이 필요하면 새 원본을 받아 교체해야 한다.

## 2026-08-30 진행 상태

- 작업 기준 `main`: `7f8609a` (`Update CUKCUK published data`)
- 작업 브랜치: `tablet-menu-content-options-20260830`
- 사진·캐시 배포 커밋: `da9be9e` (`Refresh tablet menu photos and offline cache`)
- 상태: **CUKCUK 옵션·앱 옵션·전체 사진 보강을 `main`에 배포 완료**

### 돈까스 플레이트·튀김 옵션 완료

`CUKCUK 수정` 작업에서 관리자 저장 후 다시 열어 규칙을 확인했고, 공개 동기화도 실제 Addition ID를 받아 완료했다.

- HCX 돈까스 플레이트: `안 매운맛`, `매운맛 반 + 안 매운맛 반` 중 정확히 1개 필수
- T10 튀김: 기존 10종 중 최소 1개·최대 10개 필수
- 사리 추가: 기존 6종 중 최소 1개·최대 5개 필수
- S08 윙봉 떠까: 7가지 맛 중 정확히 4개 필수
- W01 반반 윙봉: 7가지 맛 중 정확히 2개 필수
- KX01 반반치킨: 뼈/순살 1개와 맛 2개 필수
- T06 다방 떡볶이: 매운맛 1개 필수, 토핑 최대 3개
- A02 사포로 생맥주: 330cc·640cc·3300cc 중 최소 1개·최대 3개
- 단품 `디진다 돈까스`는 사용자의 최신 지시에 따라 변경하지 않았다.

로컬 안전 미리보기에서 돈까스 플레이트와 튀김 모두 메뉴를 누르면 옵션 창으로 들어가고, 필수 선택 전에는 `장바구니 담기`가 비활성화되는 것을 다시 확인했다. 실제 주문·결제·주방 영수증 출력은 수행하지 않았다.

### 메뉴 사진 36개 보강

세트·다방치킨·날개치킨·분식·신메뉴·안주·건어물·음료·피자를 전수 재검토해 36개 파일을 교체하거나 새 JPEG로 연결했다.

- 세트 8개: 치킨/통닭/윙봉 떡볶이 세트, 순살/윙봉 떠까, 치피 M/L, 국물닭발 세트
- 치킨·윙봉 13개: 후라이드·양념·매운양념·파닭·고추마늘간장·스리라차·짭코바·반반치킨, 간장/허니/레드/반반 윙봉, 스노윙
- 분식·신메뉴 8개: 라볶이·로제 떡볶이·쫄면·화덕통닭·유린기·치밥 키트·아이스크림 110ml·마라 감자 웨지
- 기타 7개: 버터 먹태구이·어묵탕·치즈 오븐 스파게티·나랑드 제로·코카콜라 390ml·펩시 제로 390ml·망고 에이드

음식 본체·조각 수·소스·제품 라벨을 바꾸는 생성형 후보는 폐기했다. 펩시 제로는 잘못된 500ml 사진을 제거하고 `Không calo`, `Chai 390ML`이 실제로 표시된 베트남 390ml 제품 사진으로 교체했다. 원본은 Git에 넣지 않는 `work/original-menu-images-20260830`에 보존했다.

정확한 매장 사진이 없어 임의 교체하지 않은 핵심 항목:

- 반마리치킨, 윙봉 반마리, 로제 짭코바, 마니치, 불쫄면
- 무뼈닭발 세트, 한신포차 세트
- 참이슬 프레시, 선양 소주, 선양 오크 소주
- 조미 오징어, 촉촉 반건조 오징어, 클래식 쥐포

사진·작업자료 기준 루트: `F:\Codex 공동작업\매장운영총괄`
과거 사진 투입 경로는 폐기됐으므로 사용하거나 다시 만들지 않는다.

### 캐시·화면 안전

- 서비스워커: `dabang-tablet-v14`
- 이미지 레지스트리: `assets/menu-images.js?v=20260830-content-v5`
- 이미지 URL: `asset=20260830-full-refresh-v5`와 카탈로그 revision을 별도 쿼리로 결합

같은 UUID 파일을 교체해도 설치형 태블릿이 예전 사진을 먼저 재사용하지 않도록 이미지 자체 주소까지 갱신했다.

### 챌린지 제한시간

정확한 제한시간의 근거를 찾지 못했으므로 숫자는 넣지 않았다. `디진다 돈까스 챌린지`에는 `제한시간 안에 다 먹으면 무료!`까지만 유지한다. 돈까스 자료의 5~6분은 튀김 조리시간이므로 챌린지 제한시간으로 사용하지 않는다.

### 최신 검증

- 메뉴 112, 이미지 매핑 133, 이미지 파일 161
- 이미지 누락 0, 고아 0
- 옵션·레이아웃·주문 보호 테스트 37개 통과, 실패 0
- 돈까스 플레이트 2개 중 정확히 1개, 튀김 10개 중 1~10개 선택 창 확인
- 장바구니 0개 유지, 실제 주문 제출 0건

### 공개 링크

- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=da9be9e
- 관리자 화면: https://kimsuhoe01-creator.github.io/dabang/admin-v2.html?deploy=da9be9e
- GitHub 저장소: https://github.com/kimsuhoe01-creator/dabang
- CUKCUK 동기화: https://github.com/kimsuhoe01-creator/dabang/actions/workflows/cukcuk-sync.yml
- 주문 워커 상태: https://dabang-cukcuk-order-api.kimsuhoe01.workers.dev/health

물리 영수증의 줄바꿈과 한글·베트남어 출력은 사용자 현장 승인 후 매장 시험 주문 1건으로 별도 확인해야 한다.

기준일: 2026-08-29

앱 변경 기준 커밋: `5fb276d` (`Polish tablet menu layout and images`)

카탈로그 기준: `cukcuk-table-qr-2026-08-29-977c992bdbcc-menu-polish-v2`

## 현재 완료 상태

- 태블릿 앱은 카테고리 14개, 메뉴 112개다. 고객에게 보이는 순서는 `하이볼 → 신메뉴 → 세트 → 반마리 치킨 → 다방치킨 → 통닭 → 날개치킨 → 다방분식 → 스페이스 피자 → 안주 → 건어물 → 음료 → 주류`다.
- `요일별 할인`은 데이터에는 남아 있지만 현재 메뉴가 0개라 카테고리 레일에서 자동으로 감춰진다. 추천 메뉴도 기본 숨김이다.
- 신메뉴는 돈까스 3종, 콤보·치킨, 닭발·분식, 아이스크림 순으로 다시 정리했다.
- `반마리 치킨` 앱 카테고리를 만들고 반마리 메뉴 5개를 모았다.
- `건어물` 앱 카테고리를 만들고 건어물 메뉴 6개를 모았다.
- 다방치킨 이름은 `후라이드 치킨`, `양념 치킨`, `매운 양념 치킨`, `고추마늘간장 치킨`, `스리라차 어니언 치킨`으로 고정했다. `파닭`은 유지했다.
- 잘못 표시되던 빙수 품목은 `수박 | Dưa hấu | 西瓜 | Watermelon`으로 고정했다.
- 메뉴명은 20px 굵은 검정, 가격은 16px 굵은 빨강으로 위계를 분리했다.
- 가로·세로 사진은 흐린 확장 배경과 여백 축소로 카드가 덜 비어 보이게 했다.
- 동일 UUID 사진을 교체해도 예전 캐시가 먼저 보이지 않도록 카탈로그 revision 쿼리와 서비스워커 캐시 v8을 적용했다.
- 옵션 선택지는 앱에서 추가금 0원 선택지를 모두 먼저, 유료 선택지를 그 뒤에 표시한다. 치피 SET (L) 미리보기에서 무료 5개 뒤 유료 4개 순서를 확인했다.
- 테이블 선택 화면은 테이블 이름 기준 `A → B → C → D → Z(PC) → 배달` 순이며 각 구역 안에서는 1번부터 자연 숫자순이다.
- 최신 자동 동기화 커밋 `b7d96e8`의 메뉴 동기화 시각과 실시간 테이블 사용 상태를 보존한 위에 앱 변경을 반영했다.
- 활성 메뉴 112개 모두 사진이 연결돼 있다. 사진 레지스트리와 파일은 133개이며, 현재 미노출 메뉴의 보관 사진 21개는 삭제하지 않았다.
- 주문 워커와 레이아웃·QR·옵션 순서 테스트는 총 23개 통과, 실패 0이다.

## CUKCUK 관리자 반영 상태

- 마지막으로 확인된 CUKCUK 테이블 QR 원본은 12개 카테고리, 112개 메뉴다.
- 앱의 `반마리 치킨`과 `건어물`은 현재 앱용 분리 카테고리다. CUKCUK 관리자에도 같은 카테고리를 만들고 메뉴를 이동해야 14개 구조가 완전히 같아진다.
- 기존 Codex 작업 `CUKCUK 수정`에 반마리·건어물 카테고리 생성, 하이볼 최상단, 신메뉴 정렬, 치킨 메뉴명 변경, 피자 옵션 무료 우선 정렬을 전달했다.
- CUKCUK 전용 Chrome은 창은 열려 있으나 제어 탭을 찾지 못했고, 인앱 브라우저는 로그인 세션이 없어 관리자 저장을 하지 못했다.
- 따라서 CUKCUK 관리자 실제 변경은 현재 0건이며 반영 대기다. 가격·판매상태·이미지·실제 주문은 건드리지 않았다.

CUKCUK 관리자가 열리면 앱과 같은 14개 구조로 저장하고, 테이블 QR에서 메뉴명·카테고리·옵션 순서를 다시 읽어 확인해야 한다.

## 태블릿 앱 카테고리 순서

1. 하이볼 — 8개
2. 신메뉴 — 15개
3. 요일별 할인 — 0개, 앱 레일에서 숨김
4. 세트 — 10개
5. 반마리 치킨 — 5개
6. 다방치킨 — 10개
7. 통닭 — 1개
8. 날개치킨 — 5개
9. 다방분식 — 12개
10. 스페이스 피자 — 8개
11. 안주 — 7개
12. 건어물 — 6개
13. 음료 — 7개
14. 주류 — 18개

현재 CUKCUK QR에서 품절로 확인된 메뉴는 다음 2개다.

- 딥치즈 & 나초칩 — 코드 `(M04) nacho cham phomai`
- 쥬시큘 — 코드 `CC`

## 이번 묶음에서 교체한 메뉴 사진 15개

Codex 내장 이미지 생성 기능으로 메뉴 카드용 1:1 사진을 만들거나 보정하고 육안 검수했다.

- 디진다 돈까스
- 반마리치킨
- 후라이드 치킨
- 윙봉 반마리
- 반반 윙봉
- 수박
- 펩시 제로 1.5L
- 하노이 생맥주 1L
- 사포로 1+1 (640cc)
- 사포로 생맥주
- 사포로 블랙 생맥주
- 코로나 병맥주
- 코로나 5병 세트
- 타이거 병맥주
- 사이공 캔맥주

최종 파일은 모두 `assets/menu/<CUKCUK UUID>.<확장자>`에 반영돼 있다. 반마리치킨과 후라이드 치킨은 너겟처럼 보이지 않도록 뼈 있는 조각 구성으로 다시 만들었고, 윙봉 반마리는 반반 윙봉과 카드 속 바구니 크기를 맞추되 수량이 적게 보이도록 보정했다.

## 공개 링크

- 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=44ec549
- 관리자 화면: https://kimsuhoe01-creator.github.io/dabang/admin-v2.html?deploy=44ec549
- 공개 메뉴 JSON: https://kimsuhoe01-creator.github.io/dabang/data/cukcuk-menu.json
- 공개 테이블 JSON: https://kimsuhoe01-creator.github.io/dabang/data/cukcuk-tables.json
- GitHub 저장소: https://github.com/kimsuhoe01-creator/dabang
- CUKCUK 동기화 실행 기록: https://github.com/kimsuhoe01-creator/dabang/actions/workflows/cukcuk-sync.yml
- 주문 워커 상태: https://dabang-cukcuk-order-api.kimsuhoe01.workers.dev/health

`preview=1`이 없는 주소에서는 실제 주문이 전송될 수 있다. 사용자 허가 없이 주문 제출 테스트를 하지 않는다. 화면 검토는 시크릿 창과 `?preview=1` 주소를 사용한다.

## 매장 노트북에서 이어서 작업

공용 작업자료와 프로젝트 인계는 `F:\Codex 공동작업\매장운영총괄`을 기준으로 한다. 이번 추가 보정 작업 트리는 `F:\Codex 공동작업\매장운영총괄\work\dabang-visual-option-fix`이며, 폐기된 이전 동기화 경로는 사용하지 않는다.

Git 기준 저장소는 `C:\Codex\repos\dabang`이다.

저장소가 이미 있으면 삭제하거나 다시 clone하지 않는다.

```powershell
cd C:\Codex\repos\dabang
git status
git fetch origin --prune
git switch main
git pull --ff-only origin main
```

저장소가 없을 때만 다음을 실행한다.

```powershell
git clone https://github.com/kimsuhoe01-creator/dabang.git C:\Codex\repos\dabang
cd C:\Codex\repos\dabang
```

매장 Codex에는 다음과 같이 말하면 된다.

> `C:\Codex\repos\dabang`에서 `docs\STORE_HANDOFF.md`와 `AGENTS.md`를 먼저 읽고, 현재 태블릿 앱 14개 카테고리·112개 메뉴 상태와 CUKCUK 관리자 반영 대기 항목을 안전 미리보기에서 점검해 줘. 실제 주문은 보내지 마.

## 검증 명령

저장소 루트:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\audit-menu-images.ps1
```

주문 워커 및 QR/테이블 레이아웃 테스트:

```powershell
C:\Users\Admin\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe --test .\cloudflare-order-worker\test\*.test.js
```

정상 기준:

- 메뉴 112
- 활성 메뉴 사진 누락 0
- 옵션 템플릿 누락 0
- 버거 메뉴 0
- 테스트 23개 통과
- 브라우저 메뉴 카드 112개, 이미지 112개, 깨진 이미지 0

## 구조 변경 시 주의

공식 CUKCUK OpenPlatform 메뉴·카테고리 API에는 테이블 QR 노출 여부와 수동 표시 순서가 없다. 가격·일반 판매상태·테이블 목록은 자동 갱신되지만, 고객 노출 구조와 순서는 `data/cukcuk-table-qr-layout.json`으로 고정한다.

- `optionOrdering`은 무료 선택지를 먼저 두는 검증된 옵션 순서를 보존한다.
- `menuNameOverrides`는 동기화가 치킨 이름과 수박 이름을 예전 원문으로 덮지 못하게 한다.
- 레이아웃 생성기는 위 두 설정을 보존하고, 카테고리 이름만 바뀌어도 revision이 바뀌게 한다.
- 현재 앱용 가상 카테고리는 CUKCUK 관리자 반영 후 새 캡처로 교체해야 한다.
- CUKCUK 테이블 QR이 바뀌면 원본 캡처를 Git에 포함되지 않는 `work/`에 두고 `scripts/build-table-qr-layout.mjs`로 재생성한 뒤 전체 테스트와 이미지 감사를 실행한다.
- 비밀키는 GitHub Secret/Cloudflare Secret에서만 사용한다. HTML, 문서, 로컬 인계 파일에 비밀값을 저장하지 않는다.

## 음성 주문 기능 작업 상태 (2026-08-31)

별도 기능 브랜치 `voice-order-preview-20260831`에서 손님용 음성 주문 초안을 구현했다. 아직 `main` 또는 실제 매장 주소에는 배포하지 않았다.

- 손님 흐름: `음성 주문` → 말하기 → `듣기 완료` → AI 주문 정리 → `맞아요 · 주문 전송` 또는 `다시 말하기`
- `맞아요 · 주문 전송`은 기존 장바구니 확인 창을 다시 열지 않고 기존 `submitOrder()`를 바로 호출한다.
- 말하는 동안 `gpt-live-transcribe`가 실시간 받아쓰기를 하고, 완료 뒤에는 `gpt-5.6-luna`가 메뉴 UUID·옵션 UUID와 연결한다.
- AI가 비슷한 메뉴를 임의로 고르거나 필수 옵션을 빠뜨리면 전송을 막고 재확인 질문을 표시한다.
- 최종 메뉴·옵션·가격은 Worker가 현재 공개 메뉴 JSON으로 다시 검증하므로 모델이 만든 임의 ID나 가격은 주문으로 넘어갈 수 없다.
- 실제 OpenAI 키는 코드·Git·문서에 넣지 않는다. 활성화할 때 Cloudflare Worker Secret `OPENAI_API_KEY`로만 설정한다.
- OpenAI 전용 키는 Cloudflare Worker Secret `OPENAI_API_KEY`로 등록했으며 코드·Git·로컬 파일에는 저장하지 않았다.
- 실제 활성화 전에는 OpenAI 프로젝트 예산 상한과 Cloudflare 요청 제한을 먼저 설정해 공개 주소의 비용 남용을 막는다.
- 손님 화면은 한국어·베트남어·중국어·영어를 지원하고, 네트워크 실패·8초 정리 시간 초과 문구도 각 언어로 표시한다.
- 미리보기 QA 주소는 로컬에서 `tablet-preview.html?preview=1&voiceMock=1`을 사용한다. 이 모드는 음성 대신 문장을 입력할 수 있으며 실제 POS 주문을 보내지 않는다.

실측 목표는 `듣기 완료` 후 보통 1~3초, 느린 경우 3~6초다. 정확한 시간은 키 연결 후 매장 태블릿 마이크·와이파이·배경 소음에서 한국어와 베트남어 주문을 각각 측정해 확정한다. 8초가 넘으면 화면이 계속 멈춰 있지 않고 다시 말하기 안내로 전환한다.

### 2026-08-31 후속 UI 보정

- 음성 주문은 메뉴를 가리는 별도 창을 쓰지 않고 상단 버튼에서 바로 듣기를 시작한다. 듣는 동안에도 메뉴를 계속 훑을 수 있고, 옆의 `음성 주문 보내기`를 누르면 짧은 처리 표시 뒤 기존 장바구니 확인 창으로 이어진다.
- 메뉴를 담으면 메뉴 사진이 상단 장바구니로 이동하는 애니메이션이 나오고 장바구니가 잠깐 커졌다 돌아와 최종 주문 위치를 안내한다. 동작 줄이기 설정이 켜진 기기에서는 애니메이션 없이 장바구니 강조만 한다.
- 장바구니의 각 메뉴 줄에는 수량 조절 아래 `비우기` 버튼이 있으며, 하단에는 `메뉴 더 담기`와 같은 폭의 `장바구니 비우기` 버튼이 있다. 전체 비우기는 오조작 방지를 위해 한 번 확인한다.
- 한국어·베트남어·중국어·영어 삭제 문구를 모두 제공한다.
- 오프라인 캐시는 `dabang-tablet-v29`, 음성 UI 자산은 `20260831-v4`로 갱신했다.
- 로컬 1280×800 안전 미리보기에서 메뉴 1개 담기, 행별 비우기 노출, 하단 3개 버튼 정렬, 대기 중 음성 전송 버튼 숨김을 확인했다. 실제 POS 주문은 보내지 않았다.
- 주문 워커·레이아웃·UI 테스트는 63개 전부 통과했다.
- Cloudflare Worker에 음성 API를 배포했다. 배포 버전은 `12467d1b-d647-4d10-8afe-dcad3e5f4e8c`이다.
- 실제 OpenAI Responses API로 `호세 쿠에르보 실버 데킬라 하이볼 한 잔`을 시험해 메뉴 UUID 1개, 수량 1개, 추가 질문 0개로 정확히 연결되는 것을 확인했다. 이 검증은 POS 주문을 전송하지 않았다.
- OpenAI 공식 문서에서 `gpt-live-transcribe`의 실시간 전사와 `gpt-5.6-luna`의 Responses API·구조화 출력 지원을 재확인했다.
- 프런트엔드는 커밋 `44ec549`까지 `main`과 GitHub Pages에 배포했으며 공개 안전 미리보기에서 음성 버튼의 실제 서버 연결 시작 상태를 확인했다. 자동화 브라우저에서는 마이크 입력 장치를 제공하지 못하므로 최종 음성 청취는 매장 태블릿에서 1회 확인해야 한다.

## 테이블 주문내역 D-6 현장 수정 (2026-08-31)

- 작업 컴퓨터: `DESKTOP-NQAD8O7`
- 현장 POS에서 D-6이 사용 중이며 총액 714,200동인 상태인데, 태블릿 주문내역 창은 0건으로 표시되는 문제를 재현했다.
- 계산 직전 읽기 전용 진단에서 CUKCUK 주문 목록은 D-6의 최신 주문을 `Status: 4`, 금액 714,200동, 시각 `2026-08-31T22:03:22+07:00`으로 반환했다. CUKCUK에서 상태 4가 테이블 사용 중에도 나타날 수 있으므로 상태값만으로 계산 완료를 판단하면 안 된다.
- 주문내역 조회는 이제 실시간 테이블 목록의 `IsAvailable`/`Status`로 사용 중 여부를 먼저 확인한다. 사용 중이면 같은 테이블의 가장 최신 주문을 표시하고, 계산 후 테이블이 비면 상태 4의 과거 주문을 표시하지 않는다.
- 오래된 캐시 화면이 테이블 이름 헤더를 보내지 않아도 테이블 UUID로 CUKCUK 실시간 테이블 이름을 찾아 조회한다.
- 계산 후 D-6이 비어 있는 상태에서 실서버 조회가 200 응답, 0건, 약 1.65초인 것을 확인했다. 계산 전 714,200동은 진단 로그로 포착했으며, 진단 로그 코드는 최종 배포에서 제거했다.
- 주문 생성·수정·결제 API는 호출하지 않았고 조회만 수행했다.
- 최종 Worker 버전: `95617384-a75c-478e-b98d-33d8c20758f7`
- 코드 커밋: `ef03cce` (`Fix occupied POS table history lookup`)
- 검증: Worker 전체 테스트 73개 통과, 메뉴 112개 이미지 감사 통과(누락·고아 0), `git diff --check` 통과.
- 다음 현장 확인: 사용 중인 다른 테이블에서 영수증 아이콘을 눌러 현재 총액과 메뉴 줄이 POS와 같은지만 1회 확인한다. 실제 주문 전송은 필요 없다.

## 스페이스 피자 금일 휴무 처리 (2026-09-03)

- 작업 컴퓨터: `DESKTOP-NQAD8O7`
- 베트남 매장 날짜 `2026-09-03`에만 `스페이스 피자` 카테고리의 8개 메뉴와 `세트` 카테고리의 `치피 세트 (M)/(L)`를 주문 불가로 처리한다.
- 피자 카테고리에는 메뉴별 품절 덮개를 나열하지 않고 `스페이스 피자 금일 휴무 / 오늘은 피자 메뉴를 주문하실 수 없습니다.` 안내 한 장만 표시한다. 안내는 KO/VI/ZH/EN을 모두 제공한다.
- 치피 세트 2개는 세트 카테고리에서 숨긴다. 공개 화면, 오래 열린 화면, 음성 주문 카탈로그, 최종 주문 검증에 같은 서버 판매상태를 적용한다.
- 베트남 시간 `2026-09-04 00:00`부터 휴무 처리가 자동 해제되어 피자와 치피 세트가 다시 정상 노출된다. CUKCUK 원본 메뉴의 판매상태는 바꾸지 않았다.
- 사포로 1+1은 기존 요청대로 매일 `19:00`부터 서버에서 자동 주문 불가이며, 안내문도 `매일 19:00까지 1+1`로 정정했다.
- Cloudflare Worker 버전: `5893a196-7978-4f70-8fb8-ff817e598df5`
- 기능 커밋: `21e7048` (`Show today-only Space Pizza closure`), 이후 자동 CUKCUK 동기화 커밋 `ce96eb3`까지 `main`과 GitHub Pages 반영 확인.
- 검증: Worker/UI 테스트 78개 통과, 메뉴 이미지 감사 112개 통과(누락·고아 0), `git diff --check` 통과. 공개 안전 미리보기 1280×800에서 휴무 안내 1개, 피자 카드 0개, 치피 세트 카드 0개를 확인했다. 실제 POS 주문은 보내지 않았다.
- 관리자 화면의 기존 판매중/품절 버튼을 서버 공용 상태로 쓰기 위한 Worker 저장소 기반은 추가됐지만, 관리자 인증키와 관리자 UI 연결은 아직 완료하지 않았다. 현재 금일 휴무 및 사포로 자동 시간 제어에는 영향이 없다.

## 딥치즈 & 나초칩 판매 재개 (2026-09-03)

- 작업 컴퓨터: `DESKTOP-NQAD8O7`
- CUKCUK 원본 API에서 `(M04) nacho cham phomai`은 이미 판매중(`available: true`)이었고, 태블릿 QR 레이아웃의 예전 `outOfStock: true` 고정값만 남아 있었다.
- `딥치즈 & 나초칩`을 태블릿에서 판매중으로 복구하고, 재생성 스크립트에도 `markAvailable`을 추가해 자동 동기화 뒤 다시 품절로 돌아가지 않게 했다. CUKCUK 원본은 변경하지 않았다.
- 기능 커밋 `2efda10`, 자동 동기화 커밋 `a4d2f37`까지 GitHub Pages 반영 완료.
- 검증: 전체 테스트 78개, 메뉴 이미지 감사 112개 통과. 공개 안전 미리보기에서 메뉴 카드 1개, `disabled: false`를 확인했으며 실제 POS 주문은 보내지 않았다.

## 닭갈비 테이블 QR 주문 안전 보강 (2026-09-16)

- `DKG`(`8c69d754-43fd-404a-a645-e4fe01b81a8b`)는 CUKCUK 일반 재고와 태블릿 레이아웃에는 있지만, 테이블 QR 상품 상세는 배달·A·B·Z·C 전 구역에서 `Success: true`와 빈 `Data`를 반환했다. 공개 고객 메뉴 85개에도 DKG가 없었다.
- 주문 Worker는 빈 상품 상세를 빈 객체로 바꾸지 않는다. 상품 상세의 `InventoryItemID`가 없거나 요청 UUID와 다르면 `update-cart` 전에 409 `SELF_ORDER_ITEM_NOT_FOUND`로 중단한다.
- `confirm-order`가 성공했더라도 CUKCUK 서버가 발급한 주문 UUID가 하나도 없으면 성공으로 보고하지 않는다. 확정 호출이 실패하면 앞선 장바구니 전송의 적용 여부를 알 수 없으므로 502 `SELF_ORDER_CONFIRMATION_FAILED`로 기록해 같은 주문의 자동 재전송을 막는다.
- CUKCUK가 정상 확정 응답에서 빈 `Data`를 반환하는 경우는 허용하되, 확정·장바구니·최초 테이블 조회 중 하나에서 받은 유효한 서버 주문 UUID만 결과로 사용한다. 태블릿이 만든 클라이언트 주문 UUID는 성공 판정에 사용하지 않는다.
- Worker 전체 테스트 106개와 `git diff --check`를 통과했고, 독립 코드 검토에서 추가 수정 사항이 없음을 확인했다. 실제 주문은 만들지 않았다.
- CUKCUK 관리자 `Bán hàng Online > Gọi món tại bàn > Thực đơn`에 DKG를 추가했다. 관리자 목록에서 DKG가 정확히 1개, 378,000동, 판매 가능 상태로 조회된다.
- 실제 테이블 QR 상세 API는 배달·A·B·Z·C 전 구역에서 DKG의 같은 UUID, 단가 378,000동, `IsOutOfStock: false`, `Inactive: false`를 반환한다. 따라서 주문 Worker가 `update-cart` 전에 수행하는 실시간 QR 상품 검증을 통과한다.
- 공개 태블릿 JSON에도 DKG의 같은 UUID·코드·가격·판매 가능 상태가 반영돼 있다. `preview=1` 안전 미리보기에서 A-1 테이블, 닭갈비 한판 1개, 합계 378,000동의 장바구니와 완료 화면까지 확인했으며 실제 POS 주문은 보내지 않았다.
- 별도 CUKCUK 고객용 웹메뉴 동기화는 여전히 85개이며 DKG를 포함하지 않는다. 이 값은 CUKCUK의 다른 온라인 판매 설정이고, 다방 태블릿 자동 동기화는 일반 재고의 DKG를 공개 JSON에 병합한 뒤 주문 시 테이블 QR 상세를 다시 확인하므로 이번 테이블 주문 연결의 차단 요소가 아니다.

## 짭코바 1·2·3단계 선택 복구 (2026-09-16)

- `(KX02) 짭코바`와 `(KX14) 짭코바 반마리` 모두 매운 단계를 `1단계 → 2단계 → 3단계` 순서로 표시하고, 주문 전에 정확히 하나를 반드시 선택하게 했다.
- 3단계는 CUKCUK 실제 Addition ID `90f5ee61-9405-4725-a244-24b23222ee4f`를 사용한다. 태블릿 표시용 가짜 옵션을 만들지 않았다.
- 두 메뉴가 공용 옵션 템플릿을 쓰던 구조를 메뉴별 템플릿으로 분리했다. 따라서 짭코바 두 메뉴에는 1·2·3단계를 유지하면서, 같은 공용 매운 단계 그룹을 쓰는 디진다 돈까스는 기존 1·2단계만 유지한다.
- CUKCUK 일반 상품 상세에는 짭코바의 온라인 주문용 공용 추가 옵션이 7개 남아 있지만 실제 테이블 QR에는 메뉴별 4개만 노출된다. 자동 동기화는 이 두 메뉴에 한해 실제 테이블 QR 상세를 읽도록 바꿨고, 예상 카테고리·옵션 ID가 달라지면 잘못 게시하지 않고 실패하도록 했다.
- `(KX02)` 추가 옵션은 밥·통마늘·모짜렐라·우동, `(KX14)` 추가 옵션은 로제 짭코바·통마늘·모짜렐라·우동으로 각각 유지한다.
- 전체 Worker/UI 테스트 109개, 실시간 테이블 QR 상세 대조, 메뉴 이미지 113개 감사를 통과했다. 3단계가 실제 CUKCUK 주문 상세로 변환되는 것과 미선택 주문이 거절되는 것을 자동 테스트로 확인했으며 실제 POS 주문은 보내지 않았다.

## T10 튀김 해시브라운 옵션 동기화 (2026-10-12)

- CUKCUK 테이블 QR 상세를 다시 읽어 `(T10) Do chien/mon chien`(`6a4fc8cd-4937-46f0-990c-536bdffb1de3`)의 `Khác` 그룹이 11개임을 확인하고 태블릿 공개 데이터에 병합했다.
- 신규 `해시브라운 4조각 | Bánh khoai tây chiên 4 miếng | 薯饼 4块 | Hash Browns (4 pcs)`은 CUKCUK 실제 Addition ID `e9f8055a-cd51-4222-9be6-8c7cf3280ca6`, 추가금 54,000동을 사용한다. 기존 10개 옵션의 ID와 가격은 유지했다.
- T10 선택 규칙은 필수 최소 1개·최대 11개로 갱신했다. 옵션 수나 Addition ID가 CUKCUK와 달라지면 자동 동기화가 잘못 게시하지 않고 실패하도록 예상 ID 11개를 고정 검증한다.
- 기능 커밋 `fd2282c`, 자동 CUKCUK 동기화 커밋 `6083102`까지 `main`과 GitHub Pages에 반영했다. CUKCUK 메뉴 동기화, 주문 Worker 배포, Pages 배포가 모두 성공했다.
- 전체 Worker/UI 테스트 111개, 메뉴 이미지 113개 감사, `git diff --check`를 통과했다. 공개 안전 미리보기의 튀김 옵션 창에서 `필수 · 1~11개 선택`, 해시브라운 4조각 54,000동 노출을 확인했고 브라우저 경고·오류는 0건이었다.
- `딥치즈 & 나초칩`도 같은 공개 화면에서 판매중 버튼으로 노출되는 것을 확인했다. 실제 POS 주문은 보내지 않았다.

## 쯔란윙봉 신메뉴 등록과 태블릿 연동 (2026-10-15)

- 사용자가 제공한 `가을 쯔란윙봉 신메뉴 광고.png`의 표기에 맞춰 상품명은 **쯔란윙봉**으로 확정했다. 기본 반마리 10조각은 216,000동, 다른 맛 또는 같은 맛 반마리 추가는 183,600동으로 설정했다.
- 배달K 매장 14562의 `❤️신메뉴❤️`에 상품 4532281을 사진과 함께 첫 번째로 등록했다. 7가지 윙봉 반마리 추가 옵션을 넣고 판매중을 확인했다. 기존 `윙봉치킨🕊️` 상품 3938358의 맛 선택에도 쯔란윙봉을 추가했다. 이 기존 상품의 판매상태 `준비중`은 유지했다.
- CUKCUK 일반 상품 및 테이블 QR의 `(W07) Cánh gà cumin` UUID `9108cbc8-8db9-4412-b17f-061f0f0f2ab8`을 신메뉴로 등록했다. QR에서 반마리 추가 7개 선택지는 모두 +183,600동이며 최대 1개다. 기존 `(W06)` 윙봉 반마리, `(W01)` 반반 윙봉, `(S05)` 윙떡 세트, `(S08)` 네 가지 맛 윙봉의 QR 옵션에도 쯔란을 넣었다.
- CUKCUK 테이블 QR의 `Sắp xếp thứ tự`에서 신메뉴 그룹 내 W07을 17번째에서 **1번째**로 올려 저장했고, 정렬 창을 다시 열어 첫 행이 W07임을 확인했다. 신메뉴 그룹 자체도 카테고리 순서의 첫 번째다.
- 태블릿 `main`의 PR #1~#4와 자동 CUKCUK 동기화 커밋 `2021b66`까지 반영했다. 신메뉴 최상단 사진 카드가 한국어·중국어에서는 쯔란윙봉, 베트남어·영어에서는 기존 닭갈비를 보여준다. W07의 사진은 `assets/featured/zziran-wings.jpg` 및 UUID별 메뉴 사진에 연결했다. W06/S05/W01/S08은 CUKCUK 실제 테이블 QR Addition ID를 읽어 메뉴별 선택 규칙을 유지한다.
- 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=2021b66 . W07 반마리 추가 최대 1개와 합계 399,600동, W06 필수 1개, S05 윙봉·떡볶이·가래떡 필수 각 1개와 토핑 최대 3개, W01 필수 2개, S08 필수 4개를 화면에서 확인했다. 실제 POS 주문은 보내지 않았다.
- 검증: Worker/UI 테스트 112개 통과(최종 테스트 수정 포함), 메뉴 이미지 감사 114개 통과(누락·고아 0), CUKCUK 동기화 및 Pages/Worker 배포 성공. 동기화는 CUKCUK API 시간 초과 후 4번째 실행에서 성공했다.
- CUKCUK W07 사진 업로드는 일반 상품 편집과 테이블 QR 편집에서 `failed.`로 거절됐으나, 사용자가 2026-10-15에 **쿠쿠 사진 등록은 필요 없다고 확인**했다. 배달K와 태블릿 사진은 정상 등록·표시된다. 이 신메뉴 등록 작업의 남은 후속 조치는 없다.

## 쯔란윙봉 태블릿 첫 배너 가로형 개편 (2026-10-15)

- 세로 광고 전체가 배너 오른쪽에 작게 표시되던 화면을 1980×600 가로형 이미지로 교체했다. `scripts/build-zziran-hero.py`는 기존 사용자 광고 `assets/featured/zziran-wings.jpg`에서 음식 영역을 잘라 균일하게 확대하고 왼쪽 배경과 자연스럽게 잇는다. 음식 사진을 생성하거나 다시 그리지 않았다. 원본 광고와 UUID별 메뉴 사진은 그대로다.
- `tablet-preview.html`의 한국어·중국어 쯔란 첫 배너에서 제목·설명·가격·담기 버튼을 사진 왼쪽에 재배치했다. 1100px 이하에는 글자 뒤 명암을 높이고 900px 이하에는 설명 길이와 크기를 맞췄다. 베트남어·영어 첫 닭갈비 배너와 주문 옵션은 변경하지 않았다. 기능 커밋 `4b3806e`.
- 원본 광고 파일 해시가 기존 `03de213666742896be7d9cebde22a67b557ba1a8`과 동일함을 확인했다. 메뉴 이미지 감사 114개 통과(누락·고아 0), Worker/UI 테스트 112개 통과, 변경 파일 공백 검사 통과. 안전 미리보기에서 한국어 1920·1024·800px, 중국어 1920·1280px 화면의 배치와 216,000동 가격을 확인했고 브라우저 오류는 0건이었다. 실제 POS 주문은 보내지 않았다.
- 배포 후 확인 링크: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=4b3806e .

## 주방 인력 부족 메뉴 6종 오늘만 주문 차단 (2026-10-15)

- 베트남 매장 날짜 `2026-10-15`에만 `수박`(`1644c776-3499-42d0-a911-ab8152608195`), `폴드 치킨 퀘사디아`(`df258d2e-d7f9-4752-a4a0-f43578ecb965`), `마라 감자 웨지`(`407d574c-2027-45eb-8a73-12677fae78ee`), `주먹밥`(`b482b42a-a6bc-4b48-bfd0-c1acaa9089b2`), `유린기`(`d2dfd961-40ae-401b-8b3a-530963b32741`), `무뼈닭발 세트`(`19fcb4e2-19d3-42ec-aac8-13f6cdbb9c87`)를 태블릿에서 보이되 주문할 수 없게 했다.
- 일반 품절 문구 대신 `주방에 직원이 없어서 오늘 하루만 품절입니다 / 내일 아침 다시 판매합니다.`를 표시한다. 같은 의미의 베트남어·중국어·영어 안내도 함께 제공한다.
- 베트남 시간 `2026-10-16 09:00`부터 코드의 1회성 예약이 자동 종료되어 여섯 메뉴가 다시 판매된다. CUKCUK 원본 판매 상태는 변경하지 않았다.
- 폴드 치킨 퀘사디아에는 이번 요청 전에 만든 수동 품절 기록도 남아 있었다. 내일 09:00에 그 기존 기록까지 자동으로 무효화하되, 이번 배포 뒤 관리자가 새로 품절 처리한 기록은 보존하도록 복구 조건을 제한했다.
- 최초 기능 커밋 `71b8b50`과 기존 수동 품절 자동 복구 보강 커밋 `49082ac`을 `main`에 배포했다. 최종 주문 Worker 실행 `38720169339`와 Pages 실행 `38720169258`이 모두 성공했다.
- Worker/UI 테스트 114개, 메뉴 이미지 감사 114개(누락·고아 0), `git diff --check`를 통과했다. 실서버 판매상태 API와 공개 안전 미리보기에서 여섯 메뉴 모두 예약 차단과 맞춤 안내가 적용된 것을 확인했다. 실제 POS 주문은 보내지 않았다.

## 쯔란윙봉 기본 반마리 주방 영수증 표기 (2026-10-15)

- 사용자가 W07을 추가 반마리 없이 주문하면 쿠쿠 주방 영수증에 `반마리`가 없어 수량을 혼동할 수 있다고 알려줬다. 기본 상품은 한 마리로 바꾸지 않고 **반마리 10조각**을 유지한다.
- CUKCUK 일반 상품 `(W07) Cánh gà cumin`의 상품명을 `쯔란윙봉 반마리 | Nửa phần cánh gà vị cumin | 半份孜然鸡翅 | Half Portion Cumin Wings`로 저장했다. 같은 이름이 테이블 QR 상품 목록으로 전파된 것을 확인했다. 가격은 216,000동이다.
- 태블릿 메뉴의 원본명, 4개 언어 표시명, QR 레이아웃 이름을 같은 반마리 표기로 갱신했다. 추가 반마리 옵션 7개, 각 183,600동, 선택 0~1개 규칙은 유지했다. 주문 Worker는 CUKCUK QR 상품 상세의 `InventoryItemName`을 주방 주문에 사용하므로 쿠쿠 원본 상품명 변경이 영수증 표기의 핵심이다.
- 앞서 적용된 2026-10-15 주방 인력 부족 메뉴 5종 임시 주문 차단은 그대로 통합했다. 실제 POS 주문이나 주방 영수증 출력은 수행하지 않았다. 다음 현장 주문에서 W07 단품 줄에 `반마리`가 표시되는지만 확인하면 된다.
- 배포: W07 수정 PR #9 (`1b841a8`), 동시 커밋 발생 시 CUKCUK 자동 게시를 재시도하는 PR #10 (`da144ee`), 자동 동기화 데이터 커밋 `1c16480`까지 `main`에 반영했다. CUKCUK 동기화 실행 #1331과 Pages 실행 #1449가 성공했고, 공개 안전 미리보기 `?preview=1&deploy=1c16480`에서 한국어 첫 배너·단품 장바구니가 `쯔란윙봉 반마리` 216,000동으로 표시됐다. 중국어 첫 배너는 `半份孜然鸡翅`, 베트남어 첫 배너는 기존 닭갈비를 유지한다.
- 검증: Worker/UI 테스트 113개 통과, 메뉴 이미지 114개 감사 통과(누락·고아 0), 변경 공백 검사 통과. W07 옵션은 추가 반마리 7가지, 각 183,600동, 0~1개 선택으로 유지된다. 주방 영수증의 실제 인쇄 결과만 현장 확인이 남았다.

### W07 층별 주방표기·출력 불일치 조사 (2026-10-15)

- A-3 손님은 태블릿/QR로 W07 1개(216,000동)를 주문했다. CUKCUK QR 주문 조회에는 현재 이름 `쯔란윙봉 반마리`가 보이지만 POS 활성 주문 상세에는 이전 이름 `쯔란윙봉`이 저장돼 있었다. B-01의 POS 상세에는 현재 반마리 이름이 저장돼 있었다. 두 주문은 서로 다른 `OrderPCID`에 연결됐으므로 POS 기기별 메뉴 동기화 차이가 의심되나, 실제 주방 출력 양식과 POS 기기 상태를 확인하기 전에는 원인을 확정할 수 없다.
- 태블릿 주문 Worker는 W07 QR 상품 상세가 예전 이름을 돌려주더라도 검증된 최신 메뉴명을 `InventoryItemName`에 넣고, `Note`에 `NỬA PHẦN 10 MIẾNG / 반마리 10조각`을 실어 보낸다. 상품 UUID·코드·가격·옵션은 유지한다. 이 보강은 이후 주문에만 적용되며 CUKCUK POS가 조리 메모를 실제 출력하는지는 현장 영수증으로 확인해야 한다.
- B-01과 A-3 모두 QR 데이터의 `TimesToSendKitchenInOrder=1`이었다. 이 수치는 실제 종이 출력 성공을 뜻하지 않는다. 주방 영수증 미출력은 해당 POS의 `Lịch sử gửi bếp/bar`에서 `Chưa gửi`/`Đã gửi` 및 인쇄 담당 기기·프린터 대기열을 대조해야 한다. 실주문 테스트는 만들지 않았다.
- 코드 배포: PR #12, `main` 커밋 `afc3239`, [주문 Worker 배포 실행 #74](https://github.com/kimsuhoe01-creator/dabang/actions/runs/38751808237) 성공. 로컬 Worker 테스트 115개 및 변경 공백 검사 통과. 실제 W07 종이 영수증에서 메뉴명·조리 메모가 표시되는지, 각 층 POS의 메뉴 동기화·출력 담당 설정이 일치하는지는 현장 확인이 남아 있다.

## 2026-10-16 베트남어 닭갈비 틱톡 촬영 배너

- 사용자가 사용 허락을 받은 틱톡 촬영 캡처를 바탕으로 인물과 간장맛·매운맛 닭갈비 두 팬이 함께 크게 보이는 2149×732 가로 배너 `assets/featured/dakgalbi-tiktok-vietnam-hero.jpg`를 추가했다. 아래쪽의 다른 음식과 긴 상단 벽 여백은 배너 구도에서 제외했다.
- 베트남어(`vi`) 신메뉴 최상단 닭갈비 대형 카드만 새 배너를 사용한다. 영어는 기존 닭갈비 원본 포스터를 유지하고, 한국어·중국어의 쯔란윙봉 배너도 변경하지 않는다.
- 베트남어 제목·설명·가격·담기 영역을 왼쪽 위의 어두운 빈 공간으로 옮겨 인물과 갈색·빨간 닭갈비를 가리지 않게 했다. 닭갈비 옵션·장바구니·CUKCUK 주문 전송 흐름은 변경하지 않았다.
- 설치형 태블릿이 새 사진을 즉시 받도록 서비스 워커 캐시를 `dabang-tablet-v54`로 올리고 새 배너를 앱 셸에 추가했다.
- Worker/UI 회귀 테스트 115개와 메뉴 이미지 감사(114개 메뉴, 누락 매핑·누락 파일·고아 파일 0)가 통과했다. 1920×911 공개 안전 미리보기에서 베트남어 `Món mới` 최상단에 인물과 두 닭갈비 팬이 크게 보이고 문구가 음식을 가리지 않는 것을 확인했으며 실제 POS 주문은 보내지 않았다.
- 기능 커밋 `65f9312`를 `main`에 배포했다. [Pages 실행 #38901291276](https://github.com/kimsuhoe01-creator/dabang/actions/runs/38901291276)과 [주문 Worker 실행 #38901291804](https://github.com/kimsuhoe01-creator/dabang/actions/runs/38901291804)가 성공했다. 공개 안전 미리보기: https://kimsuhoe01-creator.github.io/dabang/tablet-preview.html?preview=1&deploy=65f9312
