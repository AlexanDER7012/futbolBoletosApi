const db = require("../models");
const Localidad = db.localidades;  
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

     const localidad = {
        nombre: req.body.nombre,
        precio: req.body.precio
    }
    Localidad.create(localidad)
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
    const nombre = req.query.nombre;

    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Localidad.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba la Localidad."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;

    Localidad.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar la localidad con id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Localidad.update(req.body, {
        where: { id_localidad: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "LA Localidad se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar la Localidad con el id=${id}. quiza la Localidad no fue encontrado o el req.body esta vacio!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Localidad with id=" + id
            });
        });
};


exports.delete = (req, res) => {
    const id = req.params.id;
    
    Localidad.destroy({
        where: { id_localidad: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Localidad fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar la Localidad con el id=${id}. la Localidad no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar la Localidad con el id=" + id
            });
        });
};


