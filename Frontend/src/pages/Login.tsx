import { useState } from "react";
import { message, Typography, Card } from "antd";
import type { LoginRequest } from "../types/auth";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import LoginForm from "../components/auth/LoginForm"

const {Title} =Typography;
const Login:React.FC = () => {
    const {login, isAuthenticated} = useAuth();
    const navigate = useNavigate();
    const [loading, setIsLoading] = useState(false);

    const handleLogin = async (values:LoginRequest)=>{
        try{
        setIsLoading(true);
        await login(values);
        message.success("Login successful!");
        navigate("/dashboard", {replace:true});
        } catch (error) {
            console.error("Invalid login or password:", error);
            message.error("Invalid login or password");
        } finally {
            setIsLoading(false);
        }

    }
    if (isAuthenticated){
        return <Navigate to="/dashboard" replace />
    }
    return (
        <div
         style={{
                minHeight:'100vh',
                display:"flex",
                justifyContent:'center',
                alignItems:'center',
                background: "#f0f2f5",
                padding: "20px",
            }}>
           <Card  style={{width:400}}>
            <Title type='secondary'>
                 EMS Login
            </Title>
           <Typography.Paragraph  type='secondary'   style={{ textAlign:'center'}}>
             Sign in to your Employee Management System
           </Typography.Paragraph>
           <LoginForm  onSubmit={handleLogin}loading={loading} />
            
           </Card>
        </div>
    );
};

export default Login