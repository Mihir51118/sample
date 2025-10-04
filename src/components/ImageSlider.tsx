import React, { useState } from 'react';

interface ImageSliderProps {
  images: string[];
}

export default function ImageSlider({ images }: ImageSliderProps) {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  if (!Array.isArray(images) || images.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-12">
      <button
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full z-10 hover:bg-red-600"
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        &#8592;
      </button>
      <img
        src={images[current]}
        alt={`Slide ${current + 1}`}
        className="w-full h-64 object-cover rounded-xl shadow-lg border border-red-900/30"
      />
      <button
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black/60 text-white px-3 py-2 rounded-full z-10 hover:bg-red-600"
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        &#8594;
      </button>
      <div className="flex justify-center mt-4 gap-2">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`inline-block w-3 h-3 rounded-full ${idx === current ? 'bg-red-500' : 'bg-gray-700'}`}
          />
        ))}
      </div>
    </div>
  );
}
