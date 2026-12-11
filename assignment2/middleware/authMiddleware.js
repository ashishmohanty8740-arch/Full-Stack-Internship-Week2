const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        // Check if token exists
        if (!authorization ||
            !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized, no token"
            });
        }

        // Extract JWT token
        const token = authorization.split(" ")[1];

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        // Find user without password
        req.user = await User.findById(decoded.id)
            .select("-password");

        // Check if user exists
        if (!req.user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        // Continue to protected route
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Not authorized, invalid or expired token"
        });
    }
};

module.exports = protect;