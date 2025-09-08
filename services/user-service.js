const { organizationRepository } = require("../repositories/organization-repository");
const {
  publicUserRepository,
} = require("../repositories/public-user-repository");
const { userRepository } = require("../repositories/user-repository");

exports.cretaeUserService = async (payload) => {
  const { organization_uuid } = payload;

  // Resolve the organization ID using repository.findOne
  const organization = await organizationRepository.findOne(
    { uuid: organization_uuid }, // criteria
    [], // include
    true, // paranoid
    ["id"] // attributes
  );

  if (!organization) {
    throw new Error(`Organization with uuid ${organization_uuid} not found`);
  }

  // Insert user into public schema
  await publicUserRepository.create({
    name: payload.name, email: payload.email, password: payload.password,role: payload.role,
    organization_id: organization.id,
  });

  // Insert user into tenant schema
  await userRepository.create(payload);
};
