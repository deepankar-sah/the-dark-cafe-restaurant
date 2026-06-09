import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

/**
 * Handle POST request for table reservations.
 * Validates inputs, ensures directory availability,
 * and writes data locally in JSON format.
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = await request.json();
    const { name, phone, date, time, guests, seating, requests } = body;

    // Fail Fast: Ensure critical properties are provided
    if (!name || !phone || !date || !time || !guests || !seating) {
      return NextResponse.json(
        { success: false, message: "Missing required reservation details." },
        { status: 400 }
      );
    }

    // Directory path in workspace
    const dataDir = path.join(process.cwd(), "src", "data");
    const filePath = path.join(dataDir, "reservations.json");

    // Ensure directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Read existing reservations
    let reservations = [];
    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, "utf-8");
      try {
        reservations = JSON.parse(fileData);
        // Ensure parsed value is an array
        if (!Array.isArray(reservations)) {
          reservations = [];
        }
      } catch (err) {
        // Fallback if file contains invalid JSON
        reservations = [];
      }
    }

    // Add unique reservation entry
    const newReservation = {
      id: `res_${Math.random().toString(36).substring(2, 9)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seating,
      requests: requests ? requests.trim() : "",
      createdAt: new Date().toISOString(),
    };

    reservations.push(newReservation);

    // Save back to JSON file
    fs.writeFileSync(filePath, JSON.stringify(reservations, null, 2), "utf-8");

    return NextResponse.json({
      success: true,
      message: "Reservation successfully recorded.",
      reservation: newReservation,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while saving the reservation. Please try again.",
      },
      { status: 500 }
    );
  }
}
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ message: "GET method not allowed on this endpoint" }, { status: 405 });
}
