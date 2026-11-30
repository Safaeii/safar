
import type { OpenTripMapAttraction } from "../types/attraction";

const API_URL = "https://api.opentripmap.com/0.1/en/places";
const WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";

const TEHRAN = {
  lat: 35.6892,
  lon: 51.389,
};

// جستجوی تصویر در Wikimedia Commons
async function searchWikimediaImage(
  name: string
): Promise<string | null> {
  try {
    const url = new URL(WIKIMEDIA_API);

    url.searchParams.set("action", "query");
    url.searchParams.set("generator", "search");
    url.searchParams.set("gsrsearch", name);
    url.searchParams.set("gsrnamespace", "6");
    url.searchParams.set("gsrlimit", "5");
    url.searchParams.set("prop", "imageinfo");
    url.searchParams.set("iiprop", "url");
    url.searchParams.set("iiurlwidth", "500");
    url.searchParams.set("format", "json");

    const response = await fetch(url);

    if (!response.ok) return null;

    const data = await response.json();

    const pages = Object.values(
      data.query?.pages ?? {}
    ) as {
      imageinfo?: {
        thumburl?: string;
      }[];
    }[];

    for (const page of pages) {
      const image = page.imageinfo?.[0]?.thumburl;

      if (image) return image;
    }

    return null;
  } catch (error) {
    console.error("Wikimedia Image Search Error:", error);
    return null;
  }
}

// دریافت جزئیات هر جاذبه
async function getAttractionDetails(
  xid: string,
  apiKey: string
): Promise<OpenTripMapAttraction | null> {
  try {
    const url = new URL(`${API_URL}/xid/${xid}`);
    url.searchParams.set("apikey", apiKey);

    const response = await fetch(url);

    if (!response.ok) {
      console.error("Failed to fetch details:", xid);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Attraction details error:", error);
    return null;
  }
}
export async function getAttractionById(
  xid: string
): Promise<OpenTripMapAttraction | null> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new Error("OpenTripMap API Key is missing");
  }

  const attraction = await getAttractionDetails(xid, apiKey);

  if (!attraction) {
    return null;
  }

  if (!attraction.preview?.source && !attraction.image) {
    const image = await searchWikimediaImage(attraction.name);

    if (image) {
      attraction.preview = { source: image };
    }
  }

  return attraction;
}
// دریافت جاذبه‌های تهران
export async function getAttractions(): Promise<
  OpenTripMapAttraction[]
> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new Error("OpenTripMap API Key is missing");
  }

  const url = new URL(`${API_URL}/radius`);

  url.searchParams.set("radius", "10000");
  url.searchParams.set("lon", String(TEHRAN.lon));
  url.searchParams.set("lat", String(TEHRAN.lat));
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "20");
  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch Tehran attractions");
  }

  const places: OpenTripMapAttraction[] = await response.json();

  const detailedAttractions = await Promise.all(
    places
      .filter((place) => place.name && place.xid)
      .map(async (place) => {
        const details = await getAttractionDetails(
          place.xid,
          apiKey
        );

        // اگر دریافت جزئیات ناموفق بود، اطلاعات اولیه را نگه می‌داریم
        const attraction = details ?? place;

        // اگر OpenTripMap تصویر نداشت، از Wikimedia می‌گیریم
        if (
          !attraction.preview?.source &&
          !attraction.image &&
          attraction.name
        ) {
          const image = await searchWikimediaImage(
            attraction.name
          );

          if (image) {
            attraction.preview = {
              source: image,
            };
          }
        }

        return attraction;
      })
  );

  const validAttractions = detailedAttractions.filter(
    (place): place is OpenTripMapAttraction => place !== null
  );

  console.log(
    "Final attraction images:",
    validAttractions.map((item) => ({
      name: item.name,
      image: item.image,
      preview: item.preview?.source,
    }))
  );

  return validAttractions;
}
