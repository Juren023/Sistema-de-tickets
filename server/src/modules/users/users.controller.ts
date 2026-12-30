import { RequestHandler } from "express";
import { getAllusers } from "./users.models";
import { date, success } from "zod";


export const listaUsers: RequestHandler = async (_req, res, next) => {
    try {
        const { rows } = await getAllusers();

        res.json({
            success: true,
            paginacion: {
                total_filas: rows.length,
            },
            date: rows,
        });
    } catch (error) {
        next(error);
    }
};