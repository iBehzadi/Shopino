import { FiShoppingBag } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { ImageSlider } from "../../../Components";

import s1 from "../../../assets/s1.jpeg";
import s2 from "../../../assets/s2.jpeg";
import s3 from "../../../assets/s3.jpeg";
import s4 from "../../../assets/s4.webp";
const images = [s1, s2, s3, s4];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto mt-28 max-w-7xl px-4 sm:px-6">
      <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] border border-violet-100/80 bg-gray-900 shadow-xl shadow-violet-100/50 sm:min-h-[500px] lg:min-h-[540px]">
        {/* اسلایدر پس‌زمینه */}
        <div className="absolute inset-0">
          <ImageSlider images={images} />
        </div>

        {/* لایه‌ی تیره با ترکیب بنفش ملایم برای خوانایی بیشتر */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-l from-gray-950/80 via-violet-950/45 to-black/25" />

        {/* متن */}
        <div className="relative z-20 flex min-h-[440px] items-center px-6 py-12 text-right text-white sm:min-h-[500px] sm:px-12 lg:min-h-[540px] lg:px-16">
          <div className="max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-violet-100 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              فروشگاه اینترنتی شاپینو
            </div>

            <h1 className="mb-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              خریدی متفاوت، تجربه‌ای متفاوت
            </h1>

            <h2 className="mb-7 text-sm leading-relaxed text-gray-200 sm:text-base lg:text-lg">
              بهترین محصولات دیجیتال با قیمت مناسب، همین‌جا منتظر شما
            </h2>

            <button
              type="button"
              onClick={() => navigate("/products")}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-950/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-500 active:scale-95 sm:px-7 sm:text-base"
            >
              <span>مشاهده محصولات</span>
              <FiShoppingBag className="text-lg" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
