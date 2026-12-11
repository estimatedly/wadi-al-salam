export const imageIds = [
  "aerial",
  "domeNight",
  "nightRows",
  "panorama",
  "tiles",
  "cityEdge",
  "mudDomes",
  "turquoise",
  "epigraphy",
  "shrine",
  "inscriptions",
] as const;

export type ImageId = (typeof imageIds)[number];

export type ImageMeta = {
  id: ImageId;
  file: string;
  width: number;
  height: number;
  photographer: string;
  license: string;
  licenseUrl: string;
  commons: string;
  year: string;
  resized: boolean;
};

export const images: Record<ImageId, ImageMeta> = {
  aerial: {
    id: "aerial",
    file: "cemetery-aerial-french.jpg",
    width: 1800,
    height: 1063,
    photographer: "Sgt. Johnnie French, U.S. Department of Defense",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Wadi_Al-Salaam.jpg",
    commons: "https://commons.wikimedia.org/wiki/File:Wadi_Al-Salaam.jpg",
    year: "2007",
    resized: false,
  },
  domeNight: {
    id: "domeNight",
    file: "cemetery-edge-tabatabaee.jpg",
    width: 2688,
    height: 1520,
    photographer: "Hadi Abdulwahhab Tabatabaee",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    commons: "https://commons.wikimedia.org/wiki/File:Wadi-us-salam_cemetery.jpg",
    year: "2014",
    resized: false,
  },
  nightRows: {
    id: "nightRows",
    file: "cemetery-rows-tabatabaee.jpg",
    width: 2688,
    height: 1520,
    photographer: "Hadi Abdulwahhab Tabatabaee",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-salam_cemetery_2.jpg",
    year: "2014",
    resized: false,
  },
  panorama: {
    id: "panorama",
    file: "cemetery-panorama.jpg",
    width: 3600,
    height: 497,
    photographer: "Wurzelgnohm",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    commons: "https://commons.wikimedia.org/wiki/File:Wadi_Al-Salam.jpg",
    year: "2016",
    resized: true,
  },
  tiles: {
    id: "tiles",
    file: "cemetery-mehr-1.jpg",
    width: 1000,
    height: 617,
    photographer: "Mahmoud Rahimi / Mehr News Agency",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-Salaam_cemetery._Najaf_(1922166).jpg",
    year: "2015",
    resized: false,
  },
  cityEdge: {
    id: "cityEdge",
    file: "cemetery-mehr-2.jpg",
    width: 1000,
    height: 617,
    photographer: "Mahmoud Rahimi / Mehr News Agency",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-Salaam_cemetery._Najaf_(1922168).jpg",
    year: "2015",
    resized: false,
  },
  mudDomes: {
    id: "mudDomes",
    file: "cemetery-jofar-2.jpg",
    width: 800,
    height: 535,
    photographer: "Mohammad Reza Jofar / Rajanews",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-Salaam_20150218_12.jpg",
    year: "2015",
    resized: false,
  },
  turquoise: {
    id: "turquoise",
    file: "cemetery-jofar-6.jpg",
    width: 800,
    height: 553,
    photographer: "Mohammad Reza Jofar / Rajanews",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-Salaam_20150218_06.jpg",
    year: "2015",
    resized: false,
  },
  epigraphy: {
    id: "epigraphy",
    file: "cemetery-jofar-8.jpg",
    width: 800,
    height: 553,
    photographer: "Mohammad Reza Jofar / Rajanews",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Wadi-us-Salaam_20150218_08.jpg",
    year: "2015",
    resized: false,
  },
  shrine: {
    id: "shrine",
    file: "shrine-dome-najaf.jpg",
    width: 2000,
    height: 1333,
    photographer: "Goudarz.memar",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:Shrine_of_Imam_Ali_Najaf_August_2023.jpg",
    year: "2023",
    resized: true,
  },
  inscriptions: {
    id: "inscriptions",
    file: "cemetery-field-daneshvar.jpg",
    width: 2400,
    height: 1600,
    photographer: "Safa Daneshvar",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    commons:
      "https://commons.wikimedia.org/wiki/File:001123-WadiAlSalam-IMG_7703-2.jpg",
    year: "2022",
    resized: true,
  },
};
