"use client";

import Image from "next/image";
import { useState } from "react";
import { GalleryWithTab } from "@/components/ui/gallery-with-tab";
import { galleryData } from "@/lib/gallery-data";

export default function GalleryLanding() {
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>();

  if (showAll) {
    return (
      <div>
        <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <h2 className="text-2xl font-bold text-[#3e4e3b] sm:text-3xl">
            All Gallery Photos
          </h2>
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="rounded-full border border-[#3e4e3b]/20 px-5 py-2.5 text-sm font-semibold text-[#3e4e3b] transition-colors hover:bg-[#3e4e3b]/5"
          >
            Back to Categories
          </button>
        </div>
        <GalleryWithTab
          key={selectedCategory ?? "all"}
          data={galleryData}
          initialValue={selectedCategory}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex justify-center">
        <button
          type="button"
          onClick={() => {
            setSelectedCategory(undefined);
            setShowAll(true);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#3e4e3b] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3e4e3b]/20 transition-all hover:-translate-y-0.5 hover:bg-[#50634c]"
        >
          View All Images
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {galleryData.map((category) => {
          const featuredImage = category.images[category.images.length - 1];
          if (!featuredImage) return null;

          return (
            <article
              key={category.value}
              className="overflow-hidden rounded-2xl border border-[#3e4e3b]/10 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="group relative aspect-[4/3] overflow-hidden bg-[#3e4e3b]/5">
                <Image
                  src={featuredImage.imageLink}
                  alt={featuredImage.altText}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b2419]/70 via-transparent to-transparent" />
                <h2 className="absolute bottom-4 left-4 right-4 text-lg font-semibold text-white drop-shadow sm:text-xl">
                  {category.label}
                </h2>
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-4">
                <span className="text-sm text-[#3e4e3b]/60">
                  {category.images.length} photos
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category.value);
                    setShowAll(true);
                  }}
                  aria-label={`View all ${category.label} photos`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#3e4e3b] transition-colors hover:text-[#687b60]"
                >
                  View all
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
