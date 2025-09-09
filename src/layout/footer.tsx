import {
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { useTags } from "../hooks/useTags";
import { useCategories } from "../hooks/useCategories";

export default function Footer() {
  const { data: categories } = useCategories();
  const { data: tags } = useTags();

  return (
    <footer className="bg-gray-100 pt-10 px-4 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <a href="/" className="block mb-4">
            <h1 className="text-4xl font-bold uppercase">
              <span className="text-red-600">News</span>Room
            </h1>
          </a>
          <p className="text-gray-600">
            Volup amet magna clita tempor. Tempor sea eos vero ipsum. Lorem
            lorem sit sed elitr sed kasd et
          </p>
          <div className="flex space-x-3 mt-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-full text-gray-600 hover:bg-blue-500 hover:text-white"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-full text-gray-600 hover:bg-blue-700 hover:text-white"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-full text-gray-600 hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-full text-gray-600 hover:bg-pink-500 hover:text-white"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-gray-400 rounded-full text-gray-600 hover:bg-red-600 hover:text-white"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-bold mb-4">Categories</h4>
          <div className="flex flex-wrap gap-2">
            {categories?.items &&
              categories.items.length > 0 &&
              categories.items.map((cat) => (
                <a
                  key={cat.id}
                  href="#"
                  className="text-sm border border-gray-400 px-2 py-1 rounded hover:bg-gray-200"
                >
                  {cat.title}
                </a>
              ))}
          </div>
        </div>

        {/* Tags */}
        <div>
          <h4 className="font-bold mb-4">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {tags?.items &&
              tags.items.map((tag) => (
                <a
                  key={tag.id}
                  href="#"
                  className="text-sm border border-gray-400 px-2 py-1 rounded hover:bg-gray-200"
                >
                  {tag.name}
                </a>
              ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                Advertise
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                Privacy & Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-600 hover:text-blue-600">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
