import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import Logo from "../assets/loo.png";

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* Top Yellow Bar */}
      <div className="bg-[#f1e56b]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex gap-6 font-medium">
            <span>FARMERS</span>
            <span>ORGANIC</span>
            <span>FOODS</span>
            <span>PRODUCT</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              ☎ <span>+23480382728</span>
            </span>
            <span className="flex items-center gap-2">
              ✉ <span>unityconnectfarms@gmail.com</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 items-center lg:grid-cols-4 gap-14">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-semibold grid">
              <img
                src={Logo}
                alt=""
                className=" w-60"
              />
            </h2>

            <p className="text-sm text-gray-600 mt-4 max-w-xs">
              Mauris sed molestie sem. Sed vel vestibulum elit, non accumsan
              risus. In vitae sapien viverra est Duo eu illum inani senserit.
            </p>

            <div className="flex gap-3 mt-6">
              <SocialIcon>
                <FaFacebookF />
              </SocialIcon>
              <SocialIcon>
                <FaTwitter />
              </SocialIcon>
              <SocialIcon>
                <FaLinkedinIn />
              </SocialIcon>
              <SocialIcon>
                <FaInstagram />
              </SocialIcon>
            </div>
          </div>

          {/* Description */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-[#404A3D] mb-4">
              Professional & modern, a theme designed to help your business
              stand out from the rest.
            </h3>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="font-semibold mb-4">Useful Link</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Company</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Working Time */}
          <div>
            <h4 className="font-semibold mb-4">Working Time</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>Mon - Fri: 9:00am - 5:00pm</li>
              <li>Saturday: 10:00am - 6:00pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-semibold mb-4">Our Address</h4>
            <p className="text-sm text-gray-600">
              Olulosin, along Arulogun Road, Igbo-Oloyin <br />
              Ojoo, Ibadan, Oyo State, Nigeria{" "}
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-16 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <div className="flex gap-4">
            <span>Terms & Conditions</span>
            <span>Privacy Policy</span>
          </div>

          <p className="mt-4 md:mt-0">
            Copyright © 2026 Unity Connect Farms, All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

const SocialIcon = ({ children }) => (
  <span className="w-8 h-8 rounded-full bg-[#f7f6ef] flex items-center justify-center text-gray-600 hover:bg-[#f1e56b] transition">
    {children}
  </span>
);
