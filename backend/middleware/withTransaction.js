const { sequelize } = require("../models");

const withTransaction = (handler) => async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    // Pass req, res, transaction, and next to the controller.
    await handler(req, res, next);
    await transaction.commit();
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

module.exports = withTransaction;
