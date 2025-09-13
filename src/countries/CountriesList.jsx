import PropTypes from "prop-types";
import CountryCard from "../components/CountryCard";

export default function CountriesList({ countries }) {
  if (!countries.length) {
    return (
      <p className="text-center text-muted mt-4">
        No hay resultados. No creo que sea un pais valido :P intenta con otro país.
      </p>
    );
  }
  return (
    <div className="row justify-content-center mt-3">
      {countries.map((country, index) => (
        <CountryCard key={index} country={country} />
      ))}
    </div>
  );
}
CountriesList.propTypes = {
  countries: PropTypes.array.isRequired,
};
