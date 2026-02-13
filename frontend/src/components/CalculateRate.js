import React, { useState } from "react";
import "./CalculateRate.css"; // Add specific styles

function CalculateRate() {
  const [inputs, setInputs] = useState({
    loanAmount: "",
    loanTerm: "",
    interestRate: "",
  });
  const [calculatedRate, setCalculatedRate] = useState(null);
  const [error, setError] = useState(null);

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputs((prevInputs) => ({
      ...prevInputs,
      [name]: value,
    }));
  };

  const handleCalculate = async () => {
    // Validate Inputs
    if (!inputs.loanAmount || !inputs.loanTerm || !inputs.interestRate) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/calculate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(inputs),
      });

      if (!response.ok) {
        throw new Error("Failed to calculate rate.");
      }

      const data = await response.json();
      setCalculatedRate(data.rate); // Update calculated rate
      setError(null); // Clear previous errors
    } catch (err) {
      setError("Error calculating rate. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="calculate-container">
      <h2>Calculate Rate</h2>
      <div className="inputs">
        <input
          type="number"
          name="loanAmount"
          placeholder="Loan Amount"
          value={inputs.loanAmount}
          onChange={handleInputChange}
        />
        <input
          type="number"
          name="loanTerm"
          placeholder="Loan Term (Years)"
          value={inputs.loanTerm}
          onChange={handleInputChange}
        />
        <input
          type="number"
          name="interestRate"
          placeholder="Interest Rate (%)"
          value={inputs.interestRate}
          onChange={handleInputChange}
        />
      </div>
      <button className="calculate-btn" onClick={handleCalculate}>
        Calculate Rate
      </button>

      {error && <p className="error-message">{error}</p>}

      {calculatedRate !== null && (
        <p className="rate-result">
          Calculated Rate: <strong>{calculatedRate}</strong>
        </p>
      )}
    </div>
  );
}

export default CalculateRate;
