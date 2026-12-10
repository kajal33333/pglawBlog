
const db = require("../models/index");
const User = db.User;

const { Op } = require("sequelize");

const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SibApiV3Sdk = require("sib-api-v3-sdk");

// =====================================================
// REGISTER / CREATE AUTHOR
// =====================================================

exports.registerUser = asyncHandler(async (req, res, next) => {
  const {
    username,
    first_name,
    last_name,
    email,
    website,
    password,
    role,
    bio,
  } = req.body;

  // Validate required fields
  if (
    !username?.trim() ||
    !first_name?.trim() ||
    !last_name?.trim() ||
    !email?.trim() ||
    !password
  ) {
    return next(
      new ErrorHandler(
        "Username, first name, last name, email and password are required",
        400
      )
    );
  }

  if (password.length < 6) {
    return next(
      new ErrorHandler("Password must contain at least 6 characters", 400)
    );
  }

  const normalizedUsername = username.trim();
  const normalizedEmail = email.trim().toLowerCase();

  // Check duplicate email or username
  const existingUser = await User.findOne({
    where: {
      [Op.or]: [
        { email: normalizedEmail },
        { username: normalizedUsername },
      ],
    },
    paranoid: false,
  });

  if (existingUser) {
    if (existingUser.email?.toLowerCase() === normalizedEmail) {
      return next(new ErrorHandler("Email already exists", 409));
    }

    if (existingUser.username === normalizedUsername) {
      return next(new ErrorHandler("Username already exists", 409));
    }
  }

  // Validate role
  const allowedRoles = ["Admin", "Author", "Editor"];
  const userRole = role || "Author";

  if (!allowedRoles.includes(userRole)) {
    return next(new ErrorHandler("Invalid role selected", 400));
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Get uploaded image from Multer
  const profilePic = req.file
    ? `/uploads/profiles/${req.file.filename}`
    : null;

  // Create user
  const user = await User.create({
    username: normalizedUsername,
    first_name: first_name.trim(),
    last_name: last_name.trim(),
    email: normalizedEmail,
    website: website?.trim() || null,
    password: hashedPassword,
    role: userRole,
    bio: bio?.trim() || null,
    profilePic,
  });

  return res.status(201).json({
    success: true,
    message: "Author created successfully",
    user: {
      id: user.id,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      website: user.website,
      role: user.role,
      bio: user.bio,
      profilePic: user.profilePic,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  });
});

// =====================================================
// LOGIN
// =====================================================

exports.loginUser = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(
      new ErrorHandler("Please provide email and password", 400)
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    where: { email: normalizedEmail },
  });

  if (!user) {
    return next(
      new ErrorHandler("Invalid email or password", 401)
    );
  }

  const isPasswordMatched = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    return next(
      new ErrorHandler("Invalid email or password", 401)
    );
  }

  if (!process.env.JWT_SECRET) {
    return next(
      new ErrorHandler("JWT_SECRET is not configured", 500)
    );
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );

  return res.status(200).json({
    success: true,
    message: "Logged in successfully",
    token,
    user: {
      id: user.id,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      website: user.website,
      role: user.role,
      bio: user.bio,
      profilePic: user.profilePic,
    },
  });
});

// =====================================================
// GET ALL USERS / GET USER BY ID / SEARCH / PAGINATION
// =====================================================

exports.getAllUsers = asyncHandler(async (req, res, next) => {
  const {
    id,
    page = 1,
    limit = 10,
    q = "",
  } = req.query;

  // Get single user
  if (id) {
    const user = await User.findByPk(id, {
      attributes: {
        exclude: ["password", "otp", "otpExpires"],
      },
    });

    if (!user) {
      return next(new ErrorHandler("Author not found", 404));
    }

    return res.status(200).json({
      success: true,
      user,
    });
  }

  // Validate pagination
  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const pageSize = Math.min(
    Math.max(parseInt(limit, 10) || 10, 1),
    100
  );

  const offset = (pageNumber - 1) * pageSize;
  const search = q.trim();

  // Search username, name, email and role
  const where = {};

  if (search) {
    where[Op.or] = [
      { username: { [Op.like]: `%${search}%` } },
      { first_name: { [Op.like]: `%${search}%` } },
      { last_name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { role: { [Op.like]: `%${search}%` } },
    ];
  }

  const { count, rows } = await User.findAndCountAll({
    where,
    attributes: {
      exclude: ["password", "otp", "otpExpires"],
    },
    limit: pageSize,
    offset,
    order: [["createdAt", "DESC"]],
  });

  return res.status(200).json({
    success: true,
    totalUsers: count,
    currentPage: pageNumber,
    totalPages: Math.ceil(count / pageSize),
    users: rows,
  });
});

// =====================================================
// EDIT USER / AUTHOR
// =====================================================

exports.editUser = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(new ErrorHandler("User ID is required", 400));
  }

  const user = await User.findByPk(id);

  if (!user) {
    return next(new ErrorHandler("Author not found", 404));
  }

  const {
    username,
    first_name,
    last_name,
    email,
    website,
    password,
    role,
    bio,
  } = req.body;

  const updateData = {};

  // Only update supplied fields
  if (username !== undefined) {
    if (!username.trim()) {
      return next(new ErrorHandler("Username is required", 400));
    }

    updateData.username = username.trim();
  }

  if (first_name !== undefined) {
    if (!first_name.trim()) {
      return next(new ErrorHandler("First name is required", 400));
    }

    updateData.first_name = first_name.trim();
  }

  if (last_name !== undefined) {
    if (!last_name.trim()) {
      return next(new ErrorHandler("Last name is required", 400));
    }

    updateData.last_name = last_name.trim();
  }

  if (email !== undefined) {
    if (!email.trim()) {
      return next(new ErrorHandler("Email is required", 400));
    }

    updateData.email = email.trim().toLowerCase();
  }

  if (website !== undefined) {
    updateData.website = website.trim() || null;
  }

  if (bio !== undefined) {
    updateData.bio = bio.trim() || null;
  }

  // Validate role
  if (role !== undefined) {
    const allowedRoles = ["Admin", "Author", "Editor"];

    if (!allowedRoles.includes(role)) {
      return next(new ErrorHandler("Invalid role selected", 400));
    }

    updateData.role = role;
  }

  // Check duplicate email
  if (
    updateData.email &&
    updateData.email !== user.email?.toLowerCase()
  ) {
    const existingEmail = await User.findOne({
      where: {
        email: updateData.email,
        id: { [Op.ne]: user.id },
      },
      paranoid: false,
    });

    if (existingEmail) {
      return next(new ErrorHandler("Email already exists", 409));
    }
  }

  // Check duplicate username
  if (
    updateData.username &&
    updateData.username !== user.username
  ) {
    const existingUsername = await User.findOne({
      where: {
        username: updateData.username,
        id: { [Op.ne]: user.id },
      },
      paranoid: false,
    });

    if (existingUsername) {
      return next(new ErrorHandler("Username already exists", 409));
    }
  }

  // Update password only when supplied
  if (password && password.trim()) {
    if (password.length < 6) {
      return next(
        new ErrorHandler(
          "Password must contain at least 6 characters",
          400
        )
      );
    }

    updateData.password = await bcrypt.hash(password, 10);
  }

  // Replace image only when a new file is uploaded
  if (req.file) {
    updateData.profilePic = `/uploads/profiles/${req.file.filename}`;
  }

  await user.update(updateData);

  const updatedUser = await User.findByPk(id, {
    attributes: {
      exclude: ["password", "otp", "otpExpires"],
    },
  });

  return res.status(200).json({
    success: true,
    message: "Author updated successfully",
    user: updatedUser,
  });
});

// =====================================================
// DELETE USER / AUTHOR
// =====================================================

exports.deleteUser = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(new ErrorHandler("User ID is required", 400));
  }

  const user = await User.findByPk(id);

  if (!user) {
    return next(new ErrorHandler("Author not found", 404));
  }

  await user.destroy();

  return res.status(200).json({
    success: true,
    message: "Author deleted successfully",
  });
});

// =====================================================
// SEND OTP EMAIL
// =====================================================

const sendOtpEmail = async (email, otp) => {
  const defaultClient = SibApiV3Sdk.ApiClient.instance;
  const apiKey = defaultClient.authentications["api-key"];

  apiKey.apiKey = process.env.SENDINBLUE_API_KEY;

  const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

  const sender = {
    email: process.env.SENDINBLUE_SENDER_EMAIL,
    name: process.env.SENDINBLUE_SENDER_NAME || "Admin",
  };

  const sendSmtpEmail = {
    sender,
    to: [{ email }],
    subject: "Your OTP for Password Reset",
    htmlContent: `
      <div style="font-family: Arial, sans-serif;">
        <h2>Password Reset</h2>
        <p>Your OTP code is:</p>
        <h1>${otp}</h1>
        <p>This OTP will expire in 15 minutes.</p>
      </div>
    `,
  };

  try {
    await apiInstance.sendTransacEmail(sendSmtpEmail);
  } catch (error) {
    console.error(
      "OTP email error:",
      error.response?.body || error.message
    );

    throw new ErrorHandler(
      "Failed to send OTP email. Please try again later.",
      500
    );
  }
};

// =====================================================
// FORGOT PASSWORD
// =====================================================

exports.forgotPassword = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  if (!email?.trim()) {
    return next(new ErrorHandler("Please provide an email", 400));
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    where: { email: normalizedEmail },
  });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  if (
    !process.env.SENDINBLUE_API_KEY ||
    !process.env.SENDINBLUE_SENDER_EMAIL
  ) {
    return next(
      new ErrorHandler("Email service is not configured", 500)
    );
  }

  const otp = String(
    Math.floor(100000 + Math.random() * 900000)
  );

  const otpExpires = new Date(Date.now() + 15 * 60 * 1000);

  await user.update({
    otp,
    otpExpires,
  });

  await sendOtpEmail(normalizedEmail, otp);

  return res.status(200).json({
    success: true,
    message: "OTP has been sent to your email",
  });
});

// =====================================================
// RESET PASSWORD
// =====================================================

exports.resetPassword = asyncHandler(async (req, res, next) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return next(
      new ErrorHandler(
        "Please provide email, OTP and new password",
        400
      )
    );
  }

  if (newPassword.length < 6) {
    return next(
      new ErrorHandler(
        "Password must contain at least 6 characters",
        400
      )
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    where: { email: normalizedEmail },
  });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  if (!user.otp || String(user.otp) !== String(otp)) {
    return next(new ErrorHandler("Invalid OTP", 400));
  }

  if (
    !user.otpExpires ||
    new Date(user.otpExpires).getTime() < Date.now()
  ) {
    return next(new ErrorHandler("OTP has expired", 400));
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await user.update({
    password: hashedPassword,
    otp: null,
    otpExpires: null,
  });

  return res.status(200).json({
    success: true,
    message: "Password has been reset successfully",
  });
});
