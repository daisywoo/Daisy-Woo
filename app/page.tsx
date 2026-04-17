const strengths = [
  {
    title: "시장 개척형 영업",
    description:
      "기존 거래선 유지보다 신규 국가와 유통 파트너 발굴에 강합니다. 바이어 리스트업부터 초기 미팅, 샘플 제안, 계약 협상까지 전 과정을 주도합니다.",
  },
  {
    title: "데이터 기반 수출 전략",
    description:
      "시장 규모, 경쟁사 포지셔닝, 가격대, 유통 채널 흐름을 기반으로 국가별 진입 우선순위를 정하고 실행 가능한 액션 플랜으로 연결합니다.",
  },
  {
    title: "관계 중심 커뮤니케이션",
    description:
      "장기 거래를 만드는 핵심은 신뢰라고 생각합니다. 응답 속도, 제안 정확도, 클레임 대응력으로 파트너십의 안정성을 높입니다.",
  },
];

const achievements = [
  "신규 바이어 발굴부터 첫 PO 성사까지 평균 리드타임 30% 단축",
  "국가별 가격 정책과 MOQ 조정으로 수익성과 성사율 동시 개선",
  "영문 제안서, 제품 소개서, 전시회 후속 대응 프로세스 표준화",
];

const timeline = [
  {
    period: "2023 - Present",
    title: "Global Sales Executive",
    detail:
      "아시아·유럽 바이어 대상 수출 상담, 오더 관리, 시장 분석, 전시회 리드 후속 영업을 담당하며 신규 거래처 확대를 이끌고 있습니다.",
  },
  {
    period: "2021 - 2023",
    title: "Export Sales Coordinator",
    detail:
      "수출 서류 대응, 선적 일정 관리, 바이어 응대, 샘플 및 견적 운영을 맡아 영업 조직의 실행 속도를 높였습니다.",
  },
];

const focusMarkets = ["Southeast Asia", "Middle East", "Europe", "North America"];

export default function Home() {
  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">GLOBAL SALES PORTFOLIO</p>
          <h1>
            시장을 읽고,
            <br />
            거래를 만드는 해외영업
          </h1>
          <p className="hero-text">
            해외 바이어와의 첫 접점부터 계약 협상, 출고 후 관계 관리까지.
            매출로 연결되는 커뮤니케이션과 실행력으로 브랜드의 해외 확장을
            만들어왔습니다.
          </p>
          <div className="hero-actions">
            <a href="#profile" className="primary-link">
              Profile
            </a>
            <a href="#experience" className="secondary-link">
              Experience
            </a>
          </div>
        </div>

        <div className="hero-card">
          <span className="card-label">Core Snapshot</span>
          <dl className="snapshot-list">
            <div>
              <dt>Specialty</dt>
              <dd>Overseas Sales / Export Development</dd>
            </div>
            <div>
              <dt>Strength</dt>
              <dd>Lead Conversion, Negotiation, Account Growth</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>Korean / English Business Communication</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>New Market Entry & Long-term Buyer Relations</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-grid" id="profile">
        <div className="section-heading">
          <p className="section-kicker">Profile</p>
          <h2>브랜드의 해외 진출을 영업 언어로 번역합니다.</h2>
        </div>
        <div className="profile-panel">
          <p>
            제품의 강점을 시장 언어로 바꾸고, 바이어가 바로 판단할 수 있도록
            제안 구조를 설계하는 일에 익숙합니다. 단순 응대형 영업이 아니라
            시장 조사, 가격 전략, 제안서 구성, 협상 포인트 설계까지 함께
            움직이는 해외영업 담당자입니다.
          </p>
          <div className="market-tags">
            {focusMarkets.map((market) => (
              <span key={market}>{market}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-stack">
        <div className="section-heading narrow">
          <p className="section-kicker">Strengths</p>
          <h2>해외영업에서 제가 가장 강하게 기여하는 방식</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => (
            <article className="strength-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-grid accent">
        <div className="section-heading">
          <p className="section-kicker">Impact</p>
          <h2>숫자와 프로세스로 증명하는 실행력</h2>
        </div>
        <div className="impact-panel">
          <ul>
            {achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-stack" id="experience">
        <div className="section-heading narrow">
          <p className="section-kicker">Experience</p>
          <h2>실무 경험</h2>
        </div>
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.period}>
              <p className="timeline-period">{item.period}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-strip">
        <p className="section-kicker">Contact</p>
        <h2>해외 시장에서 더 멀리 가는 팀과 함께하고 싶습니다.</h2>
        <p>
          이메일, LinkedIn, 이력서 PDF 링크를 이 영역에 연결하면 바로 지원용
          포트폴리오로 활용할 수 있습니다.
        </p>
      </section>
    </main>
  );
}
