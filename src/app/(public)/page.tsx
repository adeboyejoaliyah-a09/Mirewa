/* eslint-disable @next/next/no-img-element */

import CategoriesCarousel from "@/modules/categories/category-carousel";
import PromotionalBannerCarousel from "@/modules/home/promotional-banner-carousel";
import Image from "next/image";
import Link from "next/link";
import OurProductsSection from "./screens/ourProductsSection";
import TopRateProducts from "./screens/TopRateProducts";
import { MultiProgressBar, ProgressBar } from "@/components/ui/progress";
export default async function IndexPage() {
  return (
    <div className="py-3">
      <Image
        width={1920}
        height={500}
        src="https://images.unsplash.com/photo-1601121141461-9d6606cb9488?q=80&w=2000&auto=format&fit=crop"
        alt="Aura Jewels Collection"
        className="w-full h-auto "
      />
      <div className="py-10 container">
        <div className="overflow-hidden">
          <PromotionalBannerCarousel />
        </div>
      </div>

      <div className="py-5 md:py-10  container">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold font-sans ">Shop By Collections</h1>
          <Link href={"/products"}>All Categories</Link>
        </div>

        <div className="py-4  border-t-2 mt-3">
          <CategoriesCarousel />
        </div>
      </div>
      <OurProductsSection />
      <TopRateProducts />

    </div>
  );
}
