const userRoute = require('./get-user');

const express = require('express');

const router = new express.Router();

router.use('/', userRoute);

module.exports = router;
