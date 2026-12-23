// import { Matiere } from "./Matiere.js";

/*
// Valeurs
const ua = 1.50e11; // [m]
const earthSpeed = 2.9722e4; // [m/s] par rapport au soleil
*/

class Astre {
    a;
    constructor(m, q, r, v, radius, color="white") {
        this.m = m;
        this.q = q;
        this.r = r;
        this.v = v;
        this.radius = radius;
        this.color = color;
    }
}

export function createAstre(astre, r, v) {
    return new Astre(
        astre.m,
        astre.q,
        r,
        v,
        astre.radius,
        astre.color
    );
}

export const astres = {
    Sun: {
        m: 1.9884e30, // [kg]
        q: 77, // [C]
        radius: 6.9634e8, // [m]
        color: "orange"
    },
    Mercury: {
        m: 3.30104e23, // [kg]
        q: 0, // [C]
        radius: 2.4397e6, // [m]
        color: 'lightgrey'
    },
    Venus: {
        m: 4.86732e24, // [kg]
        q: 0, // [C]
        radius: 6.0518e6; // [m]
        color: 'orange'
    },
    Earth: {
        m: 5.2722e24, // [kg]
        q: 0, // [C]
        radius: 6.371e6, // [m]
        color: 'blue'
    },
    Moon: {
        m: 7.35e22, // [kg]
        q: 0, // [C]
        radius: 1.7374e6, // [m]
        color: 'grey'
    },
    Mars: {
        m: 6.418e23, // [kg],
        q: 0, // [C]
        radius: 3.3895e6, // [m]
        color: 'red'
    },
    Jupiter: {
        m: 1.89813e27, // [kg]
        q: 0, // [C]
        radius: 7.1492e7, // [m]
        color: 'orange'
    }
};