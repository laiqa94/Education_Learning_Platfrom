import Link from "next/link";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthLayout
      title="Welcome Back"
      description="Enter your credentials to access your account."
      footerText="Don't have an account?"
      footerLink={<Link href="/signup" className="underline underline-offset-4 hover:text-primary">Sign up</Link>}
    >
      <LoginForm />
    </AuthLayout>
  );
}
