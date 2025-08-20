"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import ProductCard from "../cards/ProductCard";
import { bestSellingProducts } from "@/constants/productData";

export default function SlickSlider() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true, // 👈 enable auto play
    // autoplaySpeed: 2000, // 👈 change every 2 seconds
    autoplaySpeed: 0, // 👈 change every 2 seconds
    pauseOnHover: true,
    cssEase: "linear", // 👈 smoother continuous scroll
    variableWidth: true, // 👈 cards define their own width
    arrows: false,
    // responsive: [
    //   {
    //     breakpoint: 1024, // tablet / small laptop
    //     settings: {
    //       slidesToShow: 2,
    //       slidesToScroll: 1,
    //       infinite: true,
    //       dots: true,
    //     },
    //   },
    //   {
    //     breakpoint: 640, // mobile
    //     settings: {
    //       slidesToShow: 1,
    //       slidesToScroll: 1,
    //     },
    //   },
    // ],
  };

  return (
    <div className="mt-10 w-full">
      <Slider {...settings}>
        {bestSellingProducts.map((product: Product) => {
          return (
            <Link
              key={product._id + product.ProductName}
              href={`product/${product.ProductName}`}
            >
              <div className="w-[250px] flex gap-3">
                <ProductCard product={product} />
              </div>
            </Link>
          );
        })}
      </Slider>
    </div>
  );
}
