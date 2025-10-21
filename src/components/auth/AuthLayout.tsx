import Link from "next/link";
import { Logo } from "@/components/icons/Logo";

export function AuthLayout({ children, title, description, footerLink, footerText }: { children: React.ReactNode, title: string, description: string, footerText: string, footerLink: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
            <Link href="/" className="flex items-center gap-2 font-semibold font-headline text-xl">
              <Logo className="h-8 w-8 text-primary" />
              <span>LearnAI</span>
            </Link>
            <h1 className="text-2xl font-semibold tracking-tight mt-6 font-headline">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground text-center mt-2">
              {description}
            </p>
        </div>
        
        {children}

        <p className="px-8 text-center text-sm text-muted-foreground mt-6">
          {footerText}{" "}
          {footerLink}
        </p>
      </div>
    </div>
  );
}
