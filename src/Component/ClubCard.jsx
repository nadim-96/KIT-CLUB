import React, { useEffect, useState } from "react";
import { useContext } from "react";
import { SearchContext } from "../SearchContext";


const ClubCard = () => {
  const [clubs, setClubs] = useState([]);
  const { searchText } = useContext(SearchContext);


  useEffect(() => {
    fetch("/club.json")   // public folder e club.json thakbe
      .then((res) => res.json())
      .then((data) => setClubs(data));
  }, []);

  return (
    <div className="w-full px-6 py-12">
       <div className="flex items-center  justify-between mb-10 ">
      <h2 className="text-3xl font-bold text-center mb-10">Football Club Jerseys</h2>
       <img 
        className="w-35 h-35 object-contain"
        src="https://i.ibb.co/xdfWKLk/logo.png" alt="" />
       </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {clubs.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:scale-95 transition duration-300  "
          >
            <img
              src={item.image || "https://via.placeholder.com/300"}
              alt={item.club}
              className="w-full h-80 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.club}</h3>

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
    </div>
  );
};

export default ClubCard;
