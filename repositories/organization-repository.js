const db = require("../models");
const { BaseRepository } = require("./base-repository");

class OrganizationRepository extends BaseRepository {
    constructor(payload) {
        super(payload);
    }
}

module.exports = {
    organizationRepository: new OrganizationRepository({
        sequelize: db.sequelize,
        model: db.public.organization,
    }),
};