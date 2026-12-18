const steps = [
    {
      title: "Pumili ng aralin",
      text: "Sa Home, pindutin ang alinmang bantas sa listahan, o pindutin ang \"Magpatuloy\" para sa susunod na aralin. Basahin ang paliwanag, ang wastong halimbawa, at ang maling halimbawa. Pindutin ang \"Natutunan ko na\" kapag tapos na, at mamarkahan ang aralin.",
    },
    {
      title: "Ilagay ang pangalan",
      text: "Bago magsimula ng Pagsasanay, hihingan ka ng pangalan o palayaw. Ito ang lalabas sa leaderboard. Mapapalitan ito anumang oras sa Home.",
    },
    {
      title: "Sagutan ang Pagsasanay",
      text: "May 50 tanong. Pindutin ang patlang (ang kahong may tuldok-tuldok), saka piliin ang bantas sa ibaba. Kung maling bantas ang napili, pindutin ang \"Burahin\". Kapag napunan na ang lahat ng patlang, pindutin ang \"Suriin ang Sagot\".",
    },
    {
      title: "Basahin ang paliwanag",
      text: "Pagkatapos suriin, makikita ang wastong sagot at ang dahilan. Pindutin ang \"Susunod na tanong\" para magpatuloy. Puwedeng lumabas anumang oras gamit ang \"Lumabas\".",
    },
    {
      title: "Tingnan ang resulta",
      text: "Sa dulo, lalabas ang iskor mo, ang mga bantas na dapat pag-aralan muli (may button na \"Balikan\" papunta sa aralin), at ang leaderboard.",
    },
    {
      title: "Tunog",
      text: "Pindutin ang pabilog na button sa kanang itaas para i-on o i-off ang tunog.",
    },
  ];
  
  export default function HowTo({ onHome, onLesson }) {
    return (
      <>
        <div className="top">
          <button className="btn o nav" type="button" onClick={onHome}>
            ‹ Home
          </button>
          <span className="mut">Bantas Master</span>
        </div>
        <h1 className="lesson-title">Paano Gamitin</h1>
        <p className="mut lead">Sundin ang mga hakbang na ito para masulit ang app.</p>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="card step">
              <span className="step-num g">{index + 1}</span>
              <div>
                <h2 className="section">{step.title}</h2>
                <p className="step-text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="row">
          <button className="btn" type="button" onClick={() => onLesson(0)}>
            Simulan ang Aralin
          </button>
          <button className="btn o" type="button" onClick={onHome}>
            Bumalik sa Home
          </button>
        </div>
      </>
    );
  }