const { Sequelize } = require("sequelize");

if (!process.env.NODE_ENV) {
  console.log("NODE_ENV is not defined.");
  process.exit(128);
}

const config = require("./config.js")[process.env.NODE_ENV];

const baseSequelize = new Sequelize({
  ...config,
  define: {
    ...config.define,
    schema: "public",
  },
});

const tenantConnections = {};

function getSequelizeForSchema(schema) {
  if (!tenantConnections[schema]) {
    tenantConnections[schema] = new Sequelize({
      ...config,
      define: {
        ...config.define,
        schema,
      },
    });
  }
  return tenantConnections[schema];
}

const checkConnection = async (schema = "public") => {
  try {
    const sequelize = schema === "public" ? baseSequelize : getSequelizeForSchema(schema);
    await sequelize.authenticate();
    console.log(`Connection has been established successfully for schema: ${schema}`);
    return true;
  } catch (error) {
    console.error(`Unable to connect to schema ${schema}:`, error);
  }
};

module.exports = {
  baseSequelize,
  getSequelizeForSchema,
  checkConnection,
};
