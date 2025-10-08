require("dotenv").config();
const nodemailer = require("nodemailer");

function enviarCorreo(informacion){
  return new Promise((resolve, reject) => {
    const transporter = nodemailer.createTransport({
      service:"gmail",
      auth:{
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, 
      },
    });

    const mailOptions = {
      from:process.env.EMAIL_USER,
      to: informacion.correo_comprador,
      subject:"venta creada exitosamente",
      text:`Hola ${informacion.nombre_comprador}, visualiza este gmail para ver tus boletos.`,
     
    };

    transporter.sendMail(mailOptions)
      .then(info => resolve(info))
      .catch(err => reject(err));
  });
}

module.exports = {

  enviarCorreo,
};