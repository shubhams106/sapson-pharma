import { productsData } from "@/constants/productData";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="mx-auto w-full max-w-5xl mt-8 px-6 sm:px-14">
      <h1 className="h1-bold text-dark100_light900">All Products</h1>
      <div className="mt-9">
        {Object.entries(productsData).map(([category, { products }]) => (
          <div key={category} className="mb-10">
            <h2 className="primary-gradient text-dark300_light900 px-4 py-2 rounded-t-lg h3-semibold">
              {category}
            </h2>

            {/* Table */}
            <table className="w-full border border-gray-300">
              <thead className="text-dark400_light700">
                <tr>
                  <th className="border border-gray-300 px-4 py-2">Image</th>
                  <th className="border border-gray-300 px-4 py-2">
                    Product Name
                  </th>
                  <th className="border border-gray-300 px-4 py-2">Packing</th>
                  <th className="border border-gray-300 px-4 py-2">
                    Composition
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:background-light800_dark400"
                  >
                    <td className="border border-gray-300 px-4 py-2 text-center w-64">
                      <Link href={`product/${product.ProductName}`}>
                        <div className="relative w-64 h-32 mx-auto">
                          <Image
                            src={product.ImageUrl}
                            alt={product.ProductName}
                            fill
                            className="object-cover rounded"
                          />
                        </div>
                      </Link>
                    </td>
                    <td className="border border-gray-300 px-4 py-2 h3-bold w-64">
                      <Link href={`product/${product.ProductName}`}>
                        {product.ProductName}
                      </Link>
                    </td>

                    <td className="border border-gray-300 base-medium px-4 py-2">
                      <Link href={`product/${product.ProductName}`}>
                        {typeof product.Packing === "number"
                          ? product.Packing
                          : String(product.Packing)}
                      </Link>
                    </td>

                    <td className="border border-gray-300 base-medium px-4 py-2 w-64">
                      <Link href={`product/${product.ProductName}`}>
                        {product.Composition}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;
