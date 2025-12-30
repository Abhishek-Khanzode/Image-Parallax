"use client";

import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: "/images/img1.jpg", alt: "Image 1" },
  { src: "/images/img2.jpg", alt: "Image 2" },
  { src: "/images/img3.jpg", alt: "Image 3" },
  { src: "/images/img4.jpg", alt: "Image 4" },
  { src: "/images/img5.jpg", alt: "Image 5" },
  { src: "/images/img6.jpg", alt: "Image 6" },
];

const Page = () => {
  useGSAP(() => {
    gsap.utils.toArray(".image-wrapper").forEach((container) => {
      const img = container.querySelector("img");

      gsap.fromTo(
        img,
        { yPercent: -20 },
        {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }, []);

  return (
    <div className="main">

      <div className="prallax-effect  z-1 flex flex-col gap-8 items-center p-4 ">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="w-full flex justify-center items-center overflow-hidden"
          >
            <div className="image-wrapper w-[300px] h-[400px] overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>

    </div>

  );
};

export default Page;
