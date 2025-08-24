import userModel from "../models/user.js";
import { stringToHash, varifyHash } from "bcrypt-inzi";

export const signup = async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
        res.status(400).send({
            message: `Required fields missing. Request example: 
            {
                "firstName": "John",
                "lastName": "Doe",
                "email": "abc@abc.com", 
                "password": "12345"
            }`,
        });
        return;
    }

    try {
        const existingUser = await userModel.findOne({ email: email.toLowerCase() });

        if (existingUser) {
            res.status(400).send({ message: "User already exists. Please use a different email." });
        } else {
            const hashedPassword = await stringToHash(password);
            await userModel.create({
                firstName,
                lastName,
                email: email.toLowerCase(),
                password: hashedPassword,
            });

            res.status(201).send({ message: "User created successfully." });
        }
    } catch (err) {
        console.error("Error in signup:", err);
        res.status(500).send({ message: "Internal server error." });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find({});
        res.status(200).send(users);
    } catch (err) {
        res.status(500).send({ message: "Error fetching users." });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400).send({
            message: `Required fields missing. Request example:
            {
                "email": "abc@abc.com",
                "password": "12345"
            }`,
        });
        return;
    }

    try {
        const user = await userModel.findOne({ email: email.toLowerCase() });

        if (!user) {
            res.status(404).send({ message: "User not found." });
            return;
        }

        const isPasswordValid = await varifyHash(password, user.password);

        if (isPasswordValid) {
            res.status(200).send({
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                message: "Login successful.",
                token: "some_unique_token", // Replace with real token generation logic
            });
        } else {
            res.status(401).send({ message: "Incorrect password." });
        }
    } catch (err) {
        console.error("Error in login:", err);
        res.status(500).send({ message: "Internal server error." });
    }
};
