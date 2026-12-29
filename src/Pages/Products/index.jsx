import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import fetchData from "../../Utils/fetchData";
import { ProductCard, ProductCardSkeleton } from "../../Components";
import { FiChevronLeft } from "react-icons/fi";

export default function Products() {
  const [params] = useSearchParams();
  const category = params.get("category");
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});

  const loadingItems = new Array(pageSize)
    .fill(null)
    .map((_, index) => <ProductCardSkeleton key={index} />);

  const [sort, setSort] = useState("createdAt:desc");

  useEffect(() => {
    (async () => {
      const query = category
        ? `filters[categories][slug][$eq]=${category}&`
        : "";

      const data = await fetchData(
        `products?${query}populate=*&sort=${sort}&pagination[page]=${pageIndex}&pagination[pageSize]=${pageSize}`,
      );

      setProducts(data.data ?? []);
      setPagination(data.meta.pagination);
    })();
  }, [category, sort, pageIndex, pageSize]);

  useEffect(() => {
    setPageIndex(1);
  }, [category, sort]);

  return (
    <section className="mx-auto mt-28 max-w-7xl px-4 pb-16 sm:px-6">
      {/* مسیر راهنما (Breadcrumb) */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium text-gray-500">
        <Link
          className="rounded-full bg-violet-50/80 px-3 py-1 text-violet-600 transition hover:bg-violet-100"
          to={"/"}
        >
          فروشگاه
        </Link>

        <FiChevronLeft className="text-gray-400" />

        <span className="text-gray-700">
          {category ? products[0]?.categories[0]?.name || "محصولات" : "همه محصولات"}
        </span>
      </nav>

      {/* نوار ابزار و فیلتر مرتب‌سازی */}
      <div className="my-8 flex flex-col justify-between gap-5 rounded-[1.75rem] border border-violet-100/80 bg-white p-5 text-gray-700 shadow-lg shadow-violet-100/40 sm:p-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-sm font-black text-white shadow-md shadow-violet-200">
            {pagination?.total ?? products.length}
          </span>
          <div>
            <h1 className="text-xl font-black tracking-tight text-gray-900 sm:text-2xl">
              لیست محصولات
            </h1>
            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
              محصولات را بر اساس نیاز یا بودجه خود مرتب کنید
            </p>
          </div>
        </div>

        <hr className="w-full border-gray-100 md:hidden" />

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
          <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-gray-100 bg-gray-50/80 px-3.5 py-2">
            <span className="text-xs font-semibold text-gray-600 sm:text-sm">
              تعداد در هر صفحه
            </span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              className="cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-800 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50 sm:text-sm"
            >
              <option value="12">12</option>
              <option value="24">24</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-gray-100 bg-gray-50/80 px-3.5 py-2">
            <span className="text-xs font-semibold text-gray-600 sm:text-sm">
              مرتب‌سازی
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="cursor-pointer rounded-xl border border-gray-200 bg-white px-3 py-1.5 text-xs font-bold text-gray-800 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-50 sm:text-sm"
            >
              <option value="createdAt:desc">جدیدترین</option>
              <option value="price:asc">قیمت: صعودی</option>
              <option value="price:desc">قیمت: نزولی</option>
              <option value="discountPrice:desc">بیشترین تخفیف</option>
            </select>
          </div>
        </div>
      </div>

      {/* گرید محصولات */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 md:grid-cols-3 lg:grid-cols-4 lg:gap-8">
        {products.length > 0
          ? products?.map((prd) => <ProductCard product={prd} key={prd.id} />)
          : loadingItems}
      </div>

      {/* صفحه‌بندی (Pagination) */}
      <div
        className="mt-14 flex flex-wrap items-center justify-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-3 shadow-md shadow-gray-200/50"
        dir="rtl"
      >
        <button
          type="button"
          disabled={pageIndex === 1}
          onClick={() => setPageIndex((prev) => prev - 1)}
          className="cursor-pointer rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-700 sm:px-5 sm:text-sm"
        >
          قبلی
        </button>

        <div className="flex items-center gap-2 text-xs font-bold sm:text-sm">
          <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-violet-600 px-3 text-white shadow-md shadow-violet-200">
            {pageIndex}
          </span>

          <span className="text-gray-400">از</span>

          <span className="flex h-9 min-w-9 items-center justify-center rounded-full bg-violet-50 px-3 text-violet-700">
            {pagination.pageCount ?? 1}
          </span>
        </div>

        <button
          type="button"
          disabled={pageIndex >= (pagination.pageCount ?? 1)}
          onClick={() => setPageIndex((prev) => prev + 1)}
          className="cursor-pointer rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-bold text-gray-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-700 sm:px-5 sm:text-sm"
        >
          بعدی
        </button>
      </div>
    </section>
  );
}
