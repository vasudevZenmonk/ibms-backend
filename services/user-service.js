const { setSchema } = require("../lib/schema");
const {
  organizationRepository,
} = require("../repositories/organization-repository");
const {
  publicUserRepository,
} = require("../repositories/public-user-repository");
const { userRepository } = require("../repositories/user-repository");

exports.cretaeUserService = async (payload) => {
  const { organization_uuid } = payload.body;

try{

 const organization = await organizationRepository.findOne(
    { uuid: organization_uuid }, // criteria
    [], // include
    true, // paranoid
    ["id"] // attributes
  );

  if (!organization) {
    throw new Error(`Organization with uuid ${organization_uuid} not found`);
  }

  const user = await publicUserRepository.create({
    name: payload.body.name,
    email: payload.body.email,
    password: payload.body.password,
    role: payload.body.role,
  });

  await user.addOrganization(organization.id);

  setSchema(payload.headers["schema-name"]);

  // Insert user into tenant schema
  await userRepository.create(payload.body);

}catch(error) {
  console.log(error);
}
};

exports.listUserOrganizations = async (payload) => {
  const { user_id } = payload.params;

  const organizations = await organizationRepository.findAll(
    {},
    [
      {
        model: db.public.user,
        where: { id: user_id },
        through: { attributes: [] } 
      }
    ]
  );

  return organizations;
};
