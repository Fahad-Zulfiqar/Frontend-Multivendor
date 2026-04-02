import { useEffect, useState } from "react";

type TimeLeft = {
  total: number;
  hours: string;
  minutes: string;
  seconds: string;
};

type CountDownProps = {
  discountText?: string;
  saleText?: string;
  durationMinutes?: number;
};

const formatTimeLeft = (endTime: number): TimeLeft => {
  const total = Math.max(endTime - Date.now(), 0);

  const hours = String(Math.floor(total / (1000 * 60 * 60))).padStart(2, "0");
  const minutes = String(
    Math.floor((total % (1000 * 60 * 60)) / (1000 * 60)),
  ).padStart(2, "0");
  const seconds = String(Math.floor((total % (1000 * 60)) / 1000)).padStart(
    2,
    "0",
  );

  return { total, hours, minutes, seconds };
};

const CountDown = ({
  discountText = "70% OFF",
  saleText = "Sale Might End In",
  durationMinutes = 30,
}: CountDownProps) => {
  // Create the end time once when the component mounts
  const [endTime] = useState(() => Date.now() + durationMinutes * 60 * 1000);

  // Initialize the countdown immediately, so no sync setState is needed in useEffect
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    formatTimeLeft(endTime),
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const next = formatTimeLeft(endTime);
      setTimeLeft(next);

      if (next.total <= 0) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [endTime]);

  return (
    <div className="w-full rounded-md bg-[#22c55e] px-4 py-2 shadow-sm">
      <div className="flex min-h-3 flex-wrap items-center justify-between gap-3 text-white sm:flex-nowrap">
        <span className="shrink-0 text-sm font-bold sm:text-base">
          {discountText}
        </span>
        <div className="flex gap-2 items-center">
          <p className="flex-1 text-center text-sm font-medium sm:text-base">
            {saleText}
          </p>

          <div
            aria-live="polite"
            className="shrink-0 tabular-nums text-lg font-bold tracking-wide sm:text-base"
          >
            {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountDown;
