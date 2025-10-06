module.exports = (sequelize, Sequelize) => {
    const Venta = sequelize.define("ventas", {
        id_venta: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        id_usuario: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "usuarios", 
                key: "id_usuario"
            },
        },
        nombre_comprador: {
            type: Sequelize.STRING,
            allowNull: false
        },
        correo_comprador: {
            type: Sequelize.STRING,
            allowNull: false,
            validate: {
                isEmail: true
            }
        },
        tipo_pago: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        fecha_venta: {
            type: Sequelize.DATE,
            defaultValue: Sequelize.NOW
        },
        total_venta: {
            type: Sequelize.DECIMAL(10,2),
            allowNull: false
        }
    });

    return Venta;
};
