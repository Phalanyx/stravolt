import { tagline } from "../data";
import { useTaglineReveal } from "../hooks";

const sentences = tagline.split(". ").map((line) => `${line.replace(/\.$/, "")}.`);

export default function TaglineReveal() {
  useTaglineReveal();

  let wordIndex = 0;
  const lines = sentences.map((line) =>
    line.split(" ").map((word) => {
      const index = wordIndex;
      wordIndex += 1;
      return { word, index };
    })
  );

  return (
    <section className="bg-[#131209] px-4 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <p className="caption-3 uppercase tracking-[0.16em] text-[#c9f24d]">Stravolt, in one line</p>
        <h2 className="section-heading mt-4 max-w-[680px] text-white">
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              {line.map(({ word, index }, indexInLine) => (
                <span key={`${lineIndex}-${indexInLine}`}>
                  <span
                    className="tagline-word"
                    style={{ transitionDelay: `${index * 25}ms` }}
                  >
                    {word}
                  </span>
                  {indexInLine < line.length - 1 ? " " : null}
                </span>
              ))}
              {lineIndex < lines.length - 1 ? " " : null}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
