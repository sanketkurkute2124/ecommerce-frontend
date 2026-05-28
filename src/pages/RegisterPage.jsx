import { useMutation } from "@tanstack/react-query";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { registerCustomer } from "../api/CustomerService";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

const registerSchema = Yup.object({
  FirstName: Yup.string().required("First name is required"),
  LastName: Yup.string().required("Last name is required"),
  Email: Yup.string().email("Invalid email address").required("Email is required"),
  PhoneNumber: Yup.string().required("Phone number is required"),
  DateOfBirth: Yup.string().required("Date of birth is required"),
  Password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

function RegisterPage() {
  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: (values) => registerCustomer(values),
    onSuccess: (response) => {
      const success = response.data?.Success ?? response.data?.success;
      if (success) {
        alert("Registration successful! Please login.");
        navigate("/login");
      } else {
        throw new Error(response.data?.Errors?.[0] || response.data?.errors?.[0] || "Registration failed");
      }
    },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <Formik
            initialValues={{
              FirstName: "",
              LastName: "",
              Email: "",
              PhoneNumber: "",
              DateOfBirth: "",
              Password: "",
            }}
            validationSchema={registerSchema}
            onSubmit={(values) => registerMutation.mutate(values)}
          >
            {({ errors, touched }) => (
              <Form className="space-y-3">
                {registerMutation.isError && (
                  <p className="rounded-md bg-red-100 px-3 py-2 text-sm text-red-700">
                    {registerMutation.error.message || "Registration failed. Server error."}
                  </p>
                )}

                <div className="space-y-2">
                  <Field as={Input} name="FirstName" placeholder="First Name" className={errors.FirstName && touched.FirstName ? "border-red-500" : ""} />
                  <ErrorMessage name="FirstName" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field as={Input} name="LastName" placeholder="Last Name" className={errors.LastName && touched.LastName ? "border-red-500" : ""} />
                  <ErrorMessage name="LastName" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field as={Input} type="email" name="Email" placeholder="Email" className={errors.Email && touched.Email ? "border-red-500" : ""} />
                  <ErrorMessage name="Email" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field as={Input} name="PhoneNumber" placeholder="Phone Number" className={errors.PhoneNumber && touched.PhoneNumber ? "border-red-500" : ""} />
                  <ErrorMessage name="PhoneNumber" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field as={Input} type="date" name="DateOfBirth" className={errors.DateOfBirth && touched.DateOfBirth ? "border-red-500" : ""} />
                  <ErrorMessage name="DateOfBirth" component="p" className="text-sm text-red-600" />
                </div>

                <div className="space-y-2">
                  <Field as={Input} type="password" name="Password" placeholder="Password" className={errors.Password && touched.Password ? "border-red-500" : ""} />
                  <ErrorMessage name="Password" component="p" className="text-sm text-red-600" />
                </div>

                <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
                  {registerMutation.isPending ? "Registering..." : "Register"}
                </Button>
              </Form>
            )}
          </Formik>

          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account? <Link to="/login" className="font-medium text-blue-600">Login</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default RegisterPage;
