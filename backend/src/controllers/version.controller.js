const Version = require("../models/Version");
const Document = require("../models/Document");

// CREATE NEW VERSION
exports.createVersion = async (req, res) => {
  try {
    const { documentId, content } = req.body;

    if (!documentId || !content) {
      return res.status(400).json({
        message: "documentId and content are required",
      });
    }

    const document = await Document.findById(documentId);
    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const lastVersion = await Version.findOne({ documentId }).sort({
      createdAt: -1,
    });

    let summary = "Initial version created";
    if (lastVersion) {
      summary = "Document content updated";
    }

    const version = await Version.create({
      documentId,
      content,
      summary,
      createdBy: req.user.id,
    });

    res.status(201).json(version);
  } catch (error) {
    console.error("Create Version Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// GET VERSION HISTORY
exports.getVersions = async (req, res) => {
  try {
    const { documentId } = req.params;

    const versions = await Version.find({ documentId }).sort({
      createdAt: -1,
    });

    res.json(versions);
  } catch (error) {
    console.error("Get Versions Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ FIXED ROLLBACK VERSION
exports.rollbackVersion = async (req, res) => {
  try {
    const { versionId } = req.params;

    if (!versionId) {
      return res.status(400).json({ message: "versionId is required" });
    }

    const oldVersion = await Version.findById(versionId);

    if (!oldVersion) {
      return res.status(404).json({ message: "Version not found" });
    }

    // Create a NEW version using old content
    const rolledBackVersion = await Version.create({
      documentId: oldVersion.documentId,
      content: oldVersion.content,
      summary: "Rolled back to previous version",
      createdBy: req.user.id,
    });

    res.json({
      message: "Rollback successful",
      version: rolledBackVersion,
    });
  } catch (error) {
    console.error("Rollback Error:", error);
    res.status(500).json({ message: "Rollback failed" });
  }
};
