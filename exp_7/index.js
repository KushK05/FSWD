const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

const CONFIG = {
  port: 5001,
  dbName: "bookstore",
  localUri: "mongodb://localhost:27017/",
};

const target = (process.argv[2] || "local").toLowerCase();

function getUri(dbTarget) {
  if (dbTarget === "atlas") return CONFIG.atlasUri;
  return CONFIG.localUri;
}

const uri = getUri(target);
if (!uri) {
  console.error(`Missing URI for target: ${target}`);
  process.exit(1);
}

const client = new MongoClient(uri);
let booksCollection;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.json({ message: `Book Store API running on ${target} database` });
});

app.get("/books", async (req, res, next) => {
  try {
    const books = await booksCollection.find({}).toArray();
    res.json(books);
  } catch (err) {
    next(err);
  }
});

app.get("/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book id" });
    }

    const book = await booksCollection.findOne({ _id: new ObjectId(id) });
    if (!book) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json(book);
  } catch (err) {
    next(err);
  }
});

app.post("/books", async (req, res, next) => {
  try {
    const { title, author, price } = req.body;

    if (!title || !author) {
      return res.status(400).json({ error: "title and author are required" });
    }

    const book = {
      title: String(title).trim(),
      author: String(author).trim(),
      price: Number(price) || 0,
      createdAt: new Date()
    };

    const result = await booksCollection.insertOne(book);
    res.status(201).json({ _id: result.insertedId, ...book });
  } catch (err) {
    next(err);
  }
});

app.put("/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, author, price } = req.body;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book id" });
    }

    if (!title || !author) {
      return res.status(400).json({ error: "title and author are required" });
    }

    const updateResult = await booksCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title: String(title).trim(),
          author: String(author).trim(),
          price: Number(price) || 0,
          updatedAt: new Date()
        }
      }
    );

    if (updateResult.matchedCount === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    const updatedBook = await booksCollection.findOne({ _id: new ObjectId(id) });
    res.json(updatedBook);
  } catch (err) {
    next(err);
  }
});

app.delete("/books/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid book id" });
    }

    const deleteResult = await booksCollection.deleteOne({ _id: new ObjectId(id) });

    if (deleteResult.deletedCount === 0) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.json({ message: "Book deleted" });
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

async function startServer() {
  await client.connect();
  booksCollection = client.db(CONFIG.dbName).collection("books");
  app.listen(CONFIG.port, () => {
    console.log(`Server started on http://localhost:${CONFIG.port}`);
    console.log(`Connected to ${target} database`);
  });
}

startServer().catch((err) => {
  console.error("Startup error:", err.message);
  process.exit(1);
});

process.on("SIGINT", async () => {
  await client.close();
  process.exit(0);
});
