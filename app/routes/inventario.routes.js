module.exports = app => {
    const inventar    = require("../controllers/inventario.controller.js");
    var router = require("express").Router();

    router.post("/create/", inventar.create);

    router.get("/", inventar.findAll);
    
    router.get("/:id", inventar.findOne);

    router.put("/update/:id", inventar.update);

    router.delete("/delete/:id", inventar.delete);

    app.use("/api/inventario", router);
};