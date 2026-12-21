import { PageHeading } from "../components/ui/PageHeading";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageHeading
        eyebrow="Portfolio foundation"
        title={title}
        description={description}
      />
      <div className="mt-12 border-t border-line pt-8">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          This route is ready for its phase-specific content.
        </p>
      </div>
    </div>
  );
}
