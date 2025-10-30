import type { Request, Response } from "express";
// import {  } from "@models/userModel.ts";
import { validateEmail } from "../utils/validateEmail.ts";

interface userType {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: number;
}

export const createDummy = (
  req: Request<userType>,
  res: Response<userType[]>
): void => {
  // res.send("Hello Working fine");
};

// export const getUsers = (req: Request, res: Response): void => {
//   const users = IUser.getAll();
//   res.json(users);
// };

// export const createUser = (req: Request, res: Response): void => {
//   const { name, email } = req.body;

//   if (!validateEmail(email)) {
//     res.status(400).json({ error: "Invalid email" });
//     return;
//   }

//   const newUser = IUser.create({ name, email });
//   res.status(201).json(newUser);
// };
