# CHOI YOONHA Portfolio

HTML, CSS, Vanilla JavaScript로 만든 정적 포트폴리오입니다. 빌드 과정이나 백엔드 없이 GitHub Pages에 게시할 수 있습니다.

## 파일 구조

- `index.html`: 페이지의 의미 구조, 섹션, 중앙 상세 모달 틀
- `css/style.css`: 레이아웃, 색상 변수, 반응형 스타일
- `js/data.js`: 프로젝트, 기술 경험, 교육, 연락처 데이터
- `js/main.js`: 카드 렌더링, 내비게이션, 상세 패널 및 URL 상태
- `assets/images/`: WON ATTACK 실제 화면과 기존 참고 이미지

## 콘텐츠 수정

`projects` 배열에 항목이 하나면 실제 화면을 보여주는 Featured Project가 표시됩니다. 두 개 이상이면 기존 다중 카드 레이아웃으로 자동 전환됩니다. 카드와 상세 모달은 동일한 프로젝트 데이터를 사용하므로 새 프로젝트는 배열에 추가하면 됩니다. `image`에 실제 화면 경로를, `imageAlt`에 이미지 설명을 입력하세요. 이미지가 없으면 기존 CSS 예시 그림이 표시됩니다. 실제 링크가 준비되면 `github` 또는 `profile.github` / `profile.email`을 채우세요.

WON ATTACK 대표 카드 이미지는 `01-fact-check-main.png`입니다. 상세 페이지는 `assets/images/won-attack/display/`의 화면 중심 크롭을 사용하고, `source/`에 보존한 실제 캡처 원본을 각 이미지의 **원본 보기** 링크로 제공합니다. 사용자별 비교 화면은 `사용자1 시연_개인 리포트.png`와 `사용자2 시연_개인 리포트.png`를 사용합니다. 기존 `04-personal-risk-user-b.png`는 이름과 달리 사용 가이드 화면이므로 상세 페이지에서 사용하지 않습니다. TypeScript 사용은 인접한 `../reference/won-attack-main..zip`의 `frontend/src/App.tsx`, `main.tsx`, `package.json`에서 확인했습니다.

About Me 문구는 `index.html`에서 바꿉니다. 경력, 교육, Skills는 `js/data.js`의 `experience`, `education`, `skills`에서 관리합니다.

## 로컬 확인

`index.html`을 브라우저에서 열거나 프로젝트 루트에서 `python -m http.server 8000`을 실행한 다음 `http://localhost:8000`에 접속하세요.

## GitHub Pages

이 폴더를 GitHub 저장소 루트로 올린 뒤 저장소의 **Settings → Pages → Build and deployment → Deploy from a branch**에서 배포 브랜치와 `/ (root)`를 선택하세요. 모든 경로가 상대 경로이므로 저장소 하위 경로에서도 동작합니다. `?detail=won-attack`처럼 상세 URL에 직접 접속할 수 있습니다.
