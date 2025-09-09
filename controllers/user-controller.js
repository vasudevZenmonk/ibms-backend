const { HTTP_STATUS_CODE } = require("../lib/constants");
const { userService } = require("../services");

exports.createUser = async (req, res, next) => {
    try {
        await userService.cretaeUserService(req);
        res.status(HTTP_STATUS_CODE.ENUM.CREATED).json({ message: "User created successfully." });
    } catch (error) {
        next(error);
    }
}

exports.listUserOrganizations = async (req, res, next) => {
  try {
    await userService.listUserOrganizations(req);
    res.status(HTTP_STATUS_CODE.ENUM.OK).json({ message: "Organization listed successfully." });
  } catch (err) {
    next(err);
  }
};
