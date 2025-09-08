const { Umzug, SequelizeStorage } = require("umzug");
const {
  baseSequelize,
  getSequelizeForSchema,
} = require("../config/db-connection");
const { DataTypes, Sequelize } = require("sequelize");

exports.createSchemaAndRunMigrations = async (schema) => {
  await baseSequelize.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);

  const sequelize = await getSequelizeForSchema(schema);
  console.log("sequelize: ", sequelize);

  const migrator = new Umzug({
    migrations: {
      glob: "migrations/tenants/*.js",
      resolve: ({ name, path }) => {
        const migration = require(path);
        return {
          name,
          up: async ({ context }) => migration.up(context, Sequelize), // ✅ forward correctly
          down: async ({ context }) => migration.down(context, Sequelize),
        };
      },
    },
    context: sequelize.getQueryInterface(), // this is passed as "context"
    storage: new SequelizeStorage({ sequelize }),
    logger: console,
  });

  await migrator.up();
};
