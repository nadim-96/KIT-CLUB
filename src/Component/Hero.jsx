import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import hr1 from "../Component/Hero/hero1.png";
import hr2 from "../Component/Hero/hero2.png";
import hr3 from "../Component/Hero/hero3.png";
import hr4 from "../Component/Hero/hero4.png";
import hr5 from "../Component/Hero/hero5.png";

const Hero = () => {
  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden">

      <Swiper
        modules={[Navigation, Autoplay, EffectFade]}
        effect="fade"
        speed={1200}
        loop={false}   
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        fadeEffect={{
          crossFade: true,
        }}
        className="h-full"
      >

        {/* Slide 1 */}
        <SwiperSlide>
          <div className="h-full w-full relative">
            <img
              src={hr1}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end items-center px-10 pb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb- text-center">
                Modern Fashion Style
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="h-full w-full relative">
            <img
              src={hr2}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end items-center px-10 pb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
                Premium Designer Wear
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="h-full w-full relative">
            <img
              src={hr3}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end items-center px-10 pb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
                Luxury Fashion Trends
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 4 */}
        <SwiperSlide>
          <div className="h-full w-full relative">
            <img
              src={hr4}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end items-center px-10 pb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
                Elegant Modern Wear
              </h1>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 5 */}
        <SwiperSlide>
          <div className="h-full w-full relative">
            <img
              src={hr5}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col justify-end items-center px-10 pb-20">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
                New Season Collection
              </h1>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>

    </div>
  );
};

export default Hero;
