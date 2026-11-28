
import { NextResponse, connection } from "next/server";
import { getDestinations } from "@/features/destinations/services/destination.service";

export async function GET() {
  await connection();

  try {
    const data = await getDestinations();

    return NextResponse.json(data);
  } catch (error) {
    console.error("Destinations API Error:", error);

    return NextResponse.json(
      { error: "دریافت اطلاعات مقصدها با مشکل مواجه شد." },
      { status: 500 }
    );
  }
}
