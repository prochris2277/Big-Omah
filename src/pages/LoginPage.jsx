import { Navigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoginForm } from "@/components/auth/LoginForm";
import { useIsAuthenticated } from "@/stores/authStore";

export function LoginPage() {
  const isAuthenticated = useIsAuthenticated();

  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  return (
    <div className="mx-auto flex max-w-md px-4 py-16 lg:px-6">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-xl">Sign in to your account</CardTitle>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
