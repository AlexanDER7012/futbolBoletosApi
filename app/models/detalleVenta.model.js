module.exports = (sequelize, Sequelize) => {
    const DetalleVenta = sequelize.define("detalle_ventas", {
        id_detalle: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        id_venta: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "ventas", 
                key: "id_venta"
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
        id_partido: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "partidos",  
                key: "id_partido"
            },
        },
        cantidad: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        precio_unitario: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        },
        descuento: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        },


        

    });

    return DetalleVenta;
};
