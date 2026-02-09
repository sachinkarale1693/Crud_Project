import bcrypt from "bcrypt";
import userService from "../services/user.service.js";
import { generateToken } from "../utils/jwt.js";

class UserController {
  register = async (req, res) => {
    await userService.register(req.body);
    res.json({ message: "User Registered" });
  };

  login = async (req, res) => {
    const { email, password } = req.body;
    const user = await userService.login(email);

    if (!user) return res.status(400).json({ message: "Invalid Credentials" });

    const match = await bcrypt.compare(password, user.Password);
    if (!match) return res.status(400).json({ message: "Invalid Credentials" });

    const token = generateToken({ id: user.Id, role: user.Role });
    res.json({ token });
  };
}

export default new UserController();
