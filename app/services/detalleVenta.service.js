  require("dotenv").config();
  const nodemailer = require("nodemailer");
  const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
  const QRCode = require('qrcode');
  const fs = require('fs');
  const path = require("path");
  function createPdf(partido, detallesDelaVenta, venta, localidadE){
    return new Promise((resolve, reject) => {

    (async () => {
      try {
    const pdfDoc = await PDFDocument.create();
    const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
    
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();

    const pdfDir = path.join(__dirname, "boletos_pdfs"); 
        if (!fs.existsSync(pdfDir)) {
          fs.mkdirSync(pdfDir,{ recursive: true });
        }
        const pdfPath = path.join(pdfDir, `boleto_${partido.id_partido}.pdf`);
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
  const ruta2 = `imagenes/${partido.equipo_visitante}.png`;
    
  const leer1 = fs.readFileSync(ruta);
  const leer3 = fs.readFileSync(ruta2);

  const img1 = await pdfDoc.embedPng(leer1);
  const img3 = await pdfDoc.embedPng(leer3);
    

  y1 = y1 - 2*espacio;
  page.drawImage(img1,{
    x:100,
    y:550,
    width:150,
    height:100,

  });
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
  ///***********************************************************************

page.drawText(`Recomendaciones:`, {
  x: 50,
  y: 130,
  size: 14,
  font: timesRomanFont,
  color: rgb(1, 1, 1),
});

page.drawText(`- Llegar con 30 min de anticipación`, {
  x: 50,
  y: 115,
  size: 14,
  font: timesRomanFont,
  color: rgb(1, 1, 1),
});

page.drawText(`- Mantener el boleto visible`, {
  x: 50,
  y: 100,
  size: 14,
  font: timesRomanFont,
  color: rgb(1, 1, 1),
});

page.drawText(`- No compartir el boleto`, {
  x: 50,
  y: 85,
  size: 14,
  font: timesRomanFont,
  color: rgb(1, 1, 1),
});

//***********************************************************************
page.drawText(`BOLETOS INCLUIDOS ABAJO`, {
  x: 50,
  y: 50,
  size: 14,
  font: timesRomanFont,
  color: rgb(1, 1, 1),
});


//****************************entradas*******************************************

  const fondoBoleto = `imagenes/ticket.png`;
  const fondoEBoleto = fs.readFileSync(fondoBoleto);
  const fondoImagenBoleto = await pdfDoc.embedPng(fondoEBoleto);

  for (let i = 0; i<detallesDelaVenta.cantidad; i++){

    const boletoPage = pdfDoc.addPage();
    const { width: bw, height: bh } = boletoPage.getSize();

    boletoPage.drawImage(fondoImagenBoleto,{
      x:0,
      y:0,
      width:bw,
      height:bh,
    });

    const textLocal = `${partido.equipo_local}`;
    boletoPage.drawText(textLocal, {
      x: 60,
      y: 685,
      size: 50,
      font: timesRomanFont,
      color: rgb(0, 0, 0),
    });

    const textVisitante = `${partido.equipo_visitante}`;
    boletoPage.drawText(textVisitante, {
      x: 300,
      y: 465,
      size: 50,
      font: timesRomanFont,
      color: rgb(0, 0, 0),
    });

    const urlBoleto = `https://futbolboletosapi.onrender.com/api/boletos/mostrar?detalleVentaId=${detallesDelaVenta.id_detalle}&ventaId=${venta.id_venta}&localidadId=${localidadE.id_localidad}&partidoId=${partido.id_partido}`;

    const qrPng = await QRCode.toBuffer(urlBoleto);
    const qrImage = await pdfDoc.embedPng(qrPng);


    boletoPage.drawImage(qrImage, { 
      x: 220, 
      y: 50,
      width: 150, 
      height: 150 
    });

    const textNombre = `${venta.nombre_comprador}`;
    boletoPage.drawText(textNombre, {
      x: 10,
      y: 10,
      size: 18,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
    });

    const textBoleto = `Boleto #${i+1}`;
    boletoPage.drawText(textBoleto, {
      x: 460,
      y: 10,
      size: 18,
      font: timesRomanFont,
      color: rgb(1, 1, 1),
    });
  }

//***********************************************************************

    const pdfBytes = await pdfDoc.save();

    fs.writeFileSync(pdfPath, pdfBytes);

    resolve(pdfPath);
        } catch (error) {
          reject(error);
        }
      })();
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
        text: `Hola ${informacion.nombre_comprador}, visualiza este gmail para información general del partido`,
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