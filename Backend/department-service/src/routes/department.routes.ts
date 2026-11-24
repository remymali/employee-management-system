import {Router} from "express";
import { createDepartment, getAllDepartments, getDepartmentById, updateDepartment, deleteDepartment } from "../controllers/department.controller";

import{ AuthenticateToken } from "../middleware/auth.middleware";
import { AuthorizeRole} from "../middleware/role.middleware";

const departmentRoutes = Router();

departmentRoutes.post("/", AuthenticateToken, AuthorizeRole("Admin"), createDepartment);
departmentRoutes.get("/", AuthenticateToken, AuthorizeRole("Admin"), getAllDepartments);
departmentRoutes.get("/:id", AuthenticateToken, AuthorizeRole("Admin"), getDepartmentById);
departmentRoutes.put("/:id", AuthenticateToken, AuthorizeRole("Admin"), updateDepartment);
departmentRoutes.delete("/:id", AuthenticateToken, AuthorizeRole("Admin"), deleteDepartment);

export default departmentRoutes;