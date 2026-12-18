import express from "express";
import router from "./routes";
import "dotenv/config";
import {z} from "zod";

const app = express();

app.use(express.json());
app.use(express.static("public"))

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.get("/api", (req, res)=> {
    res.json({message: "hello"});
});

app.use(router);


app.use((err:any, req: any, res: any, next: any) => {
     res.status(err instanceof z.ZodError ? 400 : 500)
     .json({message: "error"});
});

app.listen(4000);
