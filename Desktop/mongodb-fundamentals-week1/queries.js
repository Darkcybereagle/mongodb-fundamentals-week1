const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("libraryDB");
    const books = db.collection("books");

    console.log("Books after 2000:");
    const recent = await books.find({ year: { $gt: 2000 } }).toArray();
    console.log(recent);

    console.log("Programming books:");
    const programming = await books.find({ genre: "Programming" }).toArray();
    console.log(programming);
  } finally {
    await client.close();
  }
}

run();
