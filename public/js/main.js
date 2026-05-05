const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const blurRange = document.getElementById('blurRange');
const blurValue = document.getElementById('blurValue');
const qualityRange = document.getElementById('qualityRange');
const qualityValue = document.getElementById('qualityValue');
const sizeInput = document.getElementById('sizeInput');
const widthInput = document.getElementById('widthInput');
const heightInput = document.getElementById('heightInput');
const whiteBgSwitch = document.getElementById('whiteBgSwitch');
const convertOnlySwitch = document.getElementById('convertOnlySwitch');
const blurContainer = document.getElementById('blurContainer');
const processBtn = document.getElementById('processBtn');
const resultSection = document.getElementById('resultSection');
const resultPreview = document.getElementById('resultPreview');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const loader = document.getElementById('loader');
const imageInfo = document.getElementById('imageInfo');
const infoFilename = document.getElementById('infoFilename');
const infoDetails = document.getElementById('infoDetails');

// Theme Switcher
const themeSwitch = document.getElementById('themeSwitch');
const themeEmoji = document.getElementById('themeEmoji');
const htmlElement = document.documentElement;

// Cargar preferencia guardada o usar la del sistema
const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);
themeSwitch.checked = savedTheme === 'dark';

themeSwitch.addEventListener('change', () => {
    const newTheme = themeSwitch.checked ? 'dark' : 'light';
    applyTheme(newTheme);
});

function applyTheme(theme) {
    htmlElement.setAttribute('data-bs-theme', theme);
    themeEmoji.textContent = theme === 'dark' ? '🌙' : '☀️';
    localStorage.setItem('theme', theme);
}

// Live Preview Elements
const livePreviewContainer = document.getElementById('livePreviewContainer');
const livePreviewBg = document.getElementById('livePreviewBg');
const livePreviewFg = document.getElementById('livePreviewFg');
const livePreviewFrame = document.getElementById('livePreviewFrame');

let selectedFile = null;

// Función para actualizar la previsualización en vivo
function updateLivePreview() {
    if (!selectedFile) return;

    // Actualizar Desenfoque
    const isWhite = whiteBgSwitch.checked || convertOnlySwitch.checked;
    const blur = isWhite ? 0 : blurRange.value;
    livePreviewBg.style.filter = `blur(${blur / 4}px)`;
    
    // Actualizar Fondo y Visibilidad
    if (isWhite) {
        livePreviewFrame.style.backgroundColor = '#ffffff';
        livePreviewFrame.style.border = '1px solid #dee2e6'; // Borde para que se vea en fondo claro
        livePreviewBg.style.display = 'none'; // Ocultar fondo desenfocado
    } else {
        livePreviewFrame.style.backgroundColor = '#000000';
        livePreviewFrame.style.border = 'none';
        livePreviewBg.style.display = 'block';
        livePreviewBg.style.opacity = '0.8';
    }

    // Actualizar Relación de Aspecto (Simulada)
    if (whiteBgSwitch.checked) {
        livePreviewFrame.style.width = '300px';
        livePreviewFrame.style.height = '300px';
    } else if (!convertOnlySwitch.checked) {
        const w = parseInt(widthInput.value) || parseInt(sizeInput.value);
        const h = parseInt(heightInput.value) || parseInt(sizeInput.value);
        
        if (w && h) {
            const ratio = w / h;
            if (ratio > 1) {
                livePreviewFrame.style.width = '300px';
                livePreviewFrame.style.height = (300 / ratio) + 'px';
            } else {
                livePreviewFrame.style.height = '300px';
                livePreviewFrame.style.width = (300 * ratio) + 'px';
            }
        } else {
            livePreviewFrame.style.width = '300px';
            livePreviewFrame.style.height = '300px';
        }
    } else {
        const img = livePreviewFg;
        if (img.naturalWidth) {
            const ratio = img.naturalWidth / img.naturalHeight;
            if (ratio > 1) {
                livePreviewFrame.style.width = '300px';
                livePreviewFrame.style.height = (300 / ratio) + 'px';
            } else {
                livePreviewFrame.style.height = '300px';
                livePreviewFrame.style.width = (300 * ratio) + 'px';
            }
        }
    }
}

// Event Listeners
blurRange.addEventListener('input', (e) => {
    blurValue.textContent = e.target.value;
    updateLivePreview();
});

qualityRange.addEventListener('input', (e) => {
    qualityValue.textContent = e.target.value;
});

[sizeInput, widthInput, heightInput].forEach(input => {
    input.addEventListener('input', updateLivePreview);
});

whiteBgSwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
        blurContainer.classList.add('opacity-50');
        blurRange.disabled = true;
        convertOnlySwitch.checked = false;
    } else {
        blurContainer.classList.remove('opacity-50');
        blurRange.disabled = false;
    }
    updateLivePreview();
});

convertOnlySwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
        whiteBgSwitch.checked = false;
        blurContainer.classList.add('opacity-50');
        blurRange.disabled = true;
        sizeInput.disabled = true;
        widthInput.disabled = true;
        heightInput.disabled = true;
    } else {
        blurContainer.classList.remove('opacity-50');
        blurRange.disabled = false;
        sizeInput.disabled = false;
        widthInput.disabled = false;
        heightInput.disabled = false;
    }
    updateLivePreview();
});

// Manejo de Drag & Drop
dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('active');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('active');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('active');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    if (files.length > 0 && files[0].type.startsWith('image/')) {
        selectedFile = files[0];
        processBtn.disabled = false;
        
        infoFilename.textContent = selectedFile.name;
        imageInfo.classList.remove('d-none');
        livePreviewContainer.classList.remove('d-none');
        dropZone.innerHTML = `<p class="mb-0 text-success fw-bold">📸 Imagen cargada correctamente</p>`;

        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target.result;
            livePreviewBg.src = dataUrl;
            livePreviewFg.src = dataUrl;

            const img = new Image();
            img.onload = () => {
                const pesoMB = (selectedFile.size / (1024 * 1024)).toFixed(2);
                infoDetails.innerHTML = `
                    <strong>Ancho:</strong> ${img.width}px | 
                    <strong>Alto:</strong> ${img.height}px | 
                    <strong>Peso:</strong> ${pesoMB} MB
                `;
                widthInput.placeholder = img.width;
                heightInput.placeholder = img.height;
                updateLivePreview();
            };
            img.src = dataUrl;
        };
        reader.readAsDataURL(selectedFile);
    }
}

// Procesamiento
processBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('blur', blurRange.value);
    formData.append('quality', qualityRange.value);
    formData.append('size', sizeInput.value);
    formData.append('width', widthInput.value);
    formData.append('height', heightInput.value);
    formData.append('whiteBg', whiteBgSwitch.checked);
    formData.append('convertOnly', convertOnlySwitch.checked);

    processBtn.disabled = true;
    loader.classList.remove('d-none');
    resultSection.classList.add('d-none');

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            resultPreview.src = data.imageUrl;
            downloadBtn.href = data.imageUrl;
            
            const nombreBase = data.originalName.substring(0, data.originalName.lastIndexOf('.')) || data.originalName;
            downloadBtn.download = `${nombreBase}.jpg`;
            
            resultSection.classList.remove('d-none');
            resultSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            alert('Che, hubo un problema: ' + data.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Se rompió algo al subir la imagen.');
    } finally {
        loader.classList.add('d-none');
        processBtn.disabled = false;
    }
});

resetBtn.addEventListener('click', () => {
    location.reload();
});
