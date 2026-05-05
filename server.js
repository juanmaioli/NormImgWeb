const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const Jimp = require('jimp');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/processed', express.static('processed'));

// Configuración de Multer para subidas temporales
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
 * Lógica core de procesamiento adaptada para la WebUI
 */
async function procesarImagenWeb(inputPath, outputPath, desenfoque, calidad = 80) {
  const jimpInstance = Jimp.default || Jimp;
  const imagenOriginal = await jimpInstance.read(inputPath);
  
  const ancho = imagenOriginal.getWidth();
  const alto = imagenOriginal.getHeight();
  const lado = Math.max(ancho, alto);

  const fondo = imagenOriginal.clone();
  fondo.blur(desenfoque);
  fondo.resize(lado, lado);

  imagenOriginal.scaleToFit(lado, lado);
  const x = (lado - imagenOriginal.getWidth()) / 2;
  const y = (lado - imagenOriginal.getHeight()) / 2;

  fondo.composite(imagenOriginal, x, y);
  fondo.quality(calidad);
  await fondo.writeAsync(outputPath);
}

// Endpoint de procesamiento
app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No se subió ninguna imagen.' });
    }

    const desenfoque = parseInt(req.body.blur) || 40;
    const inputPath = req.file.path;
    const outputFilename = `norm_${req.file.filename.split('.')[0]}.jpg`;
    const outputPath = path.join('processed', outputFilename);

    await procesarImagenWeb(inputPath, outputPath, desenfoque);

    // Eliminar archivo original después de procesar
    fs.unlinkSync(inputPath);

    res.json({ 
      success: true, 
      imageUrl: `/processed/${outputFilename}` 
    });

  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ error: 'Error al procesar la imagen.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor de NormIMG corriendo en http://localhost:${PORT}`);
});
