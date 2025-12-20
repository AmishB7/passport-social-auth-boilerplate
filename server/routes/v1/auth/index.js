const express = require('express');

const router = new express.Router();

const googleLoginRoute = require('./token-google');
const lineLoginRoute = require('./token-line');
const facebookLoginRoute = require('./token-facebook');

router.use('/token', googleLoginRoute);
router.use('/token', lineLoginRoute);
router.use('/token', facebookLoginRoute);

module.exports = router;

