import React, { useEffect, useState } from "react";
import fetchData from "../../../Utils/fetchData";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchData("categories?populate=*");
        setCategories(data?.data ?? []);
      } catch {
        setCategories([]);
      }
    })();
  }, []);

  return (
    <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="text-right">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50/80 px-3.5 py-1 text-xs font-bold text-violet-600">
            <span className="h-2 w-2 rounded-full bg-violet-600" />
            دسته‌بندی‌ها
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-gray-900 sm:text-3xl">
            دنبال چه محصولی می‌گردی؟
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            محصولات موردنظرت رو از بین دسته‌بندی‌ها پیدا کن
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/products")}
          className="self-start rounded-full border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-700 shadow-sm transition-all duration-200 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 sm:self-auto"
        >
          مشاهده همه محصولات
        </button>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6">
        {categories?.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigate(`/products?category=${cat.slug}`)}
            className="group relative flex cursor-pointer flex-col items-center rounded-3xl border border-transparent bg-gradient-to-b from-gray-50/90 to-white px-3 pt-5 pb-4 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-200/80 hover:from-violet-50/70 hover:to-white hover:shadow-xl hover:shadow-violet-200/40"
          >
            <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-4 shadow-md shadow-gray-200/60 ring-1 ring-gray-100 transition-all duration-300 group-hover:scale-105 group-hover:shadow-violet-200/70 group-hover:ring-2 group-hover:ring-violet-300 sm:h-28 sm:w-28 sm:p-5">
              {cat.image?.url && (
                <img
                  src={import.meta.env.VITE_BASE_FILE + cat.image.url}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  alt={cat.name}
                />
              )}
            </div>

            <h3 className="mt-4 line-clamp-1 text-sm font-extrabold text-gray-800 transition-colors duration-300 group-hover:text-violet-600">
              {cat.name}
            </h3>

            <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-gray-400 transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-violet-600">
              مشاهده دسته
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
