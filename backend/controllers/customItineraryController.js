const { Op, Sequelize } = require("sequelize");
const db = require("../models");
const Customize_Itinerary = db.Customize_Itinerary;
const Itinerary = db.Itinerary;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const SibApiV3Sdk = require("sib-api-v3-sdk");

// Create a new Customize_Itinerary
exports.createCustomizeItinerary = asyncHandler(async (req, res, next) => {
  const {
    name,
    countryCode,
    cityCode,
    phoneNumber,
    adults,
    children,
    hotelRoom,
    email,
    itineraryDetails,
    arrivalDate,
    departureDate,
    mustSeeDestinations,
    activities,
    accommodationPreference,
    preferredTransportation,
    itinerary_id,
  } = req.body;

  // Check for existing email
  // const existingEmail = await Customize_Itinerary.findOne({ where: { email } });
  // if (existingEmail) {
  //   return next(new ErrorHandler("Email already exists", 400));
  // }

  const custom_itinerary = await Customize_Itinerary.create({
    name,
    countryCode,
    cityCode,
    phoneNumber,
    adults,
    children,
    hotelRoom,
    email,
    itineraryDetails,
    arrivalDate,
    departureDate,
    mustSeeDestinations,
    activities,
    accommodationPreference,
    preferredTransportation,
    itinerary_id,
  });

  const itinerary = await Itinerary.findByPk(itinerary_id);

  // Prepare data to send in the email
  const itineraryData = {
    name,
    countryCode,
    cityCode,
    phoneNumber,
    email,
    itineraryName: itinerary ? itinerary.name : "N/A",
    admin_panel_url: "https://royalexpeditions.com/login",
    adults,
    children,
    hotelRoom,
    arrivalDate,
    departureDate,
    mustSeeDestinations,
    activities,
    accommodationPreference,
    preferredTransportation,
  };

  // Send email notification to Admin and User
  await sendCustomItineraryEmailAdmin(
    "vishal@royalexpeditions.com",
    itineraryData
  );
  await sendCustomItineraryEmailAdmin(
    "tours@royalexpeditions.com",
    itineraryData
  );
  await sendCustomItineraryEmailUser(email, itineraryData);

  res.status(200).json({
    success: true,
    message: "Customize Itinerary created successfully",
    data: custom_itinerary,
  });
});

// Get Itineraries (single by id or paginated list)
exports.getCustomizeItineraries = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, q } = req.query;

  if (id) {
    const customize_itinerary = await Customize_Itinerary.findOne({
      where: { id },
      include: [
        {
          model: Itinerary,
          as: "itinerary",
        },
      ],
    });
    if (!customize_itinerary) {
      return next(new ErrorHandler("Customize Itinerary not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: customize_itinerary,
    });
  }

  if (q) {
    const customizeItineraries = await Customize_Itinerary.findAll({
      where: {
        [Op.or]: [
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("name")),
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
      data: customizeItineraries,
    });
  }
  

  const offset = (page - 1) * limit;
  const { count, rows: itineraries } =
    await Customize_Itinerary.findAndCountAll({
      include: [
        {
          model: Itinerary,
          as: "itinerary",
        },
      ],
      limit: parseInt(limit),
      offset: offset,
      order: [["createdAt", "DESC"]],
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

// Update an Customize_Itinerary (expects id in query)
exports.updateCustomizeItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    name,
    countryCode,
    cityCode,
    phoneNumber,
    adults,
    children,
    hotelRoom,
    email,
    itineraryDetails,
    arrivalDate,
    departureDate,
    mustSeeDestinations,
    activities,
    accommodationPreference,
    preferredTransportation,
  } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const itinerary = await Customize_Itinerary.findByPk(id);
  if (!itinerary) {
    return next(new ErrorHandler("Customize Itinerary not found", 404));
  }

  // Check for email uniqueness (excluding current record)
  const existingEmail = await Customize_Itinerary.findOne({
    where: {
      email,
      id: { [Op.ne]: id },
    },
  });
  if (existingEmail) {
    return next(new ErrorHandler("Email already exists", 400));
  }

  await itinerary.update({
    name,
    countryCode,
    cityCode,
    phoneNumber,
    adults,
    children,
    hotelRoom,
    email,
    itineraryDetails,
    arrivalDate,
    departureDate,
    mustSeeDestinations,
    activities,
    accommodationPreference,
    preferredTransportation,
  });

  res.status(200).json({
    success: true,
    message: "Customize Itinerary updated successfully",
    data: itinerary,
  });
});

// Delete an Customize_Itinerary (expects id in query)
exports.deleteCustomizeItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const itinerary = await Customize_Itinerary.findByPk(id);
  if (!itinerary) {
    return next(new ErrorHandler("Customize Itinerary not found", 404));
  }

  await itinerary.destroy();

  res.status(200).json({
    success: true,
    message: "Customize Itinerary deleted successfully",
  });
});

// Helper to generate HTML for other fields conditionally
const generateFieldHTML = (label, value) => {
  return value ? `<p><strong>${label}:</strong> ${value}</p>` : "";
};

// Function to send email to Admin
const sendCustomItineraryEmailAdmin = async (email, itineraryData) => {
  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];
  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  // Admin Email Template including all data except itineraryDetails
  const emailContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>New Custom Itinerary Notification</title>
        <style>
          body { font-family: '"Poppins", sans-serif, Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0; }
          .email-container { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .header { background-color: #007bff; color: #ffffff; padding: 20px; text-align: center; }
          .content { padding: 20px; }
          .content p { line-height: 1.6; }
          .btn { display: inline-block; margin-top: 20px; padding: 10px 15px; background-color: #28a745; color: #ffffff; text-decoration: none; border-radius: 5px; }
          .footer { background-color: #f1f1f1; padding: 10px; text-align: center; font-size: 12px; color: #777777; }
        </style>
      </head>
      <body>
        <div class="email-container">
          <div class="header">
            <h1>New Custom Itinerary</h1>
          </div>
          <div class="content">
            ${generateFieldHTML("Name", itineraryData.name)}
            ${generateFieldHTML("Country Code", itineraryData.countryCode)}
            ${generateFieldHTML("City Code", itineraryData.cityCode)}
            ${generateFieldHTML("Phone Number", itineraryData.phoneNumber)}
            ${generateFieldHTML("Email", itineraryData.email)}
            ${generateFieldHTML("Itinerary Name", itineraryData.itineraryName)}
            ${generateFieldHTML("Adults", itineraryData.adults)}
            ${generateFieldHTML("Children", itineraryData.children)}
            ${generateFieldHTML("Hotel Room", itineraryData.hotelRoom)}
            ${generateFieldHTML("Arrival Date", itineraryData.arrivalDate)}
            ${generateFieldHTML("Departure Date", itineraryData.departureDate)}
            ${generateFieldHTML(
              "Must See Destinations",
              itineraryData.mustSeeDestinations
            )}
            ${generateFieldHTML("Activities", itineraryData.activities)}
            ${generateFieldHTML(
              "Accommodation Preference",
              itineraryData.accommodationPreference
            )}
            ${generateFieldHTML(
              "Preferred Transportation",
              itineraryData.preferredTransportation
            )}
            <a href="${
              itineraryData.admin_panel_url
            }" class="btn">Go to Admin Panel</a>
          </div>
        </div>
      </body>
    </html>
  `;

  const emailData = {
    sender,
    to: receivers,
    subject: "Notification: New Custom Itinerary Created",
    htmlContent: emailContent,
  };

  try {
    await tranEmailApi.sendTransacEmail(emailData);
  } catch (error) {
    console.error("Error sending admin email:", error);
    throw new ErrorHandler(
      "Failed to send itinerary email to admin, please try again later",
      500
    );
  }
};

// Function to send email to User (Thank You Email)
// This email includes the same itinerary data as the admin email along with a thank you message.
const sendCustomItineraryEmailUser = async (email, itineraryData) => {
  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];
  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  // User Email Template including all data except itineraryDetails and an additional thank you message.
  const emailContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Thank You for Your Custom Itinerary Request</title>
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f7f7; margin: 0; padding: 0; }
          .email-container { max-width: 600px; margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
          .header { background-color: #28a745; color: #ffffff; padding: 20px; text-align: center; }
          .content { padding: 20px; }
          .content p { line-height: 1.6; }
          .btn { display: inline-block; margin-top: 20px; padding: 10px 15px; background-color: #007bff; color: #ffffff; text-decoration: none; border-radius: 5px; }
          .footer { background-color: #f1f1f1; padding: 10px; text-align: center; font-size: 12px; color: #777777; }
        </style>
      </head>
      <body>
        <div class="email-container">
          <div class="header">
            <h1>Thank You!</h1>
          </div>
          <div class="content">
            <p>Dear ${itineraryData.name},</p>
            <p>Thank you for submitting your custom itinerary request. Please find your request details below:</p>
            ${generateFieldHTML("Name", itineraryData.name)}
            ${generateFieldHTML("Country Code", itineraryData.countryCode)}
            ${generateFieldHTML("City Code", itineraryData.cityCode)}
            ${generateFieldHTML("Phone Number", itineraryData.phoneNumber)}
            ${generateFieldHTML("Email", itineraryData.email)}
            ${generateFieldHTML("Itinerary Name", itineraryData.itineraryName)}
            ${generateFieldHTML("Adults", itineraryData.adults)}
            ${generateFieldHTML("Children", itineraryData.children)}
            ${generateFieldHTML("Hotel Room", itineraryData.hotelRoom)}
            ${generateFieldHTML("Arrival Date", itineraryData.arrivalDate)}
            ${generateFieldHTML("Departure Date", itineraryData.departureDate)}
            ${generateFieldHTML(
              "Must See Destinations",
              itineraryData.mustSeeDestinations
            )}
            ${generateFieldHTML("Activities", itineraryData.activities)}
            ${generateFieldHTML(
              "Accommodation Preference",
              itineraryData.accommodationPreference
            )}
            ${generateFieldHTML(
              "Preferred Transportation",
              itineraryData.preferredTransportation
            )}
          </div>
        </div>
      </body>
    </html>
  `;

  const emailData = {
    sender,
    to: receivers,
    subject: "Thank You for Your Custom Itinerary Request",
    htmlContent: emailContent,
  };

  try {
    await tranEmailApi.sendTransacEmail(emailData);
  } catch (error) {
    console.error("Error sending user email:", error);
    throw new ErrorHandler(
      "Failed to send itinerary email to user, please try again later",
      500
    );
  }
};
