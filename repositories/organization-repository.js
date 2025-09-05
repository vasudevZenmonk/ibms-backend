const { BaseRepository } = require("./base-repository");

class OrganizationRepository extends BaseRepository {
    constructor(payload) {
        super(payload);
    }
}

module.exports = {
    organizationRepository: new OrganizationRepository({
        sequelize: sequelize,
        model: db.organization,
    }),
};