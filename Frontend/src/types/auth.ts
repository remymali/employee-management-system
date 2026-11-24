export type UserRole = "Admin" | "HR" | "Employee";

export interface AuthUser{
    userId: string;
    email: string;
    role: UserRole;
    status:"Active" | "Inactive";
}

export interface LoginRequest{
    email: string;
    password: string;
}

export interface LoginResponse{
    success: boolean;
    message: string;
    token: string;
    user: AuthUser;
}