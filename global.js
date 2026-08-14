fetch('header.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('global-header').innerHTML = data;
    });

fetch('footer.html')
    .then(response => response.text())
    .then(data => {
        document.getElementById('global-footer').innerHTML = data;
    });