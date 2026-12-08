import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

interface Opportunity {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
}

const filePath = path.join(process.cwd(), "src", "data", "opportunities.json");

// Read JSON database
async function readOpportunities(): Promise<Opportunity[]> {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as Opportunity[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      await fs.mkdir(path.dirname(filePath), {
        recursive: true,
      });

      await fs.writeFile(filePath, "[]", "utf-8");
      return [];
    }

    throw error;
  }
}

// Write JSON database
async function writeOpportunities(data: Opportunity[]): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

// GET - Fetch all opportunities
export async function GET() {
  try {
    const opportunities = await readOpportunities();

    return NextResponse.json(opportunities);
  } catch {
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

    if (
      !body.number?.trim() ||
      !body.icon?.trim() ||
      !body.title?.trim() ||
      !body.description?.trim()
    ) {
      return NextResponse.json(
        { message: "Number, icon, title and description are required" },
        { status: 400 },
      );
    }

    const opportunities = await readOpportunities();

    const newOpportunity: Opportunity = {
      id: body.number,
      number: body.number,
      icon: body.icon,
      title: body.title,
      description: body.description,
    };

    opportunities.push(newOpportunity);

    await writeOpportunities(opportunities);

    return NextResponse.json(newOpportunity, {
      status: 201,
    });
  } catch {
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

    if (!body.id) {
      return NextResponse.json(
        { message: "Opportunity ID is required" },
        { status: 400 },
      );
    }

    const opportunities = await readOpportunities();

    const index = opportunities.findIndex((item) => item.id === body.id);

    if (index === -1) {
      return NextResponse.json(
        { message: "Opportunity not found" },
        { status: 404 },
      );
    }

    opportunities[index] = {
      ...opportunities[index],
      number: body.number ?? opportunities[index].number,
      icon: body.icon ?? opportunities[index].icon,
      title: body.title ?? opportunities[index].title,
      description: body.description ?? opportunities[index].description,
    };

    await writeOpportunities(opportunities);

    return NextResponse.json(opportunities[index]);
  } catch {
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

    if (!body.id) {
      return NextResponse.json(
        { message: "Opportunity ID is required" },
        { status: 400 },
      );
    }

    const opportunities = await readOpportunities();

    const updatedOpportunities = opportunities.filter(
      (item) => item.id !== body.id,
    );

    if (updatedOpportunities.length === opportunities.length) {
      return NextResponse.json(
        { message: "Opportunity not found" },
        { status: 404 },
      );
    }

    await writeOpportunities(updatedOpportunities);

    return NextResponse.json({
      message: "Opportunity deleted successfully",
    });
  } catch {
    return NextResponse.json(
      { message: "Failed to delete opportunity" },
      { status: 500 },
    );
  }
}
