import { StateSkeleton } from "@/components/DataRenderer";
import GetQuoteBtn from "@/components/GetQuoteBtn";
import { productsData } from "@/constants/productData";
import { FlaskConical, Layers, LucideIcon, Package } from "lucide-react";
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
interface DetailItem {
  Icon: LucideIcon;
  label: string;
  value: string | number;
}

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
    const details: DetailItem[] = [
      { Icon: Package, label: "Packing", value: product.Packing },
      { Icon: FlaskConical, label: "Composition", value: product.Composition },
      { Icon: Layers, label: "Category", value: product.Category },
    ];
    return (
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-14">
        <div className="mt-9 flex gap-8 w-full">
          <div className="relative w-full h-80 sm:h-96">
            <Image
              src={product.ImageUrl}
              alt={product.ProductName}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
          <div className="w-full">
            <span
              className="text-green-700 text-sm bg-green-50 flex items-center gap-2 rounded-full px-2 py-1 max-content inline-block w-[max-content]"
            >
              <Layers className="w-4 h-4" />
              {product.Category}
            </span>
            <h1 className="mt-1 mb-4 h1-bold text-dark200_light800">
              {product.ProductName}
            </h1>
            <div className="mt-4 mb-8 text-dark100_light900 flex flex-col gap-3 justify-center">
              {
                details.map(items => <CardInfo key={items.label} label={items.label} value={items.value} Icon={items.Icon} />)
              }
            </div>
            <GetQuoteBtn label={`Request Quote for ${product.ProductName}`} />
          </div>
        </div>
      </div>
    );
  }
};

const CardInfo = ({ Icon, label, value }: DetailItem) => {
  return <div
    className="group relative flex items-start gap-4 rounded-2xl border border-black-100 dark:border-dark-300 bg-white dark:bg-dark-100
             backdrop-blur-xl p-2 shadow-md
             transition-all duration-300
             hover:shadow-lg hover:border-primary-100
             dark:hover:border-primary-400"
  >
    <div
      className="flex h-11 w-11 items-center justify-center rounded-xl
               bg-primary-100 dark:bg-primary/20
               text-primary-500
               transition-colors duration-300
               group-hover:bg-primary/20 dark:group-hover:bg-primary/30"
    >
      <Icon className="h-5 w-5" />
    </div>

    <div className="flex-1">
      <p
        className="text-xs font-medium uppercase tracking-wide
                 text-muted-foreground dark:text-gray-400"
      >
        {label}
      </p>
      <p
        className="mt-1 text-base font-semibold leading-snug
                 text-foreground dark:text-white"
      >
        {value}
      </p>
    </div>
  </div>
}
export default page;
