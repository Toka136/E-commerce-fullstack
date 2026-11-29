import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatCardFooter {
  label: string;
  value: string;
  tone?: "default" | "error";
}

interface StatCardProps {
  icon: LucideIcon;
  iconClassName?: string;
  label: string;
  value: string;
  growthPercentage: number;
  isPositiveTrend: boolean;
  footer: StatCardFooter;
}

const FOOTER_TONE_CLASSES: Record<
  NonNullable<StatCardFooter["tone"]>,
  string
> = {
  default: "bg-[#F7FBFE] text-[#64748B] border border-[#E2E8F0]",
  error: "bg-red-50 text-red-700 border border-red-200",
};

export default function StatCard({
  icon: Icon,
  iconClassName = "bg-[#0B66D0]/10 text-[#0B66D0]",
  label,
  value,
  growthPercentage,
  isPositiveTrend,
  footer,
}: StatCardProps) {
  const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown;

  const showGrowth = growthPercentage !== 0;

  return (
    <div className="flex w-full flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm md:w-[80%]">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconClassName}`}
      >
        <Icon className="h-5 w-5" />
      </span>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
          {label}
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-2xl font-bold text-[#0F172A]">
            {value}
          </span>

          {showGrowth && (
            <span
              className={`flex items-center gap-0.5 text-xs font-semibold ${
                isPositiveTrend ? "text-primary" : "text-red-600"
              }`}
            >
              <TrendIcon className="h-3.5 w-3.5" />

              {growthPercentage > 0 ? "+" : ""}
              {growthPercentage}%
            </span>
          )}
        </div>
      </div>

      <div
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium md:w-[40%] ${
          FOOTER_TONE_CLASSES[footer.tone ?? "default"]
        }`}
      >
        <span>{footer.label}</span>
        <span className="font-semibold text-[#0F172A]">{footer.value}</span>
      </div>
    </div>
  );
}