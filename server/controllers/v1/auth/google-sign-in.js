const jwt = require('jsonwebtoken');

/**
 * Google sign-in controller
 * @module controllers/v1/auth/google-sign-in
 * @param {Express.Request} req - Express request object
 * @param {Express.Response} res - Express response object
 * @param {Function} next - Express next function
 * @returns {undefined}
 */
module.exports = async (req, res, next) => {
  try {
    /**
     * Redirect URL for the frontend
     * @type {string}
     */
    const redirectUrl = `${process.env.WEB_URL}/auth/token`;

    /**
     * Check if user is available
     */
    if (!req.user) {
      return res.redirect(`${redirectUrl}?status=failure`);
    }

    /**
     * Generate JWT token
     * @type {string}
     */
    const user = req.user;
    const accessToken = jwt.sign(user, process.env.SECRET, { expiresIn: '2d' });

    /**
     * Redirect to the frontend with the JWT token
     */
    return res.redirect(`${redirectUrl}?status=success&token=${accessToken}`);
  } catch (err) {
    /**
     * Pass any errors to the next middleware
     */
    next(err);
  }
};
