const path = require("path");
const fs = require("fs");

exports.descargarPdf = (req, res) => {
  const nombreArchivo = req.params.nombreArchivo;
  const pdfPath = path.resolve("boletos_pdfs", nombreArchivo);

  fs.access(pdfPath, fs.constants.F_OK, (err) => {
    if (err) {
      res.status(404).send({ message:"PDF no encontrado"});
    } else {
      res.sendFile(pdfPath);
    }
  });
};
