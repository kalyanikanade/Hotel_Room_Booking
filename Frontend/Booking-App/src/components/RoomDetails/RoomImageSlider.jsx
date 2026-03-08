import React, { useState } from "react";

const RoomImageSlider = ({ images }) => {

  const baseURL = "http://127.0.0.1:8000"; // ⚠️ HTTPS nahi use karna

  if (!images || images.length === 0) {
    return <p>No images available</p>;
  }

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  // 🔥 IMPORTANT FIX
  const imagePath = images[currentIndex]?.image;
  const fullImageURL = imagePath?.startsWith("http")
    ? imagePath
    : `${baseURL}${imagePath}`;

  return (
    <div className="image-slider">
      <button onClick={handlePrev}>&#10094;</button>

      <img
        src={fullImageURL}
        alt="Room"
        className="slider-image"
      />

      <button onClick={handleNext}>&#10095;</button>
    </div>
  );
};

export default RoomImageSlider;