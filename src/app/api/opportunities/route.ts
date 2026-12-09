import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Opportunity from "@/models/Opportunity";

// Format MongoDB document
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatOpportunity(opportunity: any) {
  return {
    id: opportunity._id.toString(),
    number: opportunity.number,
    icon: opportunity.icon,
    title: opportunity.title,
    description: opportunity.description,
    createdAt: opportunity.createdAt,
    updatedAt: opportunity.updatedAt,
  };
}

// GET - Fetch all opportunities
export async function GET() {
  try {
    await connectDB();

    const opportunities = await Opportunity.find().sort({
      createdAt: -1,
    });

    const formattedOpportunities = opportunities.map(formatOpportunity);

    return NextResponse.json(formattedOpportunities, {
      status: 200,
    });
  } catch (error) {
    console.error("GET Opportunities Error:", error);

    return NextResponse.json(
      { message: "Failed to fetch opportunities" },
      { status: 500 },
    );
  }
}

// POST - Add a new opportunity
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { number, icon, title, description } = body;

    if (
      typeof number !== "string" ||
      typeof icon !== "string" ||
      typeof title !== "string" ||
      typeof description !== "string" ||
      !number.trim() ||
      !icon.trim() ||
      !title.trim() ||
      !description.trim()
    ) {
      return NextResponse.json(
        {
          message: "Number, icon, title and description are required",
        },
        { status: 400 },
      );
    }

    await connectDB();

    const newOpportunity = await Opportunity.create({
      number: number.trim(),
      icon: icon.trim(),
      title: title.trim(),
      description: description.trim(),
    });

    return NextResponse.json(formatOpportunity(newOpportunity), {
      status: 201,
    });
  } catch (error) {
    console.error("POST Opportunity Error:", error);

    return NextResponse.json(
      { message: "Failed to create opportunity" },
      { status: 500 },
    );
  }
}

// PUT - Update an existing opportunity
export async function PUT(request: Request) {
  try {
    const body = await request.json();

    const { id, number, icon, title, description } = body;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "A valid Opportunity ID is required" },
        { status: 400 },
      );
    }

    const updateData: Record<string, string> = {};

    if (number !== undefined) {
      if (typeof number !== "string" || !number.trim()) {
        return NextResponse.json(
          { message: "Number cannot be empty" },
          { status: 400 },
        );
      }
      updateData.number = number.trim();
    }

    if (icon !== undefined) {
      if (typeof icon !== "string" || !icon.trim()) {
        return NextResponse.json(
          { message: "Icon cannot be empty" },
          { status: 400 },
        );
      }
      updateData.icon = icon.trim();
    }

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return NextResponse.json(
          { message: "Title cannot be empty" },
          { status: 400 },
        );
      }
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string" || !description.trim()) {
        return NextResponse.json(
          { message: "Description cannot be empty" },
          { status: 400 },
        );
      }
      updateData.description = description.trim();
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { message: "No fields provided for update" },
        { status: 400 },
      );
    }

    await connectDB();

    const updatedOpportunity = await Opportunity.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedOpportunity) {
      return NextResponse.json(
        { message: "Opportunity not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(formatOpportunity(updatedOpportunity), {
      status: 200,
    });
  } catch (error) {
    console.error("PUT Opportunity Error:", error);

    return NextResponse.json(
      { message: "Failed to update opportunity" },
      { status: 500 },
    );
  }
}

// DELETE - Delete an opportunity
export async function DELETE(request: Request) {
  try {
    const body = await request.json();

    const { id } = body;

    if (typeof id !== "string" || !mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "A valid Opportunity ID is required" },
        { status: 400 },
      );
    }

    await connectDB();

    const deletedOpportunity = await Opportunity.findByIdAndDelete(id);

    if (!deletedOpportunity) {
      return NextResponse.json(
        { message: "Opportunity not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      id: deletedOpportunity._id.toString(),
      message: "Opportunity deleted successfully",
    });
  } catch (error) {
    console.error("DELETE Opportunity Error:", error);

    return NextResponse.json(
      { message: "Failed to delete opportunity" },
      { status: 500 },
    );
  }
}
