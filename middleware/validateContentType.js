function validateContentType(req, res, next) {

    if (req.method === "POST" || req.method === "PUT") {

        const contentType = req.headers["content-type"];

        if (!contentType || !contentType.includes("application/json")) {
            return res.status(400).json({
                error: "Invalid Content-Type",
                message: "POST and PUT requests must use Content-Type: application/json"
            });
        }
    }

    next();
}

module.exports = validateContentType;