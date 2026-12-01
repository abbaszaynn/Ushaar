import { PageHeader } from "./ui";

export function LegalPage({
  title,
  path,
  updated,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={`Last updated ${updated}`} title={title} crumbs={[{ name: title, path }]} />
      <div className="container-x pb-24">
        <div className="prose-ushar">{children}</div>
      </div>
    </>
  );
}
