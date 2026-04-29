import { useState, useEffect } from "react";
import "./App.css";

const VIBES = [
  { id: "clean", label: "Clean Girl", emoji: "🤍" },
  { id: "coquette", label: "Coquette", emoji: "🎀" },
  { id: "street", label: "Streetwear", emoji: "🔥" },
  { id: "oldmoney", label: "Old Money", emoji: "🏛️" },
  { id: "darkacademia", label: "Dark Academia", emoji: "📖" },
  { id: "softgirl", label: "Soft Girl", emoji: "🧸" },
];

const OCCASIONS = [
  { id: "skole", label: "Skole", emoji: "📚" },
  { id: "fest", label: "Fest", emoji: "🪩" },
  { id: "date", label: "Date", emoji: "🕯️" },
  { id: "kaffe", label: "Kaffe med venner", emoji: "☕" },
];

const WEATHER = [
  { id: "regn", label: "Regn", emoji: "🌧️" },
  { id: "sol", label: "Sol", emoji: "☀️" },
  { id: "kaldt", label: "Kaldt", emoji: "❄️" },
  { id: "overskyet", label: "Overskyet", emoji: "☁️" },
];

const ENERGY = [
  { id: "lav", label: "Lav – 5 min max", emoji: "😴" },
  { id: "middels", label: "Middels", emoji: "✌️" },
  { id: "hoy", label: "Høy – full glam", emoji: "💅" },
];

function generateOutfit(vibe, occasion, weather, energy, pinterestLink) {
  const outfits = {
    clean: {
      base: "Hvite straight-leg jeans, fitted ribbestrikk topp i beige, minimalistiske gullringer",
      shoes: "hvite sneakers eller loafers",
      hair: "slick low bun med midtskill",
    },
    coquette: {
      base: "Mini-skjørt med blonder, off-shoulder topp, sateng sløyfe i håret",
      shoes: "Mary Janes eller ballet flats",
      hair: "half-up med sløyfe, loose curls",
    },
    street: {
      base: "Baggy cargo pants, cropped oversized hoodie, chunky chain",
      shoes: "Nike Dunks eller New Balance 550",
      hair: "messy ponytail med cap",
    },
    oldmoney: {
      base: "Plissert dressbukse i beige, cashmere V-neck over skjorte, perleøredobber",
      shoes: "loafers i skinn",
      hair: "blowout eller velvet headband",
    },
    darkacademia: {
      base: "Mørk plissert midi-skjørt, tucked-in button-up, oversized strikkvest",
      shoes: "Dr. Martens eller Chelsea boots",
      hair: "messy french twist med løse slynger",
    },
    softgirl: {
      base: "Lys mom jeans, pastell cardigan over hvit crop top, perlehalskjede",
      shoes: "Converse eller hvite platform sneakers",
      hair: "space buns eller butterfly clips",
    },
  };

  const occasionTips = {
    skole: "Hold det praktisk – ryggsekkvennlig og comfy nok til en lang dag.",
    fest: "Swap til statement earrings og en mørkere lip. Kveldsvibe activated.",
    date: "Velg noe du føler deg 10/10 i. Confidence er det beste tilbehøret.",
    kaffe: "Cozy men cute. Tenk 'tilfeldigvis veldig bra kledd'.",
  };

  const weatherTips = {
    regn: "Legg til vanntett jakke + Chelsea boots. Trondheim-proof. ☔",
    sol: "Solbriller + lett lag som kan tas av. Sjelden, nyt det. 😎",
    kaldt: "Puff jacket eller lang ullkåpe + skjerf + varme hansker.",
    overskyet: "Lett jakke holder. Layer-game er key.",
  };

  const energyTips = {
    lav: "Minimal effort, maximum slay. Basics + én statement piece.",
    middels: "Litt ekstra accessories og kanskje et makeup-touch.",
    hoy: "Full styling – hair, makeup, jewelry, bag. Main character energy.",
  };

  const o = outfits[vibe];
  const pieces = [o.base, `Sko: ${o.shoes}`, `Hår: ${o.hair}`];

  const tips = [
    occasionTips[occasion],
    weatherTips[weather],
    energyTips[energy],
  ];

  if (pinterestLink.trim()) {
    tips.push("Sjekk boardet ditt for fargeinpo og match med outfitet ✨");
  }

  return { pieces, tips };
}

function ChipSelect({ options, value, onChange, columns = 2 }) {
  const gridClass = `chip-grid cols-${columns}`;
  return (
    <div className={gridClass}>
      {options.map((opt) => (
        <button
          key={opt.id}
          className={`chip ${value === opt.id ? "selected" : ""}`}
          onClick={() => onChange(opt.id)}
        >
          <span className="chip-emoji">{opt.emoji}</span>
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}

function App() {
  const [step, setStep] = useState(0);
  const [vibe, setVibe] = useState("");
  const [occasion, setOccasion] = useState("");
  const [weather, setWeather] = useState("");
  const [energy, setEnergy] = useState("");
  const [pinterestLink, setPinterestLink] = useState("");
  const [result, setResult] = useState(null);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    setFadeIn(false);
    const t = setTimeout(() => setFadeIn(true), 50);
    return () => clearTimeout(t);
  }, [step, result]);

  const handleGenerate = () => {
    const r = generateOutfit(vibe, occasion, weather, energy, pinterestLink);
    setResult(r);
  };

  const reset = () => {
    setStep(0);
    setVibe("");
    setOccasion("");
    setWeather("");
    setEnergy("");
    setPinterestLink("");
    setResult(null);
  };

  const canProceed = () => {
    if (step === 0) return vibe !== "";
    if (step === 1) return occasion !== "";
    if (step === 2) return weather !== "";
    if (step === 3) return energy !== "";
    return true;
  };

  const renderProgressDots = () => (
    <div className="progress-dots">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className={`progress-dot ${i <= step ? "active" : ""} ${i === step ? "current" : ""}`}
        />
      ))}
    </div>
  );

  const renderSectionLabel = (title, subtitle) => (
    <div className="section-label">
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );

  const renderNextButton = (label = "Neste →") => (
    <button
      className="btn-next"
      onClick={() => setStep(step + 1)}
      disabled={!canProceed()}
    >
      {label}
    </button>
  );

  const renderBackButton = () =>
    step > 0 &&
    !result && (
      <button className="btn-back" onClick={() => setStep(step - 1)}>
        ← Tilbake
      </button>
    );

  const renderResult = () => (
    <div className={`step-content ${fadeIn ? "visible" : ""}`}>
      <div className="result-icon">
        <div className="emoji">✨</div>
        <h2>Your Outfit</h2>
      </div>

      <div className="result-outfit">
        {result.pieces.map((p, i) => (
          <div key={i} className="result-outfit-line">
            {p}
          </div>
        ))}
      </div>

      <div className="result-tips">
        <h3>Styling tips</h3>
        {result.tips.map((t, i) => (
          <p key={i}>• {t}</p>
        ))}
      </div>

      <button className="btn-reset" onClick={reset}>
        Start på nytt
      </button>
    </div>
  );

  const renderStep = () => {
    if (result) return renderResult();

    const steps = {
      0: (
        <>
          {renderSectionLabel("Velg din vibe", "Hva matcher Pinterest-boardet ditt?")}
          <ChipSelect options={VIBES} value={vibe} onChange={setVibe} columns={2} />
          {renderNextButton()}
        </>
      ),
      1: (
        <>
          {renderSectionLabel("Anledning", "Hvor skal du?")}
          <ChipSelect options={OCCASIONS} value={occasion} onChange={setOccasion} columns={2} />
          {renderNextButton()}
          {renderBackButton()}
        </>
      ),
      2: (
        <>
          {renderSectionLabel("Været i dag", "Trondheim-været er uforutsigbart...")}
          <ChipSelect options={WEATHER} value={weather} onChange={setWeather} columns={2} />
          {renderNextButton()}
          {renderBackButton()}
        </>
      ),
      3: (
        <>
          {renderSectionLabel("Energinivå", "Hvor mye effort orker du?")}
          <ChipSelect options={ENERGY} value={energy} onChange={setEnergy} columns={1} />
          {renderNextButton()}
          {renderBackButton()}
        </>
      ),
      4: (
        <>
          {renderSectionLabel("Pinterest-link", "Valgfritt – lim inn board eller profil")}
          <input
            className="pinterest-input"
            type="text"
            placeholder="https://pinterest.com/..."
            value={pinterestLink}
            onChange={(e) => setPinterestLink(e.target.value)}
          />
          <button className="btn-next" onClick={handleGenerate}>
            Generer outfit ✨
          </button>
          {renderBackButton()}
        </>
      ),
    };

    return (
      <div className={`step-content ${fadeIn ? "visible" : ""}`}>
        {steps[step]}
      </div>
    );
  };

  return (
    <div className="app">
      {!result && (
        <div className="header">
          <h1>
            outfit<span className="dot">.</span>
          </h1>
          <p>din personlige stylist</p>
        </div>
      )}

      <div className="card">
        {!result && renderProgressDots()}
        {renderStep()}
      </div>

      <div className="footer">look good, feel unstoppable 💖</div>
    </div>
  );
}

export default App;
