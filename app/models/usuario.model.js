module.exports = (sequelize, Sequelize) => {
    const Usuario = sequelize.define("usuarios", {
        id_usuario: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre_usuario: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true
        },
        contrasena_hash: {
            type: Sequelize.STRING,
            allowNull: false
        },
        nombre_completo: {
            type: Sequelize.STRING,
            allowNull: false
        },
        rol: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        fecha_creacion: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        },
        estado: {
            type: Sequelize.BOOLEAN,
            allowNull: false
        },
    });

    return Usuario;
};
