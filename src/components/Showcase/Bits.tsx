import { useEffect, useState, type ReactNode } from "react";
import styled, { keyframes } from "styled-components";
import { ArrowRight } from "lucide-react";
import { useInView, usePrefersReducedMotion } from "./hooks";

/* ---------- Count-up number ---------- */

/** Counts up to a number once it scrolls into view. Text like "40+" keeps its suffix. */
export const CountUp = ({ value }: { value: string }) => {
  const reduce = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLSpanElement>({ once: true });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const counts = Boolean(match);
  const [current, setCurrent] = useState(reduce || !match ? target : 0);

  useEffect(() => {
    if (!counts || reduce || !inView) return;
    const start = performance.now();
    const duration = 1100;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCurrent(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduce, target, counts]);

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      <VisuallyHidden>{value}</VisuallyHidden>
      <span aria-hidden="true">
        {current}
        {match[2]}
      </span>
    </span>
  );
};

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`;

/* ---------- Score ring (Lighthouse-style) ---------- */

const RING = 2 * Math.PI * 42;

/** A Lighthouse score in a ring, drawn when it scrolls into view. Green is Lighthouse's own "good". */
export const ScoreRing = ({
  value,
  label,
}: {
  value: number;
  label: string;
}) => {
  const reduce = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ once: true });
  const drawn = reduce || inView ? value : 0;
  const colour = value >= 90 ? "#0c8a43" : value >= 50 ? "#c76a00" : "#cc2a2a";
  return (
    <Ring ref={ref}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill={`${colour}14`}
          stroke={`${colour}26`}
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={colour}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={RING}
          strokeDashoffset={RING * (1 - drawn / 100)}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <RingValue style={{ color: colour }}>
        <CountUp value={String(value)} />
      </RingValue>
      <RingLabel>{label}</RingLabel>
    </Ring>
  );
};

const Ring = styled.div`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 0.6rem;

  svg {
    width: 100%;
    max-width: 104px;
  }

  svg circle:last-child {
    transition: stroke-dashoffset 1.3s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

const RingValue = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  aspect-ratio: 1;
  max-width: 104px;
  margin: 0 auto;
  display: grid;
  place-items: center;
  font-size: 1.55rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
`;

const RingLabel = styled.span`
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
`;

/* ---------- Marquee ---------- */

const slide = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

/** A slow, endless strip of names. Screen readers get the list once; the copy is hidden from them. */
export const Marquee = ({
  label,
  items,
}: {
  label: string;
  items: string[];
}) => {
  // A short list is repeated so the strip is always wider than the screen.
  const row = items.length < 12 ? [...items, ...items, ...items] : items;
  return (
    <Strip aria-label={label}>
      <StripLabel>{label}</StripLabel>
      <StripViewport>
        <StripTrack>
          <StripList>
            {row.map((item, index) => (
              <li key={index} aria-hidden={index >= items.length || undefined}>
                {item}
              </li>
            ))}
          </StripList>
          <StripList aria-hidden="true">
            {row.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </StripList>
        </StripTrack>
      </StripViewport>
    </Strip>
  );
};

const Strip = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.1rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.7rem;
  }
`;

const StripLabel = styled.span`
  flex-shrink: 0;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
`;

const StripViewport = styled.div`
  overflow: hidden;
  width: 100%;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
`;

const StripTrack = styled.div`
  display: flex;
  width: max-content;
  animation: ${slide} 38s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    flex-wrap: wrap;
    width: auto;

    ul[aria-hidden] {
      display: none;
    }
  }
`;

const StripList = styled.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    padding: 0 1.4rem;
    white-space: nowrap;
    font-size: 1.02rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.88);
    position: relative;
  }

  li::after {
    content: "";
    position: absolute;
    right: -3px;
    top: 50%;
    width: 6px;
    height: 6px;
    margin-top: -3px;
    border-radius: 50%;
    background: var(--accent-bright);
    opacity: 0.6;
  }
`;

/* ---------- Floating chip ---------- */

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const pop = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.94); }
  to { opacity: 1; transform: none; }
`;

export const Chip = ({
  children,
  icon,
  style,
}: {
  children: ReactNode;
  icon?: ReactNode;
  style?: React.CSSProperties;
}) => (
  <ChipShell style={style} aria-hidden="true">
    {icon && <ChipIcon>{icon}</ChipIcon>}
    {children}
  </ChipShell>
);

const ChipShell = styled.div`
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.85rem 0.55rem 0.55rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  color: #18161d;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.6);
  animation:
    ${pop} 0.6s cubic-bezier(0.22, 1, 0.36, 1) both,
    ${float} 6s ease-in-out 0.6s infinite;

  @media (max-width: 980px) {
    display: none;
  }
`;

const ChipIcon = styled.span`
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--accent-tint);
  color: var(--accent);
`;

/* ---------- Sticky call to action on phones ---------- */

/** A bar pinned to the bottom of the screen on phones, shown once the hero has scrolled away. */
export const StickyCta = ({
  show,
  href,
  label,
  note,
}: {
  show: boolean;
  href: string;
  label: string;
  note?: string;
}) => (
  <Sticky $show={show} aria-hidden={!show}>
    {note && <span>{note}</span>}
    <a href={href} tabIndex={show ? 0 : -1}>
      {label}
      <ArrowRight size={16} aria-hidden="true" />
    </a>
  </Sticky>
);

const Sticky = styled.div<{ $show: boolean }>`
  display: none;

  @media (max-width: 720px) {
    position: fixed;
    z-index: 40;
    left: 0.75rem;
    right: 0.75rem;
    bottom: max(0.75rem, env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 0.55rem 0.55rem 1rem;
    border-radius: 14px;
    background: var(--stage);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.55);
    transform: translateY(${({ $show }) => ($show ? "0" : "140%")});
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

    span {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.75);
      line-height: 1.3;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      flex-shrink: 0;
      min-height: 44px;
      padding: 0 1rem;
      border-radius: 10px;
      background: #ffffff;
      color: var(--stage);
      font-weight: 700;
      font-size: 0.92rem;
    }
  }
`;
