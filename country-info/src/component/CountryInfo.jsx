import { useState } from "react";
import Axios from "axios";

function CountryInfo() {
  const [country, setCountry] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCountry = async () => {
    try {
      if (!country) {
        setError("Please Enter a Country Name");
        return;
      }

      setLoading(true);
      setError("");

      let res = await Axios.get(
        `https://restcountries.com/v3.1/name/${country}?fullText=true`,
      );

      console.log(res.data[0]);
      setData(res.data[0]);
    } catch (error) {
      console.log(error, "Error in Fetching Data");
      setError("Country Not Found...");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="flex flex-col items-center justify-center min-h-screen 
  bg-gradient-to-br from-slate-50 to-blue-100 px-4">

    {/* Main Card */}
    <div className="w-full max-w-lg bg-white shadow-xl rounded-3xl p-8">

      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-center 
      text-transparent bg-clip-text bg-gradient-to-r 
      from-blue-500 to-indigo-500 mb-8">
        Country Info
      </h1>

      {/* Input Section */}
      <div className="flex gap-3">

        <input
          type="text"
          placeholder="Enter country name..."
          className="w-full px-4 py-3 rounded-xl border border-gray-300
          focus:ring-2 focus:ring-blue-300 focus:outline-none
          shadow-sm text-gray-700"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />

        <button
          onClick={fetchCountry}
          className="px-6 py-3 rounded-xl font-semibold text-white
          bg-gradient-to-r from-blue-500 to-indigo-500
          hover:opacity-90 transition shadow-md"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-500 mt-4 animate-pulse">
          Loading country details...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-500 font-semibold mt-4">
          {error}
        </p>
      )}

      {/* Data Card */}
      {data && (
        <div className="mt-8 bg-slate-50 border rounded-2xl p-6 shadow-md text-center">

          <img
            src={data.flags.png}
            alt={data.flags.alt}
            className="w-28 mx-auto rounded-lg shadow-sm mb-4"
          />

          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            {data.name.common}
          </h3>

          <p className="text-gray-600">
            <span className="font-semibold text-blue-600">
              Capital:
            </span>{" "}
            {data.capital[0]}
          </p>

          <p className="text-gray-600">
            <span className="font-semibold text-blue-600">
              Region:
            </span>{" "}
            {data.region}
          </p>

          <p className="text-gray-600">
            <span className="font-semibold text-blue-600">
              Population:
            </span>{" "}
            {data.population.toLocaleString()}
          </p>

          <p className="text-gray-600">
            <span className="font-semibold text-blue-600">
              Currency:
            </span>{" "}
            {Object.values(data.currencies)[0].symbol} (
            {Object.values(data.currencies)[0].name})
          </p>
        </div>
      )}
    </div>
  </div>
);

}
export default CountryInfo;

// https://restcountries.com/v3.1/name/{name}
