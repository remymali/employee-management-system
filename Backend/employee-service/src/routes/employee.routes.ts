import { Router } from "express";
import { createEmployeeController ,getAllEmployeesController,getAllEmployeeById,editEmployee,deleteEmployee,getMyProfileController} from "../controllers/employee.controller";
import { AuthenticateToken } from "../middleware/auth.middleware";  
import { AuthorizeRole } from "../middleware/role.middleware";
const router = Router();

router.post("/", AuthenticateToken, AuthorizeRole("Admin","HR"), createEmployeeController);
router.get("/", AuthenticateToken, AuthorizeRole("Admin","HR"),getAllEmployeesController);
router.get("/me", AuthenticateToken, getMyProfileController);
router.get("/:id", AuthenticateToken, AuthorizeRole("Admin","HR"), getAllEmployeeById)
router.put("/:id", AuthenticateToken, AuthorizeRole("Admin","HR"), editEmployee);
router.delete('/:id', AuthenticateToken, AuthorizeRole("Admin"), deleteEmployee);

export default router;