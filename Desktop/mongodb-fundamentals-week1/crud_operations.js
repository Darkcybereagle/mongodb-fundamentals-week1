// crud_operations.js
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("libraryDB");
    const books = db.collection("books");

    // --- CREATE ---
    const newBook = { title: "Deep Work", author: "Cal Newport", year: 2016, genre: "Self-help" };
    await books.insertOne(newBook);
    console.log("✅ Book added!");

    // --- READ ---
    const allBooks = await books.find().toArray();
    console.log("📚 All Books:", allBooks);

    // --- UPDATE ---
    await books.updateOne({ title: "1984" }, { $set: { year: 1950 } });
    console.log("✏️ Updated book year for '1984'");

    // --- DELETE ---
    await books.deleteOne({ title: "To Kill a Mockingbird" });
    console.log("🗑️ Deleted 'To Kill a Mockingbird'");

  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

run();
