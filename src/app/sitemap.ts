import type { MetadataRoute } from "next";
import { galleryData, galleryPreviewData } from "@/lib/gallery-data";

const BASE_URL = "https://vagdevidyamandir.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const toAbsoluteUrl = (path: string) => new URL(path, BASE_URL).toString();
  const galleryImages = Array.from(
    new Set(galleryData.flatMap((category) => category.images.map((image) => image.imageLink)))
  ).map(toAbsoluteUrl);
  const homeImages = [
    "/vvvm_logo.jpg",
    "/videos/hero-poster.jpg",
    "/aboutus.png",
    "/admissionprocess.png",
    "/children.png",
    ...galleryPreviewData.flatMap((category) =>
      category.images.map((image) => image.imageLink)
    ),
  ].map(toAbsoluteUrl);

  return [
    {
      url: BASE_URL,
      images: homeImages,
    },
    {
      url: `${BASE_URL}/updates`,
      images: [toAbsoluteUrl("/vvm-results-compressed.jpg")],
    },
    {
      url: `${BASE_URL}/gallery`,
      images: galleryImages,
    },
  ];
}
