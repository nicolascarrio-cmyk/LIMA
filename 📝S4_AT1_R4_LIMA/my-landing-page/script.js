const modelViewer = document.querySelector('model-viewer');

if (modelViewer) {
    modelViewer.addEventListener('load', () => {
        console.log('3D model loaded successfully');
    });

    modelViewer.addEventListener('click', () => {
        modelViewer.setAttribute('camera-controls', '');
    });

    modelViewer.addEventListener('mouseenter', () => {
        modelViewer.setAttribute('reveal', 'interaction');
    });

    modelViewer.addEventListener('mouseleave', () => {
        modelViewer.setAttribute('reveal', 'auto');
    });
}

// Additional interactivity can be added here as needed.