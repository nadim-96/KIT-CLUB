import React, { useEffect, useState } from "react";

const MostPopular = () => {
  const [items, setItems] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const clubRes = await fetch("/club.json");
        const countryRes = await fetch("/country.json");

        const clubData = await clubRes.json();
        const countryData = await countryRes.json();

        const combined = [...clubData, ...countryData];
        const mostPopular = combined.filter((item) => item.category === "most");

        setItems(mostPopular);
      } catch (error) {
        console.error("Failed to load data:", error);
      }
    };

    loadData();
  }, []);

  // first 10 or all items toggle
  const visibleItems = showAll ? items : items.slice(0, 10);

  return (
    <div className="w-full px-6 py-12">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Top Selling Jerseys
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:scale-95 transition duration-300"
          >
            <img
              src={item.image || "https://via.placeholder.com/300"}
              alt={item.club || item.country}
              className="w-full h-80 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">
                {item.club || item.country}
              </h3>

              <div className="flex items-center gap-3 mt-2">
                <span className="text-xl font-bold text-green-600">
                  ৳ {item.price}
                </span>

                <span className="text-gray-500 line-through text-sm">
                  ৳ {item.oldPrice}
                </span>
              </div>

              <button className="w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-gray-800 duration-200">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Show More / Show Less button */}
      <div className="text-center mt-8">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 duration-200"
        >
          {showAll ? "Show Less" : "Show All"}
        </button>
      </div>
    </div>
  );
};

export default MostPopular;
