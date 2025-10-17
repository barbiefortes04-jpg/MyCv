"use client";

import React from "react";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-16 px-6 flex justify-center font-['Poppins'] text-gray-800">
      <div className="w-full max-w-3xl space-y-10">
        {/* Header */}
        <header className="rounded-[40px] bg-[#FDECEF] p-10 shadow-[0_6px_15px_rgba(255,182,193,0.3)] text-center border border-pink-200 backdrop-blur-sm">
          <h1 className="text-4xl font-bold text-pink-600 mb-2">
            Jherilyn Fortes CV
          </h1>
          <p className="text-pink-500 font-medium">
            Aspiring Web Developer | Creative Designer | Student Leader
          </p>
          <p className="text-gray-500 mt-2">
            Quezon City, Philippines · jherilyn@example.com · +63 912 345 6789
          </p>
        </header>

        {/* About Me */}
        <section className="rounded-[40px] bg-[#FFF3F5] border border-pink-200 p-10 shadow-[0_6px_15px_rgba(255,192,203,0.25)] backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">About Me</h2>
          <p className="leading-relaxed">
            Hi! I’m <strong>Jherilyn Fortes</strong>, a passionate and creative individual who
            loves learning, collaborating, and designing meaningful work. I value dedication,
            attention to detail, and continuous self-improvement.
          </p>
        </section>

        {/* Personal Information */}
        <section className="rounded-[40px] bg-[#FFF9F3] border border-pink-200 p-10 shadow-[0_6px_15px_rgba(255,182,193,0.25)] backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">
            Personal Information
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Address: Tuguegarao City, Cagayan</li>
            <li>Email: jherilyn.fortes@example.com</li>
            <li>Phone: 09XX-XXX-XXXX</li>
            <li>Birthday: July 15, 2004</li>
          </ul>
        </section>

        {/* Education */}
        <section className="rounded-[40px] bg-[#FDFBFF] border border-pink-200 p-10 shadow-[0_6px_15px_rgba(255,192,203,0.25)] backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">Education</h2>
          <p className="leading-relaxed">
            <strong>Cagayan State University – Andrews Campus</strong>
            <br />
            Bachelor of Science in Information Technology
            <br />
            3rd Year (Ongoing)
          </p>
        </section>

        {/* Skills */}
        <section className="rounded-[40px] bg-[#FFF7FB] border border-pink-200 p-10 shadow-[0_6px_15px_rgba(255,182,193,0.25)] backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">Skills</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Web Design (HTML, CSS, PHP, Tailwind)</li>
            <li>Creative Writing & Content Design</li>
            <li>Team Collaboration</li>
            <li>Time Management</li>
          </ul>
        </section>

        {/* Additional Details */}
        <section className="rounded-[40px] bg-[#FEF4F7] border border-pink-200 p-10 shadow-[0_6px_15px_rgba(255,182,193,0.25)] backdrop-blur-sm">
          <h2 className="text-2xl font-semibold text-pink-600 mb-4">
            Additional Details
          </h2>
          <p className="leading-relaxed">
            I am a highly motivated student eager to contribute to meaningful projects that
            improve communities through technology and creativity.
          </p>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm pt-8">
          Made with love and creativity by{" "}
          <span className="text-pink-600 font-semibold">Jherilyn Fortes</span>
        </footer>
      </div>
    </main>
  );
}
