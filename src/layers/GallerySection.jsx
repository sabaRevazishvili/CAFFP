import React from "react";
import { galleryImages } from "../constants/galleryImgs";

const GallerySection = () => {
  return (
    <section className="h-auto py-10 px-65 flex flex-col items-center gap-3">
      <h3 className="text-5xl font-semibold">Gallery</h3>
      <p className="mb-8 text-lg">
        Explore our community's commitment to food protection and safety.
      </p>
      <img
        className="w-full h-140 object-cover rounded-2xl"
        src={galleryImages[0]}
      />
      <div className="w-full grid grid-cols-5 gap-3">
        {galleryImages.slice(1).map((image, index) => (
          <img className="rounded-2xl" key={index} src={image} />
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
