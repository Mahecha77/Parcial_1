import PropTypes from "prop-types";

export default function CountryCard({ country }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card shadow h-100 text-center border-0">
        <img
          src={country.flags.png}
          alt={`Bandera de ${country.name.common}`}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{country.name.common}</h5>
          {country.capital && (
            <p className="mb-1">
              <strong>Capital:</strong> {country.capital[0]}
            </p>
          )}
          {country.region && (
            <p className="mb-1">
              <strong>Región:</strong> {country.region}
            </p>
          )}
          {country.population && (
            <p className="mb-0">
              <strong>Población:</strong> {country.population.toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

CountryCard.propTypes = {
  country: PropTypes.shape({
    name: PropTypes.shape({
      common: PropTypes.string.isRequired,
    }).isRequired,
    flags: PropTypes.shape({
      png: PropTypes.string.isRequired,
    }).isRequired,
    capital: PropTypes.array,
    population: PropTypes.number,
    region: PropTypes.string,
  }).isRequired,
};
