import { useState } from "react";
import Home from "./components/Home";
import HowTo from "./components/HowTo";
import Lesson from "./components/Lesson";
import NameForm from "./components/NameForm";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { questions } from "./data";
import { IconSoundOff, IconSoundOn } from "./icons";
import { isShared, loadName, saveName, submitScore } from "./leaderboard";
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
  const [name, setName] = useState(loadName);
  const [afterName, setAfterName] = useState("quiz");
  const [result, setResult] = useState({ score: 0, wrong: {}, board: [], id: 0 });

  function show(nextView) {
    setView(nextView);
    window.scrollTo(0, 0);
  }

  function openLesson(index) {
    setLessonIndex(index);
    show("lesson");
  }

  function startQuiz() {
    setQuizId((id) => id + 1);
    show("quiz");
  }

  function openQuiz() {
    if (!name) {
      setAfterName("quiz");
      show("name");
    } else {
      startQuiz();
    }
  }

  function editName() {
    setAfterName("home");
    show("name");
  }

  function submitName(value) {
    saveName(value);
    setName(value);
    if (afterName === "quiz") startQuiz();
    else show("home");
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

  async function finishQuiz(score, wrong) {
    setResult({ score, wrong, board: [], id: 0, loading: true });
    show("result");
    const { board, id, error } = await submitScore({ name, score, total: questions.length });
    setResult({ score, wrong, board, id, loading: false, error });
  }

  return (
    <>
      <div className="w">
        {view === "home" && (
          <Home
            done={done}
            name={name}
            onName={editName}
            onLesson={openLesson}
            onQuiz={openQuiz}
            onHelp={() => show("help")}
          />
        )}
        {view === "help" && <HowTo onHome={() => show("home")} onLesson={openLesson} />}
        {view === "name" && (
          <NameForm
            initial={name}
            cta={afterName === "quiz" ? "Simulan ang Pagsasanay" : "I-save"}
            onSubmit={submitName}
            onCancel={() => show("home")}
          />
        )}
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
            board={result.board}
            id={result.id}
            loading={result.loading}
            shared={isShared}
            error={result.error}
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