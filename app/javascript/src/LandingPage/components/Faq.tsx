import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { faqs } from "../data";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="questions" className="px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="reveal grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="caption-3 uppercase tracking-[0.16em] text-[#9b9b9b]">Questions</p>
            <h2 className="section-heading mt-4">Questions before you connect.</h2>
          </div>
          <p className="body-3 max-w-[680px] text-[#9b9b9b] md:justify-self-end">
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
                className="reveal rounded-xl border border-[#272727] bg-[#181818]"
                style={{ transitionDelay: `${Math.min(index * 40, 280)}ms` }}
              >
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl p-6 text-left"
                  >
                    <span className="title-2 text-balance text-white">{faq.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1f1f1f] text-[#c9f24d] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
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
                  className="faq-answer px-6 pb-6"
                >
                  <p className="body-3 max-w-[680px] text-[#9b9b9b]">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
