const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const QRCode = require('qrcode');
const fs = require('fs');

function createPdf(partido, detallesDelaVenta,venta) {
  return new Promise((resolve, reject) => {
  (async () => {
    try {
  const pdfDoc = await PDFDocument.create();
  const timesRomanFont = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const fondo = `imagenes/ticket.png`;
  const fondoE = fs.readFileSync(fondo);
  const fondoImagen = await pdfDoc.embedPng(fondoE);
  
  for (let i = 0; i < detallesDelaVenta.cantidad; i++){

  
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  //***********************************************************************

      page.drawImage(fondoImagen,{
      x:0,
      y:0,
      width,
      height,
  
  });
        
  //***********************************************************************
const text = `${partido.equipo_local}`;
  const fontSize = 18;
  const textWidth = timesRomanFont.widthOfTextAtSize(text, fontSize);
  const x = (width-textWidth) / 2;
  const y = height - 50;

  page.drawText(text, {
    x: 60,
    y: 685,
    size: 50,
    font: timesRomanFont,
    color: rgb(0, 0, 0),
});
//***********************************************************************
const text1 = `${partido.equipo_visitante}`;

  page.drawText(text1, {
    x: 300,
    y: 465,
    size: 50,
    font: timesRomanFont,
    color: rgb(0, 0, 0),
});
//***********************************************************************
  const QRinformacion = `Entrada${i +1} - ${venta.nombre_comprador}`;
  const qrPng = await QRCode.toBuffer(QRinformacion);
  const qrImage = await pdfDoc.embedPng(qrPng);

  page.drawImage(qrImage, { 
    x: 220, 
    y: 50,
    width: 150, 
    height: 150 
  });
  //***********************************************************************
const text2 = `${venta.nombre_comprador}`;

  page.drawText(text2, {
    x: 10,
    y: 10,
    size: 18,
    font: timesRomanFont,
    color: rgb(1, 1, 1),
});
  //***********************************************************************
  const text3 = `Boleto #${i+1}`;
      page.drawText(text3, {
        x: 460,
        y: 10,
        size: 18,
        font: timesRomanFont,
        color: rgb(1, 1, 1),
      });
  }
  const pdfPath = `./boletos_pdfs/boletos_${partido.id_partido}_${venta.id_venta}.pdf`;
  if (!fs.existsSync("./boletos_pdfs")) {
    fs.mkdirSync("./boletos_pdfs");
  }

  const pdfBytes = await pdfDoc.save();

  fs.writeFileSync(pdfPath, pdfBytes);

  resolve(pdfPath);
      } catch (error) {
        reject(error);
      }
    })();
  });
}

module.exports = { createPdf };
