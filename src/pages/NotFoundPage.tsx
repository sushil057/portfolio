import { ButtonLink } from "../components/ui/ButtonLink";
import { PageHeading } from "../components/ui/PageHeading";
import { usePageMetadata } from "../hooks/usePageMetadata";

export function NotFoundPage() {
  usePageMetadata({
    title: "Page Not Found",
    description: "The requested page does not exist.",
  });

  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
      <PageHeading
        eyebrow="404"
        title="Page not found"
        description="The requested page does not exist."
      />
      <div className="mt-8">
        <ButtonLink to="/">Return home</ButtonLink>
      </div>
    </div>
  );
}
