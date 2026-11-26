import {Select, Typography} from 'antd';
import { useField } from 'formik';

interface FormikSelectProps{
name:string;
label: string;
placeholder?:string;
options:{
    label:string;
    value: string;
}[]
allowClear?:boolean;
}

const FormikSelect: React.FC<FormikSelectProps> =({
    name,
    label,
    placeholder,
    options,
    allowClear=false
})=>{
    const[field,meta,helpers]=useField(name);
    const hasError= Boolean(meta.touched && meta.error)
    return(
        <div style={{ marginTop: '20px'}}>
            <Typography.Text>{label}</Typography.Text>
            <Select
                style={{width:'100%'}}
                placeholder={placeholder}
                options={options}
                value={field.value || undefined}
                onChange={(value)=>helpers.setValue(value)}
                onBlur={()=>helpers.setTouched(true) }
                allowClear={allowClear}
                status={hasError?"error":""}
                />
                {hasError &&(
                    <Typography.Text type="danger">
                        {meta.error}
                    </Typography.Text>
                )}
        </div>
    )
}
export default FormikSelect