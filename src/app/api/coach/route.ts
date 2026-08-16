import { NextRequest } from "next/server";
import { buildSession, isEnergy, type Energy } from "@/lib/coach";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const task = typeof data.task === "string" ? data.task : "";
  const energy: Energy = isEnergy(data.energy) ? data.energy : "medium";
  const availableMinutes =
    typeof data.availableMinutes === "number" ? data.availableMinutes : 60;

  const session = buildSession({ task, energy, availableMinutes });
  return Response.json(session);
}

export async function GET() {
  const session = buildSession({
    task: "",
    energy: "medium",
    availableMinutes: 60,
  });
  return Response.json(session);
}
