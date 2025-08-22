document.getElementById('generatorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const res = await fetch('/api/generate', {
        method: 'POST',
        body: formData
    });
    const data = await res.json();
    const output = document.getElementById('output');
    output.innerHTML = '';

    if (data.type === 'image') {
        data.results.forEach(img => {
            const image = document.createElement('img');
            image.src = img.url;
            image.width = 300;
            output.appendChild(image);
        });
    } else if (data.type === 'video') {
        const video = document.createElement('video');
        video.controls = true;
        video.src = data.url;
        video.width = 600;
        output.appendChild(video);
    }
});