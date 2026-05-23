import React, { useState } from "react";

function BmiCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      alert("Please enter valid height and weight");
      return;
    }

    const bmiValue = w / Math.pow(h / 100, 2);
    const rounded = bmiValue.toFixed(2);
    setBmi(rounded);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 25) {
      setStatus("Healthy");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  return (
    <>
      {/* Breadcrumb Section */}
      <section
        className="breadcrumb-section"
        style={{
          backgroundImage: "url('/img/breadcrumb-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="breadcrumb-text">
                <h2>BMI calculator</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <a href="/">Pages</a>
                  <span>BMI calculator</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BMI Calculator Section */}
      <section className="bmi-calculator-section spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="section-title chart-title">
                <span>check your body</span>
                <h2>BMI CALCULATOR CHART</h2>
              </div>

              <div className="chart-table">
                <table>
                  <thead>
                    <tr>
                      <th>Bmi</th>
                      <th>WEIGHT STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="point">Below 18.5</td>
                      <td>Underweight</td>
                    </tr>
                    <tr>
                      <td className="point">18.5 - 24.9</td>
                      <td>Healthy</td>
                    </tr>
                    <tr>
                      <td className="point">25.0 - 29.9</td>
                      <td>Overweight</td>
                    </tr>
                    <tr>
                      <td className="point">30.0 - and Above</td>
                      <td>Obese</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="section-title chart-calculate-title">
                <span>check your body</span>
                <h2>CALCULATE YOUR BMI</h2>
              </div>

              <div className="chart-calculate-form">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <form onSubmit={calculateBMI}>
                  <div className="row">
                    <div className="col-sm-6 mb-3">
                      <input
                        type="number"
                        placeholder="Height / cm"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <input
                        type="number"
                        placeholder="Weight / kg"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <input
                        type="number"
                        placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                      />
                    </div>

                    <div className="col-sm-6 mb-3">
                      <input
                        type="text"
                        placeholder="Sex"
                        value={sex}
                        onChange={(e) => setSex(e.target.value)}
                      />
                    </div>

                    <div className="col-lg-12">
                      <button type="submit">Calculate</button>
                    </div>
                  </div>
                </form>

                {bmi && (
                  <div style={{ marginTop: "20px" }}>
                    <h4>Your BMI: {bmi}</h4>
                    <p>Status: {status}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default BmiCalculator;