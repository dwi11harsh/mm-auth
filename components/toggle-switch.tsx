"use client";
import { useState } from "react";

const ToggleSwitch = () => {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => setChecked(!checked);

  return (
    <div className="border-2 border-gray-200 rounded-full mb-11 p-0.5 bg-gradient-to-br from-white to-gray-200 shadow-inner cursor-pointer flex items-center">
      <input
        id="one"
        type="checkbox"
        className="hidden"
        checked={checked}
        onChange={handleToggle}
      />
      <label
        htmlFor="one"
        className={`relative inline-block w-16 h-5 ${
          checked ? "bg-green-500" : "bg-red-600"
        } rounded-full cursor-pointer shadow-inner transition-all duration-500`}
      >
        <div
          className={`absolute top-[-8px] ${
            checked ? "left-[calc(100%-35px+10px)]" : "left-[-10px]"
          } w-9 h-9 border border-gray-300 bg-gray-200 bg-[repeating-radial-gradient(circle_at_center,_rgba(200,200,200,.2)_0%,_rgba(200,200,200,.2)_2%,_transparent_2%,_transparent_3%,_rgba(200,200,200,.2)_3%,_transparent_3%),_conic-gradient(white_0%,_silver_10%,_white_35%,_silver_45%,_white_60%,_silver_70%,_white_80%,_silver_95%,_white_100%)] rounded-full shadow-[3px_5px_10px_rgba(0,0,0,.4)] transition-all duration-400`}
        ></div>
      </label>
    </div>
  );
};
