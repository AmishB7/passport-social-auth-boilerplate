const socialSignInController = require('../../../controllers/v1/auth');
const passport = require('../../../utils/line-passport');
const router = require('express').Router();

// ** Route for signing in with Line
router.route('/line').get(
  passport.authenticate('line-web', {
    scope: ['profile', 'openid', 'email'],
    failureRedirect: '/v1/auth/token/line/failure',
    session: false,
    prompt: 'consent',
  }),
  (req, _res, next) => {
    req.source = 'web';
    next();
  },
  socialSignInController.lineSignIn
);

router.route('/line/failure').get((req, res) => {
  return res.redirect(`${process.env.WEB_URL}/auth/token?status=failure`);
});

module.exports = router;
