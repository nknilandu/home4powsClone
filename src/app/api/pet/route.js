const { connect } = require("@/app/lib/dbConnect");

const petCollections = await connect("my-pets");
export async function GET(request) {
  try {
    const result = await petCollections.find().toArray();
    return Response.json(result);
  } catch (error) {
    console.error("Database error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
