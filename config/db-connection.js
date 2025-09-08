const { Sequelize } = require("sequelize");

if (!process.env.NODE_ENV) {
  console.log("NODE_ENV is not defined.");
  process.exit(128);
}

const config = require("./config.js")[process.env.NODE_ENV];

// Default connection: public schema
const baseSequelize = new Sequelize({
  ...config,
  define: {
    ...config.define,
    schema: "public",
  },
});

const tenantConnections = {};
let sequelize = baseSequelize; // default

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

// Middleware to pick correct connection based on request
async function createConnectionBasedOnSchema(req, res, next) {
  const schema =
    req.headers["x-schema-name"] ||
    req.body?.schema_name ||
    req.query?.schema ||
    "public";

  sequelize = schema === "public" ? baseSequelize : getSequelizeForSchema(schema);

  try {
    await sequelize.authenticate();
    console.log(`✅ Connected successfully to schema: ${schema}`);
    next();
  } catch (error) {
    console.error(`❌ Unable to connect to schema ${schema}:`, error);
    res.status(500).json({ error: "Database connection failed" });
  }
}

// Standalone checkConnection (if you want to test manually)
const checkConnection = async (schema = "public") => {
  const connection = schema === "public" ? baseSequelize : getSequelizeForSchema(schema);
  try {
    await connection.authenticate();
    console.log(`✅ Connection successful for schema: ${schema}`);
    return true;
  } catch (error) {
    console.error(`❌ Unable to connect to schema ${schema}:`, error);
    return false;
  }
};

module.exports = {
  baseSequelize,
  sequelize, // always points to last used schema
  getSequelizeForSchema,
  checkConnection,
  createConnectionBasedOnSchema,
};
