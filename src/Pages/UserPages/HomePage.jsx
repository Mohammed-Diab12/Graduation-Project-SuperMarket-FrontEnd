// Components
import Navbar from "../../Components/UserComponents/HomeComponent/Navbar";
import Categories from "../../Components/UserComponents/HomeComponent/Categories";
import SlideProduct from "../../Components/UserComponents/HomeComponent/SlideProduct";
import AppDownload from "../../Components/UserComponents/HomeComponent/AppDownload";
import Footer from "../../Components/UserComponents/HomeComponent/Footer";
import PageTransition from "../../Components/UserComponents/PageTransition";

// Swiper

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import bannerImg from "../../Images/supermarket-banner-concept-with-ingredients.jpg";
import FoodImage from "../../Images/delicious-foodstuff-arrangement.jpg";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

// React
import { useEffect, useState } from "react";
import axios from "axios";

const categoriesType = ["smartphones", "laptops", "tablets", "mens-watches"];

export default function HomePage() {
  const [categoriesData, setCategoriesData] = useState({});
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const responses = await Promise.all(
          categoriesType.map((category) =>
            axios.get(`https://dummyjson.com/products/category/${category}`),
          ),
        );
        const data = {};

        responses.forEach((res, index) => {
          const categoryName = categoriesType[index];
          data[categoryName] = res.data.products;
        });
        setLoading(false);
        setCategoriesData(data);
      } catch (e) {
        console.log("Error:", e);
      }
    };

    fetchData();
  }, []);
  return (
    <PageTransition>
      <div>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          loop={true} // already correct
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          autoplay={{
            delay: 3000, // 3 seconds
            disableOnInteraction: false, // keeps autoplay after user interaction
          }}
          style={{
            width: "80%",
            height: "70wh",
            margin: "30px auto",
            borderRadius: "10px",
          }}
        >
          <SwiperSlide>
            <div
              className="slide-content"
              style={{
                float: "left",
                position: "absolute",
                left: "2%",
                top: "2%",
              }}
            >
              <h2> 100% عنا خصم </h2>
              <h4>فوق ما هو رخيص صار ارخص</h4>
              <h4>علاء صار ببلاش لحق حالك</h4>
            </div>
            <img
              src={bannerImg}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              alt=""
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src={FoodImage}
              style={{ width: "100%", height: "80%", objectFit: "cover" }}
              alt=""
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPpO-stFFMw63pFAbNvNbLAh61BzspVO85zg&s"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              alt=""
            />
          </SwiperSlide>

          <SwiperSlide>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9q2xJlXNYwYBV5L7jIdRpMcOHefDizECcsQ&s"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              alt=""
            />
          </SwiperSlide>
        </Swiper>
        <Categories />
        {loading
          ? "is Loading..."
          : Object.keys(categoriesData).map((category) => (
              <SlideProduct
                key={category}
                title={category}
                productsOfSilde={categoriesData[category]}
              />
            ))}
      </div>
    </PageTransition>
  );
}
