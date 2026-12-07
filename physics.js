// Constantes
const G = 6.674e-11; // [m^3 / (kg • s^2)]
const K = 8.988e9; // [kg • m^3 / (A^2 • s^4)]

// Utilitaire
function dist(m1, m2) {
    return m1.r.soustr(m2.r).norm();
}

// Forces
/**
 * Force de gravité
 * @param {Matiere} m1 
 * @param {Matiere} m2 
 * @returns La force de gravité que m1 exerce sur m2 (vectorielle)
 */
export function gravityForce(m1, m2) {
    const intencity = this.G * m1.m * m2.m / this.dist(m1.r, m2.r)**2;
    const dir = q1.r.soustr(q2.r).normalize();

    return dir.scale(intencity);
}

/**
 * Force de Coulomb
 * @param {Matiere} q1
 * @param {Matiere} q2 
 * @returns La force de Coulomb que q1 exerce sur q2 (Vectorielle)
 */
export function coulombForce(q1, q2) {
    const intencity = this.K * q1.q * q2.q / this.dist(q1, q2)**2;
    const dir = q1.r.soustr(q2.r).normalize();

    return dir.scale(intencity);
}