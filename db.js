import sql from "mssql";

const sqlconfig = {
  user: "sa",
  password: "password",
  database: "TestDB",
  server: "localhost",
  options: { trustServerCertificate: true }
};

export default sqlconfig;
export { sql };
