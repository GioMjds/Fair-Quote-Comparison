import { RolePage } from "@/components/shell/RolePage";
import { m } from "@/messages/en";

export default function RequestsPage() {
  return (
    <RolePage role="homeowner" title={m.pages.requests}>
      <p className="mt-6 text-muted-foreground">{m.common.comingSoon}</p>
    </RolePage>
  );
}
