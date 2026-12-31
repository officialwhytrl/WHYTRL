import { PageSkeleton } from "@/components/widgets/PageSkeleton";

export default function Loading() {
  return <PageSkeleton variant="grid" cards={9} />;
}
