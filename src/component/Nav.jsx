import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center shadow-lg border-b border-slate-700">
      <div className="text-xl font-bold text-cyan-400"></div>

      <ul className="hidden md:flex items-center space-x-8">
        <li>
          <Link
            to="/"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/TrafficSignal"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            TrafficSignal
          </Link>
        </li>

        <li>
          <Link
            to="/watertank"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            Watertank
          </Link>
        </li>

        <li>
          <Link
            to="/counter"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            Counter
          </Link>
        </li>
        <li>
          <Link
            to="/Form"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            Form
          </Link>
        </li>
        <li>
          <Link
            to="/List"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            List
          </Link>
        </li> <li>
          <Link
            to="/Performancopt"
            className="text-slate-300 hover:text-cyan-400 transition duration-200"
          >
            Performanc
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;