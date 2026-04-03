import React, { useEffect, useState } from "react";

const App = () => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pkrAmount, setPkrAmount] = useState("");

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);

        // Free public API
        const response = await fetch(
          "https://open.er-api.com/v6/latest/PKR"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch exchange rates");
        }

        const data = await response.json();

        // Save only the currencies we need
        setRates({
          USD: data.rates.USD,
          EUR: data.rates.EUR,
          GBP: data.rates.GBP,
          CNY: data.rates.CNY,
        });

        setLoading(false);
      } catch (err) {
        setError("Unable to fetch live rates. Please try again later.");
        setLoading(false);
      }
    };

    fetchRates();
  }, []); // IMPORTANT: dependency array to avoid infinite re-render

  const convertCurrency = (rate) => {
    if (!pkrAmount || !rate) return "0.00";
    return (parseFloat(pkrAmount) * rate).toFixed(2);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <h1 className="text-3xl md:text-4xl font-bold">
            Fetching live rates...
          </h1>
          <p className="text-slate-400 mt-3">
            Please wait while we connect to the exchange server.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white px-4">
        <div className="bg-slate-900 border border-red-500/30 p-8 rounded-2xl shadow-2xl text-center max-w-lg w-full">
          <h1 className="text-3xl font-bold text-red-400 mb-4">Error</h1>
          <p className="text-slate-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Live Foreign Exchange Dashboard
          </h1>
          <p className="text-slate-400 mt-3 text-lg">
            Real-time PKR currency rates with instant conversion
          </p>
        </div>

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl p-6 shadow-xl">
            <p className="text-slate-400 text-sm">USD / PKR</p>
            <h2 className="text-3xl font-bold text-emerald-400 mt-2">
              {rates.USD}
            </h2>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl p-6 shadow-xl">
            <p className="text-slate-400 text-sm">EUR / PKR</p>
            <h2 className="text-3xl font-bold text-blue-400 mt-2">
              {rates.EUR}
            </h2>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl p-6 shadow-xl">
            <p className="text-slate-400 text-sm">GBP / PKR</p>
            <h2 className="text-3xl font-bold text-yellow-400 mt-2">
              {rates.GBP}
            </h2>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl p-6 shadow-xl">
            <p className="text-slate-400 text-sm">CNY / PKR</p>
            <h2 className="text-3xl font-bold text-red-400 mt-2">
              {rates.CNY}
            </h2>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Rates Table */}
          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6">Live Exchange Rates</h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300">
                    <th className="py-4 px-4">Currency</th>
                    <th className="py-4 px-4">Code</th>
                    <th className="py-4 px-4">1 PKR =</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-800 hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4">US Dollar</td>
                    <td className="py-4 px-4 font-semibold text-emerald-400">
                      USD
                    </td>
                    <td className="py-4 px-4">{rates.USD}</td>
                  </tr>

                  <tr className="border-b border-slate-800 hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4">Euro</td>
                    <td className="py-4 px-4 font-semibold text-blue-400">
                      EUR
                    </td>
                    <td className="py-4 px-4">{rates.EUR}</td>
                  </tr>

                  <tr className="border-b border-slate-800 hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4">British Pound</td>
                    <td className="py-4 px-4 font-semibold text-yellow-400">
                      GBP
                    </td>
                    <td className="py-4 px-4">{rates.GBP}</td>
                  </tr>

                  <tr className="hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4">Chinese Yuan</td>
                    <td className="py-4 px-4 font-semibold text-red-400">
                      CNY
                    </td>
                    <td className="py-4 px-4">{rates.CNY}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Converter */}
          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-6">PKR Converter</h2>

            <label className="block text-slate-300 mb-2 font-medium">
              Enter Amount in PKR
            </label>

            <input
              type="number"
              placeholder="e.g. 10000"
              value={pkrAmount}
              onChange={(e) => setPkrAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 mb-6"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                <p className="text-slate-400 text-sm">USD</p>
                <h3 className="text-2xl font-bold text-emerald-400 mt-2">
                  {convertCurrency(rates.USD)}
                </h3>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                <p className="text-slate-400 text-sm">EUR</p>
                <h3 className="text-2xl font-bold text-blue-400 mt-2">
                  {convertCurrency(rates.EUR)}
                </h3>
              </div>

              <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                <p className="text-slate-400 text-sm">CNY</p>
                <h3 className="text-2xl font-bold text-red-400 mt-2">
                  {convertCurrency(rates.CNY)}
                </h3>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-slate-800 border border-slate-700">
              <p className="text-slate-400 text-sm">
                Example:
              </p>
              <p className="text-slate-200 mt-1">
                If you enter <span className="font-bold text-emerald-400">10000 PKR</span>, it will instantly convert into
                <span className="font-bold"> USD, EUR, and CNY</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;