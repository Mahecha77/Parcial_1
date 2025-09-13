import axios from "axios";
export async function getCountriesByName(name) {
  try {
    const response = await axios.get(
      `https://restcountries.com/v3.1/name/${name}`
    );
    return response.data; 
  } catch (error) {
    console.error("Error al obtener países:", error);
    return [];
  }
}
