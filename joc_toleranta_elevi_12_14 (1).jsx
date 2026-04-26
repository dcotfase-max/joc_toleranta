import React, { useMemo, useState } from "react";

function SvgIcon({ type, size = 32 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const icons = {
    users: (
      <svg {...common}>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    message: (
      <svg {...common}>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      </svg>
    ),
    shield: (
      <svg {...common}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    sparkles: (
      <svg {...common}>
        <path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3z" />
        <path d="M19 14l.9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14z" />
        <path d="M5 14l.9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14z" />
      </svg>
    ),
    heart: (
      <svg {...common}>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
        <path d="M12 5.6v15" />
      </svg>
    ),
    check: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    x: (
      <svg {...common}>
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    ),
    trophy: (
      <svg {...common}>
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
        <path d="M5 5H3v3a4 4 0 0 0 4 4" />
        <path d="M19 5h2v3a4 4 0 0 1-4 4" />
      </svg>
    ),
    rotate: (
      <svg {...common}>
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 3v6h6" />
      </svg>
    ),
  };

  return icons[type] || icons.check;
}

const questions = [
  {
    title: "Colegul nou",
    icon: "users",
    situation: "În clasa ta vine un coleg nou. Vorbește mai greu limba română și pare emoționat.",
    info: "Toleranța începe când avem răbdare cu oamenii care au nevoie de timp să se adapteze.",
    answers: [
      {
        text: "Râd împreună cu alți colegi pentru că vorbește diferit.",
        points: 0,
        feedback: "Nu este o reacție tolerantă. Râsul îl poate face să se simtă respins și rușinat.",
      },
      {
        text: "Îl ignor. Nu am nimic cu el, dar nici nu mă implic.",
        points: 1,
        feedback: "Este mai bine decât să râzi, dar toleranța înseamnă și deschidere, nu doar lipsa răutății.",
      },
      {
        text: "Îl salut, îl ajut dacă are nevoie și îi dau timp să se obișnuiască.",
        points: 2,
        feedback: "Excelent. Ai ales respectul, răbdarea și includerea.",
      },
    ],
  },
  {
    title: "Opinie diferită",
    icon: "message",
    situation: "Un coleg are o părere diferită de a ta la o discuție din clasă.",
    info: "A fi tolerant nu înseamnă să fii de acord cu toată lumea. Înseamnă să poți asculta fără să jignești.",
    answers: [
      {
        text: "Îi spun că nu știe nimic și că părerea lui este greșită.",
        points: 0,
        feedback: "Asta poate bloca discuția și poate deveni jignitor. Poți contrazice o idee fără să ataci persoana.",
      },
      {
        text: "Nu spun nimic, dar mă enervez și îl judec în gând.",
        points: 1,
        feedback: "Nu ai rănit pe nimeni, dar nu ai exersat cu adevărat dialogul. Poți răspunde calm.",
      },
      {
        text: "Spun: «Eu văd lucrurile altfel, dar îți respect punctul de vedere.»",
        points: 2,
        feedback: "Foarte bine. Ai separat ideea de persoană și ai păstrat respectul.",
      },
    ],
  },
  {
    title: "Glumă sau jignire?",
    icon: "shield",
    situation: "Un grup face glume repetate despre hainele unui coleg. Colegul zâmbește forțat, dar pare deranjat.",
    info: "Toleranța nu înseamnă să accepți bullying-ul. Când o glumă rănește, nu mai este doar glumă.",
    answers: [
      {
        text: "Râd și eu, ca să nu par diferit de grup.",
        points: 0,
        feedback: "Râsul poate încuraja comportamentul. Uneori presiunea grupului ne face să alegem greșit.",
      },
      {
        text: "Nu râd, dar nici nu spun nimic.",
        points: 1,
        feedback: "Este un pas mai bun, dar colegul poate avea nevoie de sprijin. Tăcerea nu oprește mereu situația.",
      },
      {
        text: "Spun calm că nu este ok sau schimb subiectul ca să opresc glumele.",
        points: 2,
        feedback: "Corect. Toleranța cere și curaj: să nu participi la umilirea altcuiva.",
      },
    ],
  },
  {
    title: "În mediul online",
    icon: "sparkles",
    situation: "Pe un grup online vezi un comentariu cu care nu ești de acord.",
    info: "Toleranța se vede și pe internet. Un ecran nu justifică lipsa de respect.",
    answers: [
      {
        text: "Scriu imediat un comentariu ironic, ca să vadă toți că am dreptate.",
        points: 0,
        feedback: "Ironia poate aprinde conflictul. În online, cuvintele rămân și pot răni mai mult decât pare.",
      },
      {
        text: "Dau unfollow sau ignor, fără să mă implic.",
        points: 1,
        feedback: "Uneori e sănătos să nu intri în conflict. Totuși, dacă răspunzi, fă-o civilizat.",
      },
      {
        text: "Răspund calm sau aleg să nu continui discuția dacă devine agresivă.",
        points: 2,
        feedback: "Foarte bine. Ai ales autocontrolul și respectul.",
      },
    ],
  },
  {
    title: "Hobby diferit",
    icon: "heart",
    situation: "Majoritatea colegilor vor fotbal. Un coleg preferă desenul și nu vrea să joace.",
    info: "Oamenii au interese diferite. Toleranța înseamnă să nu transformi diferența într-o etichetă negativă.",
    answers: [
      {
        text: "Îi spun că este plictisitor și că ar trebui să fie ca restul.",
        points: 0,
        feedback: "Nu este corect. Nimeni nu trebuie să fie identic cu grupul ca să fie acceptat.",
      },
      {
        text: "Îl las în pace și merg mai departe.",
        points: 1,
        feedback: "Este acceptabil, dar poți merge mai departe: poți arăta interes față de ce îi place.",
      },
      {
        text: "Îl întreb ce desenează și îl accept chiar dacă avem pasiuni diferite.",
        points: 2,
        feedback: "Excelent. Ai ales curiozitatea și respectul pentru diferențe.",
      },
    ],
  },
  {
    title: "Respect fără aprobare totală",
    icon: "check",
    situation: "Un coleg are un stil de muzică, haine și exprimare care nu îți place deloc.",
    info: "Toleranța nu cere să îți placă tot. Cere să nu umilești și să nu respingi omul doar pentru că e diferit.",
    answers: [
      {
        text: "Îl evit și îi spun altora că este ciudat.",
        points: 0,
        feedback: "Etichetele pot izola o persoană. Diferența nu este un motiv pentru respingere.",
      },
      {
        text: "Nu îmi place stilul lui, dar nu comentez urât.",
        points: 1,
        feedback: "Este un început bun. Ai evitat jignirea, dar poți adăuga și respect activ.",
      },
      {
        text: "Îl tratez normal. Nu trebuie să fim la fel ca să ne respectăm.",
        points: 2,
        feedback: "Răspuns matur. Toleranța înseamnă respect chiar și fără asemănare.",
      },
    ],
  },
];

const styles = {
  page: {
    minHeight: "100vh",
    padding: "20px",
    background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 48%, #e0e7ff 100%)",
    color: "#0f172a",
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  container: {
    maxWidth: "1080px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "20px",
    borderRadius: "28px",
    background: "rgba(255,255,255,0.88)",
    padding: "22px",
    boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
  },
  headerGrid: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    gap: "18px",
    alignItems: "center",
  },
  eyebrow: {
    margin: 0,
    fontSize: "13px",
    fontWeight: 800,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#1d4ed8",
  },
  h1: {
    margin: "6px 0 0",
    fontSize: "clamp(34px, 6vw, 58px)",
    lineHeight: 1,
    fontWeight: 950,
    letterSpacing: "-0.04em",
  },
  subtitle: {
    maxWidth: "720px",
    margin: "12px 0 0",
    color: "#475569",
    fontSize: "18px",
    lineHeight: 1.55,
  },
  scoreBox: {
    minWidth: "120px",
    borderRadius: "22px",
    background: "#1d4ed8",
    color: "white",
    padding: "18px 22px",
    textAlign: "center",
    boxShadow: "0 14px 30px rgba(29, 78, 216, 0.25)",
  },
  scoreLabel: {
    margin: 0,
    fontSize: "13px",
    opacity: 0.9,
  },
  score: {
    margin: "2px 0 0",
    fontSize: "32px",
    fontWeight: 950,
  },
  card: {
    borderRadius: "30px",
    background: "white",
    padding: "28px",
    boxShadow: "0 22px 60px rgba(15, 23, 42, 0.12)",
  },
  startGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "24px",
  },
  badge: {
    display: "inline-flex",
    borderRadius: "999px",
    background: "#dbeafe",
    color: "#1e40af",
    padding: "9px 14px",
    fontWeight: 850,
    fontSize: "14px",
  },
  h2: {
    margin: "16px 0 0",
    fontSize: "34px",
    lineHeight: 1.1,
    fontWeight: 950,
  },
  textBlock: {
    marginTop: "18px",
    display: "grid",
    gap: "10px",
    color: "#334155",
    fontSize: "18px",
    lineHeight: 1.5,
  },
  note: {
    marginTop: "22px",
    borderRadius: "22px",
    background: "#fffbeb",
    padding: "16px",
    color: "#334155",
    lineHeight: 1.5,
  },
  noteTitle: {
    margin: "0 0 4px",
    fontWeight: 900,
    color: "#78350f",
  },
  primaryButton: {
    border: 0,
    cursor: "pointer",
    marginTop: "22px",
    borderRadius: "18px",
    background: "#1d4ed8",
    color: "white",
    padding: "16px 24px",
    fontSize: "17px",
    fontWeight: 900,
    boxShadow: "0 14px 25px rgba(29, 78, 216, 0.22)",
  },
  bluePanel: {
    borderRadius: "28px",
    background: "linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)",
    color: "white",
    padding: "26px",
    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.16)",
  },
  list: {
    marginTop: "16px",
    paddingLeft: "18px",
    lineHeight: 1.8,
    opacity: 0.96,
  },
  progressWrap: {
    height: "16px",
    background: "white",
    borderRadius: "999px",
    overflow: "hidden",
    boxShadow: "inset 0 1px 3px rgba(15, 23, 42, 0.18)",
    marginBottom: "18px",
  },
  progressBar: {
    height: "100%",
    background: "#1d4ed8",
    transition: "width 300ms ease",
  },
  questionHeader: {
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
    marginBottom: "20px",
  },
  iconBox: {
    borderRadius: "20px",
    background: "#dbeafe",
    color: "#1e40af",
    padding: "14px",
    display: "inline-flex",
  },
  questionCount: {
    margin: 0,
    color: "#1d4ed8",
    fontWeight: 900,
  },
  questionTitle: {
    margin: "4px 0 0",
    fontSize: "34px",
    lineHeight: 1.1,
    fontWeight: 950,
  },
  situation: {
    borderRadius: "22px",
    background: "#f8fafc",
    padding: "18px",
    fontSize: "19px",
    lineHeight: 1.55,
    color: "#1e293b",
  },
  remember: {
    marginTop: "14px",
    borderRadius: "22px",
    background: "#eff6ff",
    padding: "16px",
    color: "#334155",
    lineHeight: 1.55,
  },
  answers: {
    marginTop: "22px",
    display: "grid",
    gap: "12px",
  },
  answerButton: {
    width: "100%",
    borderRadius: "22px",
    border: "2px solid #e2e8f0",
    background: "white",
    padding: "16px",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "17px",
    fontWeight: 760,
    color: "#0f172a",
    transition: "all 160ms ease",
  },
  answerContent: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  letter: {
    flexShrink: 0,
    width: "30px",
    height: "30px",
    borderRadius: "999px",
    background: "#f1f5f9",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 950,
    fontSize: "13px",
  },
  feedback: {
    marginTop: "22px",
    borderRadius: "26px",
    background: "white",
    padding: "20px",
    boxShadow: "0 12px 35px rgba(15, 23, 42, 0.1)",
  },
  feedbackGrid: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  feedbackTitle: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 950,
  },
  feedbackText: {
    margin: "6px 0 0",
    color: "#334155",
    fontSize: "17px",
    lineHeight: 1.55,
  },
  points: {
    margin: "12px 0 0",
    fontWeight: 900,
    color: "#1e40af",
  },
  resultCenter: {
    textAlign: "center",
  },
  bigEmoji: {
    fontSize: "76px",
    lineHeight: 1,
  },
  resultTitle: {
    margin: "14px 0 0",
    fontSize: "40px",
    lineHeight: 1.1,
    fontWeight: 950,
  },
  resultText: {
    maxWidth: "760px",
    margin: "14px auto 0",
    fontSize: "20px",
    lineHeight: 1.55,
    color: "#334155",
  },
  finalScore: {
    maxWidth: "360px",
    margin: "24px auto 0",
    borderRadius: "28px",
    background: "#1d4ed8",
    color: "white",
    padding: "24px",
  },
  history: {
    marginTop: "28px",
    display: "grid",
    gap: "12px",
  },
  historyItem: {
    borderRadius: "18px",
    background: "#f8fafc",
    padding: "16px",
  },
  historyTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "center",
  },
  historyTitle: {
    margin: 0,
    fontWeight: 950,
  },
  historyPoints: {
    margin: 0,
    color: "#1e40af",
    fontWeight: 900,
  },
  historyFeedback: {
    margin: "6px 0 0",
    color: "#475569",
    fontSize: "14px",
    lineHeight: 1.5,
  },
  footerNote: {
    marginTop: "28px",
    borderRadius: "26px",
    background: "#fffbeb",
    padding: "20px",
    color: "#1e293b",
  },
  center: {
    display: "flex",
    justifyContent: "center",
  },
};

function getAnswerStyle(selected, index, answer) {
  const chosen = selected === index;
  const correct = answer.points === 2;

  if (selected === null) {
    return {
      ...styles.answerButton,
    };
  }

  if (chosen && correct) {
    return {
      ...styles.answerButton,
      borderColor: "#22c55e",
      background: "#f0fdf4",
    };
  }

  if (chosen) {
    return {
      ...styles.answerButton,
      borderColor: "#f87171",
      background: "#fef2f2",
    };
  }

  if (correct) {
    return {
      ...styles.answerButton,
      borderColor: "#86efac",
      background: "#f0fdf4",
    };
  }

  return {
    ...styles.answerButton,
    opacity: 0.68,
    cursor: "default",
  };
}

const getResult = (score, maxScore) => {
  const percent = Math.round((score / maxScore) * 100);
  if (percent >= 85) {
    return {
      title: "Nivel: Campion al toleranței",
      text: "Ai înțeles că respectul nu înseamnă să fim toți la fel. Ai ales empatie, autocontrol și curaj.",
      badge: "🏆",
    };
  }
  if (percent >= 55) {
    return {
      title: "Nivel: Pe drumul cel bun",
      text: "Ai multe reacții bune, dar uneori poți trece de la simpla evitare la sprijin activ.",
      badge: "🌱",
    };
  }
  return {
    title: "Nivel: Mai ai de exersat",
    text: "Ai ocazia să lucrezi la ascultare, răbdare și respect. Toleranța se învață prin alegeri mici, zi de zi.",
    badge: "🔄",
  };
};

function runSelfTests() {
  console.assert(questions.length === 6, "Test: aplicația trebuie să aibă 6 întrebări.");
  console.assert(questions.every((q) => q.answers.length === 3), "Test: fiecare întrebare trebuie să aibă 3 răspunsuri.");
  console.assert(questions.every((q) => q.answers.some((a) => a.points === 2)), "Test: fiecare întrebare trebuie să aibă un răspuns de 2 puncte.");
  console.assert(questions.every((q) => q.answers.every((a) => [0, 1, 2].includes(a.points))), "Test: punctajele trebuie să fie 0, 1 sau 2.");
  console.assert(getResult(12, 12).title.includes("Campion"), "Test: scor maxim = Campion al toleranței.");
  console.assert(getResult(7, 12).title.includes("Pe drumul"), "Test: scor mediu = Pe drumul cel bun.");
  console.assert(getResult(3, 12).title.includes("Mai ai"), "Test: scor mic = Mai ai de exersat.");
}

runSelfTests();

export default function ToleranceQuizApp() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  const maxScore = questions.length * 2;
  const question = current < questions.length ? questions[current] : null;
  const isLast = current === questions.length - 1;
  const progress = Math.round(((current + (selected !== null ? 1 : 0)) / questions.length) * 100);
  const result = useMemo(() => getResult(score, maxScore), [score, maxScore]);

  const chooseAnswer = (answer, index) => {
    if (selected !== null || !question) return;
    setSelected(index);
    setScore((prev) => prev + answer.points);
    setHistory((prev) => [
      ...prev,
      {
        question: question.title,
        answer: answer.text,
        points: answer.points,
        feedback: answer.feedback,
      },
    ]);
  };

  const nextQuestion = () => {
    if (isLast) {
      setCurrent(questions.length);
      setSelected(null);
      return;
    }
    setCurrent((prev) => prev + 1);
    setSelected(null);
  };

  const restart = () => {
    setStarted(false);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setHistory([]);
  };

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.headerGrid} className="responsive-header">
            <div>
              <p style={styles.eyebrow}>Mini-joc educațional</p>
              <h1 style={styles.h1}>Alegi sau Judeci?</h1>
              <p style={styles.subtitle}>
                Un quiz interactiv despre toleranță, respect, empatie și comportament responsabil în clasă și online.
              </p>
            </div>
            <div style={styles.scoreBox}>
              <p style={styles.scoreLabel}>Scor</p>
              <p style={styles.score}>{score}/{maxScore}</p>
            </div>
          </div>
        </header>

        {!started ? (
          <section style={styles.card}>
            <div style={styles.startGrid} className="responsive-grid">
              <div>
                <div style={styles.badge}>Pentru elevi 12–14 ani</div>
                <h2 style={styles.h2}>Cum se joacă?</h2>
                <div style={styles.textBlock}>
                  <p>1. Citești o situație din viața reală.</p>
                  <p>2. Alegi una dintre cele 3 variante.</p>
                  <p>3. Primești feedback instant.</p>
                  <p>4. La final vezi nivelul tău de toleranță.</p>
                </div>
                <div style={styles.note}>
                  <p style={styles.noteTitle}>Important:</p>
                  <p style={{ margin: 0 }}>Toleranța nu înseamnă să accepți bullying-ul. Înseamnă să respecți oamenii, chiar dacă sunt diferiți de tine.</p>
                </div>
                <button type="button" onClick={() => setStarted(true)} style={styles.primaryButton}>
                  Începe jocul
                </button>
              </div>

              <div style={styles.bluePanel}>
                <SvgIcon type="trophy" size={56} />
                <h3 style={{ margin: "16px 0 0", fontSize: "26px", fontWeight: 950 }}>Ce înveți?</h3>
                <ul style={styles.list}>
                  <li>să asculți fără să judeci repede;</li>
                  <li>să îți spui opinia fără jigniri;</li>
                  <li>să recunoști diferența dintre glumă și bullying;</li>
                  <li>să ai curaj să alegi respectul.</li>
                </ul>
              </div>
            </div>
          </section>
        ) : current < questions.length && question ? (
          <section>
            <div style={styles.progressWrap} aria-label="Progres joc">
              <div style={{ ...styles.progressBar, width: `${progress}%` }} />
            </div>

            <div style={styles.card}>
              <div style={styles.questionHeader}>
                <div style={styles.iconBox}>
                  <SvgIcon type={question.icon} />
                </div>
                <div>
                  <p style={styles.questionCount}>Întrebarea {current + 1} din {questions.length}</p>
                  <h2 style={styles.questionTitle}>{question.title}</h2>
                </div>
              </div>

              <div style={styles.situation}>{question.situation}</div>

              <div style={styles.remember}>
                <strong style={{ color: "#1e3a8a" }}>De reținut: </strong>
                {question.info}
              </div>

              <div style={styles.answers}>
                {question.answers.map((answer, index) => (
                  <button
                    key={answer.text}
                    type="button"
                    onClick={() => chooseAnswer(answer, index)}
                    style={getAnswerStyle(selected, index, answer)}
                    disabled={selected !== null}
                  >
                    <span style={styles.answerContent}>
                      <span style={styles.letter}>{String.fromCharCode(65 + index)}</span>
                      <span>{answer.text}</span>
                    </span>
                  </button>
                ))}
              </div>

              {selected !== null && (
                <div style={styles.feedback}>
                  <div style={styles.feedbackGrid}>
                    <span style={{ color: question.answers[selected].points === 2 ? "#16a34a" : "#ef4444" }}>
                      <SvgIcon type={question.answers[selected].points === 2 ? "check" : "x"} />
                    </span>
                    <div>
                      <p style={styles.feedbackTitle}>Feedback instant</p>
                      <p style={styles.feedbackText}>{question.answers[selected].feedback}</p>
                      <p style={styles.points}>Puncte primite: +{question.answers[selected].points}</p>
                    </div>
                  </div>
                  <button type="button" onClick={nextQuestion} style={styles.primaryButton}>
                    {isLast ? "Vezi rezultatul" : "Următoarea întrebare"}
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section style={styles.card}>
            <div style={styles.resultCenter}>
              <div style={styles.bigEmoji}>{result.badge}</div>
              <h2 style={styles.resultTitle}>{result.title}</h2>
              <p style={styles.resultText}>{result.text}</p>
              <div style={styles.finalScore}>
                <p style={{ margin: 0, fontSize: "13px", letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.9 }}>Scor final</p>
                <p style={{ margin: "4px 0 0", fontSize: "54px", fontWeight: 950 }}>{score}/{maxScore}</p>
              </div>
            </div>

            <div style={styles.history}>
              {history.map((item, index) => (
                <div key={`${item.question}-${index}`} style={styles.historyItem}>
                  <div style={styles.historyTop}>
                    <p style={styles.historyTitle}>{index + 1}. {item.question}</p>
                    <p style={styles.historyPoints}>+{item.points} puncte</p>
                  </div>
                  <p style={styles.historyFeedback}>{item.feedback}</p>
                </div>
              ))}
            </div>

            <div style={styles.footerNote}>
              <p style={{ margin: 0, fontSize: "21px", fontWeight: 950, color: "#78350f" }}>Provocare pentru clasă</p>
              <p style={{ margin: "8px 0 0", fontSize: "18px", lineHeight: 1.55 }}>
                Alege o situație din joc și discută cu un coleg: ce ai face în realitate și de ce?
              </p>
            </div>

            <div style={styles.center}>
              <button type="button" onClick={restart} style={styles.primaryButton}>
                Reia jocul
              </button>
            </div>
          </section>
        )}
      </div>

      <style>{`
        * { box-sizing: border-box; }
        button:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(0.98); }
        button:active:not(:disabled) { transform: translateY(0); }
        button:focus-visible { outline: 4px solid rgba(37, 99, 235, 0.25); outline-offset: 2px; }
        @media (max-width: 760px) {
          .responsive-header, .responsive-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
