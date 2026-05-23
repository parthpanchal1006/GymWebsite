import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Classes() {
  const navigate = useNavigate();
  const { equipment } = useParams();

  const [equipmentList, setEquipmentList] = useState([]);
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

        if (!equipment) {
          const res = await axios.get(
            "https://exercisedb.p.rapidapi.com/exercises/equipmentList",
            { headers }
          );
          setEquipmentList(res.data || []);
        } else {
          const res = await axios.get(
            `https://exercisedb.p.rapidapi.com/exercises/equipment/${encodeURIComponent(equipment)}`,
            {
              params: {
                limit: "10",
                sortMethod: "bodyPart",
                sortOrder: "ascending",
                offset: "0",
              },
              headers,
            }
          );
          setExercises(res.data || []);
        }
      } catch (err) {
        console.error(err);
        setError("Data load nathi thai. API key / request check karo.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [equipment]);

  const handleEquipmentClick = (item) => {
    navigate(`/equipment/${encodeURIComponent(item)}`);
  };

  return (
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
                <h2>{equipment ? `${equipment} Exercises` : "Equipment List"}</h2>
                <div className="bt-option">
                  <a href="/">Home</a>
                  <span>{equipment ? "Exercises" : "Equipment"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section spad">
        <div className="container">
          {loading && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "50px 0" }}>
                <p>Loading...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="row">
              <div className="col-12 text-center" style={{ padding: "20px 0" }}>
                <p style={{ color: "red", fontWeight: 600 }}>{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && !equipment && (
            <>
              <div className="row mb-4">
                <div className="col-lg-12 text-center">
                  <div className="section-title">
                    <span>Choose equipment</span>
                    <h2>EXERCISES BY EQUIPMENT</h2>
                  </div>
                </div>
              </div>

              <div className="row">
                {equipmentList.map((item) => (
                  <div key={item} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                    <div
                      onClick={() => handleEquipmentClick(item)}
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
                      <h5 style={{ margin: 0, color: "#1a1a2e" }}>{item}</h5>
                      <p style={{ margin: "8px 0 0", color: "#6c757d", fontSize: "13px" }}>
                        Click to view exercises
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {!loading && !error && equipment && (
            <>
              <div className="row mb-4">
                <div className="col-lg-12 text-center">
                  <div className="section-title">
                    <span>Exercise list</span>
                    <h2 style={{ textTransform: "capitalize" }}>{equipment}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate("/equipment")}
                    style={{
                      border: "1px solid #e63946",
                      background: "transparent",
                      color: "#e63946",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    ← Back to Equipment
                  </button>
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
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export default Classes;