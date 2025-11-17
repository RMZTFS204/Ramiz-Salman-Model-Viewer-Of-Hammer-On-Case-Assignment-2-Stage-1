// Confirm that the model-viewer element has loaded successfully
document.addEventListener('DOMContentLoaded', () => {
    const modelViewer = document.getElementById('main-model');

    if (modelViewer) {
        console.log("Model Viewer is loaded and ready.");
    }
});
