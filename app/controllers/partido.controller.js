const db = require("../models");
const Partido = db.partidos;  
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.equipo_visitante||!req.body.equipo_local) {
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

     const partido = {
        equipo_visitante: req.body.equipo_visitante,
        equipo_local: req.body.equipo_local,
        fecha_partido: req.body.fecha_partido,
        hora_inicio: req.body.hora_inicio,
        tipo_partido: req.body.tipo_partido,
        estadio: req.body.estadio,
        estado: req.body.estado,
        categoria: req.body.categoria,
        
    }
    Partido.create(partido)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Hubo un error al crear el Partido."
            });
        });
};



exports.findAll = (req, res) => {
    const fecha_partido = req.query.fecha_partido;

    var condition = fecha_partido ? { fecha_partido: { [Op.eq]: fecha_partido } } : null;

    Partido.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba el Partido."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;

    Partido.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el Partido con id=" + id
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Partido.update(req.body, {
        where: { id_partido: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Partido se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar el Partido con el id=${id}. quiza el Usuario no fue encontrado o el req.body esta vacio!`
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
    
    Partido.destroy({
        where: { id_partido: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Partido fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar el Partido con el id=${id}. el Partido no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar el Partido con el id=" + id
            });
        });
};


