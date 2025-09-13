import { useState } from "react";
import Header from "./components/Header";
import Search from "./components/Search";
import CountriesList from "./countries/CountriesList";
import { getCountriesByName } from "./actions/getCountriesByName";

export default function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    const results = await getCountriesByName(query);
    setCountries(results);
    setLoading(false);
  };

  return (
    <div className="container py-5">
      <Header
        title="Países del Mundo"
        description="Busca y explora información de países"
      />
      <Search
        placeholder="Escribe el nombre de un país..."
        onSearch={handleSearch}
      />
      {loading && (
        <p className="text-center text-info mt-3">
          Esta cargando espere por favor........
        </p>
      )}
      {!loading && <CountriesList countries={countries} />}
    </div>
  );
}
