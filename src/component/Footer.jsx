import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-center py-4 border-t border-slate-800">
      <p>
        © {new Date().getFullYear()}{" "}
        <span className="text-cyan-400 font-semibold">Mern</span>.
        All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;