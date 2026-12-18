export interface GalleryImageData {
  imageLink: string;
  altText: string;
}

export interface GalleryTabData {
  label: string;
  value: string;
  images: GalleryImageData[];
}

export const galleryData: GalleryTabData[] = [
  {
    label: "Dance",
    value: "dance",
    images: [
      { imageLink: "/gallery/dance/MSP02529.JPG", altText: "Dance performance by students at Vagdevi Vidya Mandir Visakhapatnam" },
      { imageLink: "/gallery/dance/MSP02534.JPG", altText: "Classical dance training at VVM school Vizag" },
      { imageLink: "/gallery/dance/MSP02537.JPG", altText: "Students performing dance at Vagdevi Vidya Mandir annual day" },
      { imageLink: "/gallery/dance/MSP02542.JPG", altText: "Dance program at VVM school Anandapuram" },
      { imageLink: "/gallery/dance/MSP02564.JPG", altText: "Cultural dance performance Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/dance/MSP02826.JPG", altText: "Group dance performance at VVM Visakhapatnam" },
      { imageLink: "/gallery/dance/MSP02836.JPG", altText: "Dance class at Vagdevi Vidya Mandir school" },
      { imageLink: "/gallery/dance/MSP02842.JPG", altText: "Dance activity at VVM school campus" },
      { imageLink: "/gallery/dance/MSP01605.webp", altText: "Students practicing a dance routine together at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/dance/MSP01612.webp", altText: "Students rehearsing a group dance under the school pavilion" },
      { imageLink: "/gallery/dance/MSP01633.webp", altText: "Students performing a coordinated dance at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/dance/MSP01640.webp", altText: "Students taking part in a school dance performance" },
    ],
  },
  {
    label: "Karate & Boxing",
    value: "karate",
    images: [
      { imageLink: "/gallery/karate&Boxing/MSP02277.JPG", altText: "Karate training at Vagdevi Vidya Mandir school Visakhapatnam" },
      { imageLink: "/gallery/karate&Boxing/MSP02287.JPG", altText: "Boxing practice at VVM school Vizag" },
      { imageLink: "/gallery/karate&Boxing/MSP02300.JPG", altText: "Martial arts training at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/karate&Boxing/MSP02303.JPG", altText: "Karate class for students at VVM Anandapuram" },
      { imageLink: "/gallery/karate&Boxing/MSP02312.JPG", altText: "Self-defense training at Vagdevi school" },
      { imageLink: "/gallery/karate&Boxing/MSP02324.JPG", altText: "Boxing training at VVM school campus" },
      { imageLink: "/gallery/karate&Boxing/MSP02354.JPG", altText: "Karate demonstration at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/karate&Boxing/MSP02359.JPG", altText: "Martial arts program at VVM Visakhapatnam" },
      { imageLink: "/gallery/karate&Boxing/MSP02363.JPG", altText: "Students practicing karate at VVM school" },
      { imageLink: "/gallery/karate&Boxing/MSP02366.JPG", altText: "Karate and boxing facility at Vagdevi school Vizag" },
      { imageLink: "/gallery/karate&Boxing/MSP01235.webp", altText: "Students practicing coordinated martial-arts punches during outdoor training at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/karate&Boxing/MSP01236.webp", altText: "Students learning martial-arts movements as a group outdoors at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/karate&Boxing/MSP01238.webp", altText: "Students practicing martial-arts drills on the Vagdevi Vidya Mandir school field" },
      { imageLink: "/gallery/karate&Boxing/MSP01228.webp", altText: "Students practicing martial-arts drills outdoors at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/karate&Boxing/MSP01240.webp", altText: "Students learning coordinated martial-arts movements on the school field" },
    ],
  },
  {
    label: "Skating",
    value: "skating",
    images: [
      { imageLink: "/gallery/skating/MSP02452.JPG", altText: "Roller skating at Vagdevi Vidya Mandir school Visakhapatnam" },
      { imageLink: "/gallery/skating/MSP02461.JPG", altText: "Skating training for students at VVM Vizag" },
      { imageLink: "/gallery/skating/MSP02479.JPG", altText: "Students learning skating at Vagdevi school" },
      { imageLink: "/gallery/skating/MSP02510.JPG", altText: "Skating facility at VVM school Anandapuram" },
      { imageLink: "/gallery/skating/MSP02515.JPG", altText: "Skating class at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/skating/MSP02522.JPG", altText: "School with skating facility in Visakhapatnam" },
      { imageLink: "/gallery/skating/MSP02796.JPG", altText: "Skating rink at VVM school campus" },
      { imageLink: "/gallery/skating/MSP02801.JPG", altText: "Students skating at VVM school Vizag" },
      { imageLink: "/gallery/skating/MSP02804.JPG", altText: "Skating activity at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/skating/MSP02805.JPG", altText: "Roller skating training at VVM" },
      { imageLink: "/gallery/skating/MSP02823.JPG", altText: "Skating program at Vagdevi school Visakhapatnam" },
      { imageLink: "/gallery/skating/MSP01749.webp", altText: "Students skating together on the Vagdevi Vidya Mandir court" },
      { imageLink: "/gallery/skating/MSP01773.webp", altText: "Student practicing roller skating at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/skating/MSP01797.webp", altText: "Students practicing roller skating on the school court" },
      { imageLink: "/gallery/skating/MSP01821.webp", altText: "Students learning skating together at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/skating/MSP01845.webp", altText: "Students practicing skating turns on the school court" },
      { imageLink: "/gallery/skating/MSP01868.webp", altText: "Student balancing during skating practice at Vagdevi Vidya Mandir" },
    ],
  },
  {
    label: "Sports",
    value: "sports",
    images: [
      { imageLink: "/gallery/sports/MSP02383.JPG", altText: "Sports activities at Vagdevi Vidya Mandir Visakhapatnam" },
      { imageLink: "/gallery/sports/MSP02384.JPG", altText: "Athletics at VVM school campus" },
      { imageLink: "/gallery/sports/MSP02409.JPG", altText: "Outdoor sports at Vagdevi school Vizag" },
      { imageLink: "/gallery/sports/MSP02417.JPG", altText: "Sports ground at VVM Anandapuram" },
      { imageLink: "/gallery/sports/MSP02884.JPG", altText: "Students playing sports at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP02906.JPG", altText: "Sports day at VVM school Visakhapatnam" },
      { imageLink: "/gallery/sports/MSP02927.JPG", altText: "Physical education at Vagdevi school" },
      { imageLink: "/gallery/sports/MSP03067.JPG", altText: "Sports facility at VVM school" },
      { imageLink: "/gallery/sports/MSP03072.JPG", altText: "Playground activities at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01239.webp", altText: "Students taking part in a coordinated outdoor exercise at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01262.webp", altText: "Students enjoying an outdoor group game on the Vagdevi Vidya Mandir school field" },
      { imageLink: "/gallery/sports/MSP01277.webp", altText: "Students running during an outdoor school game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01269.webp", altText: "Students taking part in an outdoor field game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01275.webp", altText: "Students running through a group field game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01299.webp", altText: "Student playing volleyball during outdoor sports at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01313.webp", altText: "Student serving during a school volleyball game" },
      { imageLink: "/gallery/sports/MSP01327.webp", altText: "Student reaching for the ball during a volleyball game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01382.webp", altText: "Students participating in an outdoor ball game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/sports/MSP01446.webp", altText: "Students playing together on the school sports court" },
      { imageLink: "/gallery/sports/MSP01478.webp", altText: "Students gathered for outdoor sports on the Vagdevi Vidya Mandir grounds" },
      { imageLink: "/gallery/sports/MSP01541.webp", altText: "Students playing volleyball during outdoor sports practice" },
    ],
  },
  {
    label: "Campus Life",
    value: "campus-life",
    images: [
      { imageLink: "/gallery/campus-life/MSP01237.webp", altText: "Students taking part in an outdoor group activity at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01244.webp", altText: "Students following coordinated movements during an outdoor activity at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01252.webp", altText: "Students working together with a colorful team parachute at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01267.webp", altText: "Students running together during an outdoor group game at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01276.webp", altText: "Students playing a group activity on the Vagdevi Vidya Mandir school field" },
      { imageLink: "/gallery/campus-life/MSP01231.webp", altText: "Students participating in a coordinated outdoor group activity at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01641.webp", altText: "Students taking part in a school activity outdoors at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01665.webp", altText: "Students celebrating a school achievement together" },
      { imageLink: "/gallery/campus-life/MSP01689.webp", altText: "Students presenting a learning project at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/campus-life/MSP01701.webp", altText: "Students sharing a classroom project outdoors at Vagdevi Vidya Mandir" },
    ],
  },
  {
    label: "Yoga",
    value: "yoga",
    images: [
      { imageLink: "/gallery/yoga/MSP01334.webp", altText: "Students seated together for a yoga session at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/yoga/MSP01344.webp", altText: "Students practicing yoga poses on the school grounds" },
      { imageLink: "/gallery/yoga/MSP01349.webp", altText: "Students taking part in a group yoga activity at Vagdevi Vidya Mandir" },
    ],
  },
  {
    label: "Innovation & Thinking",
    value: "innovation-thinking",
    images: [
      { imageLink: "/gallery/innovation-thinking/MSP01542.webp", altText: "Students collaborating on a hands-on learning project at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/innovation-thinking/MSP01554.webp", altText: "Students working together on an innovation activity at school" },
      { imageLink: "/gallery/innovation-thinking/MSP01560.webp", altText: "Students exploring a STEM activity together at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/innovation-thinking/MSP01566.webp", altText: "Students learning about technology through a hands-on classroom activity" },
    ],
  },
  {
    label: "Biology Lab",
    value: "biology-lab",
    images: [
      { imageLink: "/gallery/biology-lab/MSP01568.webp", altText: "Students conducting a science activity in the biology lab" },
      { imageLink: "/gallery/biology-lab/MSP01573.webp", altText: "Students working together during a biology lab activity at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/biology-lab/MSP01578.webp", altText: "Students exploring biology learning materials in the school lab" },
      { imageLink: "/gallery/biology-lab/MSP01583.webp", altText: "Teacher and students taking part in a biology lab activity" },
    ],
  },
  {
    label: "Computer Lab",
    value: "computer-lab",
    images: [
      { imageLink: "/gallery/computer-lab/MSP01588.webp", altText: "Students learning together in the Vagdevi Vidya Mandir computer lab" },
      { imageLink: "/gallery/computer-lab/MSP01592.webp", altText: "Student practicing computer skills in the school computer lab" },
      { imageLink: "/gallery/computer-lab/MSP01596.webp", altText: "Student working at a computer during a school lab session" },
    ],
  },
  {
    label: "Library",
    value: "library",
    images: [
      { imageLink: "/gallery/library/MSP01702.webp", altText: "Student reading in the Vagdevi Vidya Mandir library" },
      { imageLink: "/gallery/library/MSP01708.webp", altText: "Students reading together in the school library" },
      { imageLink: "/gallery/library/MSP01726.webp", altText: "Students learning together with a laptop in the library" },
      { imageLink: "/gallery/library/MSP01729.webp", altText: "Students collaborating on a computer in the school library" },
    ],
  },
  {
    label: "Graduation Day",
    value: "graduation",
    images: [
      { imageLink: "/gallery/graduation/MSP01876.webp", altText: "Students celebrating graduation at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/graduation/MSP01914.webp", altText: "Graduating students in gowns at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/graduation/MSP01933.webp", altText: "Student celebrating graduation day at Vagdevi Vidya Mandir" },
      { imageLink: "/gallery/graduation/MSP01952.webp", altText: "Graduate posing in a gown and cap on the school grounds" },
      { imageLink: "/gallery/graduation/MSP01969.webp", altText: "Student celebrating a school graduation milestone" },
    ],
  },
];

export const galleryPreviewData: GalleryTabData[] = galleryData.map((category) => ({
  ...category,
  images: category.images.length
    ? [category.images[category.images.length - 1]]
    : [],
}));
