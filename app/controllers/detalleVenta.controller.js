const db = require("../models");
const DetalleVenta = db.detalleVentas; 
const Venta = db.ventas;  
const Partido = db.partidos; 
const Localidad = db.localidades;
const Op = db.Sequelize.Op;
const pdfEmail = require("../services/detalleVenta.service");

exports.create = (req, res) => {
    if (!req.body.id_venta || !req.body.id_localidad) {
        console.log("Validación fallida: campos incompletos"); // <- Log 1
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

    const detalles = {
        id_venta: req.body.id_venta,
        id_localidad: req.body.id_localidad,
        id_partido: req.body.id_partido,
        cantidad: req.body.cantidad,
        precio_unitario: req.body.precio_unitario,
        descuento: req.body.descuento,
    }

    DetalleVenta.create(detalles)
    .then((nuevoDetalle) => {
        console.log("Detalle creado en DB:", nuevoDetalle.id_detalle); // <- Log 2

        return DetalleVenta.findByPk(nuevoDetalle.id_detalle, {
            include:[
                { model: db.ventas, as: "venta" },
                { model: db.partidos, as: "partido" },
                { model: db.localidades, as: "localidad" },
            ],
        })
        .then((detalleCompleto) => {
            if (!detalleCompleto) {
                console.error("Detalle no encontrado al hacer include"); // <- Log 3
                res.status(404).send({ message: "Detalle no encontrado" });
                return;
            }

            const partido = detalleCompleto.partido;
            const venta = detalleCompleto.venta;
            const localidad = detalleCompleto.localidad;

            console.log("Detalle completo cargado:", { // <- Log 4
                detalleId: detalleCompleto.id_detalle,
                ventaId: venta.id_venta,
                partidoId: partido.id_partido,
                localidadId: localidad.id_localidad
            });

            res.send({
                message: "Detalle creado correctamente. PDF y correo se procesan en segundo plano",
                data: nuevoDetalle,
            });

            // PDF + correo en background usando SendGrid
            console.log("Iniciando generación de PDF y envío de correo con SendGrid..."); // <- Log 5
            pdfEmail.createPdf(partido, detalleCompleto, venta, localidad)
            .then(pdfDatos => {
                console.log("PDF generado en path:", pdfDatos); // <- Log 6
                return pdfEmail.enviarCorreoSendGrid(venta, pdfDatos);
            })
            .then(info => {
                console.log("Correo enviado correctamente con SendGrid:", info); // <- Log 7
            })
            .catch(err => console.error("Error al generar PDF o enviar correo con SendGrid:", err)); // <- Log 8
        }) 
        .catch(err => console.error("Error al buscar detalle para PDF/correo:", err)); // <- Log 9
    })
    .catch(err => {
        console.error("Error al crear DetalleVenta:", err); // <- Log 10
        res.status(500).send({
            message: err.message || "Hubo un error al crear el DetalleVenta."
        });
    });
};





exports.findAll = (req, res) => {
    const precio_unitario = req.query.precio_unitario;

    var condition = precio_unitario ? { precio_unitario: { [Op.eq]: precio_unitario } } : null;

    DetalleVenta.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba el DetalleVenta."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;

    DetalleVenta.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el DetalleVenta con id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    DetalleVenta.update(req.body, {
        where: { id_detalle: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "DetalleVenta se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar el DetalleVenta con el id=${id}. quiza el DetalleVenta no fue encontrado o el req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Usuario with id=" + id
            });
        });
};


exports.delete = (req, res) => {
    const id = req.params.id;
    
    DetalleVenta.destroy({
        where: { id_detalle: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "DetalleVenta fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar el DetalleVenta con el id=${id}. el Partido no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar el DetalleVenta con el id=" + id
            });
        });
};


