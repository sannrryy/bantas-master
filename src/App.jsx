import { useState } from "react";
import Home from "./components/Home";
import Lesson from "./components/Lesson";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { IconSoundOff, IconSoundOn } from "./icons";
import { useSound } from "./useSound";

function loadDone() {
  try {
    return JSON.parse(localStorage.getItem("bm-done") || "{}");
  } catch {
    return {};
  }
}

export default function App() {
  const { muted, toggleMute, sfx } = useSound();
  const [view, setView] = useState("home");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [quizId, setQuizId] = useState(0);
  const [done, setDone] = useState(loadDone);
  const [result, setResult] = useState({ score: 0, wrong: {} });

  function show(nextView) {
    setView(nextView);
    window.scrollTo(0, 0);
  }

  function openLesson(index) {
    setLessonIndex(index);
    show("lesson");
  }

  function openQuiz() {
    setQuizId((id) => id + 1);
    show("quiz");
  }

  function completeLesson(index) {
    setDone((prev) => {
      const next = { ...prev, [index]: 1 };
      try {
        localStorage.setItem("bm-done", JSON.stringify(next));
      } catch {
        /* storage may be blocked */
      }
      return next;
    });
    sfx("done");
    if (index < 10) openLesson(index + 1);
    else show("home");
  }

  function finishQuiz(score, wrong) {
    setResult({ score, wrong });
    setView("result");
  }

  return (
    <>
      <div className="w">
        {view === "home" && <Home done={done} onLesson={openLesson} onQuiz={openQuiz} />}
        {view === "lesson" && (
          <Lesson
            index={lessonIndex}
            onHome={() => show("home")}
            onLesson={openLesson}
            onQuiz={openQuiz}
            onComplete={completeLesson}
          />
        )}
        {view === "quiz" && (
          <Quiz key={quizId} onExit={() => show("home")} onFinish={finishQuiz} sfx={sfx} />
        )}
        {view === "result" && (
          <Result
            score={result.score}
            wrong={result.wrong}
            onHome={() => show("home")}
            onQuiz={openQuiz}
            onLesson={openLesson}
          />
        )}
      </div>
      <button
        className="mb"
        type="button"
        onClick={toggleMute}
        aria-label="I-on o i-off ang tunog"
        aria-pressed={muted}
      >
        {muted ? <IconSoundOff /> : <IconSoundOn />}
      </button>
    </>
  );
}
