import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaFire } from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-light-header to-light-bg dark:from-dark-header dark:to-dark-bg py-8 sm:py-10 px-4 sm:px-6 border-b border-primary/20 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* اللوجو + الاسم + الوصف */}
        <div className="flex flex-col sm:flex-row items-center text-center sm:text-right gap-4 sm:gap-5">
          <div className="w-24 h-24 shrink-0 rounded-full p-1 bg-primary shadow-lg shadow-black/25 dark:shadow-black/60">
            <img
              src="/Logo.jpg"
              alt={restaurantInfo.name}
              className="w-full h-full rounded-full object-contain bg-dark-bg p-1.5"
            />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary bg-primary/10 border border-primary/30 px-3 py-0.5 rounded-full mb-2">
              <FaFire className="text-[11px]" />
              <span>مشويات • كريب • بيتزا • سوري</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-wide mb-1.5">
              <span className="text-dark-bg dark:text-white">FIRE </span>
              <span className="text-primary">RESTAURANT</span>
            </h1>
            <p className="text-xs sm:text-base text-stone-600 dark:text-[#D6C7BC] font-semibold">
              {restaurantInfo.tagline}
            </p>
          </div>
        </div>

        {/* العنوان + أزرار الطلب */}
        <div className="flex flex-col items-center lg:items-end gap-3 w-full sm:w-auto">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-primary-hover dark:text-primary bg-light-card dark:bg-dark-card border border-primary/35 px-4 py-2 rounded-full">
            <FaMapMarkerAlt className="shrink-0" />
            <span className="font-bold">{restaurantInfo.address}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 w-full sm:w-auto">
            <a
              href={`https://wa.me/2${restaurantInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-[#111] font-bold text-sm px-5 py-2.5 rounded-full transition active:scale-95"
            >
              <FaWhatsapp className="text-lg" />
              <span>اطلب واتساب</span>
            </a>

            {restaurantInfo.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone}`}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-light-card dark:bg-dark-card hover:border-primary text-dark-bg dark:text-white border border-primary-border/50 font-bold text-sm px-4 py-2.5 rounded-full transition active:scale-95"
              >
                <FaPhoneAlt className="text-primary text-xs" />
                <span dir="ltr">{phone}</span>
              </a>
            ))}
          </div>

          {restaurantInfo.coneNote && (
            <p className="text-xs font-extrabold text-primary-hover dark:text-primary">
              * {restaurantInfo.coneNote}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}