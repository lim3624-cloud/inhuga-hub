# 행정 실무 도구 16종 · 작은 허브

임채호 행정사 사무소의 외부 배포용 정적 웹사이트입니다.
서버·빌드 없이 GitHub Pages, Netlify, Vercel, Cloudflare Pages 어디에나 그대로 올릴 수 있습니다.

- 배포 주소: https://lim3624-cloud.github.io/inhuga-hub/
- 1호 도구 — 창업 인허가 1분 자가진단기: `index.html`
- 2호 도구 — 영업정지·행정처분 1분 대응 진단기: `relief.html`
- 3호 도구 — 일용직 공수·일당·세금 정산기: `pay.html`
- 4호 도구 — 글자수 세기 · 실무 서식 템플릿: `text.html`
- 5호 도구 — 장기요양기관 인허가·인력배치 자가진단(같은 GitHub Pages의 별도 폴더): `../ltci-facility-diagnosis/index.html`
- 6호 도구 — 사장님 구제 진단 · 영업정지·과태료 감경 & 과징금 1분 계산기(별도 저장소): https://lim3624-cloud.github.io/sanction-calculator/
- 7호 도구 — 건축물 용도변경 가능 여부 · 위반건축물 이행강제금 1분 계산기(별도 저장소): https://lim3624-cloud.github.io/building-use/
- 8호 도구 — 음주운전 면허정지·취소 구제 & 기한 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/dui-check/
- 9호 도구 — 외국인 채용 사업주용 비자·체류자격 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/visa-hire-check/
- 10호 도구 — 반려동물 영업(애견미용·호텔·유치원·펫택시 등) 등록·허가 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/pet-biz-check/
- 11호 도구 — 수입식품등 수입·판매업·신고 대행업·인터넷 구매 대행업·보관업 등록 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/imported-food-check/
- 12호 도구 — 위생용품 수입업 영업신고 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/hygiene-import-check/
- 13호 도구 — 옥외영업(테라스·야장) 변경신고 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/outdoor-dining-check/
- 14호 도구 — 드론(초경량비행장치) 사용사업 등록 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/drone-biz-check/
- 15호 도구 — 폐기물 수집·운반업 허가 1분 진단기(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/waste-transport-check/
- 16호 도구 — 공장등록 · 공장설립승인 1분 진단기 (500㎡ 기준)(같은 GitHub Pages의 별도 폴더): https://lim3624-cloud.github.io/factory-check/

네 페이지 모두 헤더에 1~5호 탭(`① 창업 인허가` · `② 행정처분 구제` · `③ 일용직 정산` · `④ 글자수·서식` · `⑤ 장기요양`)이 같은 순서로 들어가고, 좁은 화면(900px 이하)에서는 짧은 이름(`① 인허가` · `② 처분구제` · `③ 일용직` · `④ 글자수` · `⑤ 요양`)으로 바뀌어 한 줄에 표시됩니다. 탭 스타일은 `assets/styles.css`의 `.nav .tab-mini` 규칙 하나에서 관리합니다.

⑥ 사장님 구제 진단은 **탭을 늘리지 않고** 첫 화면의 도구 연결 띠(②와 ⑥ 두 버튼), `index.html`의 「다른 도구도 함께 쓰세요」 카드(4개 그리드), 네 페이지 푸터 링크로 연결합니다. 탭을 6개로 늘리면 360px 폭에서 헤더 탭이 두 줄이 되어 고정 헤더가 화면을 더 가리기 때문입니다.

⑦ 건축물 용도변경·이행강제금 계산기도 같은 이유로 **탭을 늘리지 않고**, `index.html`의 「다른 도구도 함께 쓰세요」 카드와 네 페이지 푸터 링크로 연결합니다(2026-12-18 추가). ⑦은 ⑥과 달리 ② 처분 구제 띠에는 넣지 않았습니다 — 건축물 위반은 사업장 영업정지와 다른 절차라 띠의 문구가 섞이기 때문입니다.

⑧ 음주운전 구제(`dui-check`)·⑨ 외국인 채용 비자(`visa-hire-check`)·⑩ 반려동물 영업 등록(`pet-biz-check`)·⑪ 수입식품등 수입·판매업 등록(`imported-food-check`)·⑫ 위생용품 수입업 영업신고(`hygiene-import-check`)·⑬ 옥외영업(테라스·야장) 변경신고(`outdoor-dining-check`)·⑭ 드론(초경량비행장치) 사용사업 등록(`drone-biz-check`)·⑮ 폐기물 수집·운반업 허가(`waste-transport-check`)·⑯ 공장등록 · 공장설립승인(`factory-check`)은 `inhuga-hub` 집중 원칙에 따라 같은 「다른 도구도 함께 쓰세요」 그리드와 네 페이지 푸터 링크로 연결합니다. 카드가 14개(③~⑯)가 되어 4열 그리드 네 줄로 놓이고, `NEW` 배지는 가장 최근 도구인 ⑯에만 붙입니다.

### ② 처분 구제와 ⑥ 사장님 구제 진단의 차이

| 구분 | ② `relief.html` | ⑥ `sanction-calculator` |
|---|---|---|
| 답하는 질문 | 언제까지 무엇을 내야 하나 | 영업정지와 과징금 중 어느 쪽이 유리한가, 얼마 깎이나 |
| 입력 | 처분 단계 · 통지서 받은 날짜 | 업종 · 연매출 · 정지 일수 · 감경 사유 |
| 결과 | 의견제출·청문·행정심판 기한(D-Day)과 증빙 체크리스트 | 정지 손실 vs 과징금 전액, 감경액, 마감 D-Day, 서류 |
| 위치 | 이 저장소 안 | 별도 저장소(절대 주소로 연결) |

### ⑥·⑦과 ①의 차이

| 구분 | ① `index.html`(창업 인허가) | ⑦ `building-use` |
|---|---|---|
| 답하는 질문 | 이 업종을 이 자리에서 시작할 수 있나, 무엇을 준비하나 | 이 건물 용도를 바꿀 수 있나(허가·신고·기재변경), 위반이면 이행강제금이 얼마인가 |
| 입력 | 업종 · 영업장 면적 · 진행 단계 | 현재·변경 용도, 변경 면적, 위반 유형·시가표준액 |
| 결과 | 인허가 가능성·준비 체크리스트 | 허가·신고·기재변경·면제 판정, 사용승인·설계 대상, 예상 이행강제금 |
| 위치 | 이 저장소 안 | 별도 저장소(절대 주소로 연결) |

## 파일 구성

```
inhuga-hub/
├─ index.html                 # 1호 도구 — 창업 인허가 자가진단(모든 섹션)
├─ relief.html                # 2호 도구 — 영업정지·행정처분 대응 진단(기한 D-day)
├─ pay.html                   # 3호 도구 — 일용직 공수·일당·세금 정산기
├─ text.html                  # 4호 도구 — 글자수 세기·실무 서식 템플릿
├─ assets/
│  ├─ styles.css              # 공통 디자인(네이비 #0F2C4C · 포인트 블루 #1F6FEB) + 1~4호 탭
│  ├─ app.js                  # 1호 자가진단 로직 + 상담 폼(문자·메일·복사)
│  ├─ relief.js               # 2호 기한 계산·절차·증빙 로직 + 상담 폼
│  ├─ relief.css              # 2호 전용 스타일(D-day·절차 카드)
│  ├─ pay.js                  # 3호 정산 로직(원천징수 2.7%·사업소득 3.3%·소개수수료)
│  ├─ pay.css                 # 3호 전용 스타일(KPI·정산 명세서·인쇄)
│  ├─ text.js                 # 4호 글자수·진행률·서식 템플릿·정리 도구
│  ├─ text.css                # 4호 전용 스타일(편집기·지표·템플릿)
│  ├─ payment-links.js        # 페이지별 유료 자료(포스타입·크몽·리틀리) 연결 설정과 렌더
│  ├─ og-image.png            # SNS 미리보기 이미지 1200×630
│  └─ favicon.svg
├─ tools/
│  ├─ validate.py             # 1호 정적 검증 + 75개 조합 실행 테스트
│  ├─ validate_relief.py      # 2호 정적 검증 + 기한·D-day 경계값 테스트
│  ├─ validate_pay.py         # 3호 정산 로직 실행 테스트
│  ├─ validate_text.py        # 4호 글자수·템플릿·정리 로직 실행 테스트
│  ├─ browser_check.py        # 1호 브라우저 동작·반응형 점검(선택)
│  ├─ browser_check_relief.py # 2호 브라우저 점검(선택)
│  ├─ browser_check_pay.py    # 3호 브라우저 점검(선택)
│  ├─ browser_check_text.py   # 4호 브라우저 점검(선택)
│  ├─ make_og_image.py        # og-image.png 재생성
│  └─ shots/                  # 점검용 스크린샷
└─ .nojekyll                  # GitHub Pages의 Jekyll 처리 생략
```

## 로컬에서 확인하기

```bash
cd projects/inhuga-hub
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

`index.html`을 더블클릭해도 동작하지만, 문자·메일 링크는 실제 휴대폰에서 확인하는 것이 정확합니다.

## GitHub Pages 배포

### 방법 A — 웹 화면에서 업로드 (명령어 없이)

1. github.com 로그인 → **New repository** → 이름 예: `inhuga-hub` → **Public** → Create.
2. 저장소 첫 화면의 **uploading an existing file** 클릭.
3. 이 폴더의 `index.html`, `relief.html`, `pay.html`, `text.html`, `assets` 폴더, `.nojekyll` 을 끌어다 놓고 **Commit changes**.
4. **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, 폴더 **/ (root)** → Save.
5. 1~2분 뒤 `https://아이디.github.io/inhuga-hub/` 주소로 열립니다.

### 방법 B — git 명령으로

```bash
cd projects/inhuga-hub
git init
git add .
git commit -m "창업 인허가 자가진단기 허브"
git branch -M main
git remote add origin https://github.com/아이디/inhuga-hub.git
git push -u origin main
# 그다음 Settings → Pages → Deploy from a branch → main / (root)
```

## 배포 후 반드시 할 일

1. **주소 확정 후 메타 태그 보완** — `index.html` 위쪽 주석 처리된 두 줄을 풀고 실제 주소를 넣습니다.
   ```html
   <link rel="canonical" href="https://아이디.github.io/inhuga-hub/">
   <meta property="og:url" content="https://아이디.github.io/inhuga-hub/">
   ```
   `og:image`도 카카오톡·페이스북 미리보기를 위해 절대 주소로 바꾸는 것이 안전합니다.
   ```html
   <meta property="og:image" content="https://아이디.github.io/inhuga-hub/assets/og-image.png">
   <meta name="twitter:image" content="https://아이디.github.io/inhuga-hub/assets/og-image.png">
   ```
2. **미리보기 확인** — 카카오톡에 주소를 붙여 보거나, [카카오 디벨로퍼스 미리보기 도구](https://developers.kakao.com/tool/clear/og)에서 캐시를 초기화합니다.
3. **검색 등록(선택)** — 네이버 서치어드바이저·구글 서치콘솔에 사이트를 추가하고 `sitemap.xml`을 제출하면 노출이 빨라집니다.
4. **휴대폰에서 문자·메일 버튼 실제 확인** — 문자 앱에 내용이 채워지는지, 전송 버튼을 눌렀을 때 010-3358-5668로 가는지 확인합니다.

## 수정할 때

- **1호 진단 내용**: `assets/app.js` 상단의 `INDUSTRIES`(업종 5종), `AREAS`(면적 5구간), `STAGES`(단계 3종), `AREA_NOTES`(면적별 주의사항), `CHECKS`(준비 체크)를 고칩니다.
- **2호 진단 내용**: `assets/relief.js` 상단의 `STAGES`(사전통지·본 처분·기한 미확인), `FIELDS`(분야 4종), `COMMON_DOCS`(증빙 체크리스트), `deadlines()`(기한 계산)를 고칩니다.
- **3호 정산 기준**: `assets/pay.js` 상단의 일당·공수·원천징수(1일 15만원 공제, 초과분 2.7%)·사업소득 3.3%·소액부징수 1,000원·소개수수료율을 고칩니다. 세율·고시가 바뀌면 푸터의 계산 기준 조문도 함께 갱신합니다.
- **4호 지표·템플릿**: `assets/text.js`의 글자수·원고지·읽기시간 계산과 `TEMPLATES`(내용증명·탄원서·블로그·자기소개서 4종)를 고칩니다.
- **1~5호 헤더 탭**: 네 HTML의 `<nav class="nav">` 안 `a.nav-tool` 5개(문구·순서·`is-current`·`aria-current`)를 같게 유지합니다. 짧은 이름은 `<span class="tab-mini">`, 긴 이름은 `<span class="tab-full">`에 넣고, 표시 전환은 `assets/styles.css`의 `.nav .tab-mini` 규칙이 담당합니다.
- **⑥ 사장님 구제 진단 링크**: 주소가 바뀌면 `index.html`(연결 띠 버튼·도구 카드), `relief.html`(연결 띠 버튼), 네 페이지 푸터의 `https://lim3624-cloud.github.io/sanction-calculator/`를 모두 함께 고칩니다.
- **⑦ 건축물 용도변경·이행강제금 링크**: 주소가 바뀌면 `index.html`(도구 카드)과 네 페이지 푸터의 `https://lim3624-cloud.github.io/building-use/`를 함께 고칩니다. 문구에서 ②(기한·절차)와 ⑥(금액·감경)의 역할이 섞이지 않게 유지합니다.
- **⑧·⑨·⑩·⑪·⑫·⑬·⑭·⑮·⑯ 링크(dui-check·visa-hire-check·pet-biz-check·imported-food-check·hygiene-import-check·outdoor-dining-check·drone-biz-check·waste-transport-check·factory-check)**: 주소가 바뀌면 `index.html`의 `.toolgrid` 카드와 네 페이지 푸터의 절대 주소를 함께 고칩니다. 아홉 도구는 같은 `lim3624-cloud.github.io`의 별도 폴더라 `https://lim3624-cloud.github.io/<도구>/` 형식으로 씁니다.
- **줄바꿈 금지 표시**: `D-Day`처럼 하이픈에서 끊기면 안 되는 말은 `<span class="nw">`로 감쌉니다(`.nw{white-space:nowrap}`).
- **문구·연락처**: `index.html`·`relief.html`의 사무소·푸터 영역과 각 JS의 `CONTACT` 객체를 함께 맞춥니다.
- **색·여백**: `assets/styles.css` 맨 위 `:root` 변수만 바꾸면 전체 톤이 바뀝니다.

## 유료 자료 연결

네 페이지의 `</main>` 앞에 유료 자료 섹션(`<section id="offer">`)이 있고, `assets/payment-links.js`가 내용을 채웁니다.

| 페이지 | 연결되는 상품 |
|---|---|
| `index.html` | 포스타입 06·04·09·08권 + 크몽 인허가 서류 작성 패키지 |
| `relief.html` | 포스타입 01권(과태료) · 05권(영업정지 의견제출서) · 02권(행정심판) |
| `pay.html` | 일용직 정산 서식 모음 — 발행 준비 중 |
| `text.html` | 포스타입 07권(내용증명·이행최고서) · 01권(과태료 의견진술서) |

- 링크·상품명은 `assets/payment-links.js` 하나에서 관리합니다(`PAYMENT_LINKS` · `CATALOG` · `PAGE_OFFERS`).
- `products` 값이 `""` 이면 그 카드는 **판매 준비 중**으로 표시됩니다.
- 포스타입 상품은 모두 15,000P(1P=1원), PDF 24쪽입니다. 가격·구성이 바뀌면 각 상품 페이지와 `CATALOG`의 `meta`를 함께 고칩니다.
- 판매 채널은 `PAYMENT_LINKS.channels`에 있습니다 — 크몽(`kmong`), 포스타입(`postype`), 리틀리(`littly`, https://litt.ly/lim3624). 채널 링크는 상품 카드 아래 '판매 채널' 줄과 판매 준비 중 카드의 안내 문구, 네 페이지 푸터에 함께 노출됩니다.
- 비자·출입국 대행 서비스는 출입국 대행기관 등록 전이라 싣지 않습니다(자가접수 PDF만 안내).

### 검증

```bash
python3 tools/validate.py
python3 tools/validate_relief.py
python3 tools/validate_pay.py
python3 tools/validate_text.py
```

검증 도구 준비(최초 1회): `pip install esprima quickjs`

- HTML 태그 짝·중복 id·label/앵커 대상·참조 파일 존재
- CSS 중괄호 균형
- JS 문법(esprima)과 1호 75개 조합 · 2호 12개 조합 · 3호 정산 85건 · 4호 지표·템플릿 실행 테스트
- 2호는 기한 계산(의견제출 10·14일, 심판 90·180일, 과태료 60일)과 D-day 경계값(당일·7일·경과), 윤년까지 검증
- 문자·메일 링크 인코딩, 전화번호 자동 포맷, 메시지 본문 구성

브라우저 점검(`tools/browser_check*.py`)은 Playwright와 Chromium이 필요합니다.

## 지켜야 할 문구

- 푸터의 **“세무 신고·등기 등 전문 영역은 해당 전문가(세무사·법무사) 확인이 필요합니다.”** 문구는 삭제하지 않습니다.
- `relief.html`의 **“행정소송 등 법원 소송 절차는 변호사 확인이 필요합니다.”** 문구는 삭제하지 않습니다(업역 경계).
- `pay.html`의 **“세무 신고·세무 대리는 세무사 업무 영역이며, 이 페이지는 계산 결과를 제공할 뿐 신고를 대행하지 않습니다.”** 문구는 삭제하지 않습니다(업역 경계).
- 진단 결과는 참고용 안내이며, 기준일(2026년 11월 27일)을 푸터에 표시합니다. 법령·기준이 바뀌면 기준일과 내용을 함께 갱신합니다.
- 상담 폼은 서버로 전송·저장하지 않습니다. 문자·메일 앱을 통해서만 사무소에 전달됩니다.
