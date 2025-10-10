module.exports = app => {
    const usuario    = require("../controllers/usuario.controller.js");
    var router = require("express").Router();

    router.post("/create/", usuario.create);

    router.get("/", usuario.findAll);
    
    router.get("/:id", usuario.findOne);

    router.get("/nombre/:nombre_usuario", usuario.findByNombreUsuario);

    router.put("/update/:id", usuario.update);

    router.delete("/delete/:id", usuario.delete);

    app.use("/api/usuario", router);
};