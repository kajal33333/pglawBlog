const express = require("express");
const router = express.Router();
const agentDocumentsController = require("../controllers/agentDocumentsController");
const createFileUpload = require("../middleware/uploadFile"); // file upload middleware for documents
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder dynamically (here: uploads/agentResources)
router.use((req, res, next) => {
  req.uploadFolder = "agentResources";
  next();
});

const fileUpload = createFileUpload("agentResources");

// POST: Upload documents (field name "documents")
router.post(
  "/",
  fileUpload.fields([{ name: "documents", maxCount: 10 }]),
  withTransaction(agentDocumentsController.uploadDocuments)
);

// GET: Retrieve all documents
router.get("/", withTransaction(agentDocumentsController.getDocuments));

// DELETE: Remove a document. Expects query parameter: ?id=<record_id>
router.delete(
  "/",
  withTransaction(agentDocumentsController.deleteDocument)
);

module.exports = router;
