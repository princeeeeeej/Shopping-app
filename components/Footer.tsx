import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const categories = [
    "All",
    "Electronics",
    "Jewelery",
    "Men's Clothing",
    "Women's Clothing",
  ];

  return (
    <footer className="bg-[#002A5A] text-white py-5 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        <div>
          <h3 className="text-xl font-semibold mb-5">Filters</h3>
          <ul className="space-y-2 text-gray-300">
            {categories.map((cat) => (
              <li
                key={cat}
                className="cursor-pointer hover:text-white transition-colors duration-200"
              >
                {cat}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-400">
            © 2024 ShopApp. All rights reserved.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-5">About Us</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="cursor-pointer hover:text-white transition-colors">
              About Us
            </li>
            <li className="cursor-pointer hover:text-white transition-colors">
              Contact
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-5">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#0759A8] flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#0759A8] flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-[#0759A8] flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
