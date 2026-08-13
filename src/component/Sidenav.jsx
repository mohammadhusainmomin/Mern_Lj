import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidenav = () => {

  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`fixed inset-y-0 left-0
      ${isOpen ? "w-64" : "w-20"}
      bg-slate-900
      text-white
      shadow-2xl
      border-r border-slate-700
      transition-all
      duration-300
    `}
    >
      {/* Logo */}
  <div
  onClick={() => setIsOpen(!isOpen)}
  className={`
    p-5
    font-bold
    text-2xl
    border-b
    border-slate-700
    cursor-pointer
    overflow-hidden
    whitespace-nowrap
    ${isOpen ? "text-left" : "text-left pl-3"}
  `}
>
  <span className="text-cyan-400">Mern</span>

  {isOpen && (
    <span className="text-white">Stack</span>
  )}
</div>

      {/* Menu */}
      <ul className="p-4 space-y-2">
        <li>
          <Link
            to="/"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            🏠 {isOpen && <span className="ml-3">Dashboard</span>}
          </Link>
        </li>

        <li>
          <Link
            to="/TrafficSignal"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            🚦 {isOpen && <span className="ml-3">Traffic Signal</span>}
          </Link>
        </li>

        <li>
          <Link
            to="/watertank"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            💧 {isOpen && <span className="ml-3">Water Tank</span>}
          </Link>
        </li>

        <li>
          <Link
            to="/counter"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            🔢 {isOpen && <span className="ml-3">Counter</span>}
          </Link>
        </li>

        <li>
          <Link
            to="/settings"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            ⚙️ {isOpen && <span className="ml-3">Settings</span>}
          </Link>
        </li>

        <li>
          <Link
            to="/profile"
            className="
              flex items-center
              p-3 rounded-lg
              text-slate-300
              hover:bg-cyan-600
              hover:text-white
              transition duration-200
            "
          >
            👤 {isOpen && <span className="ml-3">Profile</span>}
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidenav;