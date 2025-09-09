import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaVimeoV,
  FaYoutube,
} from "react-icons/fa";

export function SocialFollow() {
  return (
    <div className="pb-3">
      <div className="bg-gray-100 py-2 px-4 mb-3">
        <h3 className="m-0 font-bold">Follow Us</h3>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#39569E]"
        >
          <FaFacebookF className="mr-2" size={14} />
          <small>12,345 Fans</small>
        </a>
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#52AAF4]"
        >
          <FaTwitter className="mr-2" size={14} />
          <small>12,345 Followers</small>
        </a>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#0185AE]"
        >
          <FaLinkedinIn className="mr-2" size={14} />
          <small>12,345 Connects</small>
        </a>
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#C8359D]"
        >
          <FaInstagram className="mr-2" size={14} />
          <small>12,345 Followers</small>
        </a>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#DC472E]"
        >
          <FaYoutube className="mr-2" size={14} />
          <small>12,345 Subscribers</small>
        </a>
        <a
          href="#"
          className="flex items-center justify-center py-2 px-3 text-white bg-[#1AB7EA]"
        >
          <FaVimeoV className="mr-2" size={14} />
          <small>12,345 Followers</small>
        </a>
      </div>
    </div>
  );
}
