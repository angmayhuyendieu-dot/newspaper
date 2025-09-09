import { useEffect, useRef, useState } from "react";

const newsItems = [
  {
    img: "/img/news-100x100-1.jpg",
    text: "Lorem ipsum dolor sit amet consec adipis elit",
  },
  {
    img: "/img/news-100x100-2.jpg",
    text: "Lorem ipsum dolor sit amet consec adipis elit",
  },
  {
    img: "/img/news-100x100-3.jpg",
    text: "Lorem ipsum dolor sit amet consec adipis elit",
  },
  {
    img: "/img/news-100x100-4.jpg",
    text: "Lorem ipsum dolor sit amet consec adipis elit",
  },
];

export default function TopNewsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % newsItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  };

  // Setup autoplay
  useEffect(() => {
    autoplayRef.current = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, []);

  return (
    <div className="container mx-auto py-3">
      <div className="relative overflow-hidden">
        <div className="flex items-center justify-between">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-0 z-10 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Slider */}
          <div
            ref={sliderRef}
            className="flex transition-transform duration-500 ease-in-out w-full"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {newsItems.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full flex-grow-0 px-2"
              >
                <div className="flex">
                  <img
                    src={item.img}
                    alt="News"
                    className="w-20 h-20 object-cover"
                  />
                  <div className="flex items-center bg-gray-100 px-3 h-20 flex-1">
                    <a
                      href="#"
                      className="text-gray-600 font-semibold hover:text-blue-600 line-clamp-2"
                    >
                      {item.text}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-0 z-10 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-2">
          {newsItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 w-2 mx-1 rounded-full transition-all duration-300 transform
        ${
          currentSlide === index
            ? "bg-blue-600 scale-125 shadow-sm"
            : "bg-gray-300 hover:bg-gray-400 hover:scale-110"
        }`}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
