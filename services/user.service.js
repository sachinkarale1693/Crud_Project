import bcrypt from "bcrypt";
import { sql } from "../db.js";
import sqlconfig from "../db.js";

class UserService {
  async register(data) {
    const { name, email, password, role } = data;
    const hash = await bcrypt.hash(password, 10);
    const pool = await sql.connect(sqlconfig);

    await pool.request()
      .input("name", sql.VarChar, name)
      .input("email", sql.VarChar, email)
      .input("password", sql.VarChar, hash)
      .input("role", sql.VarChar, role || "User")
      .execute("sp_RegisterUser");
  }

  async login(email) {
    const pool = await sql.connect(sqlconfig);
    const result = await pool.request()
      .input("email", sql.VarChar, email)
      .execute("sp_LoginUser");

    return result.recordset[0];
  }
}

export default new UserService();
