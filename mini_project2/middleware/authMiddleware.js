const jwt = require("jsonwebtoken");
const User = require("../models/Users.js");

const protect = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        // Check whether token exists
        if (
            !authorization ||
            !authorization.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }

        // Extract token
        const token = authorization.split(" ")[1];

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        // Find authenticated user
        req.user = await User.findById(decoded.id)
            .select("-password");

        if (!req.user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Not authorized, invalid or expired token"
        });
    }
};

module.exports = protect;