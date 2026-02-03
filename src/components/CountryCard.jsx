import "./CountryCard.css";

function CountryCard({ country }) {
  return (
    <div className="card">
      <img
        src={country.flag}
        alt={country.name}
        className="flag"
      />
      <h3>{country.name}</h3>
      
    </div>
  );
}

export default CountryCard;
