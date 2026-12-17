import styled, { css } from "styled-components";

/* ---------- Layout ---------- */

export const Page = styled.main`
  overflow-x: clip;
`;

export const Container = styled.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 0 1.25rem;
`;

export const Section = styled.section<{ $band?: boolean }>`
  padding: clamp(4rem, 8vw, 6.5rem) 0;
  ${({ $band }) =>
    $band &&
    css`
      background: var(--bg-band);
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
    `}
`;

export const SectionHead = styled.div`
  max-width: 44rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
`;

export const Eyebrow = styled.p`
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.9rem;
`;

export const DisplayTitle = styled.h2`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  line-height: 1.15;
`;

export const SectionLead = styled.p`
  margin-top: 1rem;
  font-size: 1.1rem;
  max-width: 40rem;
`;

/* ---------- Buttons ---------- */

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0 1.3rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 1rem;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
`;

export const BtnPrimary = styled.a`
  ${buttonBase};
  background: var(--accent);
  color: #ffffff;

  &:hover {
    background: var(--accent-strong);
  }
`;

export const BtnSecondary = styled.a`
  ${buttonBase};
  background: var(--bg-card);
  color: var(--ink);
  border: 1px solid var(--line-strong);

  &:hover {
    border-color: var(--ink);
  }
`;

export const TextLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-weight: 600;
  color: var(--accent);

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

/* ---------- Hero ---------- */

export const Hero = styled.section`
  padding: clamp(2.5rem, 5vw, 4rem) 0 clamp(3rem, 6vw, 4.5rem);
`;

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

export const HeroCopy = styled.div`
  max-width: 40rem;
`;

export const HeroTitle = styled.h1`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(2.3rem, 4.4vw, 3.5rem);
  line-height: 1.1;
`;

export const HeroLead = styled.p`
  margin-top: 1.4rem;
  font-size: clamp(1.08rem, 1.6vw, 1.22rem);
  max-width: 42rem;
`;

export const HeroActions = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const HeroNote = styled.p`
  margin-top: 1rem;
  font-size: 0.93rem;
  color: var(--text-muted);
`;

/* ---------- Screenshots ---------- */

export const Shot = styled.figure`
  margin: 0;
`;

export const ShotFrame = styled.div`
  border-radius: var(--radius-lg);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  box-shadow: var(--shadow-shot);
  overflow: hidden;
`;

export const ShotBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 34px;
  padding: 0 0.85rem;
  border-bottom: 1px solid var(--line);
  background: #f7f6f3;
  font-size: 0.78rem;
  color: var(--text-muted);

  span {
    padding: 0.12rem 0.6rem;
    border-radius: 999px;
    background: #ffffff;
    border: 1px solid var(--line);
  }
`;

export const ShotImg = styled.img`
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  object-position: top left;
`;

export const ShotCaption = styled.figcaption`
  margin-top: 0.8rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`;

export const HeroShot = styled.div`
  @media (max-width: 980px) {
    max-width: 34rem;
  }
`;

/* ---------- Facts row ---------- */

export const FactRow = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const FactItem = styled.li`
  padding: 1.5rem 1.25rem 1.5rem 0;

  & + & {
    padding-left: 1.25rem;
    border-left: 1px solid var(--line);
  }

  @media (max-width: 900px) {
    &:nth-child(odd) {
      padding-left: 0;
      border-left: 0;
    }
    &:nth-child(n + 3) {
      border-top: 1px solid var(--line);
    }
  }

  @media (max-width: 520px) {
    && {
      padding-left: 0;
      border-left: 0;
    }
    & + & {
      border-top: 1px solid var(--line);
    }
  }
`;

export const FactTitle = styled.p`
  color: var(--ink);
  font-size: 1.02rem;
  font-weight: 700;
`;

export const FactText = styled.p`
  margin-top: 0.35rem;
  font-size: 0.95rem;
`;

/* ---------- Steps (alternating rows) ---------- */

export const StepList = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: clamp(3rem, 7vw, 5.5rem);
`;

export const StepRow = styled.li<{ $flip?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  align-items: center;

  ${({ $flip }) =>
    $flip &&
    css`
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      & > :first-child {
        order: 2;
      }
    `}

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    & > :first-child {
      order: 0;
    }
  }
`;

export const StepNumber = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--accent-line);
  background: var(--accent-tint);
  color: var(--accent);
  font-weight: 700;
  font-size: 0.92rem;
  margin-bottom: 1rem;
`;

export const StepTitle = styled.h3`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(1.4rem, 2.4vw, 1.8rem);
  line-height: 1.2;
`;

export const StepText = styled.p`
  margin-top: 0.85rem;
`;

export const StepPoints = styled.ul`
  list-style: none;
  margin: 1.1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
`;

export const Point = styled.li`
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  color: var(--text-secondary);
  font-size: 0.98rem;

  svg {
    flex-shrink: 0;
    margin-top: 0.22rem;
    color: var(--accent);
  }
`;

/* ---------- Tour (tabs) ---------- */

export const Tour = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const TourTabs = styled.div`
  display: grid;
  gap: 0.25rem;

  @media (max-width: 900px) {
    display: flex;
    overflow-x: auto;
    gap: 0.5rem;
    padding-bottom: 0.25rem;
  }
`;

export const TourTab = styled.button<{ $active: boolean }>`
  text-align: left;
  border: 0;
  border-left: 3px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--line)")};
  background: ${({ $active }) => ($active ? "var(--bg-card)" : "transparent")};
  padding: 0.9rem 1rem;
  cursor: pointer;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  color: ${({ $active }) => ($active ? "var(--ink)" : "var(--text-secondary)")};
  font-size: 1rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};

  &:hover {
    color: var(--ink);
  }

  @media (max-width: 900px) {
    flex-shrink: 0;
    border-left: 0;
    border-bottom: 3px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--line)")};
    border-radius: var(--radius-sm) var(--radius-sm) 0 0;
    white-space: nowrap;
  }
`;

export const TourPanel = styled.div`
  display: grid;
  gap: 1.25rem;
`;

export const TourText = styled.div`
  display: grid;
  gap: 0.6rem;
`;

export const TourTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
`;

/* ---------- Gallery ---------- */

export const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 2.5vw, 1.75rem);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

/* ---------- Control list ---------- */

export const ControlGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(2rem, 5vw, 4rem);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const ControlItem = styled.div`
  padding: 1.4rem 0;
  border-top: 1px solid var(--line-strong);
`;

export const ControlTitle = styled.h3`
  font-size: 1.08rem;
  font-weight: 700;
`;

export const ControlText = styled.p`
  margin-top: 0.4rem;
`;

/* ---------- Good to know ---------- */

export const NoteBox = styled.div`
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-lg);
  background: var(--bg-card);
  padding: clamp(1.5rem, 4vw, 2.5rem);
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const NoteList = styled.ul`
  margin: 0;
  padding: 0 0 0 1.1rem;
  display: grid;
  gap: 0.85rem;

  li {
    color: var(--text-secondary);
    padding-left: 0.25rem;
  }

  li::marker {
    color: var(--accent);
  }
`;

/* ---------- Built with it ---------- */

export const Proof = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

/* ---------- Guides ---------- */

export const GuideGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const GuideCard = styled.a`
  display: grid;
  gap: 0.6rem;
  align-content: start;
  padding: 1.5rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-md);
  background: var(--bg-card);
  transition: border-color 0.15s ease;

  &:hover {
    border-color: var(--accent);
  }

  &:hover h3 {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const GuideTitle = styled.h3`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: 1.2rem;
  line-height: 1.3;
`;

export const GuideText = styled.p`
  font-size: 0.95rem;
`;

export const GuideMeta = styled.span`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
`;

/* ---------- Pricing ---------- */

export const PricingToggles = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
`;

export const BillingToggle = styled.div`
  display: inline-flex;
  padding: 0.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
`;

export const BillingToggleBtn = styled.button`
  border: 0;
  border-radius: 4px;
  padding: 0.5rem 0.95rem;
  background: transparent;
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 0.93rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  &.active {
    background: var(--ink);
    color: #ffffff;
  }
`;

export const ToggleSave = styled.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ok);

  .active > & {
    color: #b8f0d2;
  }
`;

export const PlanIncludes = styled.div`
  margin-top: 2rem;
  padding: 1.4rem 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--line);
  background: var(--bg-card);
`;

export const PlanIncludesTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
`;

export const PlanIncludesList = styled.ul`
  list-style: none;
  margin: 0.9rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem 2rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const TrialOffer = styled.div`
  margin-top: 1.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--accent-line);
  background: var(--accent-tint);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const TrialText = styled.div`
  display: grid;
  gap: 0.25rem;
`;

export const TrialTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 700;
`;

export const TrialFacts = styled.p`
  font-size: 0.95rem;
`;

export const PlanGrid = styled.div<{ $count?: number }>`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: repeat(${(p) => Math.min(Math.max(p.$count || 3, 1), 4)}, minmax(0, 1fr));
  gap: 1.25rem;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const PlanCard = styled.article<{ featured?: boolean; muted?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.6rem 1.4rem;
  border-radius: var(--radius-md);
  background: var(--bg-card);
  border: ${(p) => (p.featured ? "2px solid var(--accent)" : "1px solid var(--line-strong)")};
  opacity: ${(p) => (p.muted ? 0.6 : 1)};
`;

export const PlanBadge = styled.span`
  align-self: flex-start;
  margin-bottom: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  background: var(--accent-tint);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
`;

export const PlanName = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
`;

export const PlanProducts = styled.p`
  margin-top: 0.25rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`;

export const PlanPrice = styled.div`
  margin-top: 0.9rem;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`;

export const PlanAmount = styled.span`
  font-size: 2.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
`;

export const PlanCycle = styled.span`
  color: var(--text-muted);
`;

export const PlanBilled = styled.p`
  margin-top: 0.2rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`;

export const PlanSave = styled.span`
  color: var(--ok);
  font-weight: 600;
`;

export const PlanDesc = styled.p`
  margin-top: 0.8rem;
  font-size: 0.96rem;
`;

export const PlanCta = styled.a<{ muted?: boolean }>`
  ${buttonBase};
  margin-top: 1.25rem;
  width: 100%;
  background: ${(p) => (p.muted ? "var(--bg-band)" : "var(--accent)")};
  color: ${(p) => (p.muted ? "var(--text-muted)" : "#ffffff")};
  cursor: ${(p) => (p.muted ? "not-allowed" : "pointer")};

  &:hover {
    background: ${(p) => (p.muted ? "var(--bg-band)" : "var(--accent-strong)")};
  }

  ${TrialOffer} & {
    width: auto;
    margin-top: 0;
  }
`;

export const PlanKeyList = styled.ul`
  list-style: none;
  margin: 1.4rem 0 0;
  padding: 1.2rem 0 0;
  border-top: 1px solid var(--line);
  display: grid;
  gap: 0.6rem;
`;

const featureItem = css`
  display: flex;
  gap: 0.55rem;
  align-items: flex-start;
  font-size: 0.95rem;
  color: var(--text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.2rem;
    color: var(--ok);
  }

  strong {
    color: var(--ink);
  }
`;

export const PlanKeyItem = styled.li`
  ${featureItem};
`;

export const PlanFeatureItem = styled.li`
  ${featureItem};
`;

export const PlanPlusTitle = styled.p`
  margin-top: 1.1rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ink);
`;

export const PlanFeatureList = styled.ul`
  list-style: none;
  margin: 0.6rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
`;

export const PricingNote = styled.p`
  margin-top: 1.25rem;
  font-size: 0.92rem;
  color: var(--text-muted);
  max-width: 48rem;
`;

export const CompareBlock = styled.details`
  margin-top: 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);

  &[open] summary svg {
    transform: rotate(45deg);
  }
`;

export const CompareSummary = styled.summary`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  cursor: pointer;
  font-weight: 700;

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    transition: transform 0.15s ease;
  }
`;

export const CompareScroll = styled.div`
  overflow-x: auto;
  padding: 0 1.25rem 1.25rem;
`;

export const CompareTable = styled.table`
  width: 100%;
  min-width: 34rem;
  border-collapse: collapse;
  font-size: 0.93rem;

  th,
  td {
    padding: 0.7rem 0.6rem;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: middle;
  }

  thead th {
    font-weight: 700;
    color: var(--ink);
  }

  tbody th {
    font-weight: 500;
    color: var(--text-secondary);
  }

  td {
    color: var(--ink);
  }

  td svg {
    color: var(--ok);
  }
`;

export const SrOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

/* ---------- FAQ ---------- */

export const FaqLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const FaqList = styled.div`
  border-top: 1px solid var(--line-strong);
`;

export const FaqRow = styled.details`
  border-bottom: 1px solid var(--line-strong);

  &[open] summary svg {
    transform: rotate(45deg);
  }
`;

export const FaqSummary = styled.summary`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 0;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--ink);

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    flex-shrink: 0;
    color: var(--text-muted);
    transition: transform 0.15s ease;
  }
`;

export const FaqBody = styled.p`
  padding: 0 2.5rem 1.25rem 0;

  a {
    color: var(--accent);
    text-decoration: underline;
  }
`;

/* ---------- Closing ---------- */

export const Closing = styled.section`
  padding: clamp(4rem, 8vw, 6rem) 0;
  background: var(--ink);

  h2 {
    color: #ffffff;
  }

  p {
    color: rgba(255, 255, 255, 0.78);
  }
`;

export const ClosingInner = styled.div`
  max-width: 44rem;
`;

export const ClosingActions = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  ${BtnSecondary} {
    background: transparent;
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.4);
  }

  ${BtnSecondary}:hover {
    border-color: #ffffff;
  }
`;
