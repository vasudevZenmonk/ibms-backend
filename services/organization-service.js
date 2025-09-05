const { organizationRepository } = require("../repositories/organization-repository")

exports.CreateOrganizationService =async (payload) => {

   const organization = await organizationRepository.create(payload);
   const schemaName = organization.getOrganizationSchemaName();
   

} 