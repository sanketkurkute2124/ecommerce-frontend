import { useMutation } from "@tanstack/react-query";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { loginCustomer } from "../api/CustomerService";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

const loginSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

function LoginPage() {
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (values) => loginCustomer({
      Email: values.email,
      Password: values.password,
    }),
    onSuccess: (res) => {
      if (res.data?.Success === true || res.data?.success === true) {
        const cid = res.data.Data.CustomerId;
        const token = res.data.Data?.Token || res.data.Data?.token;

        localStorage.setItem("customerId", cid);
        localStorage.setItem("customerName", res.data.Data.CustomerName);
        if (token) {
          localStorage.setItem("token", token);
        }

        navigate("/products");
      } else {
        throw new Error(res.data.Errors?.[0] || res.data.errors?.[0] || "Invalid login.");
      }
    },
    onError: (error) => {
      console.error("Login error:", error);
    },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginSchema}
            onSubmit={(values) => {
              loginMutation.mutate(values);
            }}
          >
            {({ errors, touched }) => (
              <Form className="space-y-4">
                {loginMutation.isError && (
                  <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">
                    {loginMutation.error.message || "Login failed. Please try again."}
                  </p>
                )}

                <div className="space-y-2">
                  <Field
                    as={Input}
                    type="email"
                    name="email"
                    placeholder="Email"
                    className={errors.email && touched.email ? "border-red-500" : ""}
                  />
                  <ErrorMessage name="email" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field
                    as={Input}
                    type="password"
                    name="password"
                    placeholder="Password"
                    className={errors.password && touched.password ? "border-red-500" : ""}
                  />
                  <ErrorMessage name="password" component="p" className="text-sm text-red-600" />
                </div>

                <Button type="submit" className="w-full" disabled={loginMutation.isPending}>
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </Button>
              </Form>
            )}
          </Formik>

          <p className="mt-4 text-center text-sm text-gray-600">
            Don’t have an account? <Link to="/register" className="font-medium text-blue-600">Register</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default LoginPage;
