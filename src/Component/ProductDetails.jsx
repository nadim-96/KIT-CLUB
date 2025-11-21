import React from "react";
import { useParams, Link } from "react-router-dom";
import { data } from "./ProductSlider"; 

function ProductDetails() {
  const { id } = useParams();
  const product = data.find((item) => item.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-10">Product Not Found</h2>;
  }

  return (
    <div className="max-w-3xl mx-auto py-2 px-2 ">
      
      {/* Back Button */}
      <Link
        to="/"
        className="bg-gray-800 text-white px-4 py-2 rounded-lg mb-4 inline-block"
      >
        ← Back
      </Link>

      {/* Image */}
      <img
        src={product.img}
        className="w-1/2 h-1/2 object-cover rounded-xl shadow"
        alt={product.title}
      />

      {/* Text Details */}
      <h1 className="text-3xl font-bold mt-5">{product.title}</h1>
      <p className="mt-3 text-gray-700">{product.description}</p>

      <div className="mt-4 p-4 bg-gray-100 rounded-lg ">
        <h2 className="text-xl font-semibold">Full Details:</h2>
        <p className="text-gray-600 mt-2">{product.detail}</p>
      </div>
    </div>
  );
}

export default ProductDetails;
