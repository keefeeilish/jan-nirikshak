document.addEventListener('DOMContentLoaded', () => {
  const uploadInput = document.getElementById('audio-upload');
  const stepUpload = document.getElementById('step-upload');
  const stepProcessing = document.getElementById('step-processing');
  const progressBar = document.getElementById('progress-bar');

  if (uploadInput) {
    uploadInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        startAnalysis();
      }
    });
  }

  function startAnalysis() {
    // Hide upload, show processing
    stepUpload.style.display = 'none';
    stepProcessing.style.display = 'block';

    // Simulate progress
    setTimeout(() => {
      if (progressBar) progressBar.style.width = '100%';
    }, 100);

    // Redirect after 3 seconds
    setTimeout(() => {
      window.location.href = 'report.html';
    }, 3000);
  }
});
