import type { Metadata } from "next";
import UpdatesClient from "./UpdatesClient";

export const metadata: Metadata = {
    title: "10th Class Results 2026",
    description:
        "Vagdevi Vidya Mandir recorded a 100% pass rate in the 2026 Class 10 results, with four students scoring 570+ out of 600 and perfect subject scores.",
    alternates: {
        canonical: "https://vagdevidyamandir.com/updates",
    },
    openGraph: {
        title: "10th Class Results 2026 | Vagdevi Vidya Mandir",
        description:
            "Vagdevi Vidya Mandir recorded a 100% pass rate in the 2026 Class 10 results, with four students scoring 570+ out of 600 and perfect subject scores.",
        url: "https://vagdevidyamandir.com/updates",
        siteName: "Vagdevi Vidya Mandir",
        images: [
            {
                url: "/vvm-results-compressed.jpg",
                width: 1080,
                height: 1350,
                alt: "Vagdevi Vidya Mandir 10th Class Results 2026 Poster",
            },
        ],
        locale: "en_IN",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "10th Class Results 2026 | Vagdevi Vidya Mandir",
        description:
            "Vagdevi Vidya Mandir recorded a 100% pass rate in the 2026 Class 10 results, with four students scoring 570+ out of 600 and perfect subject scores.",
        images: ["/vvm-results-compressed.jpg"],
    },
};

export default function UpdatesPage() {
    return <UpdatesClient />;
}
