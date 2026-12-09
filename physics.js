// Constantes
const G = 6.674e-11; // [m^3 / (kg • s^2)]
const K = 8.988e9; // [kg • m^3 / (A^2 • s^4)]

// Utilitaire
function dist(a1, a2) {
    return a1.r.soustr(a2.r).norm();
}

// Forces
/**
 * Force de gravité
 * @param {Astre} a1 
 * @param {Astre} a2 
 * @returns La force de gravité que a1 exerce sur a2 (vectorielle)
 */
export function gravityForce(a1, a2) {
    const intensity = G * a1.m * a2.m / dist(a1, a2) ** 2;
    const dir = a1.r.soustr(a2.r).normalize();

    return dir.scale(intensity);
}

/**
 * Force de Coulomb
 * @param {Astre} a1
 * @param {Astre} a2 
 * @returns La force de Coulomb que q1 exerce sur q2 (Vectorielle)
 */
export function coulombForce(a1, a2) {
    const intensity = K * a1.q * a2.q / dist(a1, a2) ** 2;
    const dir = a1.r.soustr(a2.r).normalize();

    return dir.scale(intensity);
}