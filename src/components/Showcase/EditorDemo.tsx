import { useEffect, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { Sparkles, LayoutGrid, Plus, Check } from "lucide-react";
import { useInView, usePrefersReducedMotion } from "./hooks";

export type EditorDemoContent = {
  label: string;
  site: string;
  eyebrow: string;
  headlines: string[];
  lede: string;
  button: string;
  swatches: string[];
  toolbar: string[];
  publish: string;
  published: string;
};

/**
 * An illustration of editing on the page: the headline is selected and retyped, the brand colour is
 * changed with one click, and the site is published. It plays only while on screen and stands still
 * for visitors who prefer less motion.
 */
const EditorDemo = ({ demo }: { demo: EditorDemoContent }) => {
  const reduce = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "-10% 0px" });
  const [headline, setHeadline] = useState(demo.headlines[0]);
  const [selected, setSelected] = useState(false);
  const [colour, setColour] = useState(0);
  const [publishing, setPublishing] = useState<"" | "busy" | "done">("");
  const [step, setStep] = useState<"text" | "colour" | "publish" | "">("");

  useEffect(() => {
    if (reduce || !inView) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const play = async () => {
      let round = 0;
      while (!cancelled) {
        const next = demo.headlines[(round + 1) % demo.headlines.length];
        setStep("text");
        await wait(900);
        setSelected(true);
        await wait(700);
        setSelected(false);
        setHeadline("");
        for (let length = 1; length <= next.length && !cancelled; length += 1) {
          setHeadline(next.slice(0, length));
          await wait(55);
        }
        await wait(900);
        setStep("colour");
        await wait(800);
        setColour((round + 1) % demo.swatches.length);
        await wait(1300);
        setStep("publish");
        await wait(700);
        setPublishing("busy");
        await wait(1100);
        setPublishing("done");
        await wait(2400);
        setPublishing("");
        setStep("");
        round += 1;
        await wait(600);
      }
    };
    play();
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [inView, reduce, demo.headlines, demo.swatches.length]);

  const accent = demo.swatches[colour];

  return (
    <Frame ref={ref} role="img" aria-label={demo.label}>
      <Bar aria-hidden="true">
        <Tools>
          {demo.toolbar.map((tool, index) => (
            <Tool key={tool} $ai={index === demo.toolbar.length - 1}>
              {index === 0 && <LayoutGrid size={13} />}
              {index === 1 && <Plus size={13} />}
              {index === demo.toolbar.length - 1 && <Sparkles size={13} />}
              {tool}
            </Tool>
          ))}
        </Tools>
        <Swatches $active={step === "colour"}>
          {demo.swatches.map((swatch, index) => (
            <Swatch
              key={swatch}
              style={{ background: swatch }}
              $on={index === colour}
            />
          ))}
        </Swatches>
        <Publish $state={publishing} $active={step === "publish"}>
          {publishing === "done" ? (
            <>
              <Check size={14} /> {demo.published}
            </>
          ) : (
            demo.publish
          )}
        </Publish>
      </Bar>
      <Canvas aria-hidden="true" style={{ ["--site" as string]: accent }}>
        <SiteNav>
          <strong>{demo.site}</strong>
          <span />
          <SiteButton>{demo.button}</SiteButton>
        </SiteNav>
        <Section $editing={step === "text"}>
          {step === "text" && <EditTag>Hero</EditTag>}
          <Eyebrow>{demo.eyebrow}</Eyebrow>
          <Headline>
            <span className={selected ? "selected" : ""}>{headline}</span>
            {step === "text" && !selected && <Caret />}
          </Headline>
          <Lede>{demo.lede}</Lede>
          <SiteButton>{demo.button}</SiteButton>
        </Section>
        <Cards>
          <i />
          <i />
          <i />
        </Cards>
      </Canvas>
    </Frame>
  );
};

export default EditorDemo;

const caretBlink = keyframes`
  50% { opacity: 0; }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
  100% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
`;

const Frame = styled.div`
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.1),
    0 40px 80px -30px rgba(0, 0, 0, 0.7);
  font-family: "Public Sans", system-ui, sans-serif;
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.7rem;
  background: #f6f7f9;
  border-bottom: 1px solid #e3e6ea;
  flex-wrap: wrap;
`;

const Tools = styled.div`
  display: flex;
  gap: 0.3rem;
  flex: 1;
  min-width: 0;
`;

const Tool = styled.span<{ $ai: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.55rem;
  border-radius: 6px;
  font-size: 0.74rem;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $ai }) => ($ai ? "#6d28d9" : "#3b4350")};
  background: #ffffff;
  border: 1px solid #e3e6ea;

  @media (max-width: 480px) {
    &:nth-child(2) {
      display: none;
    }
  }
`;

const Swatches = styled.div<{ $active: boolean }>`
  display: flex;
  gap: 0.3rem;
  padding: 0.25rem 0.4rem;
  border-radius: 999px;
  background: ${({ $active }) => ($active ? "#e7f4f3" : "transparent")};
  transition: background 0.3s ease;
`;

const Swatch = styled.span<{ $on: boolean }>`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  outline: 2px solid ${({ $on }) => ($on ? "#111827" : "transparent")};
  outline-offset: 2px;
  transition: outline-color 0.2s ease;
`;

const Publish = styled.span<{ $state: string; $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.35rem 0.8rem;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  color: #ffffff;
  background: ${({ $state }) => ($state === "done" ? "#15803d" : "#2563eb")};
  opacity: ${({ $state }) => ($state === "busy" ? 0.7 : 1)};
  transition:
    background 0.3s ease,
    opacity 0.3s ease;
  ${({ $active, $state }) =>
    $active &&
    !$state &&
    css`
      animation: ${pulse} 0.9s ease-out;
    `}
`;

const Canvas = styled.div`
  --site: #b4532a;
  padding: 0 0 1.4rem;
  background: #fdf8f3;
  color: #1f1a17;
`;

const SiteNav = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.75rem 1.2rem;
  font-size: 0.85rem;

  span {
    flex: 1;
  }
`;

const SiteButton = styled.span`
  white-space: nowrap;
  display: inline-block;
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  background: var(--site);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  transition: background 0.5s ease;
`;

const Section = styled.div<{ $editing: boolean }>`
  position: relative;
  margin: 0.4rem 0.8rem 0;
  padding: 1.6rem 1.2rem 1.5rem;
  border-radius: 6px;
  outline: 2px solid ${({ $editing }) => ($editing ? "#2563eb" : "transparent")};
  transition: outline-color 0.25s ease;
`;

const EditTag = styled.span`
  position: absolute;
  top: -11px;
  left: 10px;
  padding: 0.08rem 0.45rem;
  border-radius: 4px;
  background: #2563eb;
  color: #ffffff;
  font-size: 0.66rem;
  font-weight: 700;
`;

const Eyebrow = styled.div`
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--site);
  transition: color 0.5s ease;
`;

const Headline = styled.div`
  margin: 0.5rem 0 0.6rem;
  min-height: 2.3em;
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  line-height: 1.12;
  letter-spacing: -0.01em;

  .selected {
    background: #bfdbfe;
  }
`;

const Caret = styled.i`
  display: inline-block;
  width: 2px;
  height: 0.95em;
  margin-left: 2px;
  vertical-align: -0.1em;
  background: #2563eb;
  animation: ${caretBlink} 1s steps(1) infinite;
`;

const Lede = styled.p`
  margin: 0 0 1rem;
  font-size: 0.85rem;
  color: #5c514a;
  max-width: 30rem;
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.6rem;
  padding: 0 2rem;

  i {
    height: 54px;
    border-radius: 8px;
    background: #f1e7dd;
  }
`;
