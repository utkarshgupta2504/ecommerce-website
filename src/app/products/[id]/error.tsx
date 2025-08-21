"use client";
import { Container, Button } from "@/components/ui";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <Container>
      <div className="space-y-4 py-8 text-center">
        <h2 className="text-lg font-semibold">Something went wrong</h2>
        <p className="text-sm opacity-80">We couldn&apos;t load the product. Please try again.</p>
        <Button onClick={() => reset()}>Retry</Button>
      </div>
    </Container>
  );
}
