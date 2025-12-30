const Document = require("../models/Document");

// CREATE DOCUMENT
const createDocument = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const document = await Document.create({
      title,
      owner: req.user.id,
    });

    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET DOCUMENTS
const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({ owner: req.user.id });
    res.status(200).json(documents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 EXPORT AS OBJECT (IMPORTANT)
module.exports = {
  createDocument,
  getDocuments,
};
