import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

export interface CountUpValueProps {
  value: string;
  className?: string;
  durationMs?: number;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
  thousandsSeparator: '.' | ',' | null;
  decimalSeparator: '.' | ',' | null;
  decimals: number;
}

function parseNumericMetric(raw: string): ParsedMetric | null {
  // Bail on composite ranges, ratios, or state transitions (e.g. "2 → 1", "4/5", "2015–2024")
  if (/[→/–—]/.test(raw)) return null;

  const match = raw.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
  if (!match) return null;

  const [, prefix, numRaw, suffix] = match;

  let thousandsSeparator: '.' | ',' | null = null;
  let decimalSeparator: '.' | ',' | null = null;
  let decimals = 0;
  let normalized = numRaw;

  const dotCount = (numRaw.match(/\./g) ?? []).length;
  const commaCount = (numRaw.match(/,/g) ?? []).length;

  if (dotCount > 0 && commaCount > 0) {
    const lastDot = numRaw.lastIndexOf('.');
    const lastComma = numRaw.lastIndexOf(',');
    if (lastComma > lastDot) {
      thousandsSeparator = '.';
      decimalSeparator = ',';
      decimals = numRaw.length - lastComma - 1;
      normalized = numRaw.replace(/\./g, '').replace(',', '.');
    } else {
      thousandsSeparator = ',';
      decimalSeparator = '.';
      decimals = numRaw.length - lastDot - 1;
      normalized = numRaw.replace(/,/g, '');
    }
  } else if (dotCount > 0) {
    const parts = numRaw.split('.');
    const lastPart = parts[parts.length - 1] ?? '';
    if (dotCount > 1 || lastPart.length === 3) {
      thousandsSeparator = '.';
      normalized = numRaw.replace(/\./g, '');
    } else {
      decimalSeparator = '.';
      decimals = lastPart.length;
    }
  } else if (commaCount > 0) {
    const parts = numRaw.split(',');
    const lastPart = parts[parts.length - 1] ?? '';
    if (commaCount > 1 || lastPart.length === 3) {
      thousandsSeparator = ',';
      normalized = numRaw.replace(/,/g, '');
    } else {
      decimalSeparator = ',';
      decimals = lastPart.length;
      normalized = numRaw.replace(',', '.');
    }
  }

  const target = Number.parseFloat(normalized);
  if (!Number.isFinite(target)) return null;

  return {
    prefix,
    target,
    suffix,
    thousandsSeparator,
    decimalSeparator,
    decimals,
  };
}

function formatMetricNumber(current: number, parsed: ParsedMetric): string {
  const fixed =
    parsed.decimals > 0
      ? current.toFixed(parsed.decimals)
      : String(Math.round(current));

  const [intPartRaw, fracPart] = fixed.split('.');
  let intPart = intPartRaw ?? '0';

  if (parsed.thousandsSeparator) {
    intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, parsed.thousandsSeparator);
  }

  const formattedNumber =
    fracPart !== undefined && parsed.decimalSeparator
      ? `${intPart}${parsed.decimalSeparator}${fracPart}`
      : intPart;

  return `${parsed.prefix}${formattedNumber}${parsed.suffix}`;
}

/**
 * Parses numeric KPI strings ("2", "130+", "6.700+", "6,700+", "9 anos", "9 yrs")
 * and animates smoothly on viewport entry with tabular numerals.
 * Always keeps the verified `value` visible before intersection (never flashes or gets
 * stuck at "0" offscreen), and bypasses animation cleanly under prefers-reduced-motion.
 */
export function CountUpValue({
  value,
  className = '',
  durationMs = 850,
}: CountUpValueProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(spanRef, { once: true, amount: 'some' });

  const parsed = useMemo(() => parseNumericMetric(value), [value]);
  const [displayValue, setDisplayValue] = useState<string>(value);

  // Sync displayValue immediately when locale/value prop changes
  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  useEffect(() => {
    if (!parsed || shouldReduceMotion || !isInView || hasAnimatedRef.current) {
      return;
    }

    hasAnimatedRef.current = true;
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = parsed.target * eased;

      if (progress >= 1) {
        setDisplayValue(value);
        return;
      }

      setDisplayValue(formatMetricNumber(current, parsed));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [durationMs, isInView, parsed, shouldReduceMotion, value]);

  return (
    <span
      ref={spanRef}
      aria-label={value}
      className={`tabular-nums ${className}`.trim()}
    >
      {displayValue}
    </span>
  );
}
