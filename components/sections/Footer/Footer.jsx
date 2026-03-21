"use client";

import React from "react";
import Link from "next/link";
import {
  contactInfo,
  branches,
  quickLinks,
  partners,
  trendingCourses,
  coursesInNoida,
  coursesInGhaziabad,
  socialLinks,
  paymentMethods,
} from "@/data/footerData";
import SectionHeading from "@/components/sections/Footer/SectionHeading";
import FooterLink from "@/components/sections/Footer/FooterLink";
import CourseLink from "@/components/sections/Footer/CourseLink";
import Image from "next/image";

// --- Icons ---
const MapPinIcon = () => (
  <svg
    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-orange-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
      clipRule="evenodd"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    className="w-3.5 h-3.5 shrink-0 text-orange-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

const EmailIcon = () => (
  <svg
    className="w-3.5 h-3.5 shrink-0 text-orange-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

const BranchIcon = () => (
  <svg
    className="w-3.5 h-3.5 shrink-0 text-orange-400"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z"
      clipRule="evenodd"
    />
  </svg>
);

// --- Main Footer ---
export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-white">
      {/* Top Section */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {/* Column 1 — Brand + Contact */}
          <div className="space-y-5 row-span-6">
            {/* Logo */}
            <div>
              <span className="text-xl font-bold tracking-tight">
                <span className="text-white">Soft</span>
                <span className="text-orange-400">crayons</span>
              </span>
              <p className="mt-2 text-gray-400 text-xs leading-relaxed">
                Empowering professionals through transformative digital learning
                experiences and cutting-edge educational technologies.
              </p>
            </div>

            {/* Contact */}
            <div>
              <SectionHeading>Contact Information</SectionHeading>
              <ul className="space-y-3">
                {contactInfo.addresses.map((addr, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <MapPinIcon />
                    <span className="text-gray-400 text-xs leading-relaxed">
                      {addr}
                    </span>
                  </li>
                ))}
                {contactInfo.phones.map((phone, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <PhoneIcon />
                    <a
                      href={`tel:${phone}`}
                      className="text-gray-400 hover:text-orange-400 text-xs transition-colors"
                    >
                      {phone}
                    </a>
                  </li>
                ))}
                {contactInfo.emails.map((email, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <EmailIcon />
                    <a
                      href={`mailto:${email}`}
                      className="text-gray-400 hover:text-orange-400 text-xs transition-colors"
                    >
                      {email}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Branches */}
            <div>
              <SectionHeading>Our Branches</SectionHeading>
              <ul className="space-y-2">
                {branches.map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <BranchIcon />
                    <span className="text-gray-400 text-xs">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2 — Quick Links + Partners */}
          <div className="space-y-6 row-span-3">
            <div>
              <SectionHeading>Quick Links</SectionHeading>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <FooterLink key={link.label} href={link.href}>
                    {link.label}
                  </FooterLink>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div>
              <SectionHeading>Our Partners</SectionHeading>
              <ul className="space-y-2">
                {partners.map((p) => (
                  <FooterLink key={p.label} href={p.href}>
                    {p.label}
                  </FooterLink>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Trending Courses */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <SectionHeading>Trending Courses</SectionHeading>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
            {trendingCourses.map((course) => (
              <li
                key={course}
                className="flex items-center gap-1.5 group cursor-pointer"
              >
                <Image
                  src="/images/footer/chevron.svg"
                  alt="chevron"
                  height={14}
                  width={14}
                  
                />
                <span className="text-gray-400 hover:text-orange-400 transition-colors text-xs">
                  {course}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-6 pt-8">
          {/* Column 3 — Courses Noida */}

          <div className="">
            <SectionHeading>Courses in Noida</SectionHeading>
            <ul className="grid grid-cols-1 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {coursesInNoida.map((course) => (
                <CourseLink key={course} label={course} />
              ))}
            </ul>
          </div>

          {/* Column 4 — Courses Ghaziabad */}
          <div>
            <SectionHeading>Courses in Ghaziabad</SectionHeading>
            <ul className="grid grid-cols-1 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {coursesInGhaziabad.map((course) => (
                <CourseLink key={course} label={course} />
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {/* Social */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">
                Follow Us
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  "facebook",
                  "twitter",
                  "instagram",
                  "youtube",
                  "linkedin",
                  "google",
                ].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    aria-label={platform}
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-orange-400 flex items-center justify-center transition-colors duration-200"
                  >
                    <span className="text-[9px] text-white font-bold uppercase">
                      {platform.slice(0, 2)}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">
                For Newsletter
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter email..."
                  className="flex-1 bg-white/10 text-white text-xs px-3 py-2 rounded-l-md outline-none placeholder:text-gray-500 border border-white/10 focus:border-orange-400 transition-colors"
                />
                <button className="bg-orange-400 hover:bg-orange-500 text-white text-xs px-3 py-2 rounded-r-md font-semibold transition-colors">
                  Go
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">
                For Notifications
              </p>
              <div className="flex">
                <input
                  type="tel"
                  placeholder="Enter number..."
                  className="flex-1 bg-white/10 text-white text-xs px-3 py-2 rounded-l-md outline-none placeholder:text-gray-500 border border-white/10 focus:border-orange-400 transition-colors"
                />
                <button className="bg-orange-400 hover:bg-orange-500 text-white text-xs px-3 py-2 rounded-r-md font-semibold transition-colors">
                  Go
                </button>
              </div>
            </div>

            {/* Payments */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">
                We Accept Online Payments
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {["PayPal", "Paytm", "MC", "VISA", "RuPay"].map((method) => (
                  <span
                    key={method}
                    className="bg-white/10 text-gray-300 text-[9px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-4 text-center">
        <p className="text-gray-500 text-xs">
          © 2026{" "}
          <Link
            href="/"
            className="text-orange-400 hover:text-orange-300 transition-colors"
          >
            Softcrayons Tech Solutions
          </Link>
          . All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
