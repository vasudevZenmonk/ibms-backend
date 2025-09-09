const { setSchema } = require("../lib/schema");
const { organizationRepository } = require("../repositories/organization-repository");
const {
  publicUserRepository,
} = require("../repositories/public-user-repository");
const { userRepository } = require("../repositories/user-repository");

exports.cretaeUserService = async (payload) => {
  const { organization_uuid } = payload.body;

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
    name: payload.body.name, email: payload.body.email, password: payload.body.password,role: payload.body.role,
    organization_id: organization.id,
  });

  setSchema(payload.headers['schema-name']);

  // Insert user into tenant schema
  await userRepository.create(payload.body);
};
