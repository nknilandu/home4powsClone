const { connect } = require("@/app/lib/dbConnect");

const petCollections = await connect("my-pets");
export async function GET(request) {
  try {
    const result = await petCollections.find().toArray();
    console.log('connect database')
    return Response.json(result);
  } catch (error) {
    console.error("Database error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}


export async function POST(request) {
  try {


    // test data insert
    const result = await petCollections.insertOne({
      name: "Tommy",
      type: "Dog",
      age: 3
    });

    return Response.json(result);
  } catch (error) {
    console.error("Insert error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}