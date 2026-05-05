const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const blurRange = document.getElementById('blurRange');
const blurValue = document.getElementById('blurValue');
const processBtn = document.getElementById('processBtn');
const resultSection = document.getElementById('resultSection');
const resultPreview = document.getElementById('resultPreview');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const loader = document.getElementById('loader');

let selectedFile = null;

// Actualizar valor del slider
blurRange.addEventListener('input', (e) => {
    blurValue.textContent = e.target.value;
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
        dropZone.innerHTML = `<p class="mb-0 text-success fw-bold">📸 Archivo seleccionado: ${selectedFile.name}</p>`;
    }
}

// Procesamiento
processBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('blur', blurRange.value);

    // UI Feedback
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
            resultSection.classList.remove('d-none');
            // Scroll suave al resultado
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

// Reset
resetBtn.addEventListener('click', () => {
    selectedFile = null;
    processBtn.disabled = true;
    resultSection.classList.add('d-none');
    dropZone.innerHTML = `
        <p class="mb-2">Arrastrá y soltá tu foto acá o hacé clic para elegir una</p>
        <input type="file" id="fileInput" class="d-none" accept="image/*">
    `;
    // Re-vincular el input ya que se borró con innerHTML
    const newFileInput = dropZone.querySelector('#fileInput');
    newFileInput.addEventListener('change', (e) => handleFiles(e.target.files));
});
