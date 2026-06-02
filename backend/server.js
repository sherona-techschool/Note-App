const express = require("express");
const cors = require("cors");

const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/notes", noteRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});













// const express = require("express");
// const cors = require("cors");
// const { PrismaClient } = require("@prisma/client");

// const prisma = new PrismaClient();

// const app = express();

// app.use(cors());
// app.use(express.json());


// // GET NOTES
// app.get("/api/notes", async (req, res) => {
//   const notes = await prisma.note.findMany({
//     orderBy: {
//       createdAt: "desc",
//     },
//   });

//   res.json(notes);
// });


// // CREATE NOTE
// app.post("/api/notes", async (req, res) => {
//   const { title, content } = req.body;

//   const note = await prisma.note.create({
//     data: {
//       title,
//       content,
//     },
//   });

//   res.json(note);
// });


// // DELETE NOTE
// app.delete("/api/notes/:id", async (req, res) => {
//   const id = Number(req.params.id);

//   await prisma.note.delete({
//     where: {
//       id,
//     },
//   });

//   res.json({
//     message: "Deleted Successfully",
//   });
// });


// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });