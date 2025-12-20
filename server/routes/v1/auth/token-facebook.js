const socialSignInController = require('../../../controllers/v1/auth');
const passport = require('../../../utils/facebook-passport');
const router = require('express').Router();

router.route('/facebook').get(
  passport.authenticate('facebook-web', {
    scope: ['email', 'public_profile'],
    failureRedirect: '/v1/auth/token/facebook/failure',
    session: false,
  }),
  (req, _res, next) => {
    req.source = 'web';
    next();
  },
  socialSignInController.facebookSignIn
);

router.route('/facebook/failure').get((req, res) => {
  return res.redirect(`${process.env.WEB_URL}/auth/token?status=failure`);
});

module.exports = router;
