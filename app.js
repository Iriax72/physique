import { gravityForce, coulombForce } from "./physics.js";
import { Vector2D } from "./Vector.js";
// import { Matiere } from "./Matiere.js";
import { sun, earth } from './astres.js';

// Références DOM
const canvas = document.querySelector('#simulation-canvas');
const ctx = canvas.getContext('2d');
const distEchelleSpan = document.querySelector('#dist-span');
const distEchelleImg = document.querySelector('#dist-img');
const timeEchelleP = document.querySelector('#time');

// Settings
const drawInterval = 0.05; // [s]
const updateInterval = 0.05; // [s]
const echelleDist = 10e8; // [m/px]
const echelleTemps = 60 * 60 * 24 * 20; // secondes simulées par secondes réeles

// Init
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
distEchelleImg.height = 25; // [px]
distEchelleImg.width = Math.min(Math.max(60, 1/echelleDist), canvas.width / 2); // [px]
distEchelleSpan.innerText = (echelleDist * distEchelleImg.width) / 1000 + ' km: ';
timeEchelleP.innerText = 'Temps: x' + echelleTemps;
const matieres = [];

// Valeurs au bol pour tester :
matieres.push(
    sun, earth
    /*
    new Matiere(
        5.2722e24,
        0,
        new Vector2D(2 * 1.50e11, 1.50e11),
        new Vector2D(0, 2.9722e4),
        8,
    ),
    new Matiere(
        1.9884e30,
        8,
        new Vector2D(1.50e11, 1.50e11),
        Vector2D.zero,
        25
    )
    */
);

// Boucle de dessin
setInterval(() => {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.height);

    matieres.forEach(matiere => {
        const xPos = matiere.r.x / echelleDist;
        const yPos = matiere.r.y / echelleDist;
        if (!(
            0 < xPos + matiere.radius
            && xPos - matiere.radius < canvas.width
            && 0 < yPos + matiere.radius
            && yPos - matiere.radius < canvas.height
        )) return;
        ctx.fillStyle = matiere.color;
        ctx.beginPath();
        ctx.arc(
            xPos,
            yPos,
            matiere.radius,
            0,
            2 * Math.PI
        );
        ctx.fill();
    })
}, drawInterval * 1000);

// Boucle de physique
setInterval(() => {
    matieres.forEach(matiere => {
        // Calculer les forces
        let Fres = Vector2D.zero;
        matieres.filter(m => m !== matiere).forEach(m => {
            Fres = Fres.add(gravityForce(m, matiere));
            Fres = Fres.add(coulombForce(m, matiere));
        });

        // Calculer l'accélaration
        const a = Fres.scale(1 / matiere.m);
        matiere.a = a;
    });
    matieres.forEach(matiere => {
        // Mettre à jour la vitesse
        matiere.v = matiere.v.add(matiere.a.scale(updateInterval * echelleTemps));

        // Mettre à jour la position
        matiere.r = matiere.r.add(matiere.v.scale(updateInterval * echelleTemps));
    });
}, updateInterval * 1000);