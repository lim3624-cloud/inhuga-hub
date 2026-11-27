# 창업 인허가 1분 자가진단기 · 작은 허브

임채호 행정사 사무소의 외부 배포용 정적 웹사이트입니다.
서버·빌드 없이 GitHub Pages, Netlify, Vercel, Cloudflare Pages 어디에나 그대로 올릴 수 있습니다.

- 배포 주소: https://lim3624-cloud.github.io/inhuga-hub/
- 1호 도구 — 창업 인허가 1분 자가진단기: `index.html`
- 2호 도구 — 영업정지·행정처분 1분 대응 진단기: `relief.html`

## 파일 구성

```
inhuga-hub/
├─ index.html                 # 1호 도구 — 창업 인허가 자가진단(모든 섹션)
├─ relief.html                # 2호 도구 — 영업정지·행정처분 대응 진단(기한 D-day)
├─ assets/
│  ├─ styles.css              # 공통 디자인(네이비 #0F2C4C · 포인트 블루 #1F6FEB)
│  ├─ app.js                  # 1호 자가진단 로직 + 상담 폼(문자·메일·복사)
│  ├─ relief.js               # 2호 기한 계산·절차·증빙 로직 + 상담 폼
│  ├─ relief.css              # 2호 전용 스타일(D-day·절차 카드)
│  ├─ og-image.png            # SNS 미리보기 이미지 1200×630
│  └─ favicon.svg
├─ tools/
│  ├─ validate.py             # 1호 정적 검증 + 75개 조합 실행 테스트
│  ├─ validate_relief.py      # 2호 정적 검증 + 기한·D-day 경계값 테스트
│  ├─ browser_check.py        # 1호 브라우저 동작·반응형 점검(선택)
│  ├─ browser_check_relief.py # 2호 브라우저 점검(선택)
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
3. 이 폴더의 `index.html`, `assets` 폴더(안의 파일 4개), `.nojekyll` 을 끌어다 놓고 **Commit changes**.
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
- **문구·연락처**: `index.html`·`relief.html`의 사무소·푸터 영역과 각 JS의 `CONTACT` 객체를 함께 맞춥니다.
- **색·여백**: `assets/styles.css` 맨 위 `:root` 변수만 바꾸면 전체 톤이 바뀝니다.

### 검증

```bash
python3 tools/validate.py
python3 tools/validate_relief.py
```

검증 도구 준비(최초 1회): `pip install esprima quickjs`

- HTML 태그 짝·중복 id·label/앵커 대상·참조 파일 존재
- CSS 중괄호 균형
- JS 문법(esprima)과 1호 75개 조합 · 2호 12개 조합 실행 테스트
- 2호는 기한 계산(의견제출 10·14일, 심판 90·180일, 과태료 60일)과 D-day 경계값(당일·7일·경과), 윤년까지 검증
- 문자·메일 링크 인코딩, 전화번호 자동 포맷, 메시지 본문 구성

브라우저 점검(`tools/browser_check*.py`)은 Playwright와 Chromium이 필요합니다.

## 지켜야 할 문구

- 푸터의 **“세무 신고·등기 등 전문 영역은 해당 전문가(세무사·법무사) 확인이 필요합니다.”** 문구는 삭제하지 않습니다.
- `relief.html`의 **“행정소송 등 법원 소송 절차는 변호사 확인이 필요합니다.”** 문구는 삭제하지 않습니다(업역 경계).
- 진단 결과는 참고용 안내이며, 기준일(2026년 11월 27일)을 푸터에 표시합니다. 법령·기준이 바뀌면 기준일과 내용을 함께 갱신합니다.
- 상담 폼은 서버로 전송·저장하지 않습니다. 문자·메일 앱을 통해서만 사무소에 전달됩니다.
