const { organizationControllers, userControllers } = require("../controllers");

const router = require("express").Router();

router.route("/").post(userControllers.createUser);
router.route("/:user_id/organizations").get(userControllers.listUserOrganizations);


module.exports = router;
