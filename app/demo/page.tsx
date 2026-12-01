import DemoApp from "@/components/app/DemoApp";
import { pageMetadata, site } from "@/lib/site";

export function generateMetadata() {
  return pageMetadata("demo", "/demo");
}

/** Full-screen live demo: the Pawly app on a full-size iPhone, starting at onboarding. */
export default async function DemoPage() {
  const dict = await site();
  return <DemoApp labels={dict.demoPage} flows={dict.demo} titles={dict.screens} />;
}
