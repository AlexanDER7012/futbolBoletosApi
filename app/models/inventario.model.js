module.exports = (sequelize, Sequelize) => {
    const Inventario = sequelize.define("inventarios", {
        id_inventario: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        id_partido: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "partidos",
                key: "id_partido"
            },
        },
        id_localidad: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "localidades",
                key: "id_localidad"
            },
        },
        cantidad_total: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        cantidad_disponible: {
            type: Sequelize.INTEGER,
            allowNull: false
        }
    });

    return Inventario;
};
