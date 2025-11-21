import React, { useEffect, useState } from "react";

const RetroCard = () => {
  const [retro, setRetro] = useState([]);

  useEffect(() => {
    fetch("/retro.json")   
      .then((res) => res.json())
      .then((data) => setRetro(data))
      .catch((err) => console.error("Failed to load retro jerseys:", err));
  }, []);

  return (
    <div className="w-full px-6 py-12">
       <div className="flex items-center  justify-between mb-10 ">
      <h2 className="text-3xl font-bold text-center mb-10">Classic Retro Jerseys</h2>
       <img 
        className="w-35 h-35 object-contain"
        src="https://i.ibb.co/xdfWKLk/logo.png" alt="" />
       </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {retro.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:scale-95 transition duration-300"
          >
            <img
              src={item.image || "https://via.placeholder.com/300"}
              alt={item.club}
              className="w-full h-80 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-bold">{item.club} ({item.year})</h3>

              <p className="text-sm text-gray-600 mt-1">
               Iconic Player: <span className="font-medium">{item.player}</span>
              </p>

              <div className="flex items-center gap-3 mt-3">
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
    </div>
  );
};

export default RetroCard;
