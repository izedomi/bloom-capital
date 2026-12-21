"use client";

import { useState } from "react";

const AMOUNTS = [10000, 50000, 250000, 1000000];
const TERMS = [6, 12, 24];
const RATES = [12, 15, 18, 22];

const naira = (n: number) => "₦" + Math.round(n).toLocaleString("en-NG");

function Options<T extends number>({
  legend,
  values,
  selected,
  onPick,
  format,
}: {
  legend: string;
  values: T[];
  selected: number;
  onPick: (i: number) => void;
  format: (v: T) => string;
}) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="options">
        {values.map((v, i) => (
          <button key={v} type="button" className="pill" aria-pressed={i === selected} onClick={() => onPick(i)}>
            {format(v)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ReturnsCalculator() {
  const [amt, setAmt] = useState(1);
  const [term, setTerm] = useState(1);
  const [rate, setRate] = useState(2);

  const principal = AMOUNTS[amt];
  const months = TERMS[term];
  const r = RATES[rate];
  const earned = (principal * r * months) / 100 / 12;

  return (
    <div className="calc">
      <Options legend="Amount" values={AMOUNTS} selected={amt} onPick={setAmt} format={naira} />
      <Options legend="Duration" values={TERMS} selected={term} onPick={setTerm} format={(v) => `${v} months`} />
      <Options legend="Expected ROI (per year)" values={RATES} selected={rate} onPick={setRate} format={(v) => `${v}%`} />
      <div className="calc-result" aria-live="polite">
        <div>
          <div className="muted" style={{ fontSize: 13 }}>You could get back at {r}% ROI</div>
          <div className="calc-total">{naira(principal + earned)}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="muted" style={{ fontSize: 13 }}>Earnings</div>
          <div className="calc-earned">+{naira(earned)}</div>
        </div>
      </div>
      <p className="muted" style={{ fontSize: 12, margin: "12px 0 0" }}>
        ROI options are illustrative. Each project sets its own rate, and returns are not guaranteed.
      </p>
    </div>
  );
}
