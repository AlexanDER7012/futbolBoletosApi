const db = require("../models");
const Venta = db.ventas;  
const Op = db.Sequelize.Op;
const email = require("../services/venta.service");

exports.create = (req, res) => {
    if (!req.body.id_usuario) {
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

     const venta = {
        id_usuario: req.body.id_usuario,
        nombre_comprador: req.body.nombre_comprador,
        correo_comprador: req.body.correo_comprador,
        tipo_pago: req.body.tipo_pago,
        total_venta: req.body.total_venta
    }
    Venta.create(venta)
        .then(informacion => {
           email.enviarCorreo(informacion)
           .then(()=> {
            res.send({
                message: "Correo enviado correctamente",
                data: informacion,
            });
           })
           .catch(err =>{
            res.status(500).send({
                 message: "Venta creada pero error al enviar correo: " + err.message,
            });
           });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Hubo un error al crear la venta."
            });
        });
};



exports.findAll = (req, res) => {
    const id_usuario = req.query.id_usuario;

    var condition = id_usuario ? { id_usuario: { [Op.eq]: id_usuario } } : null;

    Venta.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba la venta."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;

    Venta.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar la Venta con id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Venta.update(req.body, {
        where: { id_venta: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "la Venta se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar el Venta con el id=${id}. quiza la Venta no fue encontrado o el req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Venta with id=" + id
            });
        });
};


exports.delete = (req, res) => {
    const id = req.params.id;
    
    Venta.destroy({
        where: { id_venta: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Venta fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar la Venta con el id=${id}. la Venta no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar el Inventario con el id=" + id
            });
        });
};


