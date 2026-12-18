import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import GalleryLanding from "@/components/GalleryLanding";
import { galleryData } from "@/lib/gallery-data";

const galleryCover = galleryData.flatMap((category) => category.images)[0];

export const metadata: Metadata = {
  title: "School Photo Gallery",
  description:
    "Explore candid moments from dance, sports, skating, karate, yoga, classroom activities, campus life, and graduation at Vagdevi Vidya Mandir in Visakhapatnam.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "School Photo Gallery | Vagdevi Vidya Mandir",
    description:
      "Candid photos of student life and activities at Vagdevi Vidya Mandir, Visakhapatnam.",
    url: "/gallery",
    siteName: "Vagdevi Vidya Mandir",
    locale: "en_IN",
    type: "website",
    images: galleryCover
      ? [{ url: galleryCover.imageLink, alt: galleryCover.altText }]
      : [],
  },
  twitter: {
    card: "summary_large_image",
    title: "School Photo Gallery | Vagdevi Vidya Mandir",
    description:
      "Candid photos of student life and activities at Vagdevi Vidya Mandir, Visakhapatnam.",
    images: galleryCover ? [galleryCover.imageLink] : [],
  },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-[#3e4e3b]/5">
      <Header activeSection="gallery" />
      <section
        id="gallery"
        aria-labelledby="gallery-title"
        className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #3e4e3b 1px, transparent 1px), linear-gradient(to bottom, #3e4e3b 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 container mx-auto">
          <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3e4e3b]/10 bg-[#3e4e3b]/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#3e4e3b]">
              Campus Life
            </span>
            <h1
              id="gallery-title"
              className="mb-5 text-4xl font-bold tracking-tight text-[#3e4e3b] sm:text-5xl lg:text-6xl"
            >
              Our Gallery
            </h1>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#3e4e3b]/65 sm:text-lg">
              Candid moments of learning, creativity, friendship, and achievement
              across Vagdevi Vidya Mandir.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#3e4e3b] transition-colors hover:text-[#687b60]"
            >
              <span aria-hidden="true">&larr;</span>
              Back to Home
            </Link>
          </div>
          <GalleryLanding />
        </div>
      </section>
    </main>
  );
}
