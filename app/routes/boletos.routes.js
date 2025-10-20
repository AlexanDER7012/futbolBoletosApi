module.exports = app => {
    const boletos = require("../controllers/boletos.controller.js");
    var router = require("express").Router();

    router.get("/mostrar", boletos.mostrarBoleto);

    app.use("/api/boletos", router);
};
