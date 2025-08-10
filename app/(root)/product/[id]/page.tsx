import { StateSkeleton } from "@/components/DataRenderer";
import GetQuoteBtn from "@/components/GetQuoteBtn";
import { productsData } from "@/constants/productData";
import Image from "next/image";
import React from "react";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

type Product = {
  _id: number;
  ProductName: string;
  ImageUrl: string;
  Mrp: number;
  Packing: string | number;
  Description: string;
  Category: string;
  Composition: string;
};

type ProductCategory = {
  products: Product[];
};

const page = async ({ params }: ProductPageProps) => {
  const { id } = await params;
  const categories = Object.values(productsData) as ProductCategory[];
  const product = categories
    .flatMap((category) => category.products)
    .find((p) => p.ProductName === id);

  if (!product) {
    return (
      <StateSkeleton
        image={{
          light: "/images/light-error.png",
          dark: "/images/dark-error.png",
          alt: "Error state illustration",
        }}
        title={"Product Not Found"}
        message={"Please make sure product name is valid"}
        // button={DEFAULT_ERROR.button}
      />
    );
  } else {
    return (
      <>
        <section className="flex w-full justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="h1-bold text-dark100_light900">{id}</h1>
          <GetQuoteBtn />
        </section>

        <div className="mt-9 max-w-3xl mx-auto p-4">
          <div className="relative w-full h-80 sm:h-96">
            <Image
              src={product.ImageUrl}
              alt={product.ProductName}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>

          <h1 className="my-8 h1-bold text-dark200_light800 text-center">
            {product.ProductName}
          </h1>
          {/* <p className="mt-2 text-gray-700">{product.Description}</p> */}

          <div className="mt-4  text-dark100_light900 flex flex-col gap-5 justify-center items-center ">
            {/* <p>
                    <span className="font-semibold">MRP:</span> ₹{product.Mrp}
                  </p> */}
            <p className="h3-semibold">
              <span className="font-semibold">Packing:</span> {product.Packing}
            </p>
            <p className="h3-semibold">
              <span className="font-semibold">Composition:</span>{" "}
              {product.Composition}
            </p>
            <p className="h3-semibold">
              <span className="font-semibold">Category:</span>{" "}
              {product.Category}
            </p>
          </div>
        </div>
      </>
    );
  }
};

export default page;
