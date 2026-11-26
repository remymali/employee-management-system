import {Response,NextFunction} from 'express';
import {AuthenticatedRequest} from  '../middleware/auth.middleware'

import {userRole} from '../types/auth.types'

export const AuthorizeRole=(...allowedRoles: userRole[])=>{
    return (req: AuthenticatedRequest, res: Response, next: NextFunction)=>{
        if(!req.user){
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            })
        }
        if(!allowedRoles.includes(req.user.role as userRole)){
            return res.status(403).json({
                success:false,
                message: "You do not have permission to perform this action"
            })
        }
        next();
    }
}