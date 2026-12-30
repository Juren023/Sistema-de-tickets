import express, { type Request, type Response } from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler.js";
import usersRoutes from "./modules/users/users.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


    app.use("/users", usersRoutes);


app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        error: "Ruta no encontrada",
    });
});

app.use(errorHandler);