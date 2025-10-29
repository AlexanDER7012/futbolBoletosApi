const db = require("../models");
const DetalleVenta = db.detalleVentas; 
const Venta = db.ventas;  
const Partido = db.partidos; 
const Localidad = db.localidades;
const Op = db.Sequelize.Op;
const pdfEmail = require("../services/detalleVenta.service");

exports.create = (req, res) => {
    if (!req.body.id_venta||!req.body.id_localidad) {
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
      return DetalleVenta.findByPk(nuevoDetalle.id_detalle, {
        include:[
        { model: db.ventas, as: "venta" },
        { model: db.partidos, as: "partido" },
        { model: db.localidades, as: "localidad" },
        ],
      });
    })
    .then((detalleCompleto) => {
      if (!detalleCompleto) {
        res.status(404).send({ message: "Detalle no encontrado" });
        return;
      }
      const partido = detalleCompleto.partido;
      const venta = detalleCompleto.venta;
      const localidad = detalleCompleto.localidad;
            pdfEmail.createPdf(partido,detalleCompleto,venta,localidad)
            .then(pdfDatos => {
                pdfEmail.enviarCorreo(detalleCompleto,venta,pdfDatos)
                .then(() => {
                res.send({
                message: "detalle creada, PDF guardado y correo enviado!",
                data: detalleCompleto,
              });
            }) 
                .catch(err => {
                  res.status(500).send({
                    message: "detalle de venta creada pero error al enviar correo: " + err.message,
                  });
                });

                })
            .catch(err => {
            res.status(500).send({
                message: err.message || "Hubo un error al encontrar el pdf."
            });
        });
            })
        .catch(err => {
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


