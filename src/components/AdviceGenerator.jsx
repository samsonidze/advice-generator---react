import "..//styles/main.css";
import patternDesk from "../assets/images/pattern-divider-desktop.svg";
import patternMob from "../assets/images/pattern-divider-mobile.svg";
import dice from "../assets/images/icon-dice.svg";
import { useState, useEffect } from "react";

export default function AdviceGenerator() {
  // Dice rolling
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);

  function startSpin() {
    setSpinning(true);
  }

  function stopSpin() {
    setSpinning(false);
  }

  useEffect(() => {
    if (!spinning) return;

    const interval = setInterval(() => {
      setAngle((prev) => prev + 20);
    }, 100);

    return () => clearInterval(interval);
  }, [spinning]);

  // Advice state
  const [advice, setAdvice] = useState(
    "For every complex problem there is an answer that is clear, simple, and wrong.",
  );
  const [adviceId, setAdviceId] = useState("65");
  const [loading, setLoading] = useState(false); // NEW: loading state

  async function getAdvice() {
    setLoading(true); // start loading
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setAdvice(data.slip.advice);
      setAdviceId(data.slip.id);
    } catch (err) {
      console.error("Failed to fetch advice:", err);
      setAdvice("Oops! Could not fetch advice. Try again.");
      setAdviceId("-");
    } finally {
      setLoading(false); // stop loading
    }
  }

  return (
    <div className="main">
      <p className="advice-num">ADVICE #{adviceId}</p>
      <p className="advice">{loading ? "Loading..." : `"${advice}"`}</p>
      <img className="pattern" src={patternMob} alt="pattern" />
      <div className="dice-div">
        <img
          className="dice"
          onMouseEnter={startSpin}
          onMouseLeave={stopSpin}
          onClick={getAdvice}
          style={{ transform: `rotate(${angle}deg)`, cursor: "pointer" }}
          src={dice}
          alt="Dice"
        />
      </div>
    </div>
  );
}
