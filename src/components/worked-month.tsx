/**
 * A worked example with the app's own rules (PayrollEngine.kt:51): a half day pays 0.5,
 * overtime is daily wage / 8 x 1.5, and only approved days count.
 */
// The fill shape shows the status, so it does not depend on colour.
const fullBox = "border border-green bg-mint text-ink";
const halfBox = "border border-green bg-linear-to-t from-mint from-50% to-white to-50% text-ink";

const halfDays = [9, 19];
const absentDays = [10, 21, 30];
const sundays = [6, 13, 20, 27];

function statusOf(day: number) {
  if (halfDays.includes(day)) return { label: "half day", className: halfBox };
  if (absentDays.includes(day)) return { label: "absent", className: "border border-dashed border-field text-ink-soft" };
  if (sundays.includes(day)) return { label: "not marked", className: "text-ink-soft" };
  return { label: "present", className: fullBox };
}

const rows = [
  { label: "Days worked", detail: "23 payable days × ₹600", amount: "₹13,800" },
  { label: "Overtime", detail: "6 hours × ₹112.50", amount: "+₹675" },
  { label: "Expense repaid", detail: "Tea for site, approved", amount: "+₹80" },
  { label: "Advance recovered", detail: "Instalment for this month", amount: "−₹1,000" },
];

export function WorkedMonth() {
  return (
    <div className="mt-12 grid overflow-hidden rounded-card border border-rule lg:grid-cols-2">
      <div className="p-5 sm:p-8">
        <h3 className="text-heading">1. The days you approved</h3>
        <p className="mt-1 text-ink-soft">December 2026: 22 present, 2 half days, 3 absent. Sundays are unpaid here, so they are not marked.</p>
        <ol className="mt-6 grid grid-cols-7 gap-1.5 text-center text-sm font-medium sm:gap-2">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
            const status = statusOf(day);
            return (
              // 1 December 2026 is a Tuesday.
              <li key={day} className={`flex aspect-square items-center justify-center rounded-lg ${status.className} ${day === 1 ? "col-start-3" : ""}`}>
                {day}
                <span className="sr-only">, {status.label}</span>
              </li>
            );
          })}
        </ol>
        <ul aria-hidden="true" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
          <li className="flex items-center gap-2"><span className={`size-3.5 rounded ${fullBox}`} />Present</li>
          <li className="flex items-center gap-2"><span className={`size-3.5 rounded ${halfBox}`} />Half day</li>
          <li className="flex items-center gap-2"><span className="size-3.5 rounded border border-dashed border-field" />Absent</li>
          <li>No box: not marked</li>
        </ul>
      </div>
      <div className="border-t-4 border-saffron bg-paper p-5 sm:p-8 lg:border-t-0 lg:border-l-4">
        <h3 className="text-heading">2. The pay it adds up to</h3>
        <p className="mt-1 text-ink-soft">Daily wage ₹600, overtime at 1.5 times</p>
        <dl className="money mt-6">
          {rows.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-rule py-4">
              <dt>
                <span className="font-semibold">{row.label}</span>
                <span className="block text-sm text-ink-soft">{row.detail}</span>
              </dt>
              <dd className="text-lg font-medium whitespace-nowrap">{row.amount}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 pt-6">
            <dt className="font-display text-xl font-bold">Net pay</dt>
            <dd className="font-display text-3xl font-bold whitespace-nowrap text-green">₹13,555</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
