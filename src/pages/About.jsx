import React from "react";
import { FaCheck } from "react-icons/fa";

export default function About() {
  return (
    <section className="container mx-auto px-6 py-12">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-[#083D46] mb-6">
        About Us - Top Preschool in Hosur
      </h1>

      {/* Intro Paragraph */}
      <p className="text-gray-700 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
        At T.I.M.E. Kids, we are committed to shaping young minds through
        engaging preschool programs that build creativity, interest, and overall
        development. As a top preschool in Hosur, we provide a best preschool
        environment where children aged 2 to 6 years can explore, learn, and
        grow in a fun-filled, secure space.
      </p>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Programme Box */}
        <div className="border rounded-lg overflow-hidden shadow-md">
          <div className="bg-lime-400 text-[#083D46] font-semibold px-4 py-2">
            Our Programme - Engaging Preschool Programs
          </div>
          <div className="bg-lime-100 p-6 text-gray-800 space-y-3">
            <p className="flex items-start gap-2">
              <FaCheck className="text-green-600 mt-1" />
              Communication skills development – Improving vocabulary and
              communication skills
            </p>
            <p className="flex items-start gap-2">
              <FaCheck className="text-green-600 mt-1" />
              Social Growth – Encouraging teamwork, empathy, and interaction
            </p>
            <p className="flex items-start gap-2">
              <FaCheck className="text-green-600 mt-1" />
              Motor Skill Development – Strengthening fine and gross motor
              skills
            </p>
            <p className="flex items-start gap-2">
              <FaCheck className="text-green-600 mt-1" />
              Creative Expression – Building imagination through music, play,
              and art
            </p>
            <p className="mt-4">
              Our belief that each child is unique ensures that every little
              learner thrives in the best preschool environment, making us the
              top choice for parents.
            </p>
          </div>
        </div>

        {/* Right Side - Circular Images */}
        <div className="flex flex-wrap justify-center gap-4">
          <img
            src="/images/about1.jpg"
            alt="Chef Activity"
            className="w-40 h-40 md:w-56 md:h-56 object-cover rounded-full border-4 border-[#083D46]"
          />
          <img
            src="/images/about2.jpg"
            alt="Kids Activity"
            className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-full border-4 border-[#083D46]"
          />
          <img
            src="/images/about3.jpg"
            alt="Drawing Activity"
            className="w-32 h-32 md:w-48 md:h-48 object-cover rounded-full border-4 border-[#083D46]"
          />
        </div>
      </div>
    </section>
  );
}
