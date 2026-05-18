const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try {
        // Check for Authorization header
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Access Denied. No token provided." });
        }

        // Extract token
        const token = authHeader.split(' ')[1];

        // Verify token (Ensure JWT_SECRET matches your .env file)
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallbackSecretKey');
        
        // Attach user data to request object
        req.user = decoded;
        
        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error);
        return res.status(401).json({ message: "Invalid or expired token." });
    }
};

// Bilkul single direct export without curly braces
module.exports = authMiddleware;