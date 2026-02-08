import { useEffect, useState } from "react";
import CountryCard from "./components/CountryCard";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API failed");
        }
        return res.json();
      })
      .then((data) => {
         console.log(data[0]);
        setCountries(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  // Filter logic
  const filteredCountries = countries.filter((country) =>
  country.common.toLowerCase().includes(search.toLowerCase())
);


  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="container">
        {filteredCountries.map((country, index) => (
          <CountryCard key={index} country={country} />
        ))}
      </div>
    </>
  );
}

export default App;
