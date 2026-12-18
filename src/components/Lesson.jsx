import { displaySymbol, lessons } from "../data";
import { IconNo, IconOk } from "../icons";

export default function Lesson({ index, onHome, onLesson, onQuiz, onComplete }) {
  const lesson = lessons[index];
  const next = lessons[index + 1];

  return (
    <>
      <div className="top">
        <button className="btn o nav" type="button" onClick={onHome}>
          ‹ Home
        </button>
        <span className="mut">Bantas Master</span>
      </div>
      <div className="lesson-head">
        <div className="big">{displaySymbol(lesson.code)}</div>
        <div>
          <div className="mut">Aralin {index + 1} ng 11</div>
          <h1 className="lesson-title">{lesson.name}</h1>
        </div>
      </div>
      {lesson.intro ? <p className="lesson-copy">{lesson.intro}</p> : null}
      <p className="lesson-copy lesson-rule">{lesson.usage}</p>
      <div className="ex ok">
        <h3>
          <IconOk /> Wastong halimbawa
        </h3>
        {lesson.good.map((example) => (
          <div key={example}>{example}</div>
        ))}
      </div>
      <div className="ex no">
        <h3>
          <IconNo /> Maling halimbawa
        </h3>
        {lesson.bad.map((example) => (
          <div key={example}>{example}</div>
        ))}
      </div>
      <div className="row">
        <button className="btn" type="button" onClick={() => onComplete(index)}>
          {next ? `Natutunan ko na · Susunod: ${next.name}` : "Natutunan ko na · Tapusin"}
        </button>
        {index > 0 ? (
          <button className="btn o" type="button" onClick={() => onLesson(index - 1)}>
            ‹ Nakaraan
          </button>
        ) : null}
        <button className="btn o" type="button" onClick={onQuiz}>
          Subukan ang Pagsasanay
        </button>
      </div>
    </>
  );
}