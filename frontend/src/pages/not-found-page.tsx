import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function NotFoundPage() {
  const navigate = useNavigate();
  const { accessToken: token } = useAuth();
  console.log(token);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-6xl font-extrabold">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground">
        The page you're looking for doesn't exist or was moved.
      </p>
      <Button
        onClick={() => {
          token ? navigate("/dashboard") : navigate("/login");
        }}
      >
        Back to dashboard
      </Button>
    </div>
  );
}
