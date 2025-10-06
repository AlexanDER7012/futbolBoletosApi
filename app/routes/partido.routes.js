module.exports = app => {
    const partido    = require("../controllers/partido.controller.js");
    var router = require("express").Router();

    router.post("/create/", partido.create);

    router.get("/", partido.findAll);
    
    router.get("/:id", partido.findOne);

    router.put("/update/:id", partido.update);

    router.delete("/delete/:id", partido.delete);

    app.use("/api/partido", router);
};