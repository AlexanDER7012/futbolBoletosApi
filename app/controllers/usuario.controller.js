const db = require("../models");
const Usuario = db.usuarios;  
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.nombre_usuario||!req.body.contrasena_hash) {
        res.status(400).send({ message: "Todos los campos deben estar llenos!" });
        return;
    }

     const usuario = {
        nombre_usuario: req.body.nombre_usuario,
        contrasena_hash: req.body.contrasena_hash,
        nombre_completo: req.body.nombre_completo,
        rol: req.body.rol,
        estado: req.body.estado,
        
    }
    Usuario.create(usuario)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Hubo un error al crear el Usuario."
            });
        });
};



exports.findAll = (req, res) => {
    const nombre_usuario = req.query.nombre_usuario;

    var condition = nombre_usuario ? { nombre_usuario: { [Op.iLike]: `%${nombre_usuario}%` } } : null;

    Usuario.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "error mientras se buscaba el Usuario."
            });
        });
};


exports.findOne = (req, res) => {
    const id = req.params.id;

    Usuario.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el Usuario con id=" + id
            });
        });
};

exports.findByNombreUsuario = (req, res) => {
    const nombre_usuario = req.params.nombre_usuario;

    var condition = nombre_usuario ? { nombre_usuario: nombre_usuario } : null;

    Usuario.findOne({ where: condition  })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al buscar el Usuario con nombre_usuario=" + nombre_usuario
            });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Usuario.update(req.body, {
        where: { id_usuario: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Usuario se actualizo con exito."
                });
            } else {
                res.send({
                    message: `No se puede cambiar el Usuario con el id=${id}. quiza el Usuario no fue encontrado o el req.body esta vacio!`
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
    
    Usuario.destroy({
        where: { id_usuario: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Usuario fue eliminado exxitosamente!"
                });
            } else {
                res.send({
                    message: `NO se puede eliminar el Usuario con el id=${id}. el Usuario no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "NO se puede eliminar el Usuario con el id=" + id
            });
        });
};


