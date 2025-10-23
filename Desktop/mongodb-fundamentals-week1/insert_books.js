// insert_books.js
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017"; // or use your Atlas URI if online
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db("libraryDB");
    const booksCollection = db.collection("books");

    const books = [
      { title: "Atomic Habits", author: "James Clear", year: 2018, genre: "Self-help" },
      { title: "Clean Code", author: "Robert C. Martin", year: 2008, genre: "Programming" },
      { title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999, genre: "Programming" },
      { title: "1984", author: "George Orwell", year: 1949, genre: "Fiction" },
      { title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, genre: "Fiction" },
    ];

    const result = await booksCollection.insertMany(books);
    console.log(`✅ Inserted ${result.insertedCount} books`);
  } catch (error) {
    console.error("❌ Error inserting books:", error);
  } finally {
    await client.close();
  }
}

run();

