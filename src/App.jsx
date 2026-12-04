import { useState, useMemo, useEffect } from "react";
import { menuCategories } from "./data/menuData";
import SplashScreen from "./components/SplashScreen";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import CategoryTabs from "./components/CategoryTabs";
import MenuSection from "./components/MenuSection";
import OrderDrawer from "./components/OrderDrawer";
import Footer from "./components/Footer";
import { FaArrowUp, FaShoppingBag } from "react-icons/fa";
import { FiSearch, FiX } from "react-icons/fi";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [closingSplash, setClosingSplash] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("fire-theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const fadeTimer = setTimeout(() => setClosingSplash(true), 750);
    const hideTimer = setTimeout(() => setShowSplash(false), 1200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("fire-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("fire-theme", "light");
    }
  }, [isDark]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setSearchQuery("");

    const menuTop = document.getElementById("menu-start");
    if (menuTop) {
      const y = menuTop.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return menuCategories
      .filter((cat) => activeCategory === "all" || cat.id === activeCategory)
      .map((cat) => {
        if (!query) return cat;
        const matchedItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            (item.desc && item.desc.toLowerCase().includes(query))
        );
        return { ...cat, items: matchedItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (newEntry) => {
    const spiceLevel = newEntry.spiceLevel || "عادي";
    const entryWithSpice = { ...newEntry, spiceLevel };

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.itemId === entryWithSpice.itemId &&
          item.priceLabel === entryWithSpice.priceLabel &&
          item.spiceLevel === entryWithSpice.spiceLevel
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          qty: updated[existingIndex].qty + 1,
        };
        return updated;
      }
      return [...prev, { ...entryWithSpice, qty: 1 }];
    });
  };

  const handleUpdateQty = (itemId, priceLabel, spiceLevel, nextQty) => {
    if (nextQty <= 0) {
      handleRemoveItem(itemId, priceLabel, spiceLevel);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.itemId === itemId &&
        item.priceLabel === priceLabel &&
        item.spiceLevel === spiceLevel
          ? { ...item, qty: nextQty }
          : item
      )
    );
  };

  const handleRemoveItem = (itemId, priceLabel, spiceLevel) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.itemId === itemId &&
            item.priceLabel === priceLabel &&
            item.spiceLevel === spiceLevel
          )
      )
    );
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg text-dark-bg dark:text-white transition-colors duration-300">
      {showSplash && <SplashScreen isClosing={closingSplash} />}

      <Navbar isDark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />

      <Header />

      <div className="lg:hidden">
        <CategoryTabs
          categories={menuCategories}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </div>

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div className="flex flex-col lg:flex-row items-start gap-7">
          <div className="hidden lg:block w-72 shrink-0 sticky top-20">
            <CategoryTabs
              categories={menuCategories}
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>

          <main className="flex-1 min-w-0 w-full">
            <div className="hidden lg:block mb-6">
              <div className="relative">
                <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-primary text-lg" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن أي صنف أو مكون في المينيو (فاير، كونو، استربس، بيتزا...)"
                  className="w-full bg-light-card dark:bg-dark-card text-dark-bg dark:text-white placeholder-stone-400 dark:placeholder-[#9C8D83] text-sm rounded-2xl pr-11 pl-10 py-3 border border-primary/35 focus:outline-none focus:border-primary transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="مسح البحث"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary cursor-pointer"
                  >
                    <FiX className="text-lg" />
                  </button>
                )}
              </div>
            </div>

            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <MenuSection
                  key={category.id}
                  category={category}
                  cart={cart}
                  onAddToCart={handleAddToCart}
                />
              ))
            ) : (
              <div className="text-center py-16 bg-light-card dark:bg-dark-card rounded-2xl border border-primary/25 animate-fire-up">
                <p className="text-lg font-bold text-primary mb-1">
                  مفيش نتائج مطابقة لبحثك
                </p>
                <p className="text-sm text-stone-500 dark:text-[#B8ACA4]">
                  جرب تبحث بكلمة تانية أو امسح البحث لعرض كل المينيو
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />

      {totalItemsCount > 0 && (
        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-5 right-5 left-5 sm:left-auto sm:w-80 z-40 bg-primary hover:bg-primary-hover text-dark-bg px-4 py-3 rounded-2xl shadow-xl shadow-black/40 flex items-center justify-between font-black text-sm animate-fire-up transition active:scale-98 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <FaShoppingBag />
            <span>عرض الطلب ({totalItemsCount})</span>
          </span>
          <span>{totalCartPrice} جنيه</span>
        </button>
      )}

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="الرجوع للأعلى"
        className={`fixed bottom-5 left-5 z-30 w-11 h-11 rounded-full bg-light-card dark:bg-dark-card text-primary border border-primary/40 shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer ${
          totalItemsCount > 0 ? "hidden sm:flex sm:bottom-22" : ""
        }`}
      >
        <FaArrowUp />
      </button>

      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}