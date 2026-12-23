import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/api/auth";
import { loginSchema } from "@/lib/schemas/auth-schema";
import { useAuth } from "@/hooks/useAuth";
import { useAuthForm } from "@/hooks/useAuthForm";
import { setStoredAccessToken } from "@/lib/auth-token";
import { useState } from "react";
import { toast } from "sonner";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { setAccessToken } = useAuth();

  const doLogin = async (email: string, password: string) => {
    try {
      setLoading(true);
      const result = await login(email, password);
      setAccessToken(result);
      setStoredAccessToken(result);
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const { error, handleSubmit } = useAuthForm(loginSchema, async (data) => {
    doLogin(data.email, data.password);
  });

  const handleDemo = async () => {
    try {
      await doLogin(
        import.meta.env.VITE_DEMO_EMAIL,
        import.meta.env.VITE_DEMO_PASSWORD,
      );
    } catch {
      toast.error("Couldn't start the demo. Please try again.");
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  {/* add reset password to backend and then uncomment this */}
                  {/* <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a> */}
                </div>
                <Input id="password" name="password" type="password" required />
              </Field>
              {error && (
                <p className="text-sm text-red-500 flex justify-center">
                  {error}
                </p>
              )}
              <Field>
                <Button type="submit" disabled={loading}>
                  Login
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  disabled={loading}
                  onClick={handleDemo}
                >
                  Try Demo
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link to={"/register"}>Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
