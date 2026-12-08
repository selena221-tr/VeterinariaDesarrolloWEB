import express from "express";
import {
    registrarUsuario,
    iniciarSesion,
    obtenerPerfil,
    confirmarCuenta,
    solicitarRestablecimiento,
    restablecerPassword
} from "../controllers/authController.js";
import verificarToken from "../middleware/authMiddleware.js";
import autorizarRoles from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", registrarUsuario);
router.post("/login", iniciarSesion);

router.get("/perfil", verificarToken, obtenerPerfil);
router.get("/admin", verificarToken, autorizarRoles("administrador"),
        (req, res) => {
            res.json({
                mensaje: "Bienvenido al área de administración"
            });
        });

router.post("/confirm/:token", confirmarCuenta);
router.post("/forgot-password", solicitarRestablecimiento);
router.post("/reset-password/:token", restablecerPassword);

export default router;