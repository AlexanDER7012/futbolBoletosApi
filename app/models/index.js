
const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions:{
     ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  }
});

const db = {};

db.Sequelize = Sequelize;

db.sequelize = sequelize;
const DetalleVenta = require("./detalleVenta.model.js")(sequelize, Sequelize);
const InventarioBoleto=require("./inventario.model.js")(sequelize,Sequelize);
const Localidad=require("./localidad.model.js")(sequelize,Sequelize); 
const Partido= require("./partido.model.js")(sequelize,Sequelize);
const Usuario = require("./usuario.model.js")(sequelize,Sequelize);
const Venta =require("./venta.model.js")(sequelize,Sequelize);


db.detalleVentas = DetalleVenta;
db.inventarios = InventarioBoleto;
db.localidades =Localidad;
db.partidos = Partido;
db.usuarios = Usuario;
db.ventas = Venta;

Usuario.hasMany(Venta,{ foreignKey: "id_usuario" });
Venta.belongsTo(Usuario,{ foreignKey: "id_usuario" });

Partido.hasMany(InventarioBoleto,{ foreignKey: "id_partido" });
InventarioBoleto.belongsTo(Partido,{ foreignKey: "id_partido" });

Localidad.hasMany(InventarioBoleto,{ foreignKey: "id_localidad" });
InventarioBoleto.belongsTo(Localidad,{ foreignKey: "id_localidad" });

Venta.hasMany(DetalleVenta,{ foreignKey: "id_venta" });
DetalleVenta.belongsTo(Venta,{ foreignKey: "id_venta", as: "venta" });

Localidad.hasMany(DetalleVenta,{ foreignKey: "id_localidad" });
DetalleVenta.belongsTo(Localidad,{ foreignKey: "id_localidad", as: "localidad" });

Partido.hasMany(DetalleVenta,{ foreignKey: "id_partido" });
DetalleVenta.belongsTo(Partido,{ foreignKey: "id_partido", as: "partido" });

module.exports = db;