import { useEffect, useState } from "react";
import { BiShoppingBag, BiMenu, BiX, BiUser } from "react-icons/bi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCartStore } from "../../Store/cartStore";
import { useAuthStore } from "../../Store/authStore";
import { ImEnter, ImExit } from "react-icons/im";
import { CiHome } from "react-icons/ci";
import { RiShoppingBag3Line } from "react-icons/ri";
import { MdOutlineContactPhone } from "react-icons/md";
import { SlBasketLoaded } from "react-icons/sl";
import fetchData from "../../Utils/fetchData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [search, setSearch] = useState("");
  //for search results
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const { user, logout } = useAuthStore();
  const items = useCartStore((state) => state.items);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!search.trim()) {
      setProducts([]);
      return;
    }

    setLoading(true);

    const sTime = setInterval(async () => {
      const data = await fetchData(
        `products?filters[title][$containsi]=${encodeURIComponent(search)}&populate=*`,
      );

      setProducts(data.data);
      setLoading(false);
      clearInterval(sTime);
    }, 500);

    return () => clearInterval(sTime);
  }, [search]);

  const navLinks = [
    { name: "خانه", path: "/", icon: CiHome },
    { name: "محصولات", path: "/products", icon: RiShoppingBag3Line },
    { name: "درباره ما", path: "/about", icon: MdOutlineContactPhone },
    { name: "تماس با ما", path: "/contact", icon: MdOutlineContactPhone },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 transition-all duration-300 border-transparent ${
        scrolled ? "pt-2" : "bg-white border-b border-gray-100"
      }`}
    >
      {/* Desktop Navigation */}
      <div
        className={`relative mx-auto max-w-7xl flex items-center justify-between gap-3 px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-200/40 rounded-2xl py-3"
            : "bg-white py-4 sm:py-5"
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2 text-2xl font-black tracking-tight text-gray-900"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-200">
            <BiShoppingBag className="text-2xl" />
          </span>
          <span>شاپینو</span>
        </Link>

        {/* Desktop Nav links */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;

            return (
              <Link
                to={link.path}
                key={link.name}
                className={`group relative flex items-center gap-1.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  active
                    ? "text-violet-600"
                    : "text-gray-600 hover:text-violet-600"
                }`}
              >
                <Icon className="text-lg" />
                {link.name}

                <span
                  className={`absolute -bottom-1 right-0 h-0.5 rounded-full bg-violet-600 transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-3 lg:gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="جستجو در فروشگاه..."
              className="w-44 lg:w-52 xl:w-60 rounded-full bg-gray-100 border border-gray-100 py-3 pr-5 pl-10 text-sm text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-50"
            />
            {/* search icon */}
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" strokeWidth="2" />
              <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
            </svg>

            {/* Search Results */}
            {search.trim() && (
              <div className="absolute top-14 left-0 z-50 w-80 max-w-[85vw] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl shadow-gray-200/70">
                {loading ? (
                  <div className="p-5 text-center text-sm text-gray-500">
                    در حال جستجو...
                  </div>
                ) : products.length > 0 ? (
                  <div className="max-h-96 overflow-y-auto p-2">
                    {products.map((product) => {
                      const price =
                        product.discountPrice > 0
                          ? product.discountPrice
                          : product.price;

                      return (
                        <div
                          key={product.documentId}
                          onClick={() => {
                            navigate(
                              `/product-details/${product.documentId}/${product.title}`,
                            );
                            setSearch("");
                          }}
                          className="flex cursor-pointer items-center gap-3 rounded-xl p-3 transition hover:bg-violet-50"
                        >
                          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-white">
                            <img
                              src={
                                import.meta.env.VITE_BASE_FILE +
                                product.images?.[0]?.url
                              }
                              alt={product.title}
                              className="h-full w-full object-contain p-1"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-semibold text-gray-800">
                              {product.title}
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                              {new Intl.NumberFormat("fa-IR").format(price)}{" "}
                              تومان
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-500">محصولی یافت نشد 😕</p>
                    <p className="mt-1 text-xs text-gray-400">
                      عبارت دیگری را امتحان کن
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex h-11 items-center gap-2 rounded-full bg-violet-600 px-4 text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 hover:shadow-lg"
          >
            <BiShoppingBag className="text-xl" />
            <span className="hidden xl:block text-sm font-semibold">
              سبد خرید
            </span>
            {items.length ? (
              <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-white px-1 text-xs font-bold text-violet-600">
                {items.length}
              </span>
            ) : null}
          </Link>

          {/* Profile */}
          <div className="profile">
            {user ? (
              <div className="group relative">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 rounded-full p-2 transition hover:bg-violet-50"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                    <BiUser className="text-2xl" />
                  </span>

                  <span className="hidden xl:block text-sm font-semibold text-gray-700">
                    {user.username}
                  </span>
                </Link>

                <div className="invisible absolute left-0 top-full z-50 mt-2 flex w-40 translate-y-2 flex-col gap-2 rounded-2xl border border-gray-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <Link
                    to="/cart"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm text-white transition hover:bg-violet-700"
                  >
                    <SlBasketLoaded />
                    سبد خرید
                  </Link>

                  <button
                    className="w-full rounded-xl bg-red-50 py-2.5 text-sm text-red-500 transition hover:bg-red-100"
                    onClick={() => {
                      logout();
                      navigate("/");
                    }}
                  >
                    خروج از حساب
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/auth"
                className="flex items-center gap-2 rounded-full border border-violet-200 px-4 py-2.5 text-sm font-semibold text-violet-600 transition hover:bg-violet-50"
              >
                <ImEnter className="text-lg" />
                <span className="hidden xl:block">ورود / ثبت نام</span>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-violet-50 text-violet-600"
          >
            <BiShoppingBag className="text-2xl" />
            <span className="absolute -top-1 -left-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-violet-600 px-1 text-xs text-white">
              {items.length}
            </span>
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-violet-100 hover:text-violet-600"
          >
            <BiMenu className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm sm:hidden"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col bg-white p-6 shadow-2xl transition-transform duration-300 sm:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 text-xl font-black text-gray-900"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
              <BiShoppingBag className="text-xl" />
            </span>
            شاپینو
          </Link>

          <button
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-500"
          >
            <BiX className="text-2xl" />
          </button>
        </div>

        {/* Sidebar User */}
        {user && (
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="mb-6 flex items-center gap-3 rounded-2xl bg-violet-50 p-4"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-violet-600">
              <BiUser className="text-2xl" />
            </span>

            <div>
              <p className="text-xs text-gray-500">خوش آمدید</p>
              <p className="mt-1 font-bold text-gray-800">{user.username}</p>
            </div>
          </Link>
        )}

        {/* Mobile Links */}
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                  active
                    ? "bg-violet-50 text-violet-600"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <Icon className="text-xl" />
                {link.name}

                {active && (
                  <span className="mr-auto h-2 w-2 rounded-full bg-violet-600" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="my-6 border-t border-gray-100" />

        {/* Mobile Cart */}
        <Link
          to="/cart"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3 rounded-xl px-4 py-3.5 font-semibold text-gray-600 transition hover:bg-violet-50 hover:text-violet-600"
        >
          <BiShoppingBag className="text-xl" />
          سبد خرید
          <span className="mr-auto rounded-full bg-violet-100 px-2 py-1 text-xs text-violet-600">
            {items.length}
          </span>
        </Link>

        {/* Mobile Auth */}
        <div className="mt-3">
          {user ? (
            <button
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-semibold text-red-500 transition hover:bg-red-50"
              onClick={() => {
                logout();
                navigate("/");
                setIsOpen(false);
              }}
            >
              <ImExit className="text-xl" />
              خروج از حساب
            </button>
          ) : (
            <Link
              to="/auth"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 font-semibold text-violet-600 transition hover:bg-violet-50"
            >
              <ImEnter className="text-xl" />
              ورود / ثبت نام
            </Link>
          )}
        </div>

        <div className="mt-auto border-t border-gray-100 pt-5 text-center text-xs text-gray-400">
          فروشگاه اینترنتی شاپینو
        </div>
      </div>
    </nav>
  );
}
