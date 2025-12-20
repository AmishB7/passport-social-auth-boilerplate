const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { User, sequelize } = require('../models');

/**
 * Finds or creates a user in the database based on the Google profile.
 * @param {object} profile - The Google profile object containing the user's information.
 * @returns {Promise<object>} - A promise that resolves with the user object containing the user's information.
 */
const findOrCreateUser = async (profile) => {
  const tr = await sequelize.transaction();
  try {
    /**
     * Finds or creates a user in the database with the given Google ID.
     * If the user does not exist, it will be created with the given information.
     * @param {object} defaults - The default values to use when creating a new user.
     * @returns {Promise<object[]>} - A promise that resolves with an array containing the user and a boolean indicating whether the user was created.
     */
    const [user, created] = await User.findOrCreate({
      where: {
        email: profile?._json?.email,
      },
      defaults: {
        googleId: profile?._json?.sub,
        googleName: profile?._json?.name || '',
        name: profile?._json?.name || '',
        email: profile?._json?.email,
        pictureUrl: profile?._json?.picture,
      },
      transaction: tr,
    });

    await tr.commit();

    return {
      id: user.id,
      email: user.email,
      name: user.googleName,
    };
  } catch (err) {
    /**
     * Rolls back the transaction if there is an error.
     */
    await tr.rollback();
    throw err;
  }
};

passport.use(
  'google-web',
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/v1/auth/token/google`,
      passReqToCallback: true,
    },

    async function (request, accessToken, refreshToken, profile, done) {
      try {
        const user = await findOrCreateUser(profile);
        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

module.exports = passport;
