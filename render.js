import { gravityForce, coulombForce } from "./physics.js";
import { Vector2D } from "./Vector.js";
import { astres as astreData, createAstre } from './astres.js';

// Références DOM
const canvas = document.querySelector('#simulation-canvas');
const ctx = canvas.getContext('2d');
const distEchelleSpan = document.querySelector('#dist-span');
const distEchelleImg = document.querySelector('#dist-img');
const rayonEchelleSpan = document.querySelector('#rayon-span');
const rayonEchelleImg = document.querySelector('#rayon-img');
const timeEchelleP = document.querySelector('#time');

// Settings
const drawInterval = 0.02; // [s]
const updateInterval = 0.02; // [s]
const echelleDist = 4.5e8; // [m/px]
const echelleRayons = 3.5e6; // [m/px]
const echelleTemps = 60 * 60 * 24 * 20; // secondes simulées par secondes réeles
const traineeLength = 400; // [ops]

// Init
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

distEchelleImg.height = 25; // [px]
distEchelleImg.width = Math.min(Math.max(60, 1/echelleDist), canvas.width / 2); // [px]
distEchelleSpan.innerText = (echelleDist * distEchelleImg.width) / 1000 + ' km (dist): ';

rayonEchelleImg.height = 25; // [px]
rayonEchelleImg.width = Math.min(Math.max(60, 1/echelleRayons), canvas.width / 2); // [px]
rayonEchelleSpan.innerText = (echelleRayons * rayonEchelleImg.width) / 1000 + ' km (rayons): ';

timeEchelleP.innerText = 'Temps: x' + echelleTemps;

const astres = [
    createAstre(astreData.sun, new Vector2D(0, 0), Vector2D.zero),
    createAstre(astreData.earth, new Vector2D(1.5e11, 0), new Vector2D(0, 2.9722e4)),
    createAstre(astreData.mars, new Vector2D(0, 2.279e11), new Vector2D(2.41e4, 0)),
    createAstre(astreData.moon, new Vector2D(1.5e11 + 3.844e8, 0), new Vector2D(0, 2.9722e4 + 1.02e3))
];

const trainees = [];
for (let i = 0; i < astres.length; i++) {
    trainees.push([]);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);

// Boucle de dessin
setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < trainees.length; i++) {
        for (let j = 0; j < trainees[i].length; j++) {
            ctx.fillStyle = `rgba(255, 255, 255, ${1 - j / trainees[i].length})`;
            ctx.fillRect(trainees[i][j].x / echelleDist, trainees[i][j].y / echelleDist, 1, 1);
        }
    }

    astres.forEach(astre => {
        const xPos = astre.r.x / echelleDist;
        const yPos = astre.r.y / echelleDist;
        if (!(
            0 < xPos + astre.radius
            && xPos - astre.radius < canvas.width
            && 0 < yPos + astre.radius
            && yPos - astre.radius < canvas.height
        )) return;
        ctx.fillStyle = astre.color;
        ctx.beginPath();
        ctx.arc(
            xPos,
            yPos,
            astre.radius / echelleRayons,
            0,
            2 * Math.PI
        );
        ctx.fill();
    })
}, drawInterval * 1000);

// Boucle de physique
setInterval(() => {
    for (let i = 0; i < astres.length; i++) {
        trainees[i] = [astres[i].r, ...trainees[i]];
        if (trainees[i].length > traineeLength) {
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
}, updateInterval * 1000);