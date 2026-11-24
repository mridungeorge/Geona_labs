"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MODEL } from "@/src/config/site";
import { useTypewriter } from "@/lib/hooks";
import { EASE } from "@/lib/motion";
import StatusBadge from "./StatusBadge";

export default function ModelCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const { evalSet, method, runDate } = MODEL.eval;
  const runDetails = [
    evalSet && `Eval set: ${evalSet}`,
    method && `Scoring: ${method}`,
    runDate && `Run: ${runDate}`,
  ].filter((part): part is string => Boolean(part));
  const { rows, typingLine, done } = useTypewriter(MODEL.ticker, inView);

  return (
    <div
      ref={ref}
      id="ism-control-mapper"
      className="card scroll-mt-28 p-5 md:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="display h-item">{MODEL.name}</h3>
          <p className="mt-2 text-[14px] text-[var(--muted)]">{MODEL.headline}</p>
        </div>
        <StatusBadge status="In progress" pulse />
      </div>

      <p className="mt-6 max-w-[68ch] text-[15px] leading-relaxed text-white/70">
        {MODEL.summary}
      </p>

      <dl className="facts-grid mt-8">
        {MODEL.facts.map((fact) =>
          fact.value ? (
          <div key={fact.label} className="fact">
            <dt className="text-[11.5px] leading-none text-[var(--muted)]">
              {fact.label}
            </dt>
            <dd className="mt-2.5 text-[13.5px] leading-snug text-white">
              {fact.value}
            </dd>
          </div>
          ) : null,
        )}
      </dl>

      <div className="mt-6">
        <p className="sr-only">
          Base model Qwen2.5-7B. Method QLoRA. Status: training, evaluation
          pending.
        </p>
        <div className="mb-2 flex items-center justify-between">
          <span className="mono text-[var(--muted)]">current run</span>
          <span className="mono text-[var(--muted)]">
            {done ? "complete" : "running"}
          </span>
        </div>
        <div className="ticker" aria-hidden="true">
          {rows.map((line, index) => (
            <span key={`ticker-${index}`} className="ticker-line">
              {line}
              {index === typingLine ? <span className="caret" /> : null}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-[13px] font-medium text-white">Evaluation</h4>
        <div
          className="table-wrap mt-3"
          role="region"
          aria-label="Evaluation table, scroll horizontally to see every column"
          tabIndex={0}
        >
          <table className="eval-table">
            <caption>{MODEL.eval.caption}</caption>
            <thead>
              <tr>
                <th scope="col">Model</th>
                {MODEL.eval.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODEL.eval.rows.map((row, index) => (
                <motion.tr
                  key={row.model}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: reduced ? 0 : 0.5,
                    ease: EASE,
                    delay: reduced ? 0 : index * 0.08,
                  }}
                  data-reveal
                >
                  <th scope="row">{row.model}</th>
                  {row.values.map((value, valueIndex) => (
                    <td
                      key={`${row.model}-${valueIndex}`}
                      className={value === null ? "pending" : undefined}
                    >
                      {value === null ? "Pending" : value}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {runDetails.length > 0 ? (
          <p className="mt-4 max-w-[80ch] text-[12px] leading-relaxed text-[var(--muted)]">
            {runDetails.join(" · ")}
          </p>
        ) : null}
        <p className="mt-2 max-w-[80ch] text-[12px] leading-relaxed text-[var(--muted)]">
          {MODEL.eval.footnote}
        </p>
      </div>
    </div>
  );
}
