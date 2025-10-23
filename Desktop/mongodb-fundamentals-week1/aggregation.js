const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db("libraryDB");
    const books = db.collection("books");

    const pipeline = [
      { $group: { _id: "$genre", totalBooks: { $sum: 1 } } },
      { $sort: { totalBooks: -1 } }
    ];

    const result = await books.aggregate(pipeline).toArray();
    console.log("📊 Books by Genre:", result);
  } finally {
    await client.close();
  }
}

run();
