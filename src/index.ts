import express from "express";
import type { Express, Request, Response } from "express";
import cors from "cors";
import type { Pet } from "./models/typesAndInterfaces.js";

/**
 * create an express instance that listens at this host:port
 */
const app: Express = express();
const PORT = 5000;
const HOST = "127.0.0.1";

const pets: Pet[] = [
    {
        name: "Fido the cat",
        species: "cat",
        adopted: true,
        age: 3,
    },
    {
        name: "Fido the Dog",
        species: "dog",
        adopted: true,
        age: 4,
    },
];

app.get("/", (req: Request, res: Response<Pet[]>): void => {
    const species = req.query.species;
    if (!species) {
        res.json(pets);
    } else {
        const filtered: Pet[] = pets.filter((p: Pet) => {
            return p.species.toLowerCase() === species?.toLowerCase();
        });
        res.json(filtered);
    }
});

app.get(
    "/:id",
    (
        req: Request<{ id: string }>,
        res: Response<Pet | { message: string }>,
    ): void => {
        const pet: Pet | undefined = pets.find(
            (p: Pet) => p.name === req.params.id,
        );
        if (!pet) {
            res.status(404).json({ message: "Pet not found" });
        } else {
            res.json(pet);
        }
    },
);

app.use((req: Request, res: Response<{ message: string }>): void => {
    res.status(404).json({ message: "404 - Page Not Found" });
});

app.listen(PORT, HOST, startServer);

function startServer(): void {
    try {
        console.log(`Server running on ${HOST}:${PORT}`);
    } catch (error) {
        console.error("Error when starting server");
    }
}
