const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const https = require('https');
const { Jimp } = require('jimp');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/processed', express.static('processed'));

// Configuración de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

/**
 * Lógica core de procesamiento (Sincronizada con CLI)
 */
async function procesarImagenWeb(inputPath, outputPath, options = {}) {
  const { 
    desenfoque = 40, 
    calidad = 80, 
    whiteBg = false, 
    size, 
    width, 
    height, 
    convertOnly = false 
  } = options;
  
  try {
    const imagenOriginal = await Jimp.read(inputPath);
    
    // Si es solo convertir, no redimensionamos ni ponemos fondo
    if (convertOnly) {
      // Creamos un fondo blanco por si hay transparencias (como en convertirPngAJpg original)
      const fondoConvert = new Jimp({ 
        width: imagenOriginal.bitmap.width, 
        height: imagenOriginal.bitmap.height, 
        color: 0xFFFFFFFF 
      });
      fondoConvert.composite(imagenOriginal, 0, 0);
      // Nota: la calidad se maneja al escribir o mediante buffers en Jimp v1. 
      // Aquí usamos el método directo.
      await fondoConvert.write(outputPath);
      return;
    }

    // Lógica de dimensiones (Sincronizada con app.js)
    const finalWidth = parseInt(width) || parseInt(size) || imagenOriginal.bitmap.width;
    const finalHeight = parseInt(height) || parseInt(size) || imagenOriginal.bitmap.height;

    let fondo;

    if (whiteBg) {
      // Fondo blanco cuadrado basado en el lado más largo (como normalizaFotoCuadradaFondoBlanco)
      const ladoMasLargo = Math.max(imagenOriginal.bitmap.width, imagenOriginal.bitmap.height);
      fondo = new Jimp({ width: ladoMasLargo, height: ladoMasLargo, color: 0xFFFFFFFF });
      
      // Centrar la original
      imagenOriginal.contain({ w: ladoMasLargo, h: ladoMasLargo });
      fondo.composite(imagenOriginal, 0, 0);
    } else {
      // Fondo desenfocado con dimensiones específicas
      fondo = imagenOriginal.clone();
      if (desenfoque > 0) {
        fondo.blur(desenfoque);
      }
      fondo.resize({ w: finalWidth, h: finalHeight });

      // Superponer original centrada
      imagenOriginal.contain({ w: finalWidth, h: finalHeight });
      fondo.composite(imagenOriginal, 0, 0);
    }

    await fondo.write(outputPath);
  } catch (err) {
    throw err;
  }
}

// Endpoint de procesamiento
app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se subió ninguna imagen.' });
    }

    const inputPath = req.file.path;
    const outputFilename = `norm_${req.file.filename.split('.')[0]}.jpg`;
    const outputPath = path.join('processed', outputFilename);

    await procesarImagenWeb(inputPath, outputPath, {
      desenfoque: parseInt(req.body.blur),
      calidad: parseInt(req.body.quality),
      size: req.body.size,
      width: req.body.width,
      height: req.body.height,
      whiteBg: req.body.whiteBg === 'true',
      convertOnly: req.body.convertOnly === 'true'
    });

    fs.unlinkSync(inputPath);
    res.json({ 
      success: true, 
      imageUrl: `/processed/${outputFilename}`,
      originalName: req.file.originalname
    });


  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ error: 'Error al procesar la imagen: ' + error.message });
  }
});

// Configuración SSL
const sslPath = '/app/ssl';
const certPath = path.join(sslPath, 'apache.crt');
const keyPath = path.join(sslPath, 'apache.key');

if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
  const options = {
    cert: fs.readFileSync(certPath),
    key: fs.readFileSync(keyPath)
  };
  https.createServer(options, app).listen(PORT, () => {
    console.log(`🚀 Servidor Seguro de NormIMG corriendo en https://localhost:${PORT}`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor de NormIMG corriendo en http://localhost:${PORT}`);
  });
}
