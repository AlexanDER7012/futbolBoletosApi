  require("dotenv").config();
  const nodemailer = require("nodemailer");
  const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
  const QRCode = require('qrcode');
  const fs = require('fs');
  const pdfBoletos = require("./pdfBoletos.service");

  function createPdf(partido, detallesDelaVenta,venta){
    return new Promise((resolve, reject) => {
      pdfBoletos.createPdf(partido, detallesDelaVenta,venta)
      .then(pdfBoleto => {

      

    (async () => {
      try {
    const pdfDoc = await PDFDocument.create();
    const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
    
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    const pdfPath = `./boletos_pdfs/boleto_${partido.id_partido}.pdf`;
  //***********************************************************************
  //page.drawRectangle({
  //    x:0,
  //    y:0,
  //    width,
  //    height,
  //    color: rgb(0, 0, 0),
  //});
  //***********************************************************************
  const fondo = `imagenes/fondo.png`;
  const fondoE = fs.readFileSync(fondo);
    const fondoImagen = await pdfDoc.embedPng(fondoE);
      page.drawImage(fondoImagen,{
      x:0,
      y:0,
      width,
      height,

  });
    const text = 'Confirmación de compra';
    const fontSize = 18;
    const textWidth = timesRomanFont.widthOfTextAtSize(text, fontSize);
    const x = (width-textWidth) / 2;
    const y = height - 50;
    const espacio = 20;
    page.drawText(text, {
      x: x,
      y: y,
      size: fontSize,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************
    let y1 = y - 2*espacio;
    const text1 = `CONCACAF: ${partido.equipo_local} vs ${partido.equipo_visitante} `;
    const fontSize1 = 14;
  
    page.drawText(text1, {
      x: x,
      y: y1,
      size: fontSize1,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************
    
    y1 = y1 - espacio;
    const fecha = new Date(partido.fecha_partido);
  const fechaFormateada = fecha.toISOString().split('T')[0];
    const text2 = `FECHA: ${fechaFormateada}, HORA: ${partido.hora_inicio} `;
    const fontSize2 = 14;
  
    page.drawText(text2, {
      x: x,
      y: y1,
      size: fontSize2,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************
    y1 = y1 - espacio;
    const text3 = `ESTADIO: ${partido.estadio} `;
    const fontSize3 = 14;
  
    page.drawText(text3, {
      x: x,
      y: y1,
      size: fontSize3,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************
    y1 = y1 - espacio;
    const text4 = `TIPO DE PARTIDO: ${partido.tipo_partido} `;
    const fontSize4 = 14;
  
    page.drawText(text4, {
      x: x,
      y: y1,
      size: fontSize4,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************
    
  const ruta = `imagenes/${partido.equipo_local}.png`;
  // const ruta1 = `imagenes/versus.png`;
    const ruta2 = `imagenes/${partido.equipo_visitante}.png`;
    
    const leer1 = fs.readFileSync(ruta);
    //const leer2 = fs.readFileSync(ruta1);
    const leer3 = fs.readFileSync(ruta2);

    const img1 = await pdfDoc.embedPng(leer1);
  // const img2 = await pdfDoc.embedPng(leer2);
    const img3 = await pdfDoc.embedPng(leer3);
    

    y1 = y1 - 2*espacio;
    page.drawImage(img1,{
      x:100,
      y:550,
      width:150,
      height:100,

  });
  //***********************************************************************
    //page.drawImage(img2,{
    // x:x+45,
    // y:550,
    //  width:100,
    //  height:100,
  //});
  //***********************************************************************
    page.drawImage(img3,{
      x:x+150,
      y:550,
      width:150,
      height:100,
  });
  //***********************************************************************
  page.drawRectangle({
    x: 20,             
    y: 20,             
    width: width - 40, 
    height: height - 40,
    borderColor: rgb(0.8, 0.8, 0.8),  
    borderWidth: 2,           
  });

  //***********************************************************************
  page.drawRectangle({
    x: 20,             
    y: 20,             
    width: 555, 
    height: 500,
    borderColor: rgb(1, 1, 1),     
    borderWidth: 2,      
  });

  //***************************local********************************************
  page.drawLine({
    start: { x: x - 108, y: 540 },
    end: { x: x + 42, y: 540 },
    color: rgb(0, 0, 1), 
    thickness: 3, 
  });

  //***************************visitante*******************************************
  page.drawLine({
    start: { x: 357, y: 540 },
    end: { x: 508, y: 540 },
    color: rgb(0, 1, 0), 
    thickness: 3, 
  });
  //***********************************************************************
  const text5 = 'Boletos';
    page.drawText(text5, {
      x: x+65,
      y: 490,
      size: fontSize,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
  });
  //***********************************************************************

page.drawText(`BOLETOS: https://futbolboletosapi.onrender.com/api/pdf/descargar/boletos_${partido.id_partido}_${venta.id_venta}.pdf`, {
  x: 50,
  y: 100,
  size: 12,
  font: timesRomanFont,
  color: rgb(0, 0, 1),
});





    const pdfBytes = await pdfDoc.save();

    fs.writeFileSync(pdfPath, pdfBytes);

    resolve(pdfPath);
        } catch (error) {
          reject(error);
        }
      })();
    })
    .catch(err => { reject(err)});
    });
  }







  function enviarCorreo(partido, informacion, pdfDatos){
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
        text: `Hola ${informacion.nombre_comprador}, visualiza este gmail para información general del partido.

        LINK A BOLETOS: https://futbolboletosapi.onrender.com/api/pdf/descargar/boletos_${partido.id_partido}_${informacion.id_venta}.pdf`,
        attachments:[
          {
            filename:`informacion_Para_${informacion.nombre_comprador}.pdf`,
            path: pdfDatos, 
          },
        ],
      };

      transporter.sendMail(mailOptions)
        .then(info => resolve(info))
        .catch(err => reject(err));
    });
  }

  module.exports = {
    createPdf,
    enviarCorreo,
  };