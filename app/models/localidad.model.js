module.exports = (sequelize, Sequelize) => {
    const Localidad = sequelize.define("localidades", {
        id_localidad: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        precio: {
            type: Sequelize.DECIMAL(10,2),
            allowNull: false
        }
    });

    return Localidad;
};
