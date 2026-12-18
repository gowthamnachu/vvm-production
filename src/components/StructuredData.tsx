export function SchoolStructuredData() {
  const baseUrl = "https://vagdevidyamandir.com";
  const schoolId = `${baseUrl}/#school`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "School",
        "@id": schoolId,
        name: "Vagdevi Vidya Mandir",
        url: baseUrl,
        logo: `${baseUrl}/vvvm_logo.jpg`,
        image: [
          `${baseUrl}/vvvm_logo.jpg`,
          `${baseUrl}/aboutus.png`,
          `${baseUrl}/children.png`,
        ],
        description:
          "AP Government-recognized school in Anandapuram, Visakhapatnam, offering Pre-Primary to Class 10 education with skating, karate, boxing, dance, sports, and yoga.",
        slogan: "A Place Where Knowledge Meets Excellence!",
        foundingDate: "2002",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Gambheeram Village, Boyapalem Post",
          addressLocality: "Anandapuram",
          addressRegion: "Andhra Pradesh",
          postalCode: "531163",
          addressCountry: "IN",
        },
        hasMap:
          "https://www.google.com/maps/search/V9F9%2BPPJ+Gambhiram+Andhra+Pradesh+531163",
        telephone: ["+91-7680097953", "+91-9490670461"],
        email: "info@vagdevidyamandir.com",
        sameAs: [
          "https://www.instagram.com/vagdevidya_mandir",
          "https://www.youtube.com/@vagdevividyamandir4209",
        ],
        areaServed: {
          "@type": "City",
          name: "Visakhapatnam",
        },
        educationalLevel: [
          "Pre-Primary",
          "Primary School",
          "Middle School",
          "High School (SSC)",
        ],
        accreditation: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "AP Government-recognized school",
          recognizedBy: {
            "@type": "GovernmentOrganization",
            name: "Andhra Pradesh State Government",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Vagdevi Vidya Mandir",
        publisher: { "@id": schoolId },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
