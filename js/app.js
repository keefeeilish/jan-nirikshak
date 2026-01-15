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

  async function startAnalysis() {
    // Hide upload, show processing
    stepUpload.style.display = 'none';
    stepProcessing.style.display = 'block';

    // Reset progress
    if (progressBar) progressBar.style.width = '10%';

    try {
      const file = uploadInput.files[0];
      const formData = new FormData();
      formData.append('audio', file);

      // Animate progress bar slowly while fetching
      let progress = 10;
      const interval = setInterval(() => {
        progress += 5;
        if (progress > 90) progress = 90;
        if (progressBar) progressBar.style.width = progress + '%';
      }, 500);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      });

      clearInterval(interval);
      if (progressBar) progressBar.style.width = '100%';

      if (!response.ok) throw new Error("Analysis failed");

      const data = await response.json();

      // Store data in localStorage to display on Report page
      localStorage.setItem('scamReport', JSON.stringify(data));

      // Redirect
      setTimeout(() => {
        window.location.href = 'report.html';
      }, 500);

    } catch (err) {
      console.error(err);
      alert("Error analyzing file. Please try again.");
      stepUpload.style.display = 'block';
      stepProcessing.style.display = 'none';
    }
  }
});
