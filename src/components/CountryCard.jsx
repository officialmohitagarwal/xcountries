import "./CountryCard.css";

function CountryCard({ country }) {
  return (
    <div className="card">
      <img
        src={country.png}
        alt={country.common}
        className="flag"
      />
      <h3>{country.common}</h3>
    </div>
  );
}

export default CountryCard;
