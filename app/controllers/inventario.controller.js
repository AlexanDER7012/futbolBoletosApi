const db = require("../models");
const Inventario = db.inventarios;  
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.id_partido) {
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

     const inventario = {
        id_partido: req.body.id_partido,
        id_localidad: req.body.id_localidad,
        cantidad_total: req.body.cantidad_total,
        cantidad_disponible: req.body.cantidad_disponible
    }
    Inventario.create(inventario)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Hubo un error al crear la Localidad."
            });
        });
};



exports.findAll = (req, res) => {
    const id_partido = req.query.id_partido;

    var condition = id_partido ? { id_partido: { [Op.eq]: id_partido } } : null;

    Inventario.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba el Inventario."
            });
        });
};



exports.findOne = (req, res) => {
    const id = req.params.id;

    Inventario.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el Inventario con id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Inventario.update(req.body, {
        where: { id_inventario: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "El Inventario se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar el Inventario con el id=${id}. quiza el Inventario no fue encontrado o el req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Inventario with id=" + id
            });
        });
};


exports.delete = (req, res) => {
    const id = req.params.id;
    
    Inventario.destroy({
        where: { id_inventario: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Inventario fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar el Inventario con el id=${id}. el Inventario no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar el Inventario con el id=" + id
            });
        });
};


