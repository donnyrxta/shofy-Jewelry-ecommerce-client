import Head from "next/head";

export default function SEO({ pageTitle = "01GOLD Relief Maps", description = "Source-backed raised-relief geological maps, printed to order by Zimbabwe Mining Intelligence." }) {
  const title = pageTitle === "01GOLD Relief Maps" ? pageTitle : `${pageTitle} · 01GOLD`;
  return <Head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta name="theme-color" content="#F7F7F2" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <link rel="icon" href="/favicon.svg" />
  </Head>;
}
