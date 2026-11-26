import type { LoginRequest } from "../../types/auth";
import {Formik,Form} from "formik"
import { loginSchema } from "../../validation/authValidation";
import { Button } from "antd";
import FormikInput from "../common/FormikInput";

interface LoginFormProps{
    onSubmit:(values: LoginRequest)=>Promise<void>
    loading: boolean;
}

const LoginForm: React.FC<LoginFormProps>=(
   {onSubmit,
    loading,
   })=>{
return(
    <Formik<LoginRequest>
        initialValues={{
            email:"",
            password:""
        }}
        validationSchema={loginSchema}
        onSubmit={onSubmit}
        >
        
        {
            ({isSubmitting})=>(
                <Form>
                    <div style={{marginTop: '20px'}}>
                    <FormikInput name="email" type={"email"} placeholder="Enter the email" label="Email"/>
                    <FormikInput name="password" type="password" placeholder="Enter the password" password label="Password"/>
                    <Button type="primary" htmlType="submit" block  loading={loading|| isSubmitting}>Login</Button>
                    </div>
                </Form>
            )
        }

        </Formik>
)
}
export default LoginForm