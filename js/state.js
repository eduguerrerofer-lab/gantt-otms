// Módulo state.js — listo para mover funciones desde js/app.js sin alterar lógica
async function syncRemoteData() {
    try {
        // Evita caché del navegador al leer datos.json
        const res = await fetch(`./datos.json?v=${Date.now()}`);
        if (!res.ok) return;
        const remoteState = await res.json();
        if (remoteState && Array.isArray(remoteState.tasks)) {
            appState = remoteState;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
            if (typeof renderApp === 'function') renderApp();
            console.log('Datos actualizados desde datos.json');
        }
    } catch (err) {
        console.warn('Usando datos locales (sin datos.json o modo offline):', err);
    }
}

// Llamar automáticamente al cargar la página
window.addEventListener('DOMContentLoaded', () => {
    syncRemoteData();
});
