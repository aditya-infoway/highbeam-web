import React from "react";
import Logo from "../assets/images/logo.png"

export default function Footer() {
  return (
    
    <footer className="bg-black text-gray-400 pt-10">
        

      {/* TOP FOOTER */}
           <div className="w-full  p-4 mt-5 ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
              <img src={Logo}  className="w-50 "/>
          </h2>
          <p className="text-sm leading-relaxed">
            Premium car detailing, paint protection & restoration services.
            We treat your car like a canvas and deliver perfection.
          </p>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-red-600 font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-red-600 cursor-pointer">Paint Protection Film</li>
            <li className="hover:text-red-600 cursor-pointer">Ceramic Coating</li>
            <li className="hover:text-red-600 cursor-pointer">Car Detailing</li>
            <li className="hover:text-red-600 cursor-pointer">Car Wrapping</li>
            <li className="hover:text-red-600 cursor-pointer">Interior Detailing</li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-red-600 font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm ">
            <li className="hover:text-red-600 cursor-pointer">About Us</li>
            <li className="hover:text-red-600 cursor-pointer">Customer Reviews</li>
            <li className="hover:text-red-600 cursor-pointer">Gallery</li>
            <li className="hover:text-red-600 cursor-pointer">FAQs</li>
            <li className="hover:text-red-600 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-red-600 font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li>📍 Junagadh, Gujrat</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ support@carservice.com</li>
          </ul>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-5 text-lg">
            <i className="fa-brands fa-instagram hover:text-yellow-400 cursor-pointer"></i>
            <i className="fa-brands fa-youtube hover:text-yellow-400 cursor-pointer"></i>
            <i className="fa-brands fa-facebook hover:text-yellow-400 cursor-pointer"></i>
          </div>
        </div>

      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-800 mt-12"></div>

      {/* BOTTOM FOOTER */}
      <div className="text-center text-sm py-6 mb-5 text-gray-500">
        © {new Date().getFullYear()} Auto Service. All Rights Reserved.
      </div>
</div>
    </footer>
    
  );
}
