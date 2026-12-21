import {Router} from "express";
import {prisma} from "./prisma";
import {z} from "zod";

const router = Router();

const schema = z.object({
    name: z.string().trim().min(1),
    type: z.string().trim().min(1),
    cost: z.number().int().min(0)
});

type CarData = z.infer<typeof schema>

router.get("/cars", async (req, res) => {
    res.json(await prisma.car.findMany());
})

router.post("/cars", async (req, res) => {
    const data:CarData = schema.parse(req.body);
    res.json(await prisma.car.create({data}));
});

router.put("/cars/:id", async (req, res) => {
    const data:CarData = schema.parse(req.body);
    const id = Number(req.params.id);
    res.json(await prisma.car.update({where: {id}, data}));
});

router.delete("/cars/:id", async (req, res) => {
    const id = Number(req.params.id);
    res.json(await prisma.car.delete({where: {id}}));
});

export default router;