const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token = req.headers.authorization || req.headers.Authorization;

    if (token && token.startsWith('Bearer')) {
        try {
            token = token.split(' ')[1];

            // Token verify panrom
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Safety Check: userId illa na id-ah edukrom
            req.userId = decoded.userId || decoded.id; 
            
            // System-la check panna console log poduvom
            console.log("Decoded Token Data:", decoded);
            console.log("Extracted User ID:", req.userId);

            next();
        } catch (error) {
            return res.status(401).json({ message: "Not authorized, token failed pa!", error: error.message });
        }
    } else {
        return res.status(401).json({ message: "No token, authorization denied!" });
    }
};

module.exports = { protect };