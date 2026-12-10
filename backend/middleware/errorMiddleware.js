const fs = require("fs");
const path = require("path");

module.exports = (err, req, res, next) => {
  console.log("errorMiddleWare",err);
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";
  if (req.files) {
    const deletePromises = [];
    Object.keys(req.files).forEach((field) => {
      req.files[field].forEach((file) => {
        const filePath = file.path || path.join(file.destination, file.filename);
        deletePromises.push(
          fs.promises.unlink(filePath).catch((err) => {
            console.error(`Error deleting file ${filePath}:`, err);
          })
        );
      });
    });

    // Wait for all deletions to complete, then send the response
    Promise.all(deletePromises).then(() => {
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }).catch((err) => {
      console.error("Error in Promise.all:", err);
      res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    });
  } else {
    // No files to delete, send the response immediately
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }
};