export class Vector2D {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    static zero = new Vector2D(0, 0);

    // Norme
    norm() {
        return Math.sqrt(this.x ** 2 + this.y ** 2)
    }

    // Vecteur de longueur 1
    normalize() {
        return this.scale(1/this.norm());
    }

    // Somme vectorielle
    add(v2) {
        return new Vector2D(this.x + v2.x, this.y + v2.y)
    }

    // Soutraction
    soustr(v2) {
        return this.add(v2.reverse());
    }

    // Produit scalaire
    scale(s) {
        return new Vector2D(this.x * s, this.y * s);
    }

    // Meme intensité et direction, autre sens
    reverse() {
        return this.scale(-1);
    }
}