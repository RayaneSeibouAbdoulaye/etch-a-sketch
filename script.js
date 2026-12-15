const conteneur = document.querySelector('#conteneur');
for (let i = 0; i < 256; i++) {
    const carré = document.createElement('div');
    conteneur.appendChild(carré);

    carré.addEventListener('mouseenter', function () {
        carré.style.backgroundColor = 'red';
    })
}
const bouton = document.querySelector('#nouvelleGrille');
bouton.addEventListener('click', function () {
    const nombre = prompt('Combien de carrés par côté ?');
    const taille = parseInt(nombre);
    if (taille >= 1 && taille <= 100) {
        conteneur.innerHTML = '';
        const tailleCarre = 960 / taille;
        for (let i = 0; i < taille * taille; i++) {
            const carré = document.createElement('div');
            conteneur.appendChild(carré);
            carré.style.width = tailleCarre + 'px';
            carré.style.height = tailleCarre + 'px';
            carré.addEventListener('mouseenter', function () {
                carré.style.backgroundColor = 'red';
            })

        }
    }
})