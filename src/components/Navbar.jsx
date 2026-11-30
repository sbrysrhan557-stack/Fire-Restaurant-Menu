import { FaSun, FaMoon, FaWhatsapp, FaFacebookF, FaPhoneAlt } from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function Navbar({ isDark, toggleTheme }) {
  return (
    <nav className="sticky top-0 z-40 bg-light-header/95 dark:bg-dark-header/95 backdrop-blur-md border-b border-primary/25 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* اللوجو واسم المطعم */}
        <a href="#" className="flex items-center gap-3">
          <img
            src="/Logo.jpg"
            alt={restaurantInfo.name}
            className="w-10 h-10 rounded-full object-contain border border-primary/50 bg-dark-bg p-0.5"
          />
          <div className="text-lg sm:text-2xl font-black tracking-wide">
            <span className="text-dark-bg dark:text-white">FIRE </span>
            <span className="text-primary">RESTAURANT</span>
          </div>
        </a>

        {/* أرقام الاتصال على الكمبيوتر */}
        <div className="hidden md:flex items-center gap-4 text-sm font-bold">
          {restaurantInfo.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone}`}
              className="flex items-center gap-1.5 text-stone-700 dark:text-[#D6C7BC] hover:text-primary transition"
            >
              <FaPhoneAlt className="text-primary text-xs" />
              <span dir="ltr">{phone}</span>
            </a>
          ))}
        </div>

        {/* أزرار التواصل وتبديل الإضاءة */}
        <div className="flex items-center gap-2.5">
          <a
            href={restaurantInfo.facebookUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="صفحة الفيسبوك"
            className="w-9 h-9 rounded-full bg-light-card dark:bg-dark-card border border-primary/30 text-[#1877F2] flex items-center justify-center hover:scale-105 transition"
          >
            <FaFacebookF className="text-sm" />
          </a>

          <a
            href={`https://wa.me/2${restaurantInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-dark-bg font-bold text-xs sm:text-sm px-3.5 h-9 rounded-full hover:scale-105 transition"
          >
            <FaWhatsapp className="text-base" />
            <span className="hidden sm:inline">واتساب</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "تفعيل الوضع الصباحي" : "تفعيل الوضع الليلي"}
            title={isDark ? "الوضع الصباحي" : "الوضع الليلي"}
            className="w-9 h-9 rounded-full bg-primary text-dark-bg flex items-center justify-center shadow-sm hover:bg-primary-hover active:scale-95 transition cursor-pointer"
          >
            {isDark ? <FaSun className="text-base" /> : <FaMoon className="text-base" />}
          </button>
        </div>
      </div>
    </nav>
  );
}