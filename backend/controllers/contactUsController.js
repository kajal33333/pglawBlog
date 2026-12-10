const db = require("../models");
const ContactUs = db.ContactUs;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const SibApiV3Sdk = require("sib-api-v3-sdk");
const axios = require("axios");
const { Sequelize, Op } = require("sequelize");

// Create a new Contact Us submission
exports.createContactUs = asyncHandler(async (req, res, next) => {
  // Destructure form fields along with the captcha token
  const { firstName, lastName, email, phoneNumber, message, captcha } =
    req.body;

 
  // if (!captcha) {
  //   return res.status(400).json({
  //     success: false,
  //     message: "Captcha token is missing",
  //   });
  // }

  // const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  // try {
  //   const response = await axios.post(
  //     "https://www.google.com/recaptcha/api/siteverify",
  //     null,
  //     {
  //       params: {
  //         secret: secretKey,
  //         response: captcha,
  //       },
  //     }
  //   );

  //   if (!response.data.success) {
  //     return res.status(400).json({
  //       success: false,
  //       message: "Captcha verification failed",
  //     });
  //   }
  // } catch (error) {
  //   console.error("Captcha verification error:", error);
  //   return res.status(500).json({
  //     success: false,
  //     message: "Error verifying captcha",
  //   });
  // }

  // Proceed with creating the contact entry if captcha verification passes
  const contactEntry = await ContactUs.create({
    firstName,
    lastName,
    email,
    phoneNumber,
    message,
  });

  // Prepare data for email notifications
  const contactData = {
    firstName,
    lastName,
    email,
    phoneNumber,
    message,
    admin_panel_url: "https://royalexpeditions.com/login", // Adjust to your admin panel URL
  };

  // Send email notifications:
  // 1. Email to admin with full details.
  // 2. Thank you email to the user.
  await sendAdminEmail("vishal@royalexpeditions.com", contactData);
  await sendAdminEmail("tours@royalexpeditions.com", contactData);
  await sendUserThankYouEmail(contactData.email, contactData);

  res.status(200).json({
    success: true,
    message: "Contact Us submission received successfully",
    data: contactEntry,
  });
});

// Get Contact Us submissions (single by id or paginated list)
exports.getContactUs = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, q } = req.query;

  if (id) {
    // Fetch a single submission by its primary key (ID)
    const contact = await ContactUs.findByPk(id);
    if (!contact) {
      return next(new ErrorHandler("Contact submission not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: contact,
    });
  }
  if (q) {
    const contactus = await ContactUs.findAll({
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
      data: contactus,
    });
  }
  

  // Paginated list of contact submissions
  const offset = (page - 1) * limit;
  const { count, rows: contacts } = await ContactUs.findAndCountAll({
    limit: parseInt(limit),
    offset: parseInt(offset),
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  res.status(200).json({
    success: true,
    data: contacts,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Update a Contact Us submission (expects id in query parameter)
exports.updateContactUs = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { firstName, lastName, email, phoneNumber, message } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const contact = await ContactUs.findByPk(id);
  if (!contact) {
    return next(new ErrorHandler("Contact submission not found", 404));
  }

  await contact.update({
    firstName,
    lastName,
    email,
    phoneNumber,
    message,
  });

  res.status(200).json({
    success: true,
    message: "Contact Us submission updated successfully",
    data: contact,
  });
});

// Delete a Contact Us submission (expects id in query parameter)
exports.deleteContactUs = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const contact = await ContactUs.findByPk(id);
  if (!contact) {
    return next(new ErrorHandler("Contact submission not found", 404));
  }

  await contact.destroy();

  res.status(200).json({
    success: true,
    message: "Contact Us submission deleted successfully",
  });
});

const sendAdminEmail = async (email, contactData) => {
  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];
  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  // Improved HTML email template for admin with a professional design
  const emailContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>New Contact Us Submission</title>
      <style>
        body {
          background-color: #f4f4f7;
          font-family: 'Arial', sans-serif;
          margin: 0;
          padding: 20px;
        }
        .email-container {
          max-width: 600px;
          margin: auto;
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .header {
          background-color: #4a90e2;
          padding: 20px;
          text-align: center;
          color: #ffffff;
        }
        .content {
          padding: 30px;
          color: #555555;
        }
        .content h2 {
          color: #333333;
          margin-bottom: 20px;
        }
        .content p {
          line-height: 1.6;
          margin: 10px 0;
        }
        .label {
          font-weight: bold;
          color: #333333;
        }
        .button-container {
          text-align: center;
          margin-top: 30px;
        }
        .button {
          background-color: #28a745;
          color: #ffffff;
          padding: 12px 25px;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
        }
        @media only screen and (max-width: 600px) {
          .content, .header {
            padding: 15px;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <div class="header">
          <h1>New Submission Received</h1>
        </div>
        <div class="content">
          <h2>Contact Details</h2>
          <p><span class="label">First Name:</span> ${contactData.firstName}</p>
          <p><span class="label">Last Name:</span> ${
            contactData.lastName || "N/A"
          }</p>
          <p><span class="label">Email:</span> ${contactData.email}</p>
          <p><span class="label">Phone Number:</span> ${
            contactData.phoneNumber || "N/A"
          }</p>
          <p><span class="label">Message:</span><br>${contactData.message}</p>
          <div class="button-container">
            <a href="${
              contactData.admin_panel_url
            }" class="button">View in Admin Panel</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  const emailData = {
    sender,
    to: receivers,
    subject: "New Contact Us Submission Received",
    htmlContent: emailContent,
  };

  try {
    await tranEmailApi.sendTransacEmail(emailData);
  } catch (error) {
    console.error("Error sending admin email:", error);
    throw new ErrorHandler(
      "Failed to send contact us email to admin, please try again later",
      500
    );
  }
};

// Function to send a thank-you email to the user
const sendUserThankYouEmail = async (email, contactData) => {
  const client = SibApiV3Sdk.ApiClient.instance;
  const apiKey = client.authentications["api-key"];
  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const tranEmailApi = new SibApiV3Sdk.TransactionalEmailsApi();

  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const receivers = [{ email }];

  // Email template including thank-you message on top and then the contact details
  const emailContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Thank You for Contacting Us</title>
      <style>
        body {
          background-color: #f4f4f7;
          font-family: 'Arial', sans-serif;
          margin: 0;
          padding: 20px;
        }
        .email-container {
          max-width: 600px;
          margin: auto;
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .header {
          background-color: #28a745;
          padding: 30px;
          text-align: center;
          color: #ffffff;
        }
        .header h1 {
          margin: 0;
          font-size: 26px;
        }
        .content {
          padding: 30px;
          color: #555555;
        }
        .content h2 {
          color: #333333;
          margin-bottom: 20px;
        }
        .content p {
          line-height: 1.6;
          margin: 10px 0;
        }
        .label {
          font-weight: bold;
          color: #333333;
        }
        .button-container {
          text-align: center;
          margin-top: 20px;
        }
        .button {
          background-color: #007bff;
          color: #ffffff;
          padding: 12px 20px;
          text-decoration: none;
          border-radius: 5px;
          font-weight: bold;
        }
        @media only screen and (max-width: 600px) {
          .content, .header {
            padding: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="email-container">
        <!-- Thank You Header -->
        <div class="header">
          <h1>Thank You, ${contactData.firstName}!</h1>
        </div>
        <!-- Content Section with Contact Details -->
        <div class="content">
          <h2>Your Contact Details</h2>
          <p><span class="label">First Name:</span> ${contactData.firstName}</p>
          <p><span class="label">Last Name:</span> ${
            contactData.lastName || "N/A"
          }</p>
          <p><span class="label">Email:</span> ${contactData.email}</p>
          <p><span class="label">Phone Number:</span> ${
            contactData.phoneNumber || "N/A"
          }</p>
          <p><span class="label">Message:</span><br>${contactData.message}</p>
          <div class="button-container">
            <a href="${
              contactData.admin_panel_url
            }" class="button" style="display:none;">View in Admin Panel</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  const emailData = {
    sender,
    to: receivers,
    subject: "Thank You for Contacting Us",
    htmlContent: emailContent,
  };

  try {
    await tranEmailApi.sendTransacEmail(emailData);
  } catch (error) {
    console.error("Error sending thank you email to user:", error);
    throw new ErrorHandler(
      "Failed to send thank you email to user, please try again later",
      500
    );
  }
};
