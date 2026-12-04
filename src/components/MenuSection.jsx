import { useState } from "react";
import { FaPepperHot, FaPlus, FaCheck } from "react-icons/fa";

export default function MenuSection({ category, cart, onAddToCart }) {
  const hasMultiplePrices = category.priceColumns.length > 1;
  const [selectedSpice, setSelectedSpice] = useState({});

  const getSpiceForItem = (item) => {
    if (selectedSpice[item.id]) return selectedSpice[item.id];
    return item.isSpicy ? "سبايسي" : "عادي";
  };

  const getItemQty = (itemId, priceLabel, spiceLevel) => {
    const found = cart.find(
      (entry) =>
        entry.itemId === itemId &&
        entry.priceLabel === priceLabel &&
        entry.spiceLevel === spiceLevel
    );
    return found ? found.qty : 0;
  };

  return (
    <section className="mb-10 scroll-mt-24 animate-fire-up" id={category.id}>
      <div className="bg-primary text-dark-bg px-4 sm:px-5 py-2.5 rounded-xl flex items-center justify-between mb-4 shadow-sm">
        <h2 className="text-lg sm:text-xl font-black">{category.title}</h2>
        <span className="text-xs font-extrabold bg-dark-bg/15 px-3 py-1 rounded-full">
          {category.items.length} صنف
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {category.items.map((item) => {
          const currentSpice = getSpiceForItem(item);

          return (
            <div
              key={item.id}
              className="bg-light-card dark:bg-dark-card/90 border border-primary/25 hover:border-primary/70 rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-dark-bg dark:text-white leading-snug">
                    {item.name}
                  </h3>

                  {item.isSpicy && (
                    <span className="shrink-0 inline-flex items-center gap-1 bg-primary text-dark-bg text-[11px] font-black px-2 py-0.5 rounded-md animate-pulse">
                      <FaPepperHot className="text-[10px]" />
                      حار
                    </span>
                  )}
                </div>

                {item.desc && (
                  <p className="text-xs sm:text-sm text-stone-500 dark:text-[#B8ACA4] mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                )}

                {/* اختيار عادي أو سبايسي (بدون زيادة في السعر) */}
                <div className="mt-3 flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-stone-500 dark:text-[#B8ACA4] ml-1">
                    النكهة:
                  </span>
                  {["عادي", "سبايسي"].map((level) => {
                    const active = currentSpice === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() =>
                          setSelectedSpice((prev) => ({
                            ...prev,
                            [item.id]: level,
                          }))
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition cursor-pointer ${
                          active
                            ? level === "سبايسي"
                              ? "bg-primary text-dark-bg border-primary"
                              : "bg-dark-bg dark:bg-white text-white dark:text-dark-bg border-dark-bg dark:border-white"
                            : "bg-light-bg dark:bg-dark-bg text-stone-600 dark:text-[#D6C7BC] border-primary/25 hover:border-primary"
                        }`}
                      >
                        {level === "سبايسي" && <FaPepperHot className="text-[10px]" />}
                        <span>{level}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2.5 border-t border-primary/10">
                {item.prices.map((price, idx) => {
                  const sizeLabel = hasMultiplePrices
                    ? category.priceColumns[idx]
                    : category.title;
                  const qty = getItemQty(item.id, sizeLabel, currentSpice);

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          itemId: item.id,
                          name: item.name,
                          categoryTitle: category.title,
                          priceLabel: sizeLabel,
                          spiceLevel: currentSpice,
                          price,
                        })
                      }
                      title="أضف إلى الطلب"
                      className={`group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs sm:text-sm font-bold transition cursor-pointer active:scale-95 ${
                        qty > 0
                          ? "border-primary bg-primary text-dark-bg"
                          : "border-primary-border bg-light-bg dark:bg-dark-bg text-dark-bg dark:text-white hover:border-primary"
                      }`}
                    >
                      {hasMultiplePrices && (
                        <span
                          className={`text-xs ${
                            qty > 0
                              ? "text-dark-bg font-extrabold"
                              : "text-primary-hover dark:text-primary"
                          }`}
                        >
                          {sizeLabel}:
                        </span>
                      )}

                      <span className="font-black">
                        {price}{" "}
                        <span className="text-[11px] font-semibold opacity-80">ج</span>
                      </span>

                      {qty > 0 ? (
                        <span className="inline-flex items-center gap-0.5 bg-dark-bg text-primary text-[11px] font-black px-1.5 py-0.5 rounded-full">
                          <FaCheck className="text-[9px]" />
                          {qty}
                        </span>
                      ) : (
                        <FaPlus className="text-[10px] text-primary group-hover:scale-110 transition" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}