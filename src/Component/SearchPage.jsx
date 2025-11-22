import React, { useEffect, useState } from "react";
import { ImSad } from "react-icons/im";
import { useParams } from "react-router-dom";

const SearchPage = () => {
  const { keyword } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    // তিনটা json file একসাথে load করবো
    Promise.all([
      fetch("/club.json").then((r) => r.json()),
      fetch("/country.json").then((r) => r.json()),
      fetch("/retro.json").then((r) => r.json())
    ]).then(([club, country, retro]) => {
      const all = [...club, ...country, ...retro];

      // keyword দিয়ে filter করা
      const filtered = all.filter((item) =>
        item.title?.toLowerCase().includes(keyword.toLowerCase()) ||
        item.club?.toLowerCase().includes(keyword.toLowerCase()) ||
        item.country?.toLowerCase().includes(keyword.toLowerCase()) ||
        item.player?.toLowerCase().includes(keyword.toLowerCase())
      );

      setResults(filtered);
    });
  }, [keyword]);

  return (
  <div className="container mx-auto">
      <div className="w-full px-6 py-10 ">
      <h2 className="text-xl font-bold mb-5">
        Search Results for: <span className="text-green-500">{keyword}</span>
      </h2>

      {results.length === 0 && (
        <p className="text-gray-400">No jerseys found <ImSad /></p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
        {results.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-95 transition duration-300"
          >
            <img
              src={item.image}
              alt=""
              className="w-full h-75 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">
                {item.title || item.club || item.country}
              </h3>

              <p className="font-bold text-green-600 mt-2">
                ৳ {item.price}
              </p>

              <button className="w-full bg-black text-white py-2 rounded-lg mt-3">
                View More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  );
};

export default SearchPage;
