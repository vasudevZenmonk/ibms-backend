const db = require("../models");
const { BaseRepository } = require("./base-repository");

class UserRepository extends BaseRepository {
    constructor(payload) {
        super(payload);
    }
}

module.exports = {
    userRepository: new UserRepository({
        sequelize: db.sequelize,
        model: db.tenants.user,
    }),
};