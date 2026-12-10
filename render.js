import { gravityForce, coulombForce } from "./physics.js";
import { Vector2D } from "./Vector.js";
import { solarSystem } from './init.js';

// Références DOM
const canvas = document.querySelector('#simulation-canvas');
const ctx = canvas.getContext('2d');

const settingsBtn = document.querySelector('#settings-btn');
const settingsDiv = document.querySelector('#settings-div');
const updateTimeInput = document.querySelector('#update-time-input');
const traineeLengthInput = document.querySelector('#trainee-length-input');
const echellleTimeInput = document.querySelector('#echelle-time-input');

const distEchelleSpan = document.querySelector('#dist-span');
const distEchelleImg = document.querySelector('#dist-img');
const rayonEchelleSpan = document.querySelector('#rayon-span');
const rayonEchelleImg = document.querySelector('#rayon-img');
const timeEchelleP = document.querySelector('#time');

// Settings
let updateInterval = updateTimeInput.value; // [s]
const echelleDist = 4e8; // [m/px]
const echelleRayons = 4e6; // [m/px]
let echelleTemps = echellleTimeInput.value; // secondes simulées par secondes réeles
let traineeLength = traineeLengthInput.value; // [ops]

// Init
let boucle;

resizeCanvas();

distEchelleImg.height = 25; // [px]
distEchelleImg.width = Math.min(Math.max(60, 1/echelleDist), canvas.width / 2); // [px]
distEchelleSpan.innerText = (echelleDist * distEchelleImg.width) / 1000 + ' km (dist): ';

rayonEchelleImg.height = 25; // [px]
rayonEchelleImg.width = Math.min(Math.max(60, 1/echelleRayons), canvas.width / 2); // [px]
rayonEchelleSpan.innerText = (echelleRayons * rayonEchelleImg.width) / 1000 + ' km (rayons): ';

timeEchelleP.innerText = 'Temps: x' + echelleTemps;

const astres = solarSystem;

const trainees = [];
for (let i = 0; i < astres.length; i++) {
    trainees.push([]);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);

settingsBtn.addEventListener('click', () => {
    if (settingsDiv.classList.contains('hidden')) {
        settingsDiv.classList.remove('hidden');
    } else {
        settingsDiv.classList.add('hidden');
    }
});

updateTimeInput.addEventListener('change', () => {
    clearInterval(boucle);
    updateInterval = updateTimeInput.value;
    boucle = setInterval(
        () => {update(); draw();},
        updateInterval * 1000
    );
});
traineeLengthInput.addEventListener('change', () => {
    traineeLength = traineeLengthInput.value;
});
echellleTimeInput.addEventListener('change', () => {
    echelleTemps = echellleTimeInput.value;
    timeEchelleP.innerText = 'Temps: x' + echelleTemps;
})

// Fonction de d'affichage
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    astres.forEach(astre => {
        const xPos = astre.r.x / echelleDist;
        const yPos = astre.r.y / echelleDist;
        const drawRadius = astre.radius / echelleRayons;
        if (!(
            0 < xPos + drawRadius
            && xPos - drawRadius < canvas.width
            && 0 < yPos + drawRadius
            && yPos - drawRadius < canvas.height
        )) return;
        ctx.fillStyle = astre.color;
        ctx.beginPath();
        ctx.arc(
            xPos,
            yPos,
            drawRadius,
            0,
            2 * Math.PI
        );
        ctx.fill();
    })

    for (let i = 0; i < trainees.length; i++) {
        for (let j = 0; j < trainees[i].length; j++) {
            ctx.fillStyle = `rgba(255, 255, 255, ${1 - j / trainees[i].length})`;
            ctx.fillRect(trainees[i][j].x / echelleDist, trainees[i][j].y / echelleDist, 1, 1);
        }
    }
}

// Fonction de physique
function update() {
    for (let i = 0; i < astres.length; i++) {
        trainees[i] = [astres[i].r, ...trainees[i]];
        while (trainees[i].length > traineeLength) {
            trainees[i].pop();
        }
    }

    astres.forEach(astre => {
        // Calculer les forces
        let Fres = Vector2D.zero;
        astres.filter(m => m !== astre).forEach(m => {
            Fres = Fres.add(gravityForce(m, astre));
            Fres = Fres.add(coulombForce(m, astre));
        });

        // Calculer l'accélaration
        const a = Fres.scale(1 / astre.m);
        astre.a = a;
    });
    astres.forEach(astre => {
        // Mettre à jour la vitesse
        astre.v = astre.v.add(astre.a.scale(updateInterval * echelleTemps));

        // Mettre à jour la position
        astre.r = astre.r.add(astre.v.scale(updateInterval * echelleTemps));
    });
}

// Boucle principale
boucle = setInterval(
    () => {update(); draw();},
    updateTimeInput.value * 1000
);