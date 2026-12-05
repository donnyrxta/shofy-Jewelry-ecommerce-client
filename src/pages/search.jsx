import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
export default function SearchPage() { return <ReliefLayout><SEO pageTitle="Search relief maps" /><main className="zmi-page"><div className="container"><p className="zmi-eyebrow">01GOLD / SEARCH</p><h1>Find an area.</h1><p className="zmi-section-lede">Use the catalogue to browse source-backed relief-map areas.</p></div><ReliefProductGrid /></main></ReliefLayout>; }
