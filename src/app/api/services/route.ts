import { NextResponse } from "next/server";
import { getServices } from "@/lib/db";

// Handles HTTP GET requests to /api/services
export async function GET() {
  try {
    const services = await getServices();
    
    // Return services list as JSON with a 200 OK status
    return NextResponse.json(services, { status: 200 });
  } catch (error) {
    console.error("GET Services Error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve services" },
      { status: 500 }
    );
  }
}

// Handles HTTP POST requests to /api/services (demonstration of parsing bodies)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // In a real application, you would validate and save this data:
    // const newService = await db.service.create({ data: body });
    
    return NextResponse.json(
      { message: "Service payload received successfully", data: body },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST Services Error:", error);
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }
}
