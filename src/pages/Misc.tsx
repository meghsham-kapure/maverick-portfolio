import { PageShell, SectionHeader } from "@/components/layout/PageShell";

const Placeholder = ({ eyebrow, title, message }: { eyebrow: string; title: string; message: string }) => (
  <PageShell>
    <SectionHeader eyebrow={eyebrow} title={title} />
    <div className="info-card text-center py-20">
      <i className="bi bi-cone-striped text-4xl text-accent mb-4 block" />
      <p className="text-muted-foreground">{message}</p>
    </div>
  </PageShell>
);

const Misc = () => (
  <Placeholder
    eyebrow="Misc"
    title="COMING SOON"
    message="This section is under construction."
  />
);

export default Misc;

