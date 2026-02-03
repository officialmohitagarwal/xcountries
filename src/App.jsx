import { useEffect, useState } from "react";
import CountryCard from "./components/CountryCard";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetch("https://xcountries-backend.labs.crio.do/all")
    .then((res) => {
      if (!res.ok) {
        throw new Error("API failed");
      }
      return res.json();
    })
    .then((data) => {
      setCountries(data);
      setLoading(false);
    })
    .catch((error) => {
      console.error("Error fetching data:", error);
      setLoading(false);
    });
}, []);


  if (loading) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <div className="container">
      {countries.map((country, index) => (
        <CountryCard key={index} country={country} />
      ))}
    </div>
  );
}

export default App;
