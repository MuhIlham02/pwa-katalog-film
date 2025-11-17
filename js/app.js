// Register Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    });
}

// Install PWA
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent default browser install prompt
    e.preventDefault();
    // Save the event for later use
    deferredPrompt = e;
    // Show install button
    if (installBtn) {
        installBtn.style.display = 'block';
    }
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            // Show install prompt
            deferredPrompt.prompt();
            // Wait for user choice
            const { outcome } = await deferredPrompt.userChoice;
            console.log(`User response: ${outcome}`);
            // Reset deferred prompt
            deferredPrompt = null;
            // Hide install button
            installBtn.style.display = 'none';
        }
    });
}

// Hide install button if already installed
window.addEventListener('appinstalled', () => {
    console.log('PWA successfully installed');
    if (installBtn) {
        installBtn.style.display = 'none';
    }
});