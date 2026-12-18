import {Router} from "express";
import {prisma} from "./prisma";
import { z } from "zod";

const router = Router();

const schema = z.object({
    name: z.string().min(1),
    cost: z.number().int().min(1),
}
);

router.get("/cars", async (req, res) => {
    res.json( await prisma.car.findMany());
});

router.post("/cars", async(req, res) => {
    const data = schema.parse(req.body);
    res.json(await prisma.car.create({data}));
});

router.put("/cars/:id", async (req, res) => {
    const id = Number(req.params.id);
    const data = schema.parse(req.body);
    res.json(await prisma.car.update({ where: {id}, data})); 
});

router.delete("/cars/:id", async (req, res) => {
    const id = Number(req.params.id);
    res.json(await prisma.car.delete({ where: {id}})); 
});

export default router;
