import { displaySymbol, lessonIndexByCode, nameByCode, questions } from "../data";

export default function Result({
  score,
  wrong,
  board = [],
  id,
  loading,
  shared,
  error,
  onHome,
  onQuiz,
  onLesson,
}) {
  const total = questions.length;
  const percent = Math.round((score / total) * 100);
  const dash = ((351.9 * score) / total).toFixed(1);
  const weak = Object.keys(wrong)
    .sort((a, b) => wrong[b] - wrong[a])
    .slice(0, 4);
  const myIndex = board.findIndex((entry) => entry.id === id);
  const mine = myIndex > -1 ? board[myIndex] : null;
  const headline =
    percent >= 80 ? "Napakahusay!" : percent >= 50 ? "Magaling, ituloy mo!" : "Huwag sumuko, subukan muli!";

  return (
    <>
      <div className="top">
        <button className="btn o nav" type="button" onClick={onHome}>
          ‹ Home
        </button>
        <span className="mut">Bantas Master</span>
      </div>
      <div className="result">
        <svg className="ring" viewBox="0 0 140 140" role="img" aria-label={`${score} sa ${total} ang tama`}>
          <circle cx="70" cy="70" r="56" fill="none" stroke="var(--line)" strokeWidth="12" />
          <circle
            cx="70"
            cy="70"
            r="56"
            fill="none"
            stroke="var(--pri)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${dash} 351.9`}
            transform="rotate(-90 70 70)"
          />
          <text
            x="70"
            y="78"
            textAnchor="middle"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="28"
            fontWeight="700"
            fill="var(--ink)"
          >
            {score}/{total}
          </text>
        </svg>
        <h1 className="result-title">{headline}</h1>
        <p className="mut">
          Natapos mo ang Pagsasanay sa Pagtukoy ng Bantas ({percent}% ang tama).
        </p>
      </div>
      <div className="card review">
        <h2 className="section">{weak.length ? "Dapat pag-aralan muli" : "Walang maling bantas!"}</h2>
        <div className="wk">
          {weak.map((code) => (
            <div key={code} className="weak">
              <span>
                <b className="g">{displaySymbol(code)}</b> {nameByCode[code]}
              </span>
              <button
                className="btn o nav"
                type="button"
                onClick={() => onLesson(lessonIndexByCode(code))}
              >
                Balikan · {wrong[code]} mali
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="card review">
        <h2 className="section">Leaderboard</h2>
        {loading ? <p className="mut">Kinukuha ang leaderboard…</p> : null}
        <ol className="lb">
          {board.slice(0, 10).map((entry, index) => (
            <li key={entry.id} className={entry.id === id ? "lb-row me" : "lb-row"}>
              <span className="lb-rank">{index + 1}</span>
              <span className="lb-name">{entry.name}</span>
              <span className="lb-score">
                {entry.score}/{entry.total}
              </span>
            </li>
          ))}
          {mine && myIndex >= 10 ? (
            <li className="lb-row me">
              <span className="lb-rank">{myIndex + 1}</span>
              <span className="lb-name">{mine.name}</span>
              <span className="lb-score">
                {mine.score}/{mine.total}
              </span>
            </li>
          ) : null}
        </ol>
        <p className="mut lb-note">
          {error
            ? "Hindi makakonekta sa online leaderboard, kaya ang listahan sa device na ito ang ipinapakita."
            : shared
              ? "Makikita ng lahat ng gumagamit ang leaderboard na ito."
              : "Nakaimbak ang leaderboard sa device na ito."}
        </p>
      </div>
      <div className="row">
        <button className="btn" type="button" onClick={onQuiz}>
          Ulitin ang Pagsasanay
        </button>
        <button className="btn o" type="button" onClick={onHome}>
          Bumalik sa Home
        </button>
      </div>
    </>
  );
}