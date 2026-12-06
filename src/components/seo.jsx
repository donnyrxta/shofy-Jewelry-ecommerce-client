import Head from "next/head";

export default function SEO({ pageTitle = "ZMI Relief Maps | 3D Geological Relief Maps of Zimbabwe", description = "Hand-finished raised-relief maps of Zimbabwe's mining ground, printed to order by Zimbabwe Mining Intelligence. Kwekwe Gold Belt, A3, from US$400." }) {
  const title = pageTitle.includes("ZMI Relief Maps") ? pageTitle : `${pageTitle} · ZMI Relief Maps`;
  return <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#F7F7F2" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <link rel="icon" href="/assets/brand/ZMI_favicon.svg" />
  </Head>;
}
