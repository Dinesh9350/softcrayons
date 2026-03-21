"use client";
import Image from "next/image";
import React, { useState } from "react";
import {
  Menu,
  Home,
  BookOpen,
  Briefcase,
  FileText,
  GraduationCap,
  ChevronRight,
  Rocket,
  Search,
  X,
} from "lucide-react";

const menuItems = [
  { label: "Home", icon: Home },
  { label: "Courses", icon: BookOpen },
  { label: "Placements", icon: Briefcase },
  { label: "Blogs", icon: FileText },
  { label: "Tutorials", icon: GraduationCap },
  { label: "More", icon: ChevronRight },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-lg">
      <nav className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Image
          src="/images/header/navLogo.svg"
          height={40}
          width={240}
          alt="logo"
          
        />

        <div className="hidden md:flex items-center gap-2 text-sm font-medium">
          <div className="text-white bg-[#21528F] px-4 py-2 rounded-full">
            Home
          </div>
          <button
            onClick={() => setCoursesOpen(true)}
            className="hover:text-[#21528F] hover:bg-gray-100 px-4 py-2 rounded-full cursor-pointer"
            type="button"
          >
            Courses
          </button>
          {coursesOpen && (
            <div className="fixed inset-0 z-[999] grid place-items-center bg-black/60 backdrop-blur-sm">
              <div className="relative m-4 p-4 w-2/5 rounded-lg bg-white shadow-sm">
                <div className="text-xl font-medium pb-4">
                  Its a simple Modal
                </div>

                <div className="border-t py-4 text-slate-600">
                  Modal content here...
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    onClick={() => setCoursesOpen(false)}
                    className="px-4 py-2 text-sm hover:bg-gray-100 rounded"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={() => setCoursesOpen(false)}
                    className="px-4 py-2 text-sm bg-green-600 text-white rounded"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          )}

          <span className="hover:text-[#21528F] hover:bg-gray-100 px-4 py-2 rounded-full  cursor-pointer">
            Placements
          </span>
          <span className="hover:text-[#21528F] hover:bg-gray-100 px-4 py-2 rounded-full  cursor-pointer">
            Blogs
          </span>
          <span className="hover:text-[#21528F] hover:bg-gray-100 px-4 py-2 rounded-full  cursor-pointer">
            Tutorials
          </span>
          <span className="hover:text-[#21528F] hover:bg-gray-100 px-4 py-2 rounded-full  cursor-pointer">
            More
          </span>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="bg-gradient-to-r from-[#21528F] to-orange-400 text-white px-4 py-2 rounded-full text-sm hover:opacity-90 font-semibold">
            Get a Free Demo
          </button>
          <button className="border px-4 py-2 rounded-full text-sm hover:bg-gray-100">
            Find Jobs
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Sidebar */}
        <div
          className={`relative h-full w-[100%] max-w-sm bg-white shadow-2xl 
    transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
    ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-gray-300">
            <Image
              src="/images/header/navLogo.svg"
              height={40}
              width={200}
              alt="logo"
            />
            <button
              onClick={() => setOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <X size={24} />
            </button>
          </div>

          {/* ✅ YOUR SAME CONTENT (unchanged) */}
          <div className="px-5 py-6 space-y-6 text-sm">
            <div className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-3 rounded-xl shadow-md">
              <Home size={18} />
              Home
            </div>

            <div className="space-y-3">
              {menuItems.slice(1).map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex justify-between items-center px-4 py-3 rounded-lg bg-gray-50 shadow-md cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className="text-[#21528F]" />
                      {item.label}
                    </span>

                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-300"></div>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#21528F] to-orange-400 text-white py-3 rounded-full font-medium shadow-md">
                <Rocket size={18} />
                Get a Free Demo
              </button>

              <button className="w-full flex items-center justify-center gap-2 border py-3 rounded-full font-medium hover:bg-gray-100">
                <Search size={18} />
                Find Jobs
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
