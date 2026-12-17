import styled, { css, keyframes } from "styled-components";

/* Showcase styles: the dark hero and closing "stage", the facts with numbers, the scroll-pinned steps,
   spotlight cards, tilting design cards and the score panel. Colours come from the site variables. */

const drift = keyframes`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(3%, -4%, 0) scale(1.08); }
`;

const stageBackdrop = css`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--stage);
  color: #ffffff;

  &::before {
    content: "";
    position: absolute;
    inset: -20% -10% auto -10%;
    height: 140%;
    z-index: -2;
    background:
      radial-gradient(38% 42% at 78% 30%, var(--glow-1), transparent 70%),
      radial-gradient(30% 36% at 18% 85%, var(--glow-2), transparent 70%),
      radial-gradient(50% 50% at 50% 120%, var(--stage-2), transparent 70%);
    animation: ${drift} 22s ease-in-out infinite;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 70% 60% at 60% 35%, #000 20%, transparent 75%);
  }
`;

/* ---------- Hero ---------- */

export const Stage = styled.section`
  ${stageBackdrop};
  padding: clamp(3rem, 6vw, 5.5rem) 0 0;
`;

export const StageGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 11fr) minmax(0, 9fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding-bottom: clamp(3rem, 6vw, 4.5rem);

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

export const StageEyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1.4rem;
  padding: 0.35rem 0.85rem 0.35rem 0.45rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);

  i {
    width: 8px;
    height: 8px;
    margin-left: 0.35rem;
    border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.22);
  }
`;

const underline = keyframes`
  from { background-size: 0% 0.14em; }
  to { background-size: 100% 0.14em; }
`;

export const StageTitle = styled.h1`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(2.5rem, 5.4vw, 4.3rem);
  line-height: 1.04;
  color: #ffffff;

  em {
    font-style: normal;
    color: var(--accent-bright);
    background-image: linear-gradient(90deg, var(--accent-bright), var(--accent-bright));
    background-repeat: no-repeat;
    background-position: 0 92%;
    background-size: 100% 0.14em;
    animation: ${underline} 1s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
  }
`;

export const StageLead = styled.p`
  margin-top: 1.5rem;
  max-width: 36rem;
  font-size: clamp(1.06rem, 1.5vw, 1.2rem);
  color: rgba(255, 255, 255, 0.78);
`;

export const StageActions = styled.div`
  margin-top: 2.2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`;

const glowButton = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 52px;
  padding: 0 1.5rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 1.02rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  svg {
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: translateX(3px);
  }
`;

export const StagePrimary = styled.a`
  ${glowButton};
  background: #ffffff;
  color: var(--stage);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4), 0 14px 40px -10px var(--glow-1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 1px #ffffff, 0 20px 50px -10px var(--glow-1);
  }
`;

export const StageSecondary = styled.a`
  ${glowButton};
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.28);

  &:hover {
    border-color: #ffffff;
    background: rgba(255, 255, 255, 0.06);
  }
`;

export const StageNote = styled.p`
  margin-top: 1.1rem;
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.62);
`;

export const DemoArea = styled.div`
  position: relative;
  display: grid;
  justify-items: center;
  perspective: 1400px;

  @media (max-width: 980px) {
    margin-top: 0.5rem;
  }
`;

/** The real screenshot behind the live demo, tilted away so the demo reads as "in front". */
export const DemoBackdrop = styled.img`
  position: absolute;
  z-index: 0;
  inset: 8% -18% auto auto;
  width: 115%;
  max-width: none;
  border-radius: 14px;
  opacity: 0.32;
  transform: rotateY(-18deg) rotateX(6deg);
  filter: saturate(0.85);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8);
  pointer-events: none;

  @media (max-width: 980px) {
    display: none;
  }
`;

export const DemoFront = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  display: grid;
  justify-items: center;
`;

export const DemoCaption = styled.p`
  position: relative;
  z-index: 2;
  margin-top: 1rem;
  font-size: 0.82rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.55);
`;

/* ---------- Facts with numbers ---------- */

export const Stats = styled.ul`
  list-style: none;
  margin: 0;
  padding: clamp(2.5rem, 5vw, 3.5rem) 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Stat = styled.li`
  position: relative;
  padding-left: 1.1rem;
  border-left: 2px solid var(--accent-line);
`;

export const StatValue = styled.p`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 4.6vw, 3.4rem);
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
`;

export const StatTitle = styled.p`
  margin-top: 0.6rem;
  font-weight: 700;
  color: var(--ink);
`;

export const StatText = styled.p`
  margin-top: 0.25rem;
  font-size: 0.93rem;
`;

/* ---------- Scroll-pinned steps ---------- */

export const Scrolly = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(2rem, 5vw, 4rem);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ScrollyList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const ScrollyStep = styled.li<{ $active: boolean }>`
  min-height: 72vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 0 2rem 1.5rem;
  border-left: 3px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--line-strong)")};
  transition: border-color 0.4s ease;

  &:first-child {
    min-height: 56vh;
    justify-content: flex-start;
  }

  @media (max-width: 900px) {
    min-height: 0;
    padding: 0 0 3rem;
    border-left: 0;

    &:first-child {
      min-height: 0;
    }
  }
`;

export const ScrollyNumber = styled.span<{ $active: boolean }>`
  display: inline-grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  margin-bottom: 1.1rem;
  border-radius: 50%;
  font-weight: 700;
  border: 1.5px solid var(--accent);
  color: ${({ $active }) => ($active ? "#ffffff" : "var(--accent)")};
  background: ${({ $active }) => ($active ? "var(--accent)" : "transparent")};
  transition: background 0.3s ease, color 0.3s ease;
`;

export const ScrollyInlineShot = styled.div`
  display: none;
  margin-top: 1.5rem;

  @media (max-width: 900px) {
    display: block;
  }
`;

export const ScrollyPin = styled.div`
  position: sticky;
  top: calc(var(--header-offset) + 2rem);
  align-self: start;
  margin-top: 2rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const ScrollyFrames = styled.div`
  display: grid;

  & > * {
    grid-area: 1 / 1;
    transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
`;

export const ScrollyFrame = styled.div<{ $active: boolean }>`
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transform: ${({ $active }) => ($active ? "none" : "translateY(16px) scale(0.98)")};
  pointer-events: ${({ $active }) => ($active ? "auto" : "none")};
`;

export const ScrollyProgress = styled.div`
  display: flex;
  gap: 0.4rem;
  margin-top: 1.1rem;

  span {
    height: 4px;
    flex: 1;
    border-radius: 2px;
    background: var(--line-strong);
    overflow: hidden;
  }

  span[data-on] {
    background: var(--accent);
  }
`;

/* ---------- Spotlight cards (dark band) ---------- */

export const DarkBand = styled.section`
  ${stageBackdrop};
  padding: clamp(4.5rem, 8vw, 7rem) 0;

  &::after {
    mask-image: radial-gradient(ellipse 60% 70% at 20% 30%, #000 10%, transparent 70%);
  }

  h2,
  h3 {
    color: #ffffff;
  }

  p {
    color: rgba(255, 255, 255, 0.72);
  }
`;

export const DarkEyebrow = styled.p`
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  margin-bottom: 0.9rem;

  && {
    color: var(--accent-bright);
  }
`;

export const SpotGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const SpotCard = styled.div`
  --mx: 50%;
  --my: 0%;
  position: relative;
  padding: 1.6rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background:
    radial-gradient(320px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.1), transparent 60%),
    rgba(255, 255, 255, 0.035);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.24);
    transform: translateY(-3px);
  }

  h3 {
    margin-top: 1.1rem;
    font-size: 1.1rem;
    font-weight: 700;
  }

  p {
    margin-top: 0.45rem;
    font-size: 0.96rem;
  }
`;

export const SpotIcon = styled.span`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: var(--accent-bright);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
`;

/* ---------- Tilting design cards ---------- */

export const TiltCard = styled.div`
  --rx: 0deg;
  --ry: 0deg;
  transform: perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.25s ease;
  will-change: transform;

  img {
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

/* ---------- Score panel ---------- */

export const ScorePanel = styled.div`
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border-radius: 18px;
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  box-shadow: var(--shadow-shot);
`;

export const ScoreHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-bottom: 1.75rem;

  h3 {
    font-size: 1.15rem;
    font-weight: 700;
  }

  p {
    font-size: 0.88rem;
    color: var(--text-muted);
  }
`;

export const ScoreRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 1.75rem;
  }
`;

export const ScoreNote = styled.p`
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
`;

/* ---------- Closing ---------- */

export const ClosingStage = styled.section`
  ${stageBackdrop};
  padding: clamp(5rem, 10vw, 8rem) 0;
  text-align: center;

  &::after {
    mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000 10%, transparent 70%);
  }

  h2 {
    color: #ffffff;
    font-size: clamp(2.2rem, 4.6vw, 3.4rem);
    line-height: 1.08;
  }

  p {
    color: rgba(255, 255, 255, 0.75);
    margin-left: auto;
    margin-right: auto;
  }
`;

export const ClosingCenter = styled.div`
  max-width: 46rem;
  margin: 0 auto;

  ${StageActions} {
    justify-content: center;
  }
`;
