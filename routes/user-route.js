const { organizationControllers, userControllers } = require("../controllers");

const router = require("express").Router();



router
  .route("/")
  .post(userControllers.createUser);


  module.exports = router;
