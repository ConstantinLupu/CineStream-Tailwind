import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Film,
  Heart,
  Presentation,
  Award,
  Gamepad2,
  Menu,
  X,
} from "lucide-react";

export default function Navbar({ favoritesCount }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    {
      to: "/",
      label: "1. Prezentare",
      icon: Presentation,
      activeStyle: "bg-[#365B52] text-white shadow-sm",
    },
    {
      to: "/acasa",
      label: "2. Căutare Filme",
      icon: Film,
      activeStyle: "bg-[#365B52] text-white shadow-sm",
    },
    {
      to: "/favorites",
      label: "Favorite",
      icon: Heart,
      badge: favoritesCount,
      activeStyle: "bg-[#365B52] text-white shadow-sm",
    },
    {
      to: "/final",
      label: "3. Final & Mulțumiri",
      icon: Award,
      activeStyle: "bg-[#C86D51] text-white shadow-sm",
    },
    {
      to: "/games",
      label: "4. Games",
      icon: Gamepad2,
      activeStyle: "bg-[#1F3A34] text-white shadow-sm",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Logo CineStream */}
        <Link
          to="/acasa"
          onClick={closeMenu}
          className="flex items-center gap-2.5 group flex-shrink-0"
        >
          <div className="p-2 rounded-xl bg-[#365B52] text-[#F7F5F0] group-hover:bg-[#2A4841] transition-colors">
            <Film className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#1F3A34]">
            Cine<span className="text-[#C86D51]">Stream</span>
          </span>
        </Link>

        {/* Meniu Desktop & Tabletă */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2.5 flex-wrap justify-end">
          {navLinks.map((item) => {
            const IconComponent = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`inline-flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all ${
                  active
                    ? item.activeStyle
                    : "text-[#4A524E] hover:text-[#1F3A34] hover:bg-[#EAE5DC]"
                }`}
              >
                <IconComponent className="w-4 h-4 flex-shrink-0" />
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="ml-0.5 px-2 py-0.5 text-xs rounded-full bg-[#C86D51] text-white font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Buton Meniu Mobil (Telefoane) */}
        <div className="flex items-center gap-2 md:hidden">
          {favoritesCount > 0 && (
            <Link
              to="/favorites"
              onClick={closeMenu}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FDF2EF] text-[#C86D51] text-xs font-bold border border-[#C86D51]/30"
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>{favoritesCount}</span>
            </Link>
          )}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Deschide meniul"
            className="p-2 rounded-xl bg-white border border-[#E5E0D8] text-[#1F3A34] hover:bg-[#EAE5DC] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Panou Navigație Mobil (Dropdown) */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-[#E5E0D8] bg-[#F7F5F0] px-4 py-3 space-y-1.5 shadow-lg">
          {navLinks.map((item) => {
            const IconComponent = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? item.activeStyle
                    : "bg-white text-[#1F3A34] border border-[#E5E0D8]"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-[#C86D51] text-white font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
