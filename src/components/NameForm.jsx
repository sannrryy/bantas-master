import { useState } from "react";

export default function NameForm({ initial, cta, onSubmit, onCancel }) {
  const [value, setValue] = useState(initial || "");
  const clean = value.trim();

  return (
    <>
      <div className="top">
        <button className="btn o nav" type="button" onClick={onCancel}>
          ‹ Home
        </button>
        <span className="mut">Bantas Master</span>
      </div>
      <form
        className="card name-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (clean) onSubmit(clean);
        }}
      >
        <h1 className="lesson-title">Ano ang pangalan mo?</h1>
        <p className="mut">
          Ilagay ang iyong pangalan o palayaw. Ito ang lalabas sa leaderboard pagkatapos ng
          pagsasanay.
        </p>
        <label className="sr" htmlFor="player-name">
          Pangalan o palayaw
        </label>
        <input
          id="player-name"
          className="input"
          type="text"
          value={value}
          maxLength={20}
          autoFocus
          autoComplete="nickname"
          placeholder="Halimbawa: Ana"
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="btn" type="submit" disabled={!clean}>
          {cta}
        </button>
      </form>
    </>
  );
}