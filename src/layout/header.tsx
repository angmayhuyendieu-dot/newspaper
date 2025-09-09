import { useState, useEffect } from "react";

export default function Header() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setDate(now.toLocaleDateString("en-US", options));
  }, []);

  const trendingNews = [
    "Work is placed just with love, and with holy pain and suffering.",
    "The honored one loves refinement and words of value, as it is",
  ];

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 px-4 md:px-12 py-2">
        {/* Trending ticker */}
        <div className="flex w-full md:w-2/3 items-center">
          <div className="bg-blue-600 text-white text-center py-2 px-4 w-28">
            Trending
          </div>
          <div className="flex-1 overflow-hidden ml-3 relative">
            <div className="whitespace-nowrap animate-marquee">
              {trendingNews.map((news, idx) => (
                <span key={idx} className="mx-8 text-gray-600 truncate">
                  <a href="#" className="hover:underline">
                    {news}
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="hidden md:block text-gray-600">{date}</div>
      </div>

      {/* Logo + Banner */}
      <div className="flex flex-col md:flex-row items-center justify-between py-4 px-4 md:px-12">
        {/* Logo */}
        <a href="/" className="hidden lg:block">
          <h1 className="text-4xl font-bold uppercase">
            <span className="text-red-600">News</span>Room
          </h1>
        </a>
      </div>
    </header>
  );
}
