import { FiSearch, FiX } from "react-icons/fi";

export default function CategoryTabs({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) {
  return (
    <>
      {/* وضع الموبايل والتابلت: في مكانه الطبيعي ويثبت تحت الناف بار عند السكرول */}
      <div className="lg:hidden sticky top-16 z-30 bg-light-bg/95 dark:bg-dark-bg/95 backdrop-blur-md border-b border-primary/20 shadow-sm transition-colors duration-200">
        <div className="px-4 pt-3 pb-2.5 space-y-2.5">
          <div className="relative">
            <FiSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-primary text-base" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث عن صنف أو مكون (فاير، كونو، استربس، بيتزا...)"
              className="w-full bg-light-card dark:bg-dark-card text-dark-bg dark:text-white placeholder-stone-400 dark:placeholder-[#9C8D83] text-sm rounded-full pr-10 pl-9 py-2 border border-primary/35 focus:outline-none focus:border-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="مسح البحث"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-primary cursor-pointer"
              >
                <FiX />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-primary text-dark-bg"
                  : "bg-light-card dark:bg-dark-card text-stone-700 dark:text-[#D6C7BC] border border-primary/30"
              }`}
            >
              الكل
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-primary text-dark-bg"
                    : "bg-light-card dark:bg-dark-card text-stone-700 dark:text-[#D6C7BC] border border-primary/30"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* وضع الكمبيوتر (Sidebar ثابت) */}
      <aside className="hidden lg:block bg-light-card dark:bg-dark-card border border-primary/25 rounded-2xl p-4 shadow-sm">
        <h2 className="text-base font-black text-primary mb-3 px-1">أقسام المينيو</h2>

        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
              activeCategory === "all"
                ? "bg-primary text-dark-bg shadow-xs"
                : "text-stone-700 dark:text-[#D6C7BC] hover:bg-primary/10"
            }`}
          >
            <span>عرض كل المينيو</span>
            <span className="text-xs opacity-80">
              {categories.reduce((acc, c) => acc + c.items.length, 0)}
            </span>
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-primary text-dark-bg shadow-xs"
                  : "text-stone-700 dark:text-[#D6C7BC] hover:bg-primary/10"
              }`}
            >
              <span>{cat.title}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeCategory === cat.id
                    ? "bg-dark-bg/15 text-dark-bg"
                    : "bg-primary/15 text-primary-hover dark:text-primary"
                }`}
              >
                {cat.items.length}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}