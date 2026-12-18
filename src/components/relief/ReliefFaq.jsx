import { COMMON_FAQS } from "@/data/catalog/seo-content";

export default function ReliefFaq({ faqs = COMMON_FAQS, id = "questions" }) {
  return <section className="zmi-faq" id={id} aria-labelledby={id + "-title"}>
    <div><p className="zmi-eyebrow">Questions</p><h2 id={id + "-title"}>Before you<br />order.</h2></div>
    <div>{faqs.map(({ question, answer }) =>
      <details key={question}><summary>{question}</summary><p>{answer}</p></details>
    )}</div>
  </section>;
}
