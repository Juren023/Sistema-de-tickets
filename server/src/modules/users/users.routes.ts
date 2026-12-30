import { Router } from "express";
import { listaUsers } from "./users.controller";


const router = Router();

router.get("/", listaUsers);

export default router;