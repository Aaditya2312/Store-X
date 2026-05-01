import jwt from "jsonwebtoken";

export const generateUserToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET_USER, {
        expiresIn: "7d",
    });
};
