const googleSignInController = require('../../../controllers/v1/auth');
const passport = require('../../../utils/google-passport');
const router = require('express').Router();

router.route('/google').get(
  passport.authenticate('google-web', {
    scope: ['email', 'profile'],
    failureRedirect: '/v1/auth/token/google/failure',
    session: false,
    prompt: 'select_account',
  }),
  (req, _res, next) => {
    req.source = 'web';
    next();
  },
  googleSignInController.googleSignIn
);

router.route('/google/failure').get((req, res) => {
  return res.redirect(`${process.env.WEB_URL}/auth/token?status=failure`);
});

module.exports = router;
