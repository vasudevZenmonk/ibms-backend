const { MethodNotAllowedError } = require("../middleware/error");

const router = require("express").Router();

router.use((req, res, next) => {
    const hasHandler = router.stack.find(layer => layer.route && layer.route.path === req.path);
    if (hasHandler && !hasHandler.route.methods[req.method.toLowerCase()]) {
        next(new MethodNotAllowedError({ method: req.method, path: req.path }));
    } else {
        next();
    }
})

module.exports = router;