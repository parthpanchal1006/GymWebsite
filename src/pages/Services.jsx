import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Services() {
  const navigate = useNavigate();
  const { target } = useParams(); // /exercises/target/:target માટે

  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const plans = [
    { title: "Class drop-in", price: "$39.0" },
    { title: "12 Month unlimited", price: "$99.0" },
    { title: "6 Month unlimited", price: "$59.0" },
  ];

  const difficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "beginner":
        return "#28a745";
      case "intermediate":
        return "#ffc107";
      case "expert":
      case "advanced":
        return "#dc3545";
      default:
        return "#6c757d";
    }
  };

  const fetchExercises = async () => {
    const options = {
      method: "GET",
      url: target
        ? `https://exercisedb.p.rapidapi.com/exercises/target/${target}`
        : "https://exercisedb.p.rapidapi.com/exercises",
      params: {
        sortMethod: "bodyPart",
        offset: "0",
        limit: "10",
        sortOrder: "ascending",
      },
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    };

    const response = await axios.request(options);
    return response.data;
  };

  useEffect(() => {
    const loadExercises = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchExercises();
        setExercises(data);
        setActiveFilter("all");
      } catch (err) {
        console.error("ExerciseDB API Error:", err);
        setError("Failed to load exercises. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadExercises();
  }, [target]);

  const bodyParts = ["all", ...new Set(exercises.map((e) => e.bodyPart))];
  const filtered =
    activeFilter === "all"
      ? exercises
      : exercises.filter((e) => e.bodyPart === activeFilter);


      function TargetList() {
  const [targets, setTargets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTargets = async () => {
      try {
        const res = await axios.get(
          "https://exercisedb.p.rapidapi.com/exercises/targetList",
          {
            headers: {
              "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
              "x-rapidapi-host": "exercisedb.p.rapidapi.com",
            },
          }
        );

        setTargets(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchTargets();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎯 Exercise Targets</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {targets.map((t) => (
          <button
            key={t}
            onClick={() => navigate(`/exercises/target/${t}`)}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "2px solid #e63946",
              background: "transparent",
              color: "#e63946",
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

  function ExerciseCard({ exercise, index }) {
    const [expanded, setExpanded] = useState(false);

    const handleTargetClick = (e) => {
      e.stopPropagation();
      navigate(`/exercises/target/${exercise.target}`);
    };

    return (
      <div
        className="col-lg-4 col-md-6 mb-4"
        style={{ animationDelay: `${index * 0.08}s` }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            transition: "transform 0.25s ease, box-shadow 0.25s ease",
            cursor: "pointer",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-6px)";
            e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
          }}
        >
          {exercise.gifUrl && (
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                height: "200px",
                background: "#f8f9fa",
              }}
            >
              <img
                src={exercise.gifUrl}
                alt={exercise.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  background: difficultyColor(exercise.difficulty),
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {exercise.difficulty || "N/A"}
              </span>
            </div>
          )}

          <div
            style={{
              padding: "20px",
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h5
              style={{
                fontWeight: "700",
                fontSize: "15px",
                textTransform: "capitalize",
                marginBottom: "10px",
                color: "#1a1a2e",
                lineHeight: "1.4",
              }}
            >
              {exercise.name}
            </h5>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "6px",
                marginBottom: "12px",
              }}
            >
              <span
                onClick={handleTargetClick}
                title={`View all ${exercise.target} exercises →`}
                style={{
                  background: "#fff3cd",
                  color: "#856404",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  textTransform: "capitalize",
                  cursor: "pointer",
                  border: "1.5px solid #ffc107",
                  transition: "all 0.18s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "3px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ffc107";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff3cd";
                  e.currentTarget.style.color = "#856404";
                }}
              >
                🎯 {exercise.target} <span style={{ fontSize: "10px" }}>↗</span>
              </span>

              <span
                style={{
                  background: "#d1ecf1",
                  color: "#0c5460",
                  fontSize: "11px",
                  fontWeight: "600",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  textTransform: "capitalize",
                }}
              >
                💪 {exercise.bodyPart}
              </span>

              <span
                style={{
                  background: "#e2e3e5",
                  color: "#383d41",
                  fontSize: "11px",
                  fontWeight: "600",
                  padding: "3px 10px",
                  borderRadius: "20px",
                  textTransform: "capitalize",
                }}
              >
                🏋️ {exercise.equipment}
              </span>
            </div>

            {exercise.description && (
              <p
                style={{
                  fontSize: "13px",
                  color: "#6c757d",
                  lineHeight: "1.6",
                  marginBottom: "12px",
                  flexGrow: 1,
                }}
              >
                {exercise.description}
              </p>
            )}

            {exercise.secondaryMuscles?.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <span style={{ fontSize: "12px", fontWeight: "600", color: "#495057" }}>
                  Secondary Muscles:
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "5px" }}>
                  {exercise.secondaryMuscles.map((m, i) => (
                    <span
                      key={i}
                      style={{
                        background: "#f8d7da",
                        color: "#721c24",
                        fontSize: "10px",
                        padding: "2px 8px",
                        borderRadius: "20px",
                        textTransform: "capitalize",
                        fontWeight: "500",
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {exercise.instructions?.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => setExpanded(!expanded)}
                  style={{
                    background: "none",
                    border: "1px solid #e63946",
                    color: "#e63946",
                    fontSize: "12px",
                    fontWeight: "600",
                    padding: "5px 14px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    marginBottom: expanded ? "10px" : "0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e63946";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "none";
                    e.currentTarget.style.color = "#e63946";
                  }}
                >
                  {expanded ? "Hide Instructions ▲" : "Show Instructions ▼"}
                </button>

                {expanded && (
                  <ol
                    style={{
                      paddingLeft: "18px",
                      margin: "0",
                      fontSize: "12px",
                      color: "#495057",
                      lineHeight: "1.7",
                    }}
                  >
                    {exercise.instructions.map((step, i) => (
                      <li key={i} style={{ marginBottom: "4px" }}>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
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
                <h2>{target ? `${target} Exercises` : "Services"}</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <span>{target ? "Exercise Target" : "Services"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section spad">
        <div className="container">
          {!target && (
            <div className="row mb-4">
              <div className="col-lg-12">
                <div className="section-title">
                  <span>What we offer?</span>
                  <h2>PUSH YOUR LIMITS FORWARD</h2>
                </div>
                <p style={{ fontSize: "13px", color: "#6c757d", marginTop: "6px" }}>
                  💡 Click the{" "}
                  <span
                    style={{
                      background: "#fff3cd",
                      color: "#856404",
                      padding: "1px 8px",
                      borderRadius: "12px",
                      border: "1px solid #ffc107",
                      fontWeight: "600",
                      fontSize: "12px",
                    }}
                  >
                    
                  </span>{" "}
                  tag to explore all exercises for that muscle group.
                </p>
                < TargetList/>
              </div>
            </div>
          )}

          {!loading && !error && !target && bodyParts.length > 1 && (
            <div className="row mb-4">
              <div className="col-12">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
                  {bodyParts.map((bp) => (
                    <button
                      key={bp}
                      type="button"
                      onClick={() => setActiveFilter(bp)}
                      style={{
                        padding: "7px 18px",
                        borderRadius: "25px",
                        border: "2px solid #e63946",
                        background: activeFilter === bp ? "#e63946" : "transparent",
                        color: activeFilter === bp ? "#fff" : "#e63946",
                        fontWeight: "600",
                        fontSize: "13px",
                        textTransform: "capitalize",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {bp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {loading && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "60px 0" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    border: "4px solid #f3f3f3",
                    borderTop: "4px solid #e63946",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                    margin: "0 auto 16px",
                  }}
                />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                <p style={{ color: "#6c757d", fontWeight: "500" }}>
                  Loading exercises...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "40px 0" }}>
                <div
                  style={{
                    background: "#fff3f3",
                    border: "1px solid #f5c6cb",
                    borderRadius: "10px",
                    padding: "24px",
                    maxWidth: "400px",
                    margin: "0 auto",
                  }}
                >
                  <p style={{ color: "#721c24", fontWeight: "600", margin: 0 }}>
                    ⚠️ {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {!loading && !error && (
            <div className="row">
              {filtered.length === 0 ? (
                <div className="col-12 text-center py-5">
                  <p style={{ color: "#6c757d" }}>No exercises found.</p>
                </div>
              ) : (
                filtered.map((exercise, index) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    index={index}
                  />
                ))
              )}
            </div>
          )}
        </div>
      </section>

      <section
        className="banner-section"
        style={{
          backgroundImage: "url('/img/banner-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "80px 0",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="bs-text service-banner">
                <h2>Exercise until the body obeys.</h2>
                <div className="bt-tips">Where health, beauty and fitness meet.</div>
                <a
                  href="https://www.youtube.com/watch?v=EzKkl64rRbM"
                  target="_blank"
                  rel="noreferrer"
                  className="play-btn"
                >
                  <i className="fa fa-caret-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!target && (
        <section className="pricing-section service-pricing spad">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="section-title">
                  <span>Our Plan</span>
                  <h2>Choose your pricing plan</h2>
                </div>
              </div>
            </div>
            <div className="row justify-content-center">
              {plans.map((plan, index) => (
                <div key={index} className="col-lg-4 col-md-8">
                  <div className="ps-item">
                    <h3>{plan.title}</h3>
                    <div className="pi-price">
                      <h2>{plan.price}</h2>
                      <span>SINGLE CLASS</span>
                    </div>
                    <ul>
                      <li>Free riding</li>
                      <li>Unlimited equipments</li>
                      <li>Personal trainer</li>
                      <li>Weight losing classes</li>
                      <li>Month to month</li>
                      <li>No time restriction</li>
                    </ul>
                    <button type="button" className="primary-btn pricing-btn">
                      Enroll now
                    </button>
                    <button type="button" className="thumb-icon">
                      <i className="fa fa-picture-o" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default Services;