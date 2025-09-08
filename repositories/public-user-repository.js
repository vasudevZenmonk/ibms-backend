const db = require("../models");
const { BaseRepository } = require("./base-repository");

class PublicUserRepository extends BaseRepository {
    constructor(payload) {
        super(payload);
    }
}

module.exports = {
    publicUserRepository: new PublicUserRepository({
        sequelize: db.sequelize,
        model: db.public.user,
    }),
};