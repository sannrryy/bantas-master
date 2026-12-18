import { useRef, useState } from "react";
import { displaySymbol, glyph, nameByCode, questions, symbols } from "../data";
import { IconNo } from "../icons";

function emptyAnswers(index) {
  return questions[index].codes.split(" ").map(() => "");
}

export default function Quiz({ onExit, onFinish, sfx }) {
  const [qi, setQi] = useState(0);
  const [ans, setAns] = useState(() => emptyAnswers(0));
  const [cur, setCur] = useState(0);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const scoreRef = useRef(0);
  const wrongRef = useRef({});

  const question = questions[qi];
  const expected = question.codes.split(" ");
  const parts = question.text.split("_");
  const filled = ans.every((value) => value);
  const progress = Math.round(((qi + (checked ? 1 : 0)) / questions.length) * 100);

  function pick(code) {
    if (checked) return;
    sfx("tap");
    const next = [...ans];
    next[cur] = code;
    const empty = next.indexOf("");
    setAns(next);
    if (empty > -1) setCur(empty);
  }

  function selectSlot(index) {
    if (!checked) setCur(index);
  }

  function clearSlot() {
    if (checked) return;
    const next = [...ans];
    next[cur] = "";
    setAns(next);
  }

  function checkAnswer() {
    let ok = true;
    const wrong = { ...wrongRef.current };
    expected.forEach((answer, index) => {
      if (!answer.split("/").includes(ans[index])) {
        ok = false;
        const code = answer.split("/")[0];
        wrong[code] = (wrong[code] || 0) + 1;
      }
    });
    wrongRef.current = wrong;
    if (ok) scoreRef.current += 1;
    setCorrect(ok);
    setChecked(true);
    sfx(ok ? "ok" : "no");
  }

  function nextQuestion() {
    if (qi < questions.length - 1) {
      const next = qi + 1;
      setQi(next);
      setAns(emptyAnswers(next));
      setCur(0);
      setChecked(false);
      window.scrollTo(0, 0);
      return;
    }
    sfx(scoreRef.current / questions.length >= 0.5 ? "win" : "done");
    window.scrollTo(0, 0);
    onFinish(scoreRef.current, wrongRef.current);
  }

  const canonical = expected.map((answer) => answer.split("/")[0]);

  return (
    <>
      <div className="top">
        <button className="btn o nav" type="button" onClick={onExit}>
          <IconNo /> Lumabas
        </button>
        <span className="mut">
          {qi + 1} / {questions.length}
        </span>
      </div>
      <div className="bar quiz-bar">
        <i style={{ width: `${progress}%` }} />
      </div>
      <p className="mut prompt">Piliin ang angkop na bantas para sa bawat patlang.</p>
      <div className="card sent">
        {parts.map((part, index) => (
          <span key={`${qi}-${index}`}>
            {part}
            {index < expected.length ? (
              <button
                type="button"
                className={slotClass(checked, ans[index], cur === index, expected[index])}
                aria-label={`Patlang ${index + 1}`}
                onClick={() => selectSlot(index)}
              >
                {ans[index] ? glyph(ans, index) : ""}
              </button>
            ) : null}
          </span>
        ))}
      </div>
      {checked ? (
        <>
          <div className={correct ? "fb ok" : "fb no"}>
            <h3 className={correct ? "g fb-title good" : "g fb-title bad"}>
              {correct ? "Tama ang iyong sagot!" : "Hindi pa tama ang iyong sagot."}
            </h3>
            <div className="fb-answer">
              Wastong sagot:{" "}
              {parts.map((part, index) => (
                <span key={`ans-${index}`}>
                  {part}
                  {index < expected.length ? <b>{glyph(canonical, index)}</b> : null}
                </span>
              ))}
            </div>
            <div className="fb-explain">
              <b>Paliwanag:</b> {question.explain}
            </div>
          </div>
          <div className="row sb">
            <button className="btn" type="button" onClick={nextQuestion}>
              {qi < questions.length - 1 ? "Susunod na tanong ›" : "Tingnan ang resulta"}
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="keys">
            {Object.keys(symbols).map((code) => (
              <button key={code} className="key" type="button" onClick={() => pick(code)}>
                <b>{displaySymbol(code)}</b>
                {nameByCode[code]}
              </button>
            ))}
            <button className="key" type="button" onClick={clearSlot}>
              Burahin
            </button>
          </div>
          <div className="row sb">
            <button className="btn" type="button" disabled={!filled} onClick={checkAnswer}>
              Suriin ang Sagot
            </button>
          </div>
        </>
      )}
    </>
  );
}

function slotClass(checked, value, active, expected) {
  if (checked) {
    return expected.split("/").includes(value) ? "slot right" : "slot wrong";
  }
  return `slot${value ? " f" : ""}${active ? " a" : ""}`;
}