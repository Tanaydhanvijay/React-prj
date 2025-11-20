import { useState } from "react";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (!h || !w) {
      setBmi("");
      setStatus("Enter valid height and weight");
      return;
    }

    const value = (w / (h * h)).toFixed(1);
    setBmi(value);

    if (value < 18.5) setStatus("Underweight");
    else if (value < 24.9) setStatus("Normal");
    else if (value < 29.9) setStatus("Overweight");
    else setStatus("Obese");
  };

  return (
    <div>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <br />

      <button onClick={calculateBMI}>Calculate</button>

      {bmi && (
        <div>
          <h3>Your BMI: {bmi}</h3>
          <p>Status: {status}</p>
        </div>
      )}

      {!bmi && status && <p>{status}</p>}
    </div>
  );
}
