import React, { useState, useEffect } from "react";
import "./home.css";

const images = [
  `${import.meta.env.VITE_API_URL}/media/slider_img/slider_img_high_avail.png`,
  `${import.meta.env.VITE_API_URL}/media/slider_img/slider_img_save_env.png`,
  `${import.meta.env.VITE_API_URL}/media/slider_img/slider_img_save_time.png`,
  `${import.meta.env.VITE_API_URL}/media/slider_img/slider_img_sumbit_project.png`,
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home">
      <h1 className="welcome-text">
        Welcome to opst 
      </h1>
      {/* <p>opst is an online project submission tool, helps students to submit their project online. opst provides a plateform which can be easily uesd and effective for modern education system. </p> */}

      <div className="slider">
        <img
          src={images[currentIndex]}
          alt="slider"
          className="slider-image"
        />

        <div className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
