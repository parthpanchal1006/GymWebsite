import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function BodyPartExercises() {
  const navigate = useNavigate();
  const { bodyPart } = useParams();

  const [bodyParts, setBodyParts] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_RAPIDAPI_KEY;

  const headers = {
    "x-rapidapi-key": apiKey,
    "x-rapidapi-host": "exercisedb.p.rapidapi.com",
    "Content-Type": "application/json",
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        if (!bodyPart) {
          const res = await axios.get(
            "https://exercisedb.p.rapidapi.com/exercises/bodyPartList",
            { headers }
          );
          setBodyParts(res.data);
        } else {
          const res = await axios.get(
            `https://exercisedb.p.rapidapi.com/exercises/bodyPart/${encodeURIComponent(bodyPart)}`,
            {
              params: {
                sortMethod: "bodyPart",
                sortOrder: "ascending",
                limit: "10",
                offset: "0",
              },
              headers,
            }
          );
          setExercises(res.data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load data. Check API key and request.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [bodyPart]);

  const handleBodyPartClick = (part) => {
    navigate(`/body-parts/${encodeURIComponent(part)}`);
  };

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h3>Loading...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "red" }}>
        <h3>{error}</h3>
      </div>
    );
  }

  return (
    <div>
      {/* BODY PART LIST PAGE */}
      {!bodyPart && (
        <>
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
                    <h2>Body Parts</h2>
                    <div className="bt-option">
                      <a href="/">Home</a>
                      <span>Body Parts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="services-section spad">
            <div className="container">
              <div className="row mb-4">
                <div className="col-lg-12 text-center">
                  <div className="section-title">
                    <span>Choose body part</span>
                    <h2>EXERCISES BY BODY PART</h2>
                  </div>
                </div>
              </div>

              <div className="row">
                {bodyParts.map((part) => (
                  <div key={part} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                    <div
                      onClick={() => handleBodyPartClick(part)}
                      style={{
                        background: "#fff",
                        borderRadius: "12px",
                        padding: "24px",
                        textAlign: "center",
                        cursor: "pointer",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                        transition: "0.25s ease",
                        textTransform: "capitalize",
                        height: "100%",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-5px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <h5 style={{ margin: 0, color: "#1a1a2e" }}>{part}</h5>
                      <p style={{ margin: "8px 0 0", color: "#6c757d", fontSize: "13px" }}>
                        Click to view exercises
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* EXERCISES PAGE FOR SELECTED BODY PART */}
      {bodyPart && (
        <>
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
                    <h2 style={{ textTransform: "capitalize" }}>
                      {decodeURIComponent(bodyPart)} Exercises
                    </h2>
                    <div className="bt-option">
                      <button
                        type="button"
                        onClick={() => navigate("/body-parts")}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#fff",
                          cursor: "pointer",
                          padding: 0,
                          marginRight: "8px",
                        }}
                      >
                        Body Parts
                      </button>
                      <span>Exercises</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="services-section spad">
            <div className="container">
              <div className="row mb-4">
                <div className="col-lg-12 text-center">
                  <div className="section-title">
                    <span>Exercises list</span>
                    <h2 style={{ textTransform: "capitalize" }}>
                      {decodeURIComponent(bodyPart)}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="row">
                {exercises.length === 0 ? (
                  <div className="col-12 text-center py-5">
                    <p>No exercises found.</p>
                  </div>
                ) : (
                  exercises.map((exercise) => (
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
                        <p>{exercise.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default BodyPartExercises;

