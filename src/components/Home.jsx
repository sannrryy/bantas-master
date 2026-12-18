import { displaySymbol, lessons } from "../data";
import { IconOk } from "../icons";

export default function Home({ done, name, onName, onLesson, onQuiz, onHelp }) {
  const finishedCount = Object.keys(done).length;
  const allDone = finishedCount === lessons.length;
  let nextIndex = 0;
  for (let i = 0; i < lessons.length; i++) {
    if (!done[i]) {
      nextIndex = i;
      break;
    }
  }
  const next = lessons[nextIndex];
  const progress = Math.round((finishedCount / lessons.length) * 100);

  return (
    <>
      <div className="top">
        <button className="brand" type="button" onClick={() => window.scrollTo(0, 0)}>
          Bantas Master
        </button>
        <button className="btn o nav" type="button" onClick={onHelp}>
          Paano Gamitin
        </button>
      </div>
      <h1 className="title">Matutong magbantas nang wasto.</h1>
      <p className="mut greet">
        {name ? (
          <>
            Kumusta, <b>{name}</b>!{" "}
            <button className="link" type="button" onClick={onName}>
              Palitan ang pangalan
            </button>
          </>
        ) : (
          "Maglalagay ka ng pangalan o palayaw bago magsimula ng pagsasanay."
        )}
      </p>
      <p className="mut lead">
        Digital na kagamitang pampagtuturo sa wastong paggamit ng mga bantas sa
        pang-akademikong pagsulat.
      </p>
      <div className="hero">
        <div className="kicker">{finishedCount ? "Ituloy ang aralin" : "Simulan ang aralin"}</div>
        <div className="g hero-title">
          {allDone
            ? "Natapos mo na ang lahat ng aralin!"
            : `${nextIndex + 1}. ${next.name} ( ${displaySymbol(next.code)} )`}
        </div>
        <div className="bar">
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="hero-meta">{finishedCount} sa 11 bantas ang natapos</div>
        <div>
          <button
            className="btn hero-btn"
            type="button"
            onClick={() => onLesson(allDone ? 0 : nextIndex)}
          >
            {allDone ? "Balikan ang mga aralin" : "Magpatuloy"}
          </button>
        </div>
      </div>
      <h2 className="section">Mga Bantas</h2>
      <div className="grid">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.code}
            className={done[index] ? "tile d" : "tile"}
            type="button"
            onClick={() => onLesson(index)}
          >
            <b>{displaySymbol(lesson.code)}</b>
            {index + 1}. {lesson.name}
            {done[index] ? (
              <>
                {" "}
                <IconOk />
              </>
            ) : null}
          </button>
        ))}
        <button className="tile p" type="button" onClick={onQuiz}>
          <b>50</b>
          Pagsasanay
        </button>
      </div>
    </>
  );
}