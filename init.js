import { Vector2D } from "./Vector.js";
import { astres, createAstre } from "./astres.js";

export const solarSystem = [
    createAstre(
        astres.Sun,
        Vector2D.zero,
        Vector2D.zero
    ),
    createAstre(
        astres.Mercury,
        new Vector2D(4.6e10, 0),
        new Vector2D(0, 5.898e4)
    ),
    createAstre(
        astres.Venus,
        new Vector2D(1.08943e11, 0),
        new Vector2D(0, 1.2524e8)
    ),
    createAstre(
        astres.Earth,
        new Vector2D(1.5e11, 0),
        new Vector2D(0, 3.479e4)
    ),
    createAstre(
        astres.Mars,
        new Vector2D(0, 2.279e11),
        new Vector2D(-2.41e4, 0)
    ),
    createAstre(
        astres.Moon,
        new Vector2D(1.5e11 + 3.844e8, 0),
        new Vector2D(0, 2.9722e4 + 1.02e3)
    ),
    createAstre(
        astres.Jupiter,
        new Vector2D(8.161e11, 0),
        new Vector2D(0, 1.2448e4)
    )
]