import React from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#083D46] text-white mt-8">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Get In Touch */}
        <div>
          <h3 className="text-xl font-bold mb-4">Get In Touch</h3>
          <p className="flex items-start gap-2 mb-3">
            <FaLocationDot className="mt-1" />
            No. 204/206, Attibele Road, HCF Post, Mathigiri Cross Road, Near RTO Office, opp. Kutty's Frozen Food, Mathigiri, Tamil Nadu 635110
          </p>
          <p className="flex items-start gap-2 mb-3">
            <FaLocationDot className="mt-1" />
            Plot No.20, Door Mo.2-724, MM Nagar Opp Sree Collections and Milk ATM Mookandapalli, Hosur, Tamil Nadu 635126
          </p>
          <p className="flex items-center gap-2 mb-3">
            <MdPhone /> 07708099799
          </p>
          <p className="flex items-center gap-2 mb-3">
            <MdEmail /> timekidsmathigiri@gmail.com
          </p>

          {/* Social Links */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="p-2 bg-white text-[#083D46] rounded-full">
              <FaInstagram />
            </a>
            <a href="#" className="p-2 bg-white text-[#083D46] rounded-full">
              <FaFacebook />
            </a>
            <a href="#" className="p-2 bg-white text-[#083D46] rounded-full">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-gray-300">About Us</a></li>
            <li><a href="#" className="hover:text-gray-300">Contact Us</a></li>
            <li><a href="#" className="hover:text-gray-300">Our Programs</a></li>
            <li><a href="#" className="hover:text-gray-300">Our Curriculum</a></li>
            <li><a href="#" className="hover:text-gray-300">Our Media</a></li>
          </ul>
        </div>

        {/* Photo Gallery */}
        <div>
          <h3 className="text-xl font-bold mb-4">Photo Gallery</h3>
          <div className="grid grid-cols-3 gap-2">
            <img src="/images/gallery1.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
            <img src="/images/gallery2.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
            <img src="/images/gallery3.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
            <img src="/images/gallery4.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
            <img src="/images/gallery5.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
            <img src="/images/gallery6.jpg" alt="gallery" className="w-full h-20 object-cover rounded-md border" />
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="bg-[#062E36] text-center py-4 text-sm text-gray-300">
        © Time Kids, All Right Reserved. {new Date().getFullYear()}
      </div>
    </footer>
  );
}
