import { ButtonLink, PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero title="This page does not exist" lead="The link may be old, or the address may have a typing error.">
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </PageHero>
  );
}
