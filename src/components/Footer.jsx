import {
  FaFacebookF,
  FaWhatsapp,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaCode,
} from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const developerName = "صبرى صالح";
  const developerWhatsapp = "01020789236";

  return (
    <footer className="bg-light-header dark:bg-[#0D0A08] border-t border-primary/25 py-8 px-4 mt-10 text-center transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4">
        <img
          src="/Logo.jpg"
          alt={restaurantInfo.name}
          className="w-14 h-14 rounded-full bg-dark-bg p-1 border border-primary/50"
        />

        <div className="text-2xl font-black">
          <span className="text-dark-bg dark:text-white">FIRE </span>
          <span className="text-primary">RESTAURANT</span>
        </div>

        <p className="text-sm text-stone-600 dark:text-[#D6C7BC] flex items-center gap-1.5 font-semibold">
          <FaMapMarkerAlt className="text-primary" />
          <span>{restaurantInfo.address}</span>
        </p>

        <div className="flex items-center gap-3">
          <a
            href={`https://wa.me/2${restaurantInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="واتساب"
            className="w-10 h-10 rounded-full bg-[#25D366] text-[#111] flex items-center justify-center text-lg hover:scale-105 transition"
          >
            <FaWhatsapp />
          </a>
          <a
            href={`tel:${restaurantInfo.phones[0]}`}
            aria-label="اتصال"
            className="w-10 h-10 rounded-full bg-primary text-dark-bg flex items-center justify-center text-base hover:scale-105 transition"
          >
            <FaPhoneAlt />
          </a>
          <a
            href={restaurantInfo.facebookUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="فيسبوك"
            className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-base hover:scale-105 transition"
          >
            <FaFacebookF />
          </a>
        </div>

        <p className="text-xs text-stone-500 dark:text-[#8C7B70] mt-2">
          جميع الأسعار بالجنيه المصري • نتشرف بخدمتكم دائماً
        </p>

        {/* جزء الحقوق (Copyrights) */}
        <div className="w-full pt-4 mt-2 border-t border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-600 dark:text-[#D6C7BC]">
        <p>
            © {currentYear}{" "}
            <span className="font-extrabold text-dark-bg dark:text-white">
              <a
            href={`https://wa.me/2${developerWhatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-dark-bg dark:text-white hover:text-primary transition"
          >
            <FaCode className="text-primary" />
            <span>{developerName}</span>
          </a>
            </span>
            . جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}