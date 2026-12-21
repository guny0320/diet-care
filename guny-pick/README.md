# 건이 픽 | guny_pick — 링크 모음 페이지

틱톡·인스타그램·스레드·유튜브 영상 속 상품을 **번호**로 찾아가는 링크 모음 페이지입니다.
GitHub Pages로 배포됩니다: <https://guny0320.github.io/guny-pick/>

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 페이지 본문 (헤더 · 최상단 광고 고지 · 검색창 · 섹션 ①~④ · 통계 모달) |
| `style.css` | 모바일 우선 반응형 스타일 |
| `app.js` | 번호/상품명 검색, 크리스마스 섹션 자동 숨김, 클릭 통계(abacus) |
| `images/` | 상품별 공식 대표 이미지 (상세페이지·큐레이터 페이지 공식 이미지) |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 |

## 지켜야 할 규칙

1. **맨 위 고지 문구**는 첫 화면 상단에 그대로 유지합니다 (`[광고] 이 페이지의 링크로 구매하시면 쿠팡 파트너스·카카오톡 선물하기 큐레이터 활동에 따라 수수료를 제공받습니다. 상품 소개 영상·이미지 일부는 AI를 활용해 제작했어요.`).
2. **상품 번호는 영구 고정 · 재사용 금지.** 한 번 부여한 번호는 상품이 끝까지 팔리지 않거나 섹션에서 내려가도 다시 쓰지 않습니다. 새 상품은 다음 번호(현재 마지막 번호: **10**, 다음 번호: **11**)부터 이어서 부여합니다.
3. 상품 제목 표기: `[번호] 상품명 · 가격` (예: `[1] 카드지갑 '전재산의 검' 키링 · 18,800원`).
4. 영상·캡션의 "프로필 링크 N번"과 이 페이지의 `[N]` 번호가 1:1로 같아야 합니다.
5. 가격·구성은 바뀔 수 있으므로, 가격이 바뀌면 `data-price`와 제목의 가격을 함께 고칩니다.

## 번호 배정표 (2026-12-21 기준)

| 번호 | 섹션 | 상품 | 가격 | 판매처 | 링크 | 이미지 |
|---|---|---|---|---|---|---|
| 1 | ① 지금 제일 잘 나가요 | 카드지갑 '전재산의 검' 키링 | 18,800원 | 카카오 선물하기 | https://gift-link.kakao.com/c/euo58Vrg | `images/01-card-wallet-sword-keyring.jpg` |
| 2 | ② 크리스마스 막판 (~12/23) | 크리스마스 미니 문손잡이 피규어 3개 | 17,900원 | 쿠팡 파트너스 | https://link.coupang.com/a/jEoUmvZNBI | `images/02-doorknob-figurine.jpg` |
| 3 | ② 크리스마스 막판 (~12/23) | 코코도르 조이풀트리 디퓨저 | 8,010원 | 쿠팡 파트너스 | https://link.coupang.com/a/jEoV2OW6zk | `images/03-cocodor-diffuser.jpg` |
| 4 | ③ 겨울 필수템 | 일월 숲속애 온수매트 싱글 | 117,000원 | 쿠팡 파트너스 | https://link.coupang.com/a/jEoXxZDKGi | `images/04-ilwol-ondol-mat.jpg` |
| 5 | ③ 겨울 필수템 | 홈플래닛 초음파 가습기 4L | 23,690원 | 쿠팡 파트너스 | https://link.coupang.com/a/jEoZdpAFTE | `images/05-homeplanet-humidifier.jpg` |
| 6 | ③ 겨울 필수템 | 템포드롭 스톰글라스 LED 무드등 | 16,910원 | 쿠팡 파트너스 | https://link.coupang.com/a/jEo0TYKRXw | `images/06-stormglass-moodlamp.jpg` |
| 7 | ④ 연말·새해 센스 선물 | 뚱냥이 캣 액막이 사쉐 (2027 정미년) | 19,900원 | 카카오 선물하기 | https://gift-link.kakao.com/c/Q24LNGdW | `images/07-ddnyang-sache.jpg` |
| 8 | ④ 연말·새해 센스 선물 | 헤카테 베이비콩 차량용 방향제 2p | 19,900원 | 카카오 선물하기 | https://gift-link.kakao.com/c/6mI2T5Jv | `images/08-babybean-car-diffuser.jpg` |
| 9 | ④ 연말·새해 센스 선물 | 북해도스위트 수제 티라미수 케이크 | 23,500원 | 카카오 선물하기 | https://gift-link.kakao.com/c/eKgKPAqz | `images/09-tiramisu-cake.jpg` |
| 10 | ④ 연말·새해 센스 선물 | 데이오프 산타 미니어처 피규어 | 9,900원 | 카카오 선물하기 | https://gift-link.kakao.com/c/yE2WQzby | `images/10-santa-figure.jpg` |

### 쿠팡 채널 ID(subId) 메모
- 2026-12-21 쿠팡 파트너스 로그인(문자 본인인증) 후 **링크 생성 > 간편 링크 만들기**에서 채널 ID `gunypickinpock`을 선택해 2~6번 상품 링크 5개를 새로 발급·교체했습니다. 발급된 링크는 모두 `subid=gunypickinpock`으로 리다이렉트됩니다(파트너 코드 `AF4851710`).
- 채널 ID 드롭다운 선택지: `기본값`, `gunypickinpock`, `gunypickinsta`, `gunypicktiktok`, `gunypickblog`.
- 교체 전 기존 링크(기본값): [2] `https://link.coupang.com/a/jCyfFnfJoi` · [3] `https://link.coupang.com/a/jx8WEnebu0` · [4] `https://link.coupang.com/a/jEc1dK9tE4` · [5] `https://link.coupang.com/a/jATvJye0ES` · [6] `https://link.coupang.com/a/jCJvX7CdJk`

## 크리스마스 섹션 자동 숨김
- `<section class="group" data-expires="xmas">` 섹션은 `app.js`의 `XMAS_EXPIRES`(`2026-12-24T00:00:00+09:00`) 기준으로, 2026-12-23 23:59:59(KST)까지만 노출되고 12/24 00:00(KST)부터 자동으로 숨겨집니다.
- 섹션은 숨겨져도 상품 번호(2, 3)는 그대로 유지하며, 통계 모달에는 `노출 종료` 표시와 함께 계속 나옵니다.
- 다음 시즌 이벤트 섹션도 같은 `data-expires` 방식을 쓰면 됩니다 (`app.js`의 만료 시각만 추가).

## 무료 클릭 통계 (countapi.mileshilliard.com)
- 별도 가입·키 없이 동작하는 무료 카운터 **Count API**(countapi.mileshilliard.com)를 사용합니다.
  - 후보 비교: counterapi.dev v1은 410 deprecated · v2는 계정/API 키 필요 · abacus.jasoncameron.dev는 응답 3~30초·500 오류 빈발 → **countapi.mileshilliard.com** 채택 (응답 약 0.3초, CORS 허용, 10개 동시 조회 실패 없음)
- 카운터 키(전역 유일한 이름): 상품 `guny0320_github_io_guny_pick_p1` ~ `guny0320_github_io_guny_pick_p10` (각 카드의 `data-key`) / 페이지 방문 `guny0320_github_io_guny_pick_visits`
- 클릭 시: `GET https://countapi.mileshilliard.com/api/v1/hit/<key>` → `{"key","value"}`
- 조회 시: `GET https://countapi.mileshilliard.com/api/v1/get/<key>` → `{"key","value"}` (없는 키는 404 `{"error":"Key not found"}` → 0으로 표시)
- 페이지에서 보기: 하단 **📊 클릭 통계 보기** 버튼 또는 주소 끝에 `#stats`를 붙여 열기 (`https://guny0320.github.io/guny-pick/#stats`).
- 키를 아는 사람은 누구나 숫자를 올릴 수 있는 단순 공개 카운터입니다. 참고 지표로만 씁니다.
- 키는 한 번 정하면 바꾸지 않는 것을 권장합니다 (키를 바꾸면 이전 클릭 수가 새 키에 나오지 않음).

## 새 상품 추가 방법
1. `images/`에 공식 대표 이미지(800×800 JPEG 권장)를 추가합니다.
2. `index.html`의 해당 섹션 `.cards` 안에 기존 `<a class="card">`를 복사해 넣고, 다음 번호(11, 12, …)와 `data-num`·`data-key`(`guny0320_github_io_guny_pick_p11` …)·`data-name`·`data-price`·`href`·이미지를 바꿉니다.
3. 이 README의 번호 배정표에 한 줄 추가합니다.
4. `index.html`의 `app.js?v=…`·`style.css?v=…` 값을 한 단계 올려 캐시를 비웁니다 (예: `v=20261221b` → `v=20261222a`).
5. `main` 브랜치에 push하면 1~2분 안에 Pages에 반영됩니다. (GitHub Pages 캐시가 `max-age=600`이라 방문자 브라우저는 최대 10분 뒤 새 버전을 받습니다)
