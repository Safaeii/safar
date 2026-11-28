
import type {
  Destination,
  DestinationsResponse,
  DestinationDetails,
} from "../types/destination";

const API_URL = "https://api.opentripmap.com/0.1/en/places";
const WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";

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

    if (!response.ok) {
      return null;
    }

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

      if (image) {
        return image;
      }
    }

    return null;
  } catch (error) {
    console.error("Wikimedia Image Search Error:", error);
    return null;
  }
}

// دریافت فهرست مقصدهای گردشگری
export async function getDestinations(): Promise<DestinationsResponse> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new Error("OpenTripMap API Key is missing");
  }

  const cityUrl = new URL(`${API_URL}/geoname`);

  cityUrl.searchParams.set("name", "Tehran");
  cityUrl.searchParams.set("apikey", apiKey);

  const cityResponse = await fetch(cityUrl);

  if (!cityResponse.ok) {
    throw new Error("Failed to fetch city information");
  }

  const city = await cityResponse.json();

  if (city.status !== "OK") {
    throw new Error("City not found");
  }

  // دریافت جاذبه‌های گردشگری تهران
  const placesUrl = new URL(`${API_URL}/radius`);

  placesUrl.searchParams.set("radius", "10000");
  placesUrl.searchParams.set("lon", String(city.lon));
  placesUrl.searchParams.set("lat", String(city.lat));
  placesUrl.searchParams.set("format", "json");
  placesUrl.searchParams.set("limit", "20");
  placesUrl.searchParams.set("apikey", apiKey);

  const placesResponse = await fetch(placesUrl);

  if (!placesResponse.ok) {
    throw new Error("Failed to fetch destinations");
  }

  const places: Destination[] = await placesResponse.json();

  return {
    city: city.name,
    country: city.country,
    total: places.length,
    destinations: places,
  };
}

// دریافت جزئیات یک جاذبه گردشگری
export async function getDestinationDetails(
  xid: string
): Promise<DestinationDetails> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new Error("OpenTripMap API Key is missing");
  }

  const url = new URL(`${API_URL}/xid/${xid}`);

  url.searchParams.set("apikey", apiKey);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch destination details");
  }

  const details: DestinationDetails = await response.json();
  
console.log("Destination details:", {
  name: details.name,
  point: details.point,
});
  // اصلاح اندازه تصویر اصلی Wikimedia
  if (details.preview?.source) {
    details.preview.source = details.preview.source.replace(
      /\/400px-/,
      "/500px-"
    );
  }

  // اگر تصویر وجود نداشت، جستجو در Wikimedia Commons
  if (!details.preview?.source && !details.image && details.name) {
    const image = await searchWikimediaImage(details.name);

    if (image) {
      details.preview = {
        source: image,
      };
    }
  }

  return details;
}
