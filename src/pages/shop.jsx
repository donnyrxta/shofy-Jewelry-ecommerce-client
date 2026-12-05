import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";

export default function ShopPage() {
  return <ReliefLayout><SEO pageTitle="Relief Maps" /><main className="zmi-page"><div className="container"><p className="zmi-eyebrow">01GOLD / RELIEF MAPS</p><h1>Choose the ground.</h1><p className="zmi-section-lede">Map-backed relief products and request areas, presented through the Shofy catalogue structure.</p></div><ReliefProductGrid /></main></ReliefLayout>;
}

export function getServerSideProps() { return { props: {} }; }
