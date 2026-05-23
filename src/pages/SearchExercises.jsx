import React, { useState } from "react";
import axios from "axios";

function SearchExercises() {
  const [query, setQuery] = useState("");
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchExercises = async () => {
    const term = query.trim();
    if (!term) {
      setError("Please enter exercise name");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setExercises([]);

      const response = await axios.get(
        `https://exercisedb.p.rapidapi.com/exercises/name/${encodeURIComponent(term)}`,
        {
          params: {
            limit: "10",
            sortOrder: "ascending",
            sortMethod: "bodyPart",
            offset: "0",
          },
          headers: {
            "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
            "x-rapidapi-host": "exercisedb.p.rapidapi.com",
            "Content-Type": "application/json",
          },
        }
      );

      setExercises(response.data || []);
    } catch (err) {
      console.error("Search API Error:", err);
      setError("Failed to search exercises. Check API key / endpoint.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") searchExercises();
  };

  return (
    <div style={{ padding: "30px 0" }}>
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
                <h2>Search Exercises</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <span>Search</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section spad">
        <div className="container">
          <div className="row mb-4">
            <div className="col-12 text-center">
              <div className="section-title">
                <span>Find by name</span>
                <h2>SEARCH YOUR EXERCISE</h2>
              </div>
            </div>
          </div>

          <div className="row justify-content-center mb-4">
            <div className="col-lg-8">
              <div style={{ display: "flex", gap: "10px" }}>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search exercise name like glute, abs, squat..."
                  style={{
                    flex: 1,
                    padding: "12px 16px",
                    borderRadius: "10px",
                    border: "1px solid #ccc",
                    outline: "none",
                    fontSize: "15px",
                  }}
                />
                <button
                  type="button"
                  onClick={searchExercises}
                  style={{
                    padding: "12px 22px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#e63946",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {loading && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "40px 0" }}>
                <p>Loading exercises...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "20px 0" }}>
                <p style={{ color: "red", fontWeight: "600" }}>{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && exercises.length === 0 && query.trim() !== "" && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "20px 0" }}>
                <p>No exercises found.</p>
              </div>
            </div>
          )}

          <div className="row">
            {exercises.map((exercise) => (
              <div key={exercise.id} className="col-lg-4 col-md-6 mb-4">
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "12px",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                    height: "100%",
                    padding: "20px",
                  }}
                >
                  <h5 style={{ textTransform: "capitalize" }}>{exercise.name}</h5>
                  <p><b>Body Part:</b> {exercise.bodyPart}</p>
                  <p><b>Target:</b> {exercise.target}</p>
                  <p><b>Equipment:</b> {exercise.equipment}</p>
                  <p><b>Difficulty:</b> {exercise.difficulty || "N/A"}</p>
                  <p><b>Category:</b> {exercise.category}</p>

                  {exercise.description && (
                    <p style={{ fontSize: "13px", color: "#666" }}>
                      {exercise.description}
                    </p>
                  )}

                  {exercise.secondaryMuscles?.length > 0 && (
                    <p>
                      <b>Secondary Muscles:</b> {exercise.secondaryMuscles.join(", ")}
                    </p>
                  )}

                  {exercise.instructions?.length > 0 && (
                    <div style={{ marginTop: "12px" }}>
                      <b>Instructions:</b>
                      <ol style={{ paddingLeft: "18px", marginTop: "8px" }}>
                        {exercise.instructions.map((step, index) => (
                          <li key={index} style={{ marginBottom: "6px" }}>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default SearchExercises;