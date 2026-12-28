import { DevelopersDirectory } from "@/components/developers/DevelopersDirectory";
import { PageShell } from "@/components/shell/PageShell";

export default function DevelopersPage() {
  return (
    <PageShell>
      <DevelopersDirectory />
    </PageShell>
  );
}
