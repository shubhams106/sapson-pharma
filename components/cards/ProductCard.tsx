import Image from "next/image";
import React from "react";

interface Props {
  product: Product;
}

const ProductCard = ({
  product: { ProductName, ImageUrl, Mrp, Packing, Composition },
}: Props) => {
  return (
    <div className="card-wrapper w-full h-full rounded-xl border-gray-200 p-2 shadow-sm overflow-hidden transition-shadow duration-200">
      <Image
        src={ImageUrl}
        alt={ProductName}
        width={500}
        height={300}
        className="rounded-xl object-cover h-[250px]"
      />

      <div className="mt-4 px-4 py-3 space-y-1">
        <h3 className="text-dark200_light900 h3-semibold mb-4">
          {ProductName}
        </h3>

        <div className="text-dark400_light700 flex flex-col paragraph-medium">
          {/* <p className="base-medium">MRP: ₹{Mrp}</p> */}
          <p className="text-sm font-normal">Packing: {Packing}</p>
          <p className="text-sm font-normal">Composition: {Composition}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
