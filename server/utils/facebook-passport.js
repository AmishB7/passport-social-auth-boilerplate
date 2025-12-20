const passport = require('passport');
const { User, sequelize } = require('../models');
const FacebookStrategy = require('passport-facebook').Strategy;

/**
 * Finds or creates a user in the database based on the Facebook profile.
 * @param {object} profile - The Facebook profile object containing the user's information.
 * @returns {Promise<object>} - A promise that resolves with the user object containing the user's information.
 */
const findOrCreateUser = async (profile) => {
  /**
   * A transaction that is used to ensure that the user is created or updated
   * atomically.
   */
  const tr = await sequelize.transaction();

  try {
    /**
     * Finds or creates a user in the database with the given Facebook ID.
     * If the user does not exist, it will be created with the given information.
     * @param {object} defaults - The default values to use when creating a new user.
     * @returns {Promise<object[]>} - A promise that resolves with an array containing the user and a boolean indicating whether the user was created.
     */
    const [user, created] = await User.findOrCreate({
      where: { facebookId: profile.id },
      defaults: {
        facebookId: profile.id,
        facebookName: profile.displayName || '',
        name: profile.displayName || '',
        email: profile.emails?.[0]?.value || null,
        pictureUrl: profile.photos?.[0]?.value || '',
      },
      transaction: tr,
    });

    await tr.commit();

    return {
      id: user.id,
      name: user.facebookName,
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
  'facebook-web',
  new FacebookStrategy(
    {
      clientID: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/v1/auth/token/facebook`,
      profileFields: ['id', 'displayName', 'photos', 'email'],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUser(profile);
        done(null, user);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

module.exports = passport;
