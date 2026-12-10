const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./models/index');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const destinationRoutes = require('./routes/destinationRoutes');
const typeOfHolidayRoutes = require('./routes/typeOfHolidayRoutes');
const hotelsRoutes = require('./routes/hotelRoutes');
const immersiveAddonRoutes = require('./routes/immersiveAddonRoutes');
const itineraryRoutes = require('./routes/itineraryRoutes');
const countryRoutes = require('./routes/countryRoutes');
const customItineraryRoutes = require('./routes/customizeItineraryRoutes');
const requestItineraryRoutes = require('./routes/requestItineraryRoutes');
const contactUsRoutes = require('./routes/contactUsRoutes');
const agentDocumentRoutes = require('./routes/agentDocumentsRoutes');
const agentGalleryRoutes = require('./routes/agentGalleryRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const authorRoutes = require('./routes/authorRoutes');
const postRoutes = require("./routes/postRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const tagRoutes = require("./routes/tagRoutes");
const errorMiddleware = require('./middleware/errorMiddleware');
const travelByInterestRoutes = require("./routes/travelByInterestRoutes");
const seasonRoutes=require('./routes/seasonRoutes')
const contactRoutes = require('./routes/contactRoutes');
const newsletterRoutes = require('./routes/newsletterRoutes');

dotenv.config();

const app = express();

// Middleware
// Static image routes
// Static image routes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(
  '/images/uploads',
  express.static(path.join(__dirname, 'uploads'))
);

// ADD THIS: editor ki images public/images/uploads mein save hoti hain
app.use('/images', express.static(path.join(__dirname, 'public', 'images')));

app.use(cors({}));
app.use(express.json());

// Routes
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/tags", tagRoutes);
app.use("/api/v1/destinations", destinationRoutes);
app.use("/api/v1/posts", postRoutes);
app.use("/api/v1/authors", authorRoutes);
app.use("/api/v1/typeOfHoliday", typeOfHolidayRoutes);
app.use("/api/v1/hotels", hotelsRoutes);
app.use("/api/v1/travelByInterests", travelByInterestRoutes);
app.use("/api/v1/addons", immersiveAddonRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/itinerary", itineraryRoutes);
app.use("/api/v1/seasons", seasonRoutes);
app.use("/api/v1/countries", countryRoutes);
app.use("/api/v1/customItinerary", customItineraryRoutes);
app.use("/api/v1/requestItinerary", requestItineraryRoutes);
app.use("/api/v1/contactUs", contactUsRoutes);
app.use("/api/v1/agentDocument", agentDocumentRoutes);
app.use("/api/v1/agentGallery", agentGalleryRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/newsletter', newsletterRoutes);
// Media
app.use("/api/v1/media", mediaRoutes);

// Error Middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5991;

(async () => {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    await db.sequelize.sync({ alter: true });
    console.log('✅ Database synchronized successfully.');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('❌ Error connecting to the database:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
})();