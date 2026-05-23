import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchExercisesByTarget } from "./exerciseApi";


function TargetExercises() {
  const { target } = useParams();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const res = await fetchExercisesByTarget(target);
        setData(res);
      } catch (err) {
        setError("Failed to load exercises");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [target]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textTransform: "capitalize" }}>
        {target} Exercises
      </h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {data.map((ex) => (
          <div
            key={ex.id}
            style={{
              width: "250px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
            }}
          >
            <h4>{ex.name}</h4>
            <p><b>Body:</b> {ex.bodyPart}</p>
            <p><b>Equipment:</b> {ex.equipment}</p>
            <p><b>Target:</b> {ex.target}</p>
            <p><b>Difficulty:</b> {ex.difficulty}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TargetExercises;