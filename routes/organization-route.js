const { or } = require("sequelize");
const { organizationControllers } = require("../controllers");

const router = require("express").Router();



router
  .route("/")
  .post(organizationControllers.createOrganization);

router.route("/:user_id").get(organizationControllers.listOrganization)

  module.exports = router;
