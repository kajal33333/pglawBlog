const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT,
    logging: false,
    timezone: "+05:30", dialectOptions: {
      // useUTC: false, //for reading from database
      dateStrings: true,
      typeCast: true,
      timezone: "+05:30",
      connectTimeout: 10000 // 10 seconds in milliseconds
    }, 
    pool: {
      max:parseInt(process.env.POOL_MAX, 10),
      min: parseInt(process.env.POOL_MIN, 10),
      acquire: parseInt(process.env.POOL_ACQUIRE, 10),
      idle:parseInt(process.env.POOL_IDLE, 10)
    }
  }
);

module.exports = sequelize;