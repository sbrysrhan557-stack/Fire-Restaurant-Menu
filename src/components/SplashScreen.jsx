import { FaFire } from "react-icons/fa";
import { restaurantInfo } from "../data/menuData";

export default function SplashScreen({ isClosing }) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg text-white select-none pointer-events-none ${
        isClosing ? "animate-fire-splash-out" : ""
      }`}
    >
      <div className="relative flex flex-col items-center gap-4 px-6 text-center animate-fire-up">
        <div className="w-24 h-24 rounded-full p-1 bg-primary animate-fire-pulse">
          <img
            src="/favicon.svg"
            alt={restaurantInfo.name}
            className="w-full h-full rounded-full object-contain bg-dark-bg p-1.5"
          />
        </div>

        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary bg-primary/15 border border-primary/30 px-3 py-0.5 rounded-full mb-2">
            <FaFire className="text-[11px]" />
            <span>أهلاً بيك</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-wide">
            <span className="text-white">FIRE </span>
            <span className="text-primary">RESTAURANT</span>
          </h2>
        </div>

        <div className="w-36 h-1 rounded-full bg-white/10 overflow-hidden mt-1">
          <div className="h-full w-2/3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}