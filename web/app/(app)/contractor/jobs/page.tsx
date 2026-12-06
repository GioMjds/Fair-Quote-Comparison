import { RolePage } from "@/components/shell/RolePage";
import { m } from "@/messages/en";

export default function JobsPage() {
  return (
    <RolePage role="contractor" title={m.pages.jobs}>
      <p className="mt-6 text-muted-foreground">{m.common.comingSoon}</p>
    </RolePage>
  );
}
