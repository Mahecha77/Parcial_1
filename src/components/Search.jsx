import PropTypes from "prop-types";
import { useState } from "react";

export default function Search({ placeholder, onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex justify-content-center my-4"
    >
      <input
        type="text"
        className="form-control w-50 me-2 shadow-sm"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
      />
      <button className="btn btn-success px-4" type="submit">
        Busca el pais que quieras
      </button>
    </form>
  );
}

Search.propTypes = {
  placeholder: PropTypes.string.isRequired,
  onSearch: PropTypes.func.isRequired,
};
