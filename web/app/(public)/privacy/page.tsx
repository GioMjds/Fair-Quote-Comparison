import { PageHeader } from "@/components/shell/PageHeader";
import { m } from "@/messages/en";

export default function PrivacyPage() {
  return (
    <article className="flex max-w-prose flex-col gap-6">
      <PageHeader title={m.privacy.title} />
      <p role="note" className="rounded-lg border border-dashed p-4 text-muted-foreground">
        {m.privacy.placeholder}
      </p>
      {m.privacy.sections.map((s) => (
        <section key={s.heading}>
          <h2 className="font-semibold">{s.heading}</h2>
          <p className="mt-1">{s.body}</p>
        </section>
      ))}
    </article>
  );
}
