const { createSchemaAndRunMigrations } = require("../scripts/create-schema-and-migrations");
const { organizationRepository } = require("../repositories/organization-repository");
const db = require("../models");
const userModel = require("../models/public/user/user-model");

exports.CreateOrganizationService = async (payload) => {
  const organization = await organizationRepository.create(payload);
  const schemaName = organization.getOrganizationSchemaName();
console.log('✌️schemaName --->', schemaName);

  await createSchemaAndRunMigrations(schemaName);
};

exports.listOrganizationOfUserService = async (payload) => {
  const { user_id } = payload;
try{
  const organizations = await organizationRepository.findAll({
  include: [
    {
      model: this.model,
      where: { user_id }, // or user_id if that's your UUID column
      through: { attributes: [] }, // hides join table fields if not needed
    },
  ],
  });
  return organizations;
}
  catch (err) {
    console.error("❌ Failed to create public user:", {
      message: err.message,
      detail: err.parent?.detail,
      code: err.parent?.code,
      table: err.parent?.table,
      constraint: err.parent?.constraint,
    });
    throw err; // rethrow so controller still sees failure
  }

};
