import { Link } from "react-router";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div className="flex max-w-sm flex-col items-center">
        <p
          className="text-7xl font-semibold tracking-tight text-muted-foreground tabular-nums"
          aria-hidden="true"
        >
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance">
          Page Not Found
        </h1>
        <p className="mt-3 text-pretty text-muted-foreground">
          This page doesn’t exist, or you need to sign in to see it.
        </p>
        <Button asChild className="mt-8">
          <Link to="/">Go Back Home</Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFoundPage;
