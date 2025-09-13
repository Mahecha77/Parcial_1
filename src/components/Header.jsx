import PropTypes from "prop-types";

export default function Header({ title, description }) {
  return (
    <header className="app-header bg-primary text-white text-center py-4 shadow-sm mb-4 rounded">
      <h1 className="fw-bold">{title}</h1>
      <p className="lead">{description}</p>
    </header>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
