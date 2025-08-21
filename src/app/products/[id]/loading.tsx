import { Container, Skeleton } from "@/components/ui";

export default function Loading() {
  return (
    <Container>
      <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-2">
        <div className="rounded-lg">
          <Skeleton className="aspect-square" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-9 w-28" />
        </div>
      </div>
    </Container>
  );
}
