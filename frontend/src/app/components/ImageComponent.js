import React, { useState } from "react";
import Image from "next/image";
import placeholder from "/public/images/photo.png";

const ImageComponent = ({ src, alt = "Image", width = 80, height = 80, className = "" }) => {
  const [imageSrc, setImageSrc] = useState(src || placeholder);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      className={`object-contain rounded-md ${className}`}
      onError={() => setImageSrc(placeholder)} // Fallback to placeholder on error
    />
  );
};

export default ImageComponent;
