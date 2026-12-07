import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";

export default function NotFound() {
  return <ReliefLayout><SEO pageTitle="Map Area Not Found | ZMI Relief Maps" noIndex /><main className="zmi-page"><div className="container"><p className="zmi-eyebrow">ZMI Relief Maps / 404</p><h1>That ground is not listed.</h1><p className="zmi-section-lede">Return to the relief map catalogue or request an area directly.</p><Link className="zmi-button zmi-button-primary" href="/shop">EXPLORE RELIEF MAPS ↗</Link></div></main></ReliefLayout>;
}
