import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { faqs } from "../data";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="questions" className="px-4 py-20 sm:px-6 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mono-label text-[#6b7280]">Questions</p>
            <h2 className="section-heading mt-4 text-[#111827]">
              Questions before you connect.
            </h2>
          </div>
          <p className="body-3 max-w-[560px] text-[#4b5563] md:justify-self-end">
            Short answers about access, data, and what happens after you park.
          </p>
        </div>

        <div className="mt-12 grid gap-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={faq.question}
                className={`reveal rounded-[8px] border border-black transition-colors duration-200 ${
                  isOpen ? "bg-black text-white" : "bg-white text-[#111827]"
                }`}
                style={{ transitionDelay: `${Math.min(index * 40, 280)}ms` }}
              >
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 rounded-[8px] p-5 text-left sm:p-6"
                  >
                    <span className="title-2 text-balance">{faq.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ${
                        isOpen ? "rotate-45 border-white/30 text-white" : "border-black text-[#111827]"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus size={16} weight="bold" />
                    </span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isOpen}
                  className="faq-answer px-5 pb-5 sm:px-6 sm:pb-6"
                >
                  <p className={`body-3 max-w-[680px] ${isOpen ? "text-white/65" : "text-[#4b5563]"}`}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
