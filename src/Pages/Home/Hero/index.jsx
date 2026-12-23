import { FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { ImageSlider } from "../../../Components";

import s1 from "../../../assets/s1.jpeg";
import s2 from "../../../assets/s2.jpeg";
import s3 from "../../../assets/s3.jpeg";
import s4 from "../../../assets/s4.webp";
const images = [s1,s2,s3,s4];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative  min-h-[500px] mt-28">
      {/* اسلایدر پس‌زمینه */}
      <div className="absolute inset-0 ">
        <ImageSlider images={images} />
      </div>

      {/* لایه‌ی تیره */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-black/60 via-black/30 to-transparent" />

      {/* متن */}
      <div className="absolute right-8 top-1/2 z-20 max-w-xl -translate-y-1/2 text-right text-white md:right-20">
        <h1 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">
          خریدی متفاوت، تجربه‌ای متفاوت
        </h1>

        <h2 className="mb-6 text-base text-gray-200 md:text-xl">
          بهترین محصولات دیجیتال با قیمت مناسب، همین‌جا منتظر شما
        </h2>

        <button
          onClick={() => navigate("/products")}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-700 active:scale-95"
        >
          مشاهده محصولات
          <FiShoppingBag />
        </button>
      </div>
    </section>
  );
}
