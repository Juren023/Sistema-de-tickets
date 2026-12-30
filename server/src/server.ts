import { app } from "./app.js";
import { pool } from "./config/database.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await pool.query("SELECT 1")
        console.log("Conectado existosamente a la base de datos");
        app.listen(PORT, () => {
            console.log(`Servidor ejecutándose en el puerto: ${PORT}`);
        });
    } catch(error) {
        console.log("Error critico al arracar la aplicacion", error);
        process.exit(1)
    }
};

startServer();