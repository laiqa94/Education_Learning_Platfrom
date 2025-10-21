import Link from "next/link";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create an account"
      description="Enter your information to create a new account."
      footerText="Already have an account?"
      footerLink={<Link href="/login" className="underline underline-offset-4 hover:text-primary">Log in</Link>}
    >
      <SignupForm />
    </AuthLayout>
  );
}
