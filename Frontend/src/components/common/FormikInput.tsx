
import { Input, Typography } from "antd";
import { useField } from "formik";

interface FormikInputProps {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  password?: boolean;
}

const FormikInput: React.FC<FormikInputProps> = ({
  name,
  label,
  placeholder,
  type = "text",
  password = false,
}) => {
  const [field, meta] = useField(name);

  const hasError = Boolean(meta.touched && meta.error);

  return (
    <div style={{ marginBottom: 20 }}>
      <Typography.Text strong>{label}</Typography.Text>

      {password ? (
        <Input.Password
          {...field}
          placeholder={placeholder}
          status={hasError ? "error" : ""}
        />
      ) : (
        <Input
          {...field}
          type={type}
          placeholder={placeholder}
          status={hasError ? "error" : ""}
        />
      )}

      {hasError && (
        <Typography.Text type="danger">
          {meta.error}
        </Typography.Text>
      )}
    </div>
  );
};

export default FormikInput;
