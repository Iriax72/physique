import { Vector2D } from "./Vector.js";
import { Matiere } from "./Matiere.js";

// Références DOM
const canvas = document.querySelector('#simulation-canvas');
const ctx = canvas.getContext('2d');

// init
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Settings
const drawInterval = 0.1; // [s]
const updateInterval = 0.4; // [s]

// Constantes
const G = 0.00000000006674;
const K = 8988000000;

const matieres = [];

// Valeurs au bol pour tester :
matieres.push(
    new Matiere(
        500000000000,
        0,
        new Vector2D(20, 30),
        Vector2D.zero,
        20,
    ),
    new Matiere(
        50000000000,
        8,
        new Vector2D(300, 320),
        new Vector2D(-2, 4),
        9,
        'white'
    )
);

// Utilitaire
function dist (m1, m2) {
    return m1.r.soustr(m2.r).norm();
}

// Forces
/**
 * gravityForce
 * @param {Matiere} m1 
 * @param {Matiere} m2 
 * @returns La force de gravité que m1 exerce sur m2 (vectorielle)
 */
function gravityForce (m1, m2) {
    const intencity = G * m1.m * m2.m / dist(m1, m2)**2;
    const dir = m1.r.soustr(m2.r).normalize();

    return dir.scale(intencity);
}

/**
 * coulombForce
 * @param {Matiere} q1 
 * @param {Matiere} q2 
 * @returns La force de coulomb que q1 exerce sur q2 (vectorielle)
 */
function coulombForce (q1, q2) {
    const intencity = K * q1.q * q2.q / dist(q1, q2)**2;
    const dir = q1.r.soustr(q2.r).normalize();

    return dir.scale(intencity);
}

// Boucle de dessin
setInterval(() => {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.height);
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.height);

    matieres.forEach(matiere => {
        if (!(
            0 < matiere.r.x
            && matiere.r.x < canvas.width
            && 0 < matiere.r.y
            && matiere.r.y < canvas.height
        )) return;
        ctx.fillStyle = matiere.color;
        ctx.fillRect(matiere.r.x - matiere.radius/2, matiere.r.y - matiere.radius/2, matiere.radius, matiere.radius);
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

        // Mettre à jour la vitesse
        matiere.v = matiere.v.add(a.scale(updateInterval));

        // Mettre à jour la position
        matiere.r = matiere.r.add(matiere.v.scale(updateInterval));

    });
}, updateInterval * 1000);