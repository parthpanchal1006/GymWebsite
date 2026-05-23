import axios from "axios";

const BASE_URL = "https://exercisedb.p.rapidapi.com";

export const fetchExercisesByTarget = async (target) => {
  try {
    const response = await axios.get(`${BASE_URL}/exercises/target/${target}`, {
      params: {
        limit: 10,
        offset: 0,
      },
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
        "x-rapidapi-host": "exercisedb.p.rapidapi.com",
      },
    });
      console.log(import.meta.env.VITE_RAPIDAPI_KEY);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};