
import type {
  Destination,
  DestinationsResponse,
} from "../types/destination";

const API_URL = "https://api.opentripmap.com/0.1/en/places";

export async function getDestinations(): Promise<DestinationsResponse> {
  const apiKey = process.env.OPENTRIPMAP_API_KEY;

  if (!apiKey) {
    throw new Error("OpenTripMap API Key is missing");
  }

  // دریافت اطلاعات تهران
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

  // دریافت جاذبه‌های گردشگری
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
