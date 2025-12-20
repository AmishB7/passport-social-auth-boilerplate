const passport = require('passport');
const { User, sequelize } = require('../models');
const LineStrategy = require('passport-line').Strategy;

/**
 * Finds or creates a user in the database based on the Line profile.
 * @param {object} profile - The Line profile object containing the user's information.
 * @returns {Promise<object>} - A promise that resolves with the user object containing the user's information.
 */
const findOrCreateUser = async (profile) => {
  const tr = await sequelize.transaction();
  try {
    /**
     * Finds or creates a user in the database with the given Line ID.
     * If the user does not exist, it will be created with the given information.
     * @param {object} defaults - The default values to use when creating a new user.
     * @returns {Promise<object[]>} - A promise that resolves with an array containing the user and a boolean indicating whether the user was created.
     */
    const [user, created] = await User.findOrCreate({
      where: {
        lineId: profile?.id || profile?._json?.userId,
      },
      defaults: {
        lineId: profile?.id || profile?._json?.userId,
        lineName: profile?.displayName || '',
        name: profile?.displayName || '',
        pictureUrl: profile?.pictureUrl || '',
        email: profile._json?.email || null,
      },
      transaction: tr,
    });

    await tr.commit();

    return {
      id: user.id,
      name: user.lineName,
    };
  } catch (err) {
    await tr.rollback();
    throw err;
  }
};

passport.use(
  'line-web',
  new LineStrategy(
    {
      channelID: process.env.LINE_CHANNEL_ID,
      channelSecret: process.env.LINE_CHANNEL_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/v1/auth/token/line`,
      scope: ['profile', 'openid', 'email'],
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

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findByPk(id);
    if (!user || user.active === false) {
      return done(null, false);
    }
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
