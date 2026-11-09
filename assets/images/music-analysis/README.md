# 음원 흥행 예측 상세 패널 자료

본문, 성능 수치, 표의 샘플, 이미지 설정은 `js/data.js`의 `music-analysis.caseStudy`에서 관리합니다. 기존 프로젝트 카드 필드는 변경하지 않았습니다.

이미지는 각 섹션의 `media` 배열에서 `src`, `alt`, `title`, `caption`을 수정하면 됩니다. `src`가 빈 문자열이면 명확한 자료 추가 예정 영역이 표시됩니다. 파일 경로는 사이트 루트 기준 `./assets/images/music-analysis/파일명.png` 형식입니다. 이미지는 자르지 않고 `object-fit: contain`으로 표시됩니다.

## 이미지 추가 및 교체 위치

- 03 DATA COLLECTION: `media[0]` — 실제 크롤링 실행 캡처. 현재 플레이스홀더.
- 04 DATA PREPROCESSING: `media[0]` — 실제 전처리 전후 비교 캡처. 현재 플레이스홀더.
- 06 ACADEMIC PRESENTATION: `media[0]` — 선명한 발표 슬라이드 이미지 권장. 현재 발표 PPTX에 포함된 원본 저해상도 미리보기를 사용.

## 현재 사용한 근거

- `reference/music_prediction_organized/02_데이터수집_전처리/가수 정보 크롤링_공유.ipynb`: Requests/BeautifulSoup 수집 코드, 저장된 Artist/Sex/category 출력 첫 5행.
- 같은 폴더의 `데이터셋 전처리 코드.ipynb`: make_dataset 함수의 정렬, 중복 제거, Album 열 삭제, Top10 생성 코드와 genre_dataset의 학습/테스트 중복 제외 과정.
- `01_원천_중간데이터/2019-2022 주간차트(댄스).csv`: 원본 첫 3행을 표시. 데이터는 임의로 생성하지 않음.
- `05_학술대회_논문_발표/[한국디지털콘텐츠학회] 2024 하계종합학술대회_팔표자료.pptx`의 `docProps/thumbnail.jpeg`를 변형 없이 추출해 `presentation-cover.jpeg`로 저장.
- `source-evidence.json`: 확인한 원본 경로, CSV 샘플 및 전처리 코드 기록. 사이트 렌더링에는 별도 fetch 없이 data.js를 사용.

모델 성능은 요청에 제공된 최종 연구 수치를 사용합니다. 초기 실험 노트북의 다른 결과와 혼합하지 않았습니다. 개인 모델링 성과, 논문 게재, 수상은 주장하지 않습니다.
