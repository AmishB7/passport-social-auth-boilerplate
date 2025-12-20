const http = require('http-status');
const userServices = require('../../../services/v1/user');

/**
 * Get user controller
 * @module controllers/v1/user/get-user
 * @param {Express.Request} req - Express request object
 * @param {Express.Response} res - Express response object
 * @param {Function} next - Express next function
 * @returns {undefined}
 */
module.exports = async (req, res, next) => {
  try {
    // Get user by ID
    const user = await userServices.getUser(req.decoded.id);

    // Return success response with the user data
    return res.status(http.status.OK).json({
      message: 'success',
      data: user,
    });
  } catch (err) {
    // Pass any errors to the next middleware
    next(err);
  }
};
