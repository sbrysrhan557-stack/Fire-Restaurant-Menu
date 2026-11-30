import { FaTimes, FaPlus, FaMinus, FaTrash, FaWhatsapp } from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function OrderDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSendWhatsapp = () => {
    if (cart.length === 0) return;

    const lines = cart.map(
      (item, i) =>
        `${i + 1}. *${item.name}* (${item.priceLabel}) × ${item.qty} = ${
          item.price * item.qty
        } ج`
    );

    const message = [
      `مرحباً *${restaurantInfo.name}* 🔥`,
      `أرغب في عمل طلب جديد:`,
      ``,
      ...lines,
      ``,
      `*الإجمالي: ${totalPrice} جنيه*`,
      `العنوان: ${restaurantInfo.address}`,
    ].join("\n");

    const url = `https://wa.me/2${restaurantInfo.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank", "noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs">
      <div className="w-full max-w-md bg-light-card dark:bg-dark-card h-full flex flex-col justify-between border-r border-primary/30 shadow-2xl">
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

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-bold text-primary mb-1">السلة فاضية حالياً</p>
              <p className="text-xs text-stone-500 dark:text-[#B8ACA4]">
                اضغط على أي سعر في المينيو لإضافة الصنف إلى طلبك
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.itemId}-${item.priceLabel}`}
                className="bg-light-bg dark:bg-dark-bg border border-primary/20 rounded-xl p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-sm text-dark-bg dark:text-white truncate">
                    {item.name}
                  </h3>
                  <p className="text-xs text-primary font-semibold mt-0.5">
                    {item.priceLabel} • {item.price} ج
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateQty(item.itemId, item.priceLabel, item.qty + 1)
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
                      onUpdateQty(item.itemId, item.priceLabel, item.qty - 1)
                    }
                    aria-label="تقليل الكمية"
                    className="w-7 h-7 rounded-lg bg-light-card dark:bg-dark-card border border-primary/30 flex items-center justify-center text-xs cursor-pointer"
                  >
                    <FaMinus />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.itemId, item.priceLabel)}
                    aria-label="حذف الصنف"
                    className="w-7 h-7 rounded-lg text-red-500 hover:bg-red-500/10 flex items-center justify-center text-xs mr-1 cursor-pointer"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-primary/20 bg-light-header dark:bg-dark-header space-y-3">
            <div className="flex items-center justify-between text-base font-black">
              <span>الإجمالي</span>
              <span className="text-primary text-lg">{totalPrice} جنيه</span>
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
              className="w-full py-2 text-xs font-bold text-stone-500 dark:text-[#B8ACA4] hover:text-red-500 transition cursor-pointer"
            >
              تفريغ السلة
            </button>
          </div>
        )}
      </div>
    </div>
  );
}