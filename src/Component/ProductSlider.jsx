import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import SwiperCore from "swiper";

SwiperCore.use([Autoplay, Navigation, Pagination]);  // ⭐ MUST HAVE

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const data = [
 { 
    id: 1, 
    title: "Bercelona", 
    description: "A bold and modern street-style look designed for confident personalities.", 
    img: "https://i.ibb.co/Cpmf2Nxh/Gemini-Generated-Image-efoqkyefoqkyefoq.png" ,
    detail:"This trendy outfit features a mix of edgy and casual elements, perfect for making a statement in urban settings. The design incorporates contemporary patterns and vibrant colors to create a unique fashion-forward look."
  },

  { 
    id: 2, 
    title: "Real Madrid", 
    description: "A premium designer-inspired outfit crafted for luxury fashion lovers.", 
    img: "https://i.ibb.co/sdKhV9G4/Gemini-Generated-Image-acna40acna40acna.png" ,
    detail:"This premium outfit combines elegance and sophistication, featuring high-quality materials and intricate design details that cater to those with a taste for luxury fashion."
  },

  { 
    id: 3, 
    title: "Paris Saint Germain", 
    description: "Clean, simple, and minimal design with a soft aesthetic color tone.", 
    img: "https://i.ibb.co/TDPhhGMn/Gemini-Generated-Image-j7k2z8j7k2z8j7k2.png" ,
    detail:"This outfit embraces simplicity and minimalism, featuring soft colors and clean lines that create a calm and elegant look."
  },

  { 
    id: 4, 
    title: "Manchester United", 
    description: "Brand new seasonal fashion drop featuring premium textures and styles.", 
    img: "https://i.ibb.co.com/q34SYVH3/Gemini-Generated-Image-mltk85mltk85mltk.png" ,
    detail:"This seasonal collection introduces fresh textures and styles, combining comfort and elegance for a versatile wardrobe update."
  },

  { 
    id: 5, 
    title: "Manchester City", 
    description: "A trending look inspired by today’s top influencers and models.", 
    img: "https://i.ibb.co/LzWYW7wx/Gemini-Generated-Image-u3e3qau3e3qau3e3.png" ,
    detail:"This look draws inspiration from the latest trends set by top influencers and models, combining edgy and fashionable elements for a standout appearance."
  },

  { 
    id: 6, 
    title: "Atletico Madrid", 
    description: "Warm, comfortable, and stylish winter outfit perfect for cold weather.", 
    img: "https://i.ibb.co/3yhfbg1W/Gemini-Generated-Image-l2n31yl2n31yl2n3.png" ,
    detail:"This winter outfit combines warmth and style, featuring cozy materials and fashionable designs ideal for cold weather." 
  },

  { 
    id: 7, 
    title: "Chealsea FC", 
    description: "A cool and bold street fashion look for everyday urban lifestyle.", 
    img: "https://i.ibb.co/Hp3D0fFd/Gemini-Generated-Image-mvtue5mvtue5mvtu.png" ,
    detail:"This street fashion look is designed for the urban lifestyle, featuring bold colors and edgy designs that make a statement."
  },

  { 
    id: 8, 
    title: "AC Milan", 
    description: "Vintage-inspired premium wear that blends timeless elegance with modern details.", 
    img: "https://i.ibb.co/PvYn1TvM/Gemini-Generated-Image-xj6qgixj6qgixj6q.png" ,
    detail:"This vintage-inspired premium wear combines timeless elegance with modern details, creating a sophisticated and stylish look."  
  },

  { 
    id: 9, 
    title: "Inter Milan", 
    description: "A refreshing new trend collection designed with bold creativity.", 
    img: "https://i.ibb.co/5g9YGDVf/Gemini-Generated-Image-gco239gco239gco2.png" ,
    detail:"This trend collection introduces bold and creative designs, featuring vibrant colors and unique patterns that stand out."
  },

  { 
    id: 10, 
    title: "Arsenal FC", 
    description: "Lightweight and stylish everyday wear perfect for casual outings.", 
    img: "https://i.ibb.co/HLD7cFc5/Gemini-Generated-Image-e3akgue3akgue3ak.png" ,
    detail:"This everyday wear is lightweight and stylish, ideal for casual outings and comfortable all-day wear."
  },
];


const CardSlider = () => {
  return (
    <div className="w-full py-16 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-10">
       Most Popular
      </h2>

      <Swiper
        slidesPerView={3}
        spaceBetween={10}
        navigation
        loop={true}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination, Autoplay]}
        className="mySwiper px-6"
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl duration-300 max-w-[240px] mx-auto">
              <img
                src={item.img}
                className="w-full h-full object-cover"
                alt={item.title}
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-gray-600 mt-1 text-xs">
                  Explore our premium fashionable clothing with modern styles.
                </p>
                <Link 
                        to={`/product/${item.id}`} 
                         className="mt-3 bg-black text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 duration-300 text-sm inline-block"
                >
                        View More
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardSlider;
