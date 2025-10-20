const db = require("../models");
const DetalleVenta = db.detalleVentas; 
const Venta = db.ventas;  
const Partido = db.partidos; 
const Localidad = db.localidades;

exports.mostrarBoleto = (req, res) => {


  const detalleVentaId = req.query.detalleVentaId;
  const ventaId = req.query.ventaId;
  const localidadId = req.query.localidadId;
  const partidoId = req.query.partidoId;

  DetalleVenta.findByPk(detalleVentaId)
.then(detalle=> {
  Localidad.findByPk(localidadId)
  .then(localidad=> {
    Partido.findByPk(partidoId)
  .then(partido =>{
 Venta.findByPk(ventaId)
  .then(venta=> {
    res.send({
      precio: detalle.precio_unitario,
      comprador: venta.nombre_comprador,
      correo: venta.correo_comprador,
      localidad: localidad.nombre,
      fecha: partido.fecha_partido,
      hora: partido.hora_inicio,
      CompraRelizada: venta.fecha_venta

      });
        })
        .catch(err => {
          res.status(500).send({
          message: err.message || "Hubo un error al encontrar los datos de la Venta."
               });
           });
        })
        .catch(err => {
          res.status(500).send({
              message: err.message || "Hubo un error al encontrar el partido."
              });
          });
        })
        .catch(err => {
          res.status(500).send({
         message: err.message || "Hubo un error al encontrar los datos de localidad."
          });
        });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Hubo un error al encontrar el DetalleVenta."
      });
  });
};
