const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const { Jimp } = require('jimp');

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
 * Lógica core de procesamiento adaptada para la WebUI (Jimp v1+)
 */
async function procesarImagenWeb(inputPath, outputPath, desenfoque, calidad = 80) {
  try {
    const imagenOriginal = await Jimp.read(inputPath);
    
    const ancho = imagenOriginal.bitmap.width;
    const alto = imagenOriginal.bitmap.height;
    const lado = Math.max(ancho, alto);

    // En Jimp v1, clone() sigue existiendo
    const fondo = imagenOriginal.clone();
    
    // Blur y resize (Jimp v1 usa objetos para dimensiones)
    if (desenfoque > 0) {
      fondo.blur(desenfoque);
    }
    fondo.resize({ w: lado, h: lado });

    // Contain: redimensiona la imagen para que quepa en el cuadrado manteniendo aspect ratio
    imagenOriginal.contain({ w: lado, h: lado });

    // Composite
    fondo.composite(imagenOriginal, 0, 0);
    
    // Escribir el archivo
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
