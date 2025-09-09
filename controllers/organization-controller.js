const { HTTP_STATUS_CODE } = require("../lib/constants");
const { organizationService } = require("../services");

exports.createOrganization = async (req, res, next) => {
  try {
    await organizationService.CreateOrganizationService(req.body);
    res.status(HTTP_STATUS_CODE.ENUM.CREATED).json({ message: "Organization created successfully." });
  } catch (err) {
    next(err);
  }
};

exports.listOrganization = async (req, res, next) => {
  try {
    await organizationService.listOrganizationOfUserService(req.params);
    res.status(HTTP_STATUS_CODE.ENUM.OK).json({ message: "Organization listed successfully." });
  } catch (err) {
    next(err);
  }
};