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
    <div className=" mt-28 mx-12 ">
      <div className=" flex items-center gap-2 text-sm text-gray-500">
        <Link className="hover:underline" to={"/"}>
          فروشگاه
        </Link>

        <FiChevronLeft className="text-gray-400" />

        {category && <span>{products[0]?.categories[0]?.name}</span>}
      </div>
      <div className="flex flex-col items-center justify-between my-10 rounded-xl gap-5 bg-white p-4 text-gray-700 md:flex-row">
        <h3>لیست محصولات</h3>
        <hr className="md:hidden w-[70%]" />
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:flex-row gap-1">
            <span>تعداد در هر صفحه</span>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              className="mr-4 rounded-lg border border-gray-300 p-2"
            >
              <option value="12">12</option>
              <option value="24">24</option>
            </select>
          </div>
          <div className="flex flex-col items-center sm:flex-row gap-1">
            <span>مرتب سازی</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="mr-4 rounded-lg border border-gray-300 p-2"
            >
              <option value="createdAt:desc">جدیدترین</option>
              <option value="price:asc">قیمت: صعودی</option>
              <option value="price:desc">قیمت: نزولی</option>
              <option value="discountPrice:desc">بیشترین تخفیف</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {products.length > 0
          ? products?.map((prd) => <ProductCard product={prd} key={prd.id} />)
          : loadingItems}
      </div>

      <div className="flex items-center justify-center gap-2 mt-12" dir="rtl">
        <button
          disabled={pageIndex === 1}
          onClick={() => setPageIndex((prev) => prev - 1)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          قبلی
        </button>

        <span className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold">
          {pageIndex}
        </span>

        <span className="text-gray-500">از</span>

        <span className="px-3 py-2 rounded-lg bg-gray-100 text-gray-700">
          {pagination.pageCount ?? 1}
        </span>

        <button
          disabled={pageIndex >= (pagination.pageCount ?? 1)}
          onClick={() => setPageIndex((prev) => prev + 1)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
        >
          بعدی
        </button>
      </div>
    </div>
  );
}
