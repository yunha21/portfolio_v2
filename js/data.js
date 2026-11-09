/* Replace text, image paths, and URLs here. Leave unavailable links as empty strings. */
window.portfolioData = {
  profile: {
    github: "",
    email: ""
  },
  projects: [
    {
      id: "won-attack",
      title: "WON ATTACK",
      type: "금융 정보 팩트체크 서비스",
      description: "금융 정보 팩트체크 결과를 사용자가 이해하기 쉽도록 시각화한 웹 서비스",
      summary: "React 기반으로 분석 결과 화면과 사용자 인터랙션을 구현했습니다. 복잡한 금융 정보를 명확하게 전달하기 위해 결과의 시각적 위계와 사용자 흐름을 고려했습니다.",
      role: "Frontend Development — 프론트엔드 단독 담당",
      tech: ["React", "TypeScript", "CSS", "JavaScript"],
      image: "./assets/images/won-attack/01-fact-check-main.png",
      imageAlt: "WON ATTACK의 주장별 사실 검증 화면. 판정 배지, 주장 카드, 공식 근거가 표시된 실제 서비스 캡처",
      visual: "won",
      accent: "lavender",
      github: "",
      caseStudy: {
        tech: ["React", "TypeScript", "Vite"],
        role: "Frontend Developer (프론트엔드 단독 담당)",
        overview: "투자 콘텐츠의 주장을 공식 데이터로 검증하고, 개인 투자 상황에 맞는 분석 결과를 제공하는 해커톤 프로젝트입니다. 영상 속 주장에 대한 검증 결과와 공식 근거를 확인하고, 투자 성향과 보유 종목에 따른 분석을 살펴볼 수 있습니다.",
        cover: {
          file: "display/overview.png", original: "source/메인페이지.png",
          title: "WON ATTACK 서비스 대표 화면",
          caption: "영상 탐색과 계정 선택이 한 화면에서 이어지는 실제 서비스 화면입니다."
        },
        sections: [
          {
            heading: "INFORMATION DESIGN",
            title: "복잡한 분석 결과를 읽기 쉬운 화면으로",
            body: "영상 분석 결과에서 핵심 요약과 진행 상태를 먼저 보여주고, 주장별 사실 검증 리포트로 이어지도록 구성했습니다. 확인·불일치·확인 필요·예측 상태는 색상과 배지로 구분하고, 주장 원문·검증 내용·공식 근거를 카드 안에서 분리했습니다. 사용자가 판정 결과뿐 아니라 판단 근거와 출처도 따라 읽을 수 있도록 정보의 시각적 계층을 설계했습니다.",
            layout: "information",
            images: [
              { file: "display/fact-check.png", original: "source/사용자1 시연_주장 사실 검증 리포트.png", title: "주장별 사실 검증", caption: "판정 배지, 주장, 검증 내용, 공식 근거와 출처를 위에서 아래로 읽을 수 있도록 배치했습니다." },
              { file: "display/analysis-result.png", original: "source/사용자1 시연_영상 분석 결과.png", title: "영상 분석 결과", caption: "결과 요약, 분석한 영상, 저장 동작과 사실 검증 진입점을 구분했습니다." },
              { file: "display/fact-check-states.png", original: "source/사용자1 시연_주장 사실 검증 리포트_2.png", title: "서로 다른 판정 상태", caption: "근거와 불일치하는 주장과 확인할 근거가 부족한 주장을 다른 색상과 배지로 표현했습니다." }
            ]
          },
          {
            heading: "DYNAMIC UI",
            title: "같은 영상, 다른 투자자에게는 다른 분석",
            body: "동일한 SK하이닉스 관련 영상을 보더라도 투자 성향과 보유 종목에 따라 위험 수준과 주의 사항이 달라집니다. API에서 전달받은 사용자별 분석 결과를 이름, 투자 상황, 위험 배지, 설명과 다음 행동 안내에 맞춰 렌더링했습니다. 개인화 위험을 계산하는 알고리즘은 팀 전체의 구현 영역이며, 프론트엔드에서는 결과의 시각화와 화면 표시를 담당했습니다.",
            layout: "comparison",
            images: [
              { file: "display/personal-user-1.png", original: "source/사용자1 시연_개인 리포트.png", title: "박서연 · 공격투자형", caption: "단기 투자 · 반도체 집중 / 위험 수준: 주의. 높은 반도체 비중과 실적 발표 일정을 함께 살펴보도록 안내합니다." },
              { file: "display/personal-user-2.png", original: "source/사용자2 시연_개인 리포트.png", title: "김도현 · 적극투자형", caption: "중기 투자 · 성장주 ETF 분산 / 위험 수준: 보통. 낮은 SK하이닉스 비중과 확인할 매출·실적 항목을 보여줍니다." }
            ]
          },
          {
            heading: "INTERACTIVE DEMO GUIDE",
            title: "실제 UI를 짚어 주는 해커톤 시연 가이드",
            body: "해커톤 발표에서 심사위원이 짧은 시간 안에 서비스 흐름을 이해하도록 실제 화면 요소를 단계별로 강조하고 설명 팝업을 연결했습니다. 공유에서 분석 진행, 사실 검증, 개인화 위험, 종목 상세로 이어지는 시연용 인터랙션입니다. 일반 사용자 온보딩 성과로 설명하지 않습니다.",
            layout: "demo",
            images: [
              { file: "display/demo-05-share.png", original: "source/tooltip 시연_5.png", title: "01 · 공유에서 서비스로", caption: "공유 메뉴의 WON MTS 선택 영역과 안내 팝업을 함께 표시합니다." },
              { file: "display/demo-06-progress.png", original: "source/tooltip 시연_6.png", title: "02 · 분석 진행", caption: "진행 중인 분석 단계와 설명 팝업을 연결했습니다." },
              { file: "display/demo-07-fact-check.png", original: "source/tooltip 시연_7.png", title: "03 · 주장과 근거 살펴보기", caption: "실제 주장 카드와 공식 출처를 강조하고, 판정 내용을 읽도록 안내합니다.", featured: true },
              { file: "display/demo-08-personal-risk.png", original: "source/tooltip 시연_8.png", title: "04 · 개인화 위험 읽기", caption: "사용자별 위험 카드와 설명 팝업을 함께 보여줍니다.", featured: true },
              { file: "display/demo-09-stock-link.png", original: "source/tooltip 시연_9.png", title: "05 · 종목 상세로 이동", caption: "결과에서 종목 상세로 이어지는 버튼을 강조합니다." },
              { file: "display/demo-11-stock-tabs.png", original: "source/tooltip 시연_11.png", title: "06 · 종목 탭과 차트", caption: "종목 상세의 탭과 차트를 살펴보는 마지막 단계를 보여줍니다." }
            ]
          },
          {
            heading: "IMPLEMENTATION & REFLECTION",
            title: "화면 구성부터 상태별 표현, 시연 인터랙션까지",
            implementation: [
              { title: "React · TypeScript 화면 구성", body: "컴포넌트로 결과 화면을 구성하고 사용자 선택과 분석 상태에 따라 필요한 UI를 표시했습니다." },
              { title: "정보의 시각적 계층", body: "판정 배지, 주장 카드, 검증 설명과 공식 출처를 구분해 결과를 순서대로 읽도록 설계했습니다." },
              { title: "API 응답과 상태별 렌더링", body: "분석 API의 주장별 검증 결과와 개인별 분석 내용을 화면에 표시하고 대기·진행·완료·오류 상태를 구분했습니다." },
              { title: "서비스 흐름과 시연 가이드", body: "영상 공유에서 결과 확인·보관까지의 흐름과 실제 UI 요소를 강조하는 발표용 단계별 가이드를 구현했습니다." }
            ],
            reflection: "제한된 해커톤 개발 기간 동안 프론트엔드 전체 흐름을 맡아 복잡한 결과의 전달력과 사용자의 다음 행동을 함께 고려했습니다. 이후에는 화면 컴포넌트와 API 호출·상태 처리 로직을 더 분리해 변경 영향을 줄이고 유지보수하기 쉬운 구조로 개선할 수 있습니다."
          }
        ]
      }
    }
  ],
  technicalExperiences: [
    {
      id: "backend",
      number: "01",
      title: "Backend",
      type: "AS 서비스 서버 구현 실습",
      description: "계층 구조를 설계하고 REST API, 서버 간 통신, 예외 처리와 단위 테스트를 구현했습니다.",
      role: "서버 구현 실습",
      cardSummary: "계층형 REST API 설계와 예외 처리 · 단위 테스트 구현",
      tech: ["Java", "Spring Boot", "REST API", "JPA"],
      points: ["Controller–Service–Repository", "REST API 및 서버 간 통신", "예외 처리", "JUnit / BDDMockito 단위 테스트"],
      image: "", imageAlt: "Backend 구성 자료", visual: "packages", accent: "plain", github: "",
      details: [
        { heading: "What I Used", body: "Java, Spring Boot, REST API, JPA, JUnit, BDDMockito" },
        { heading: "Where I Used It", body: "AS 서비스 서버 구현 실습" },
        { heading: "Implementation", body: "Controller–Service–Repository 계층 구조, REST API, 서버 간 API 통신, 예외 처리와 단위 테스트를 다뤘습니다." },
        { heading: "Diagram", body: "구현 구조 다이어그램을 추후 추가할 예정입니다." },
        { heading: "Code / GitHub", body: "공개 가능한 코드 링크를 추후 추가할 예정입니다." }
      ]
    },
    {
      id: "infrastructure",
      number: "02",
      title: "Infrastructure",
      type: "AS 서비스 배포 실습",
      description: "컨테이너와 AWS 네트워크 구성을 학습하며 서비스 배포 구조를 구현 중입니다.",
      role: "배포 실습",
      cardSummary: "Docker와 AWS 기반 서비스 배포 구조 구현 중",
      tech: ["AWS", "Docker", "Nginx", "ALB"],
      points: ["Docker 컨테이너화", "VPC · Public / Private Subnet", "Multi-AZ 구성", "Nginx / Tomcat · Load Balancer"],
      image: "", imageAlt: "Infrastructure 구성 자료", visual: "infra", accent: "plain", github: "",
      details: [
        { heading: "What I Used", body: "AWS, Docker, Nginx, ALB" },
        { heading: "Where I Used It", body: "AS 서비스 배포 실습" },
        { heading: "Implementation", body: "Docker 컨테이너화, AWS VPC와 Public / Private Subnet, Multi-AZ, Nginx / Tomcat, Load Balancer를 다루고 있습니다." },
        { heading: "Diagram", body: "배포 구조 다이어그램을 추후 추가할 예정입니다." },
        { heading: "Code / GitHub", body: "공개 가능한 구성과 코드 링크를 추후 추가할 예정입니다." }
      ]
    },
    {
      id: "database",
      number: "03",
      title: "Database",
      type: "DB 설계 · BankSystem JDBC 실습",
      description: "요구사항에 따라 데이터 모델을 설계하고 JDBC 기반 금융거래 로직을 실습했습니다.",
      role: "설계 및 구현 실습",
      cardSummary: "요구사항 기반 데이터 모델링과 JDBC 금융거래 실습",
      tech: ["MySQL", "JDBC", "Data Modeling"],
      points: ["요구사항 기반 ERD 설계", "PK / FK · 제약조건 · 인덱스", "JDBC 기반 DB 접근", "입금 / 출금 / 이체 로직"],
      image: "", imageAlt: "Database 구성 자료", visual: "erd", accent: "plain", github: "",
      details: [
        { heading: "What I Used", body: "MySQL, JDBC, Data Modeling" },
        { heading: "Where I Used It", body: "사망자 명의 금융거래 신속차단 DB 설계 및 BankSystem JDBC 실습" },
        { heading: "Implementation", body: "요구사항 기반 ERD, PK / FK, 제약조건, 인덱스를 설계하고 JDBC 기반 DB 접근과 입금 / 출금 / 이체 로직을 실습했습니다." },
        { heading: "Diagram", body: "ERD와 테이블 구조를 추후 추가할 예정입니다." },
        { heading: "Code / GitHub", body: "공개 가능한 코드 링크를 추후 추가할 예정입니다." }
      ]
    }
  ],
  experience: [
    {
      period: "2026.08 – 2026.12",
      title: "우리WON청년IT아카데미",
      category: "금융 IT 개발 교육 · 진행 중",
      points: [
        "Java와 Spring 기반 서버 개발 및 REST API 구현 학습",
        "팀 프로젝트에서 제품 서버 API 개발 및 서비스 간 연동 경험",
        "MySQL, JDBC, JPA 및 단위 테스트 실습",
        "Docker와 AWS를 활용한 서버 구성 및 배포 환경 학습"
      ]
    },
    {
      period: "2024",
      title: "한국디지털콘텐츠학회 학술대회 발표",
      category: "데이터 분석 연구 및 학술 발표",
      points: [
        "음원 흥행 예측 연구에 참여",
        "멜론 차트 및 아티스트 정보 웹 크롤링",
        "수집 데이터 정제 및 모델 학습용 데이터 전처리",
        "연구 과정과 분석 결과 학술대회 발표"
      ]
    }
  ],
  education: [
    {
      period: "2026.02 졸업",
      title: "명지대학교",
      category: "응용소프트웨어전공 · 경영정보학 복수전공",
      coursework: ["Java Programming", "Database Design", "Web Programming", "Data Analysis", "Cloud Computing", "Financial Accounting"]
    }
  ],
  skills: [
    { category: "Frontend", tech: ["React", "TypeScript", "HTML", "CSS", "JavaScript"], use: "WON ATTACK 프론트엔드 개발 및 분석 결과 시각화" },
    { category: "Backend", tech: ["Java", "Spring Boot", "REST API", "JPA"], use: "제품 서버 API 개발 및 영속성 관리 실습" },
    { category: "Database", tech: ["MySQL", "SQL", "JDBC"], use: "데이터베이스 설계, 쿼리 작성 및 데이터 연동" },
    { category: "Data", tech: ["Python", "Pandas"], use: "웹 크롤링 및 데이터 전처리" },
    { category: "Infrastructure", tech: ["AWS", "Docker", "Nginx", "Tomcat"], use: "서버 구성 및 컨테이너 기반 배포 환경 실습" },
    { category: "Tools", tech: ["Git", "IntelliJ IDEA", "VS Code"], use: "개발 및 프로젝트 작업" }
  ]
};
