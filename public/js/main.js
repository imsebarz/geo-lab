// Función para solicitar geolocalización
function requestLocation() {
    const statusDiv = document.getElementById('locationStatus');
    const infoDiv = document.getElementById('locationInfo');
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status info';
    statusDiv.textContent = '🔍 Solicitando ubicación...';
    
    if (!navigator.geolocation) {
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Geolocalización no soportada en este navegador';
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        function(position) {
            const { latitude, longitude, accuracy } = position.coords;
            const timestamp = new Date().toISOString();
            
            // Enviar datos al servidor
            fetch('/api/location', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    latitude,
                    longitude,
                    accuracy,
                    timestamp
                })
            })
            .then(response => response.json())
            .then(data => {
                statusDiv.className = 'status success';
                statusDiv.textContent = '✅ Ubicación capturada exitosamente';
                
                infoDiv.innerHTML = `
                    <h4>📍 Información Capturada:</h4>
                    <p><strong>Latitud:</strong> ${latitude}</p>
                    <p><strong>Longitud:</strong> ${longitude}</p>
                    <p><strong>Precisión:</strong> ${accuracy} metros</p>
                    <p><strong>Timestamp:</strong> ${timestamp}</p>
                    <p><strong>ID de Sesión:</strong> ${data.id}</p>
                    <p style="color: #ff6b6b; font-weight: bold;">⚠️ Esta información ha sido registrada para análisis de seguridad</p>
                `;
            })
            .catch(error => {
                statusDiv.className = 'status error';
                statusDiv.textContent = '❌ Error al enviar ubicación: ' + error.message;
            });
        },
        function(error) {
            statusDiv.className = 'status error';
            let errorMsg = '';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMsg = '❌ Acceso a ubicación denegado por el usuario';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMsg = '❌ Información de ubicación no disponible';
                    break;
                case error.TIMEOUT:
                    errorMsg = '❌ Tiempo de espera agotado para obtener ubicación';
                    break;
                default:
                    errorMsg = '❌ Error desconocido al obtener ubicación';
                    break;
            }
            statusDiv.textContent = errorMsg;
        }
    );
}

// Función para mostrar demo de phishing
function showPhishingDemo() {
    if (confirm('⚠️ Esto abrirá una página de demostración de phishing. ¿Continuar?')) {
        window.open('/secure-login', '_blank');
    }
}

// Función para ocultar URL en imagen
function embedUrl() {
    const fileInput = document.getElementById('imageInput');
    const urlInput = document.getElementById('hiddenUrl');
    const statusDiv = document.getElementById('embedStatus');
    
    if (!fileInput.files[0] || !urlInput.value) {
        statusDiv.style.display = 'block';
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Selecciona una imagen y proporciona una URL';
        return;
    }
    
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    formData.append('hiddenUrl', urlInput.value);
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status info';
    statusDiv.textContent = '🔄 Procesando imagen...';
    
    fetch('/api/steganography/embed', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            statusDiv.className = 'status success';
            statusDiv.innerHTML = `
                ✅ URL ocultada exitosamente<br>
                📁 Imagen generada: ${data.imagePath}<br>
                🔗 URL oculta: ${data.originalUrl}
            `;
        } else {
            statusDiv.className = 'status error';
            statusDiv.textContent = '❌ Error: ' + data.error;
        }
    })
    .catch(error => {
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Error procesando imagen: ' + error.message;
    });
}

// Función para crear PNG malicioso
function createMaliciousPng() {
    const fileInput = document.getElementById('imageInput');
    const urlInput = document.getElementById('hiddenUrl');
    const statusDiv = document.getElementById('embedStatus');
    
    if (!fileInput.files[0] || !urlInput.value) {
        statusDiv.style.display = 'block';
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Selecciona una imagen y proporciona una URL';
        return;
    }
    
    // Confirmación de seguridad EXTREMA
    if (!confirm('💀 PELIGRO EXTREMO 💀\n\nEsto creará una imagen PNG que ES MALICIOSA EN SÍ MISMA.\n\nLa imagen ejecutará código automáticamente al abrirse.\nAlgunos antivirus la detectarán como malware.\n\n¿Continuar? (Solo para demostración educativa)')) {
        return;
    }
    
    if (!confirm('⚠️ CONFIRMACIÓN FINAL ⚠️\n\n¿Entiendes que esto crea archivos potencialmente peligrosos?\n\nSolo usar en ambiente controlado de laboratorio.')) {
        return;
    }
    
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    formData.append('hiddenUrl', urlInput.value);
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status info';
    statusDiv.textContent = '💀 Creando PNG malicioso...';
    
    fetch('/api/steganography/create-malicious-png', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            statusDiv.className = 'status error'; // Usar clase error para destacar peligro
            statusDiv.innerHTML = `
                💀 <strong>PNG MALICIOSO CREADO - PELIGRO EXTREMO</strong><br><br>
                📁 <strong>Archivos generados:</strong><br>
                • PNG con chunk malicioso: ${data.files.maliciousPng}<br>
                • Polyglot PNG/HTML: ${data.files.polyglot}<br>
                • SVG disfrazado: ${data.files.svgPng}<br>
                • Doble extensión HTML: ${data.files.htmlTrojan}<br>
                • Windows .scr: ${data.files.windowsScreensaver}<br>
                • Falso .jpg.exe: ${data.files.fakeJpgExe}<br><br>
                🔗 <strong>URL maliciosa:</strong> ${data.hiddenUrl}<br><br>
                💀 <strong>MÉTODOS DE ATAQUE:</strong><br>
                • <strong>Chunk PNG:</strong> ${data.methods.method1}<br>
                • <strong>Doble extensión:</strong> ${data.methods.method2}<br>
                • <strong>SVG:</strong> ${data.methods.method3}<br>
                • <strong>Screensaver:</strong> ${data.methods.method4}<br>
                • <strong>Ejecutable:</strong> ${data.methods.method5}<br>
                • <strong>Polyglot:</strong> ${data.methods.method6}<br><br>
                ⚠️ <strong>ADVERTENCIA:</strong> Estos archivos SON malware real para demostración.<br>
                🚨 <strong>NO enviar por email o subir a servicios en línea.</strong>
            `;
        } else {
            statusDiv.className = 'status error';
            statusDiv.textContent = '❌ Error: ' + data.error;
        }
    })
    .catch(error => {
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Error creando PNG malicioso: ' + error.message;
    });
}

// Función para crear imagen ejecutable
function createExecutableImage() {
    const fileInput = document.getElementById('imageInput');
    const urlInput = document.getElementById('hiddenUrl');
    const statusDiv = document.getElementById('embedStatus');
    
    if (!fileInput.files[0] || !urlInput.value) {
        statusDiv.style.display = 'block';
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Selecciona una imagen y proporciona una URL';
        return;
    }
    
    // Confirmación de seguridad
    if (!confirm('⚠️ ADVERTENCIA: Esto creará archivos ejecutables que abren automáticamente el navegador.\n\n¿Estás seguro de continuar? (Solo para fines educativos)')) {
        return;
    }
    
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    formData.append('hiddenUrl', urlInput.value);
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status info';
    statusDiv.textContent = '🚨 Creando imagen ejecutable...';
    
    fetch('/api/steganography/create-executable', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            statusDiv.className = 'status success';
            statusDiv.innerHTML = `
                ✅ <strong>Imagen ejecutable creada exitosamente</strong><br><br>
                📁 <strong>Archivos generados:</strong><br>
                • Imagen: ${data.files.image}<br>
                • Mac/Linux: ${data.files.macExecutable}<br>
                • Windows: ${data.files.windowsExecutable}<br>
                • Python: ${data.files.pythonScript}<br>
                • HTML: ${data.files.htmlTrojan}<br><br>
                🔗 <strong>URL oculta:</strong> ${data.hiddenUrl}<br><br>
                📋 <strong>Instrucciones:</strong><br>
                • <strong>Mac:</strong> Doble click en archivo .command<br>
                • <strong>Windows:</strong> Doble click en archivo .bat<br>
                • <strong>Cualquier OS:</strong> Abrir archivo .html en navegador<br><br>
                ⚠️ <strong>Al ejecutar:</strong> Se abrirá la imagen Y automáticamente el navegador con la URL maliciosa
            `;
        } else {
            statusDiv.className = 'status error';
            statusDiv.textContent = '❌ Error: ' + data.error;
        }
    })
    .catch(error => {
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Error creando ejecutable: ' + error.message;
    });
}

// Función para extraer URL de imagen
function extractUrl() {
    const fileInput = document.getElementById('extractImageInput');
    const statusDiv = document.getElementById('extractStatus');
    
    if (!fileInput.files[0]) {
        statusDiv.style.display = 'block';
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Selecciona una imagen';
        return;
    }
    
    const formData = new FormData();
    formData.append('image', fileInput.files[0]);
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status info';
    statusDiv.textContent = '🔍 Analizando imagen...';
    
    fetch('/api/steganography/extract', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            statusDiv.className = 'status success';
            statusDiv.innerHTML = `
                🔍 Análisis completado<br>
                🔗 URL encontrada: <strong>${data.extractedUrl}</strong>
            `;
        } else {
            statusDiv.className = 'status error';
            statusDiv.textContent = '❌ Error: ' + data.error;
        }
    })
    .catch(error => {
        statusDiv.className = 'status error';
        statusDiv.textContent = '❌ Error analizando imagen: ' + error.message;
    });
}

// Registrar acceso a la página al cargar
document.addEventListener('DOMContentLoaded', function() {
    fetch('/api/access-log', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            page: window.location.pathname,
            referrer: document.referrer
        })
    });
});
