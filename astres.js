import { Matiere } from "./Matiere.js";
import { Vector2D } from "./Vector.js";

// Référentiel arbitraire
const sunPosition = new Vector2D(5e11, 8e11);

// Valeurs
const ua = 1.50e11; // [m]
const earthSpeed = 2.9722e4; // [m/s] par rapport au soleil

export const sun = new Matiere(
    1.9884e30, // [kg]
    77, // [C]
    sunPosition, // < [m] ; [m] >
    Vector2D.zero, // < [m/s] ; [m/s] >
    25, // [px]
    'orange'
);

export const earth = new Matiere(
    5.2722e24, // [kg]
    0, // [C]
    sunPosition.add(new Vector2D(ua, 0)),
    new Vector2D(0, earthSpeed),
    5, // [px]
    'blue'
)