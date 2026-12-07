import { COMMON_FAQS } from "@/data/catalog/seo-content";

export default function ReliefFaq({ faqs = COMMON_FAQS, id = "questions" }) {
  return <section className="zmi-faq" id={id} aria-labelledby={`${id}-title`}>
    <p className="zmi-eyebrow">Questions</p>
    <h2 id={`${id}-title`}>Before you request a map.</h2>
    <div>{faqs.map(({ question, answer }) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}</div>
  </section>;
}
