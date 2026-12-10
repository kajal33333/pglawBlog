const { Op, Sequelize } = require("sequelize");
const db = require("../models");
const RequestItinerary = db.RequestItinerary;
const Itinerary = db.Itinerary; // Reference to your Itinerary model
const Country = db.Country;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const SibApiV3Sdk = require("sib-api-v3-sdk");

// Create a new Request Itinerary
exports.createRequestItinerary = asyncHandler(async (req, res, next) => {
  const {
    itineraryName,
    itinerary_id,
    title,
    firstName,
    lastName,
    email,
    countryCode,
    cityCode,
    phoneNumber,
    country,
    message,
    subscribe,
  } = req.body;

  // Create the new request itinerary entry
  const requestItinerary = await RequestItinerary.create({
    itineraryName,
    itinerary_id,
    title,
    firstName,
    lastName,
    email,
    countryCode,
    cityCode,
    phoneNumber,
    country,
    message,
    subscribe,
  });

  // Prepare data for the emails
  const requestData = {
    itineraryName,
    itinerary_id,
    title,
    firstName,
    lastName,
    email,
    countryCode,
    cityCode,
    phoneNumber,
    country,
    message,
    subscribe,
    admin_panel_url: "https://royalexpeditions.com/login",
  };

  await sendAdminRequestItineraryEmail(
    "vishal@royalexpeditions.com",
    requestData
  );
  await sendAdminRequestItineraryEmail(
    "tours@royalexpeditions.com",
    requestData
  );
  await sendUserThankYouEmail(requestData.email, requestData);

  res.status(200).json({
    success: true,
    message: "Request Itinerary created successfully",
    data: requestItinerary,
  });
});

// Get Request Itineraries (single by id or paginated list)
exports.getRequestItineraries = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, q } = req.query;

  if (id) {
    const requestItinerary = await RequestItinerary.findOne({
      where: { id },
      include: [
        {
          model: Country,
          as: "countryDetails",
        },
      ],
    });
    if (!requestItinerary) {
      return next(new ErrorHandler("Request Itinerary not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: requestItinerary,
    });
  }

  if (q) {
    const requestItineraries = await RequestItinerary.findAll({
      where: {
        [Op.or]: [
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("firstName")),
            "LIKE",
            `%${q.toLowerCase()}%`
          ),
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("lastName")),
            "LIKE",
            `%${q.toLowerCase()}%`
          ),
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("email")),
            "LIKE",
            `%${q.toLowerCase()}%`
          ),
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("phoneNumber")),
            "LIKE",
            `%${q.toLowerCase()}%`
          ),
        ],
      },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: requestItineraries,
    });
  }

  const offset = (page - 1) * limit;
  const { count, rows: itineraries } = await RequestItinerary.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
    include: [
      {
        model: Country,
        as: "countryDetails",
      },
    ],
  });

  const totalPages = Math.ceil(count / limit);

  res.status(200).json({
    success: true,
    data: itineraries,
    pagination: {
      currentPage: parseInt(page),
      totalPages: totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Update a Request Itinerary (expects id in query)
exports.updateRequestItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    itineraryName,
    itinerary_id,
    title,
    firstName,
    lastName,
    email,
    countryCode,
    cityCode,
    phoneNumber,
    country,
    message,
    subscribe,
  } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const requestItinerary = await RequestItinerary.findByPk(id);
  if (!requestItinerary) {
    return next(new ErrorHandler("Request Itinerary not found", 404));
  }

  await requestItinerary.update({
    itineraryName,
    itinerary_id,
    title,
    firstName,
    lastName,
    email,
    countryCode,
    cityCode,
    phoneNumber,
    country,
    message,
    subscribe,
  });

  res.status(200).json({
    success: true,
    message: "Request Itinerary updated successfully",
    data: requestItinerary,
  });
});

// Delete a Request Itinerary (expects id in query)
exports.deleteRequestItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const requestItinerary = await RequestItinerary.findByPk(id);
  if (!requestItinerary) {
    return next(new ErrorHandler("Request Itinerary not found", 404));
  }

  await requestItinerary.destroy();

  res.status(200).json({
    success: true,
    message: "Request Itinerary deleted successfully",
  });
});

// Helper function to send email using Sendinblue SDK
const sendEmail = async (emailData) => {
  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];
  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();
  try {
    await tranEmailApi.sendTransacEmail(emailData);
  } catch (error) {
    console.error("Error sending email:", error);
    throw new ErrorHandler("Failed to send email, please try again later", 500);
  }
};

// Function to send the email notification to admin with all the request details
const sendAdminRequestItineraryEmail = async (email, requestData) => {
  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  const emailContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <title>New Itinerary Request Received</title>
          <style>
              body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9f9f9; margin: 0; padding: 20px; }
              .container { background: #ffffff; max-width: 600px; margin: auto; border-radius: 8px; padding: 30px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
              h2 { color: #333333; }
              p { color: #555555; line-height: 1.6; }
              .btn { display: inline-block; margin-top: 20px; padding: 12px 20px; background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 5px; }
              .footer { margin-top: 30px; font-size: 12px; color: #999999; text-align: center; }
          </style>
      </head>
      <body>
          <div class="container">
              <h2>New Itinerary Request Received</h2>
              <p><strong>Itinerary Name:</strong> ${
                requestData.itineraryName
              }</p>
              <p><strong>Title:</strong> ${requestData.title}</p>
              <p><strong>First Name:</strong> ${requestData.firstName}</p>
              <p><strong>Last Name:</strong> ${
                requestData.lastName || "N/A"
              }</p>
              <p><strong>Email:</strong> ${requestData.email}</p>
              <p><strong>Country Code:</strong> ${requestData.countryCode}</p>
              <p><strong>City Code:</strong> ${requestData.cityCode}</p>
              <p><strong>Phone Number:</strong> ${requestData.phoneNumber}</p>
              <p><strong>Message:</strong> ${requestData.message}</p>
              <p><strong>Subscribe:</strong> ${
                requestData.subscribe ? "Yes" : "No"
              }</p>
              <a href="${
                requestData.admin_panel_url
              }" class="btn">Go to Admin Panel</a>
          </div>
      </body>
      </html>
    `;

  const emailData = {
    sender,
    to: receivers,
    subject: "New Itinerary Request Received",
    htmlContent: emailContent,
  };

  await sendEmail(emailData);
};

// Function to send a thank you email to the user, including all the submitted data
const sendUserThankYouEmail = async (email, requestData) => {
  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  const emailContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <title>Thank You For Your Request</title>
          <style>
              body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #eef2f7; margin: 0; padding: 20px; }
              .container { background: #ffffff; max-width: 600px; margin: auto; border-radius: 8px; padding: 30px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
              h2 { color: #333333; }
              p { color: #555555; line-height: 1.6; }
              .data-list { margin-top: 20px; }
              .data-list p { margin: 5px 0; }
              .btn { display: inline-block; margin-top: 20px; padding: 12px 20px; background-color: #28a745; color: #ffffff; text-decoration: none; border-radius: 5px; }
              .footer { margin-top: 30px; font-size: 12px; color: #999999; text-align: center; }
          </style>
      </head>
      <body>
          <div class="container">
              <h2>Thank You For Your Request</h2>
              <p>Dear ${requestData.firstName},</p>
              <p>Thank you for reaching out regarding the itinerary <strong>${
                requestData.itineraryName
              }</strong>. We have received your request, and below is a summary of the details you provided:</p>
              <div class="data-list">
                  <p><strong>Itinerary ID:</strong> ${
                    requestData.itinerary_id
                  }</p>
                  <p><strong>Title:</strong> ${requestData.title}</p>
                  <p><strong>First Name:</strong> ${requestData.firstName}</p>
                  <p><strong>Last Name:</strong> ${
                    requestData.lastName || "N/A"
                  }</p>
                  <p><strong>Email:</strong> ${requestData.email}</p>
                  <p><strong>Country Code:</strong> ${
                    requestData.countryCode
                  }</p>
                  <p><strong>City Code:</strong> ${requestData.cityCode}</p>
                  <p><strong>Phone Number:</strong> ${
                    requestData.phoneNumber
                  }</p>
                  <p><strong>Message:</strong> ${requestData.message}</p>
                  <p><strong>Subscribe:</strong> ${
                    requestData.subscribe ? "Yes" : "No"
                  }</p>
              </div>
          </div>
      </body>
      </html>
    `;

  const emailData = {
    sender,
    to: receivers,
    subject: "Thank You for Your Itinerary Request",
    htmlContent: emailContent,
  };

  await sendEmail(emailData);
};
