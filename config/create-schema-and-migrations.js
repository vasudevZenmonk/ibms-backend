const { Umzug, SequelizeStorage } = require("umzug");
const { baseSequelize, getSequelizeForSchema } = require("./db-connection");
const { DataTypes, Sequelize } = require("sequelize");

exports.createSchemaAndRunMigrations =async (schema) => {

    await baseSequelize.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);

    const sequelize = await getSequelizeForSchema(schema);

const migrator = new Umzug({
  migrations: {
    glob: 'migrations/tenants/*.js',
    resolve: ({name, path, context}) => {
      const migration = require(path)
      return {
        name,
        up: async () => migration.up(context, Sequelize),
        down: async () => migration.down(context, Sequelize),
      }
    },
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({sequelize}),
  logger: console,
})

  await migrator.up();


}