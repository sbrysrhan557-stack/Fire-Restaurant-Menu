import { useState } from "react";
import {
  FaTimes,
  FaPlus,
  FaMinus,
  FaTrash,
  FaWhatsapp,
  FaMotorcycle,
  FaStore,
} from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function OrderDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderType, setOrderType] = useState("pickup"); // "pickup" | "delivery"
  const [customerAddress, setCustomerAddress] = useState("");
  const [addressError, setAddressError] = useState(false);

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSendWhatsapp = () => {
    if (cart.length === 0) return;

    if (orderType === "delivery" && !customerAddress.trim()) {
      setAddressError(true);
      return;
    }

    setAddressError(false);

    const lines = cart.map((item, i) => {
      const itemSubtotal = item.price * item.qty;
      const sizeText =
        item.priceLabel && item.priceLabel !== item.categoryTitle
          ? ` (${item.priceLabel})`
          : "";
      const spiceText = item.spiceLevel || "عادي";

      return [
        `${i + 1}. *الصنف:* ${item.name}${sizeText}`,
        `   • *الفئة:* ${item.categoryTitle}`,
        `   • *النوع:* ${spiceText === "سبايسي" ? "سبايسي 🌶️" : "عادي"}`,
        `   • *الكمية:* ${item.qty}`,
        `   • *السعر:* ${item.price} ج (الإجمالي: ${itemSubtotal} ج)`,
      ].join("\n");
    });

    const totalLine =
      orderType === "delivery"
        ? `*إجمالي الأصناف (بدون سعر التوصيل): ${totalPrice} جنيه*`
        : `*الإجمالي: ${totalPrice} جنيه*`;

    const deliveryDetails =
      orderType === "delivery"
        ? [
            `*طريقة الاستلام:* توصيل (دليفري) 🛵`,
            `*عنوان التوصيل:* ${customerAddress.trim()}`,
            `_ملاحظة: سعر التوصيل يُحدد مع المطعم ولا يدخل ضمن الإجمالي بالأعلى._`,
          ]
        : [
            `*طريقة الاستلام:* استلام من المطعم 🏪`,
            `*فرع الاستلام:* ${restaurantInfo.address}`,
          ];

    const message = [
      `مرحباً *${restaurantInfo.name}* 🔥`,
      `تفاصيل الطلب:`,
      ``,
      ...lines.map((block) => `${block}\n`),
      totalLine,
      ...deliveryDetails,
    ].join("\n");

    const url = `https://wa.me/2${restaurantInfo.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-md bg-light-card dark:bg-dark-card h-full flex flex-col justify-between border-r border-primary/30 shadow-2xl animate-drawer-in">
        {/* الهيدر */}
        <div className="px-5 py-4 border-b border-primary/20 flex items-center justify-between bg-light-header dark:bg-dark-header">
          <div>
            <h2 className="text-lg font-black text-dark-bg dark:text-white">
              طلبك الحالي
            </h2>
            <p className="text-xs text-stone-500 dark:text-[#B8ACA4]">
              يتم إرسال تفاصيل الطلب مباشرة إلى واتساب المطعم
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-9 h-9 rounded-full bg-light-bg dark:bg-dark-bg border border-primary/30 flex items-center justify-center text-primary hover:scale-105 transition cursor-pointer"
          >
            <FaTimes />
          </button>
        </div>

        {/* قائمة الأصناف */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-bold text-primary mb-1">السلة فاضية حالياً</p>
              <p className="text-xs text-stone-500 dark:text-[#B8ACA4]">
                اضغط على أي سعر في المينيو لإضافة الصنف إلى طلبك
              </p>
            </div>
          ) : (
            cart.map((item) => {
              const spice = item.spiceLevel || "عادي";
              return (
                <div
                  key={`${item.itemId}-${item.priceLabel}-${spice}`}
                  className="bg-light-bg dark:bg-dark-bg border border-primary/20 rounded-xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-sm text-dark-bg dark:text-white truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-primary font-semibold mt-0.5">
                      الفئة: {item.categoryTitle}
                      {item.priceLabel !== item.categoryTitle
                        ? ` (${item.priceLabel})`
                        : ""}{" "}
                      • {spice} • السعر: {item.price} ج
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(
                          item.itemId,
                          item.priceLabel,
                          spice,
                          item.qty + 1
                        )
                      }
                      aria-label="زيادة الكمية"
                      className="w-7 h-7 rounded-lg bg-primary text-dark-bg flex items-center justify-center text-xs font-bold cursor-pointer"
                    >
                      <FaPlus />
                    </button>
                    <span className="w-6 text-center text-sm font-black">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(
                          item.itemId,
                          item.priceLabel,
                          spice,
                          item.qty - 1
                        )
                      }
                      aria-label="تقليل الكمية"
                      className="w-7 h-7 rounded-lg bg-light-card dark:bg-dark-card border border-primary/30 flex items-center justify-center text-xs cursor-pointer"
                    >
                      <FaMinus />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onRemoveItem(item.itemId, item.priceLabel, spice)
                      }
                      aria-label="حذف الصنف"
                      className="w-7 h-7 rounded-lg text-red-500 hover:bg-red-500/10 flex items-center justify-center text-xs mr-1 cursor-pointer"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* الفوتر: اختيار استلام أو توصيل + العنوان + الإرسال */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-primary/20 bg-light-header dark:bg-dark-header space-y-3.5">
            <div>
              <p className="text-xs font-extrabold text-stone-700 dark:text-[#D6C7BC] mb-2">
                طريقة استلام الطلب:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOrderType("pickup");
                    setAddressError(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black border flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    orderType === "pickup"
                      ? "bg-primary text-dark-bg border-primary shadow-xs"
                      : "bg-light-bg dark:bg-dark-bg text-dark-bg dark:text-white border-primary/30 hover:border-primary"
                  }`}
                >
                  <FaStore />
                  <span>استلام من المطعم</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType("delivery")}
                  className={`py-2.5 px-3 rounded-xl text-xs font-black border flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    orderType === "delivery"
                      ? "bg-primary text-dark-bg border-primary shadow-xs"
                      : "bg-light-bg dark:bg-dark-bg text-dark-bg dark:text-white border-primary/30 hover:border-primary"
                  }`}
                >
                  <FaMotorcycle className="text-sm" />
                  <span>توصيل (دليفري)</span>
                </button>
              </div>
            </div>

            {orderType === "delivery" && (
              <div className="space-y-1 animate-fire-up">
                <label
                  htmlFor="delivery-address"
                  className="block text-xs font-extrabold text-primary-hover dark:text-primary"
                >
                  عنوان التوصيل بالتفصيل:
                </label>
                <textarea
                  id="delivery-address"
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => {
                    setCustomerAddress(e.target.value);
                    if (addressError && e.target.value.trim()) {
                      setAddressError(false);
                    }
                  }}
                  placeholder="مثال: سنباط - شارع البحر بجوار مسجد... الدور الثاني"
                  className={`w-full bg-light-bg dark:bg-dark-bg text-dark-bg dark:text-white placeholder-stone-400 dark:placeholder-[#9C8D83] text-xs rounded-xl p-2.5 border focus:outline-none transition resize-none ${
                    addressError
                      ? "border-red-500 focus:border-red-500"
                      : "border-primary/40 focus:border-primary"
                  }`}
                />
                {addressError && (
                  <p className="text-[11px] font-bold text-red-500">
                    من فضلك اكتب عنوان التوصيل قبل إرسال الطلب
                  </p>
                )}
              </div>
            )}

            <div className="space-y-1 pt-1 border-t border-primary/15">
              <div className="flex items-center justify-between text-sm sm:text-base font-black">
                <span>
                  {orderType === "delivery"
                    ? "الإجمالي (بدون التوصيل)"
                    : "الإجمالي"}
                </span>
                <span className="text-primary text-lg">{totalPrice} جنيه</span>
              </div>
              {orderType === "delivery" && (
                <p className="text-[11px] text-stone-500 dark:text-[#B8ACA4]">
                  * الإجمالي المعروض للأصناف فقط ولا يشمل رسوم التوصيل.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSendWhatsapp}
              className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#111] font-black text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-98 cursor-pointer"
            >
              <FaWhatsapp className="text-lg" />
              <span>إرسال الطلب عبر واتساب</span>
            </button>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full py-1.5 text-xs font-bold text-stone-500 dark:text-[#B8ACA4] hover:text-red-500 transition cursor-pointer"
            >
              تفريغ السلة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}