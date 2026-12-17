// 강의 공통 정보와 PART 목록 — 사이트의 유일한 데이터 소스.
// 새 PART 추가: session_N.html 작성 → 아래 SESSIONS에 항목 추가.
// prompts 목록은 각 session 페이지의 <div class="prompt" id=".." data-label=".."> 와 일치해야 합니다.

const COURSE = {
  title: "보고받고 결정하는 리더를 위한 생성형 AI 실습",
  subtitle: "2026년 간부공무원 리더십 역량강화 교육",
  org: "대전 유성구청",
  date: "2026. 12. 18.(금)",
  orgs: "대전광역시 유성구청",
  padlet: "https://bit.ly/p_aiclass1218",
};

const SESSIONS = [
  {
    id: 1,
    tool: "AI 이해",
    title: "공공 AI 환경과 리더의 역할",
    desc: "‘써도 되나’에서 ‘어떻게 책임 있게 쓰나’로 — 공공 AI 환경의 네 가지 변화, 묻는 도구에서 맡기는 도구로의 전환, AI가 일하는 세 가지(AI 모델·스킬·커넥터)를 정리합니다.",
    href: "session_1.html",
    anchors: [
      { href: "#why", label: "같은 지시, 몇 번?" },
      { href: "#change", label: "공공 AI 환경의 변화" },
      { href: "#onai", label: "정부 ‘온AI’ 확대" },
      { href: "#responsibility", label: "최종 책임은 사람" },
      { href: "#tools", label: "묻기·만들기·맡기기" },
      { href: "#leader", label: "맡기는 리더" },
      { href: "#three", label: "AI가 일하는 3요소" },
    ],
    prompts: [],
  },
  {
    id: 2,
    tool: "Gemini 스킬",
    title: "리더 업무 스킬 제작과 활용",
    desc: "공공기관 AI 활용 원칙과 프롬프트 4요소를 익히고, 결과보고서 검토 작업을 ‘스킬’로 저장해 구민 체육대회·청년 취업역량 강화사업 결과보고서에 반복 적용합니다.",
    href: "session_2.html",
    anchors: [
      { href: "#rules", label: "AI 활용 원칙" },
      { href: "#four", label: "프롬프트 4요소" },
      { href: "#meta", label: "개선형 메타프롬프트" },
      { href: "#skill", label: "프롬프트 vs 스킬" },
      { href: "#order", label: "제작 순서·시나리오" },
      { href: "#skill1", label: "실습 1-1·1-2" },
      { href: "#skill-save", label: "스킬 저장·불러오기" },
      { href: "#apply", label: "실습 1-3 적용" },
      { href: "#youth", label: "실습 1-4 청년정책" },
      { href: "#summary", label: "핵심 정리" },
    ],
    prompts: [
      { id: "p2-01", label: "좋은 프롬프트 4요소 — 완성 예시 (결과보고서 보완 사항)" },
      { id: "p2-02", label: "개선형 메타프롬프트 — 연말 직원 간담회 인사말" },
      { id: "p2-03", label: "개선된 프롬프트 — 국장 연설문 비서 (실행 예시)", example: true },
      { id: "p2-04", label: "실행 결과 — 직원 간담회 인사말 (실행 예시)", example: true },
      { id: "p2-05", label: "실습 1-1 · 결과보고서 검토 진행" },
      { id: "p2-06", label: "실습 1-1 결과 예시 (가상)", example: true },
      { id: "p2-07", label: "실습 1-2 · 진행한 작업을 스킬로 저장 (결과보고서검토)" },
      { id: "p2-08", label: "실습 1-2 · 추가 요청 — 스킬 생성" },
      { id: "p2-09", label: "실습 1-3 · 다른 결과보고서에 스킬 적용" },
      { id: "p2-10", label: "실습 1-3 결과 예시 (가상)", example: true },
      { id: "p2-11", label: "실습 1-4 · 청년정책 결과보고서 검토" },
      { id: "p2-12", label: "실습 1-4 · 이어서 — 확대 시 보완할 점 3가지" },
      { id: "p2-13", label: "실습 1-4 결과 예시 (가상)", example: true },
    ],
  },
  {
    id: 3,
    tool: "Gemini 캔버스",
    title: "바이브 코딩으로 업무 웹앱 만들기",
    desc: "코드 없이 말로 — Gemini 캔버스로 ‘행사 준비 D-day 점검판’ 웹앱을 만들고, 말로 기능을 추가한 뒤 링크·구글 사이트로 공유합니다.",
    href: "session_3.html",
    anchors: [
      { href: "#vibe", label: "바이브 코딩·캔버스" },
      { href: "#app", label: "오늘 만들 웹앱" },
      { href: "#practice", label: "실습 3-1 점검판" },
      { href: "#upgrade", label: "실습 3-2 기능 추가" },
      { href: "#tips", label: "고칠 때 요령" },
      { href: "#share", label: "공유·내보내기" },
    ],
    prompts: [
      { id: "p3-01", label: "실습 3-1 · 행사 준비 D-day 점검판 만들기" },
      { id: "p3-02", label: "실습 3-2 ① 담당 부서 칸 추가" },
      { id: "p3-03", label: "실습 3-2 ② 완료 항목 정리" },
      { id: "p3-04", label: "실습 3-2 ③ 마감 임박 강조" },
      { id: "p3-05", label: "실습 3-2 ④ 유성구 색상 적용" },
      { id: "p3-06", label: "요령 — 깨지면 그 부분만 고치기" },
      { id: "p3-07", label: "요령 — 가장 유용한 한 문장" },
    ],
  },
  {
    id: 4,
    tool: "ChatGPT 이미지",
    title: "ChatGPT로 크리스마스 이미지 만들기",
    desc: "페이퍼 아트 크리스마스 카드를 만들고, 그 카드를 움짤(GIF)로 움직이게 한 뒤, 업무 메신저용 인사 스티커 4종까지 만듭니다.",
    href: "session_4.html",
    anchors: [
      { href: "#card", label: "실습 4-1 카드" },
      { href: "#gif", label: "실습 4-2 움짤" },
      { href: "#sticker", label: "실습 4-3 스티커" },
    ],
    prompts: [
      { id: "p4-01", label: "실습 4-1 · 크리스마스 페이퍼 아트 카드" },
      { id: "p4-02", label: "실습 4-2 · 크리스마스 카드 움짤(GIF)" },
      { id: "p4-03", label: "실습 4-3 · 크리스마스 인사 스티커 4종" },
    ],
  },
  {
    id: 5,
    tool: "Gemini 캘린더 · 예약",
    title: "일정 관리와 반복 업무 자동화",
    desc: "안내문의 일정을 말로 Google 캘린더에 등록하고, 매일 아침 일정 브리핑을 예약 작업으로 맡깁니다. (행사 전날 알림·주간 정책 동향은 부록)",
    href: "session_5.html",
    anchors: [
      { href: "#connect", label: "캘린더 연결" },
      { href: "#calendar", label: "실습 5-1 일정 등록" },
      { href: "#schedule", label: "예약 작업이란" },
      { href: "#routine", label: "실습 5-2 아침 브리핑" },
      { href: "#manage", label: "예약 관리" },
      { href: "#summary", label: "핵심 정리" },
    ],
    prompts: [
      { id: "p5-01", label: "실습 5-1 · 안내문 일정 캘린더 등록" },
      { id: "p5-02", label: "실습 5-2 · 매일 아침 일정 브리핑" },
    ],
  },
  {
    id: 6,
    tool: "Claude · kordoc",
    title: "Claude로 업무보고 만들기",
    desc: "서식 하나, 프롬프트 하나로 A4 1쪽 보고서 초안까지 — kordoc 플러그인을 연결하고, 업무보고 서식에 맞춘 초안을 만들어 확인합니다. 오늘 배운 내용 정리와 Q&A로 마무리합니다.",
    href: "session_6.html",
    anchors: [
      { href: "#kordoc", label: "kordoc이란" },
      { href: "#steps", label: "작성 3단계" },
      { href: "#install", label: "플러그인 연결" },
      { href: "#form", label: "서식 살펴보기" },
      { href: "#practice", label: "실습 6-1" },
      { href: "#result", label: "결과 예시" },
      { href: "#check", label: "결과 확인" },
      { href: "#summary", label: "핵심 정리" },
      { href: "#wrap", label: "마무리" },
    ],
    prompts: [
      { id: "p6-01", label: "실습 6-1 · 업무보고 작성 요청 (서식 첨부)" },
      { id: "p6-02", label: "고칠 곳만 다시 요청 — 가장 유용한 한 문장" },
    ],
  },
  {
    id: 7,
    label: "부록",
    tool: "더 해 보는 실습",
    title: "부록 · 더 해 보는 실습",
    desc: "의사결정 지원 스킬(결재전검토)을 만들어 검토 보고서에 적용하고, 행사 전날 준비 알림·주간 정책 동향 브리핑을 예약 작업으로 추가합니다.",
    href: "appendix.html",
    anchors: [
      { href: "#skill2", label: "실습 2 · 결재 전 검토" },
      { href: "#skill2-apply", label: "실습 2-3 적용" },
      { href: "#routine", label: "실습 5-3·5-4 예약" },
      { href: "#minutes", label: "참고 · 회의록" },
    ],
    prompts: [
      { id: "a2-01", label: "실습 2-1 · 검토 보고서로 결재 전 검토 진행" },
      { id: "a2-02", label: "실습 2-2 · 진행한 작업을 스킬로 저장 (결재전검토)" },
      { id: "a2-03", label: "실습 2-2 · 추가 요청 — 스킬 생성" },
      { id: "a2-04", label: "실습 2-3 · 다른 검토 보고서에 스킬 적용" },
      { id: "a5-03", label: "실습 5-3 · 행사 전날 준비 알림" },
      { id: "a5-04", label: "실습 5-4 · 주간 정책 동향 브리핑" },
    ],
  },
];

// 실습 파일 — group "main"은 '실습자료', "appendix"는 '부록 자료'로 나뉘어 표시됩니다.
// 파일은 files/ 폴더에 두고, 받을 때는 name(원본 한글 파일명)으로 저장됩니다.
const PRACTICE_FILES = {
  sets: [
    { no: 1, group: "main", where: "PART 2", anchor: "session_2.html#skill1", title: "실습 1 · 문서 검토 스킬 (결과보고서)", files: [
      { name: "실습1-1가을문화축제_결과보고서.pdf", href: "files/p1_festival_result_report.pdf", type: "작업 문서 · 실습 1-1·1-2 · 184KB" },
      { name: "실습1-3구민체육대회_결과보고서.pdf", href: "files/p1_sports_result_report.pdf", type: "스킬 적용 문서 ① · 실습 1-3 · 156KB" },
      { name: "실습1-4청년취업역량강화사업_결과보고서.docx", href: "files/p1_youth_result_report.docx", type: "스킬 적용 문서 ② · 실습 1-4 · DOCX 37KB", ext: "DOCX" },
    ]},
    { no: 2, group: "main", where: "PART 6", anchor: "session_6.html#practice", title: "실습 6 · 업무보고 서식 (Claude)", files: [
      { name: "실습6-1업무보고(서식).hwp", href: "files/p6_report_form.hwp", type: "실습 6-1 첨부 서식 · HWP 37KB", ext: "HWP" },
      { name: "결과6-1업무보고(결과).hwp", href: "files/p6_report_result.hwp", type: "결과 예시 · 공무원 정년연장 · HWP 188KB", ext: "HWP" },
    ]},
    { no: 3, group: "appendix", where: "부록", anchor: "appendix.html#skill2", title: "부록 실습 2 · 의사결정 지원 스킬 (검토 보고서)", files: [
      { name: "부록_실습2_가을문화축제_개최규모_검토보고서.pdf", href: "files/p2_festival_scale_review.pdf", type: "작업 문서 · 실습 2-1·2-2 · 170KB" },
      { name: "부록_실습2_구민체육대회_개최방식_검토보고서.pdf", href: "files/p2_sports_method_review.pdf", type: "스킬 적용 문서 · 실습 2-3 · 148KB" },
    ]},
    { no: 4, group: "appendix", where: "부록", anchor: "appendix.html#minutes", title: "부록 참고 자료 · 행사 준비 회의록", files: [
      { name: "부록_실습3_가을문화축제_준비회의록.pdf", href: "files/p3_festival_meeting_minutes.pdf", type: "교육용 가상 자료 · 94KB" },
      { name: "부록_실습3_구민체육대회_준비회의록.pdf", href: "files/p3_sports_meeting_minutes.pdf", type: "교육용 가상 자료 · 87KB" },
    ]},
  ],
};
