import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl font-semibold text-accent/20">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-primary">Page not found</h1>
      <p className="mt-2 max-w-md text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
