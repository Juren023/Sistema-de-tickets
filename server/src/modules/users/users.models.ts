import type { RowDataPacket } from "mysql2";
import { pool } from "../../config/database";

export interface user extends RowDataPacket {
    id: number;
    name: string;
    email: string;
    password: string;
    role: string;
    create_at: number;
};

export const getAllusers = async () => {
    const rows = (await pool.query<user[]>(
        "SELECT * FROM users"
    ))[0];

    return {
        rows,
    };
};