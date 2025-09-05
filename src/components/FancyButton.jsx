import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function FancyButton({ text, route, isExternal, onClick }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (isExternal) {
      window.open(route, '_blank');
    } else {
      navigate(route);
    }
  };

  return (
    <button 
      onClick={handleClick}
      className="group relative flex items-center justify-between overflow-hidden rounded-2xl border-4 border-black px-6 py-4 font-semibold shadow-[4px_6px_0px_black] transition-all duration-200 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_3px_0px_black] active:saturate-75 w-80 bg-yellow-400"
    >
      {/* White sliding background */}
      <span className="absolute inset-0 -z-10 translate-x-[-100%] transition-transform duration-300 group-hover:translate-x-0" style={{ backgroundColor: '#ffffff' }}></span>

      {/* Text animation */}
      <div className="relative flex flex-1 items-center overflow-hidden text-lg font-bold text-left text-black pr-4 group-hover:text-black">
        <span className="transition-transform duration-300 leading-tight">
          {text}
        </span>
      </div>

      {/* Arrow container */}
      <div className="relative z-10 rounded-full border-4 border-black p-3 transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-2 flex-shrink-0" style={{ backgroundColor: '#E4B600' }}>
        {/* Yellow sliding bg */}
        <span className="absolute inset-0 -z-10 translate-x-[-100%] rounded-full bg-yellow-400 transition-transform duration-300 group-hover:translate-x-0"></span>

        {/* Arrow icon */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 45 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative"
        >
          <path
            d="M43.7678 20.7678C44.7441 19.7915 44.7441 18.2085 43.7678 17.2322L27.8579 1.32233C26.8816 0.34602 25.2986 0.34602 24.3223 1.32233C23.346 2.29864 23.346 3.88155 24.3223 4.85786L38.4645 19L24.3223 33.1421C23.346 34.1184 23.346 35.7014 24.3223 36.6777C25.2986 37.654 26.8816 37.654 27.8579 36.6777L43.7678 20.7678ZM0 21.5L42 21.5V16.5L0 16.5L0 21.5Z"
            fill="black"
          />
        </svg>
      </div>
    </button>
  );
}
