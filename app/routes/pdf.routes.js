module.exports = app => {
    const pdf = require("../controllers/pdf.controller.js");
    var router = require("express").Router();

    router.get("/descargar/:nombreArchivo", pdf.descargarPdf);

    app.use("/api/pdf", router);
};
