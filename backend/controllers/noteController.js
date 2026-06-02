const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getNotes = async (req, res) => {
  try {
    const notes = await prisma.note.findMany({
      orderBy: { createdAt: "desc",},
    });
 
    res.json(notes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    const note = await prisma.note.create({
      data: { title, content,},
    });

      res.status(201).json(note);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.note.delete({
      where: { id,},
    });

    res.json({
      message: "Note deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getNotes,
  createNote,
  deleteNote,
};
