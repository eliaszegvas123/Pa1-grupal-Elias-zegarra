document.getElementById('infoButton').addEventListener('click', function() {
    const moreInfo = document.getElementById('moreInfo');
    moreInfo.style.display = moreInfo.style.display === 'none' ? 'block' : 'none';
});

document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const responseDiv = document.getElementById('formResponse');
    responseDiv.innerHTML = `<p>Gracias, ${name}. Tu correo es ${email}.</p>`;
    this.reset();
});