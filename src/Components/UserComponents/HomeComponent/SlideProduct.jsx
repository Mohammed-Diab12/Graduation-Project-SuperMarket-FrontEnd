import React, { useEffect, useState } from "react";

// Components
import Product from "./Product";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Styles
import "./SlideProduct.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SlideProduct({ title, productsOfSilde }) {
  return (
    <div className="slide-products">
      <div className="container">
        <div className="top-slide">
          <h2>{title}</h2>
          <p>تصفح أفضل العروض الآن</p>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          loop={true}
          slidesPerView={5}
          navigation
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            0: { slidesPerView: 1.5, spaceBetween: 10 }, // موبايل صغير جداً
            480: { slidesPerView: 2.2, spaceBetween: 10 }, // موبايل متوسط
            768: { slidesPerView: 3.2, spaceBetween: 15 }, // تابلت
            1024: { slidesPerView: 4, spaceBetween: 20 }, // لابتوب
            1280: { slidesPerView: 5, spaceBetween: 20 }, // شاشة كبيرة
          }}
        >
          {productsOfSilde.map((item) => (
            <SwiperSlide key={item.id}>
              <Product data={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
