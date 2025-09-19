let isLoggedIn = false;
let currentData = { geoData: [], accessLogs: [] };

function login() {
    const password = document.getElementById('passwordInput').value;
    const statusDiv = document.getElementById('loginStatus');
    
    statusDiv.style.display = 'block';
    statusDiv.className = 'status';
    statusDiv.textContent = '🔄 Verificando acceso...';
    
    fetch(`/api/admin/data?password=${encodeURIComponent(password)}`)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error('Acceso denegado');
            }
        })
        .then(data => {
            statusDiv.className = 'status success';
            statusDiv.textContent = '✅ Acceso autorizado';
            
            isLoggedIn = true;
            currentData = data;
            
            document.getElementById('loginSection').classList.add('hidden');
            document.getElementById('dashboardSection').classList.remove('hidden');
            
            updateDashboard(data);
        })
        .catch(error => {
            statusDiv.className = 'status error';
            statusDiv.textContent = '❌ ' + error.message;
        });
}

function updateDashboard(data) {
    // Actualizar estadísticas
    document.getElementById('totalLocations').textContent = data.totalLocations;
    document.getElementById('totalAccesses').textContent = data.totalAccesses;
    
    // Calcular IPs únicas
    const uniqueIPs = new Set([
        ...data.geoData.map(item => item.ip),
        ...data.accessLogs.map(item => item.ip)
    ]).size;
    document.getElementById('uniqueIPs').textContent = uniqueIPs;
    
    // Calcular intentos de phishing
    const phishingAttempts = data.accessLogs.filter(log => 
        log.page === 'phishing-login' || log.page.includes('secure-login')
    ).length;
    document.getElementById('phishingAttempts').textContent = phishingAttempts;
    
    // Actualizar tablas
    updateGeoTable(data.geoData);
    updateAccessTable(data.accessLogs);
}

function updateGeoTable(geoData) {
    const tbody = document.getElementById('geoDataTable');
    tbody.innerHTML = '';
    
    geoData.forEach(item => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.latitude?.toFixed(6) || 'N/A'}</td>
            <td>${item.longitude?.toFixed(6) || 'N/A'}</td>
            <td>${item.accuracy ? item.accuracy + 'm' : 'N/A'}</td>
            <td>${item.ip || 'N/A'}</td>
            <td title="${item.userAgent}">${item.userAgent ? item.userAgent.substring(0, 50) + '...' : 'N/A'}</td>
            <td>${new Date(item.captured_at || item.timestamp).toLocaleString()}</td>
        `;
    });
}

function updateAccessTable(accessLogs) {
    const tbody = document.getElementById('accessDataTable');
    tbody.innerHTML = '';
    
    accessLogs.forEach(item => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.page || 'N/A'}</td>
            <td>${item.referrer || 'Directo'}</td>
            <td>${item.ip || 'N/A'}</td>
            <td title="${item.userAgent}">${item.userAgent ? item.userAgent.substring(0, 50) + '...' : 'N/A'}</td>
            <td>${new Date(item.timestamp).toLocaleString()}</td>
        `;
    });
}

function refreshData() {
    if (!isLoggedIn) return;
    
    const password = document.getElementById('passwordInput').value;
    fetch(`/api/admin/data?password=${encodeURIComponent(password)}`)
        .then(response => response.json())
        .then(data => {
            currentData = data;
            updateDashboard(data);
            
            // Mostrar notificación de actualización
            const notification = document.createElement('div');
            notification.className = 'status success';
            notification.style.display = 'block';
            notification.style.position = 'fixed';
            notification.style.top = '20px';
            notification.style.right = '20px';
            notification.style.zIndex = '1000';
            notification.textContent = '✅ Datos actualizados';
            document.body.appendChild(notification);
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 3000);
        })
        .catch(error => {
            console.error('Error actualizando datos:', error);
        });
}

function exportData(type) {
    const data = type === 'geo' ? currentData.geoData : currentData.accessLogs;
    const filename = `${type}-data-${new Date().toISOString().split('T')[0]}.json`;
    
    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function clearData(type) {
    if (confirm(`¿Estás seguro de que quieres limpiar todos los datos de ${type === 'geo' ? 'geolocalización' : 'accesos'}?`)) {
        // En una implementación real, esto haría una llamada al servidor
        alert('⚠️ Función de limpieza no implementada en esta demo. Los datos se limpiarían al reiniciar el servidor.');
    }
}

function logout() {
    isLoggedIn = false;
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('dashboardSection').classList.add('hidden');
    document.getElementById('passwordInput').value = '';
    
    const statusDiv = document.getElementById('loginStatus');
    statusDiv.style.display = 'none';
}

// Auto-refresh cada 30 segundos si está logueado
setInterval(() => {
    if (isLoggedIn) {
        refreshData();
    }
}, 30000);
