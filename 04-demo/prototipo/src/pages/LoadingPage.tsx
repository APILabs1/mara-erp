import { Loader2Icon } from "lucide-react";

const LoadingPage = () => {
  return (
    <main className="grid min-h-svh place-items-center" aria-busy="true">
      <Loader2Icon className="size-6 animate-spin text-muted-foreground" />
      <span className="sr-only">Loading…</span>
    </main>
  );
};

export default LoadingPage;
