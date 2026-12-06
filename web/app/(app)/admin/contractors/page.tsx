import { RolePage } from "@/components/shell/RolePage";
import { m } from "@/messages/en";

export default function AdminContractorsPage() {
  return (
    <RolePage role="admin" title={m.pages.adminContractors}>
      <p className="mt-6 text-muted-foreground">{m.common.comingSoon}</p>
    </RolePage>
  );
}
