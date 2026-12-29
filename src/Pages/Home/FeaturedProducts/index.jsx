import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import fetchData from "../../../Utils/fetchData";
import ProductCard from "../../../Components/ProductCard";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    (async () => {
      const res = await fetchData(
        "products?filters[isFeatured][$eq]=true&populate=*",
      );
      setProducts(res.data || []);
    })();
  }, []);
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="text-right">
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-3.5 py-1 text-xs font-bold text-white shadow-sm shadow-violet-200">
            <span className="h-2 w-2 rounded-full bg-white" />
            منتخب شاپینو
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">
            محصولات ویژه
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            بهترین انتخاب‌ها برای شما
          </p>
        </div>
      </div>

      <div
        style={{
          "--swiper-navigation-color": "#7c3aed",
          "--swiper-navigation-size": "16px",
        }}
        className="relative rounded-[2rem] border border-violet-200 bg-[#f3efff] px-4 py-8 shadow-lg shadow-violet-100/70 sm:px-6 sm:py-10 [&_.swiper-button-next]:!h-10 [&_.swiper-button-next]:!w-10 [&_.swiper-button-next]:!rounded-full [&_.swiper-button-next]:!bg-white [&_.swiper-button-next]:!shadow-md [&_.swiper-button-prev]:!h-10 [&_.swiper-button-prev]:!w-10 [&_.swiper-button-prev]:!rounded-full [&_.swiper-button-prev]:!bg-white [&_.swiper-button-prev]:!shadow-md"
      >
        <Swiper
          slidesPerView={1.2}
          modules={[Navigation]}
          navigation
          spaceBetween={16}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 22,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
        >
          {products.map((product) => (
            <SwiperSlide className="my-2" key={product.documentId}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
