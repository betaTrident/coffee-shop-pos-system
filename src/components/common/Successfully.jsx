import React, { useEffect, useState } from "react";
import { FaCircleCheck } from "react-icons/fa6";

function Successfully({ onConfirm }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const hideModal = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onConfirm, 300);
    }, 1200);

    return () => clearTimeout(hideModal);
  }, [onConfirm]);

  return (
    <div
      className={`w-full z-50 fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm ${
        isVisible ? "opacity-100" : "opacity-0"
      } transition-opacity duration-300`}
    >
      <div
        className={`bg-white border border-gray-200 p-8 rounded-xl shadow-2xl w-[300px] text-center flex flex-col items-center transform ${
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        } transition-all duration-300`}
      >
        <div className="text-orange-500 mb-4 animate-bounce">
          <FaCircleCheck className="w-16 h-16" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Success!</h3>
        <p className="text-sm text-gray-500">Action completed successfully.</p>
      </div>
    </div>
  );
}

export default Successfully;
