"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Calculator, AlertCircle, ArrowRight } from "lucide-react";

type TenureUnit = "years" | "months";

function formatInr(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function EmiEstimator() {
  const [principalInput, setPrincipalInput] = useState<string>("500000");
  const [rateInput, setRateInput] = useState<string>("10.5");
  const [tenureInput, setTenureInput] = useState<string>("5");
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>("years");

  const calculation = useMemo(() => {
    const principal = Number(principalInput);
    const annualRate = Number(rateInput);
    const rawTenure = Number(tenureInput);

    const errors: string[] = [];

    if (!Number.isFinite(principal) || principal <= 0) {
      errors.push("Enter a valid principal amount greater than ₹0.");
    } else if (principal > 500000000) {
      errors.push("Principal amount cannot exceed ₹50,00,00,000 for this estimator.");
    }

    if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 40) {
      errors.push("Enter an illustrative annual interest rate between 0% and 40%.");
    }

    const totalMonths =
      tenureUnit === "years" ? Math.round(rawTenure * 12) : Math.round(rawTenure);

    if (!Number.isFinite(rawTenure) || rawTenure <= 0 || totalMonths < 1) {
      errors.push("Enter a valid tenure of at least 1 month.");
    } else if (totalMonths > 360) {
      errors.push("Tenure cannot exceed 30 years (360 months).");
    }

    if (errors.length > 0) {
      return { valid: false as const, errors };
    }

    let monthlyEmi = 0;
    if (annualRate === 0) {
      monthlyEmi = principal / totalMonths;
    } else {
      const monthlyRate = annualRate / 12 / 100;
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalRepayment = monthlyEmi * totalMonths;
    const totalInterest = Math.max(0, totalRepayment - principal);
    const principalSharePct =
      totalRepayment > 0 ? Math.round((principal / totalRepayment) * 100) : 100;

    return {
      valid: true as const,
      principal,
      annualRate,
      totalMonths,
      monthlyEmi,
      totalInterest,
      totalRepayment,
      principalSharePct,
    };
  }, [principalInput, rateInput, tenureInput, tenureUnit]);

  const handleUnitChange = (nextUnit: TenureUnit) => {
    if (nextUnit === tenureUnit) return;
    const numeric = Number(tenureInput);
    if (Number.isFinite(numeric) && numeric > 0) {
      if (nextUnit === "months") {
        setTenureInput(String(Math.round(numeric * 12)));
      } else {
        setTenureInput(String(Math.max(1, Math.round((numeric / 12) * 10) / 10)));
      }
    }
    setTenureUnit(nextUnit);
  };

  return (
    <section
      id="emi-estimator"
      aria-labelledby="emi-estimator-heading"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-8 lg:p-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#102D52]/10 px-3 py-1 text-xs font-semibold text-[#102D52]">
            <Calculator className="h-3.5 w-3.5 text-[#C71F29]" aria-hidden="true" />
            <span>Interactive Planning Tool</span>
          </span>
          <h2
            id="emi-estimator-heading"
            className="mt-3 font-display text-2xl font-bold text-[#102D52] sm:text-3xl"
          >
            Illustrative EMI Estimator
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Estimate monthly instalments using the standard reducing-balance
            formula, including a 0% interest scenario.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <label
              htmlFor="emi-principal"
              className="block text-sm font-semibold text-[#102D52]"
            >
              Principal Amount (INR ₹)
            </label>
            <input
              id="emi-principal"
              type="number"
              min={1000}
              max={500000000}
              step={10000}
              value={principalInput}
              onChange={(e) => setPrincipalInput(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base font-medium text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {[200000, 500000, 1500000, 5000000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setPrincipalInput(String(preset))}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#102D52] hover:text-[#102D52]"
                >
                  {formatInr(preset)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="emi-rate"
              className="block text-sm font-semibold text-[#102D52]"
            >
              Illustrative Annual Interest Rate (% p.a.)
            </label>
            <input
              id="emi-rate"
              type="number"
              min={0}
              max={40}
              step={0.1}
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base font-medium text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {[0, 8.5, 10.5, 14].map((presetRate) => (
                <button
                  key={presetRate}
                  type="button"
                  onClick={() => setRateInput(String(presetRate))}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#102D52] hover:text-[#102D52]"
                >
                  {presetRate}%
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="emi-tenure"
                className="block text-sm font-semibold text-[#102D52]"
              >
                Tenure ({tenureUnit === "years" ? "Years" : "Months"})
              </label>
              <div
                role="group"
                aria-label="Tenure unit"
                className="inline-flex rounded-lg border border-slate-200 bg-[#F4F7FA] p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => handleUnitChange("years")}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    tenureUnit === "years"
                      ? "bg-[#102D52] text-white"
                      : "text-slate-600 hover:text-[#102D52]"
                  }`}
                >
                  Years
                </button>
                <button
                  type="button"
                  onClick={() => handleUnitChange("months")}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    tenureUnit === "months"
                      ? "bg-[#102D52] text-white"
                      : "text-slate-600 hover:text-[#102D52]"
                  }`}
                >
                  Months
                </button>
              </div>
            </div>
            <input
              id="emi-tenure"
              type="number"
              min={1}
              max={tenureUnit === "years" ? 30 : 360}
              step={tenureUnit === "years" ? 1 : 1}
              value={tenureInput}
              onChange={(e) => setTenureInput(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base font-medium text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20"
            />
          </div>
        </div>

        {/* Output */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#102D52] p-6 text-white sm:p-8 lg:col-span-6">
          {!calculation.valid ? (
            <div className="space-y-3 rounded-xl border border-red-400/40 bg-red-950/40 p-4 text-sm text-red-100">
              <div className="flex items-center gap-2 font-semibold text-white">
                <AlertCircle className="h-5 w-5 text-[#C71F29]" aria-hidden="true" />
                <span>Please check your inputs</span>
              </div>
              <ul className="list-disc space-y-1 pl-5">
                {calculation.errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Estimated Monthly EMI ({calculation.totalMonths} months)
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                {formatInr(calculation.monthlyEmi)}
                <span className="text-base font-normal text-slate-300"> / mo</span>
              </p>

              {/* Ratio Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Principal ({calculation.principalSharePct}%)</span>
                  <span>
                    Interest ({100 - calculation.principalSharePct}%)
                  </span>
                </div>
                <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full bg-[#137B58] transition-all duration-300"
                    style={{ width: `${calculation.principalSharePct}%` }}
                  />
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-slate-300">Principal Amount</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                    {formatInr(calculation.principal)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-300">Total Interest</dt>
                  <dd className="mt-1 font-display text-sm font-bold text-emerald-300 sm:text-base">
                    {formatInr(calculation.totalInterest)}
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-xs text-slate-300">Total Repayment</dt>
                  <dd className="mt-1 font-display text-base font-bold text-white">
                    {formatInr(calculation.totalRepayment)}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="text-xs leading-relaxed text-slate-300">
              <strong>Disclaimer:</strong> Figures shown are illustrative estimates
              only, exclude applicable processing fees, taxes, insurance, and
              other charges, and do not constitute a loan offer or sanction.
            </p>
            <Link
              href="/contact?service=General+Consultation"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#C71F29] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a91922]"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
