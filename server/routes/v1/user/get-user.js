const express = require('express');

const router = new express.Router();

const userController = require('../../../controllers/v1/user');

router.route('/').get(userController.getUser);

module.exports = router;
