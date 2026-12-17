import { useEffect, useState } from "react";
import styled, { css, keyframes } from "styled-components";
import { SendHorizontal } from "lucide-react";
import { useInView, usePrefersReducedMotion } from "./hooks";

export type ChatLine = {
  from: "visitor" | "agent" | "person" | "note";
  text: string;
};
export type ChatDemoContent = {
  title: string;
  status: string;
  placeholder: string;
  label: string;
  personLabel: string;
  lines: ChatLine[];
};

const TYPE_MS = 32;
const THINK_MS = 1100;
const READ_MS = 1300;
const REST_MS = 4500;

/**
 * A replay of a sample conversation, played in a chat window drawn in HTML: the visitor's words are
 * typed into the box and sent, the agent "types" before each answer, and a person joins. It plays only
 * while on screen, loops, and shows the whole conversation at once for visitors who prefer less motion.
 */
const ChatDemo = ({ demo }: { demo: ChatDemoContent }) => {
  const reduce = usePrefersReducedMotion();
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "-10% 0px" });
  const [shown, setShown] = useState(reduce ? demo.lines.length : 0);
  const [typing, setTyping] = useState<"" | "agent" | "person">("");
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (reduce) {
      setShown(demo.lines.length);
      return;
    }
    if (!inView) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });

    const play = async () => {
      while (!cancelled) {
        setShown(0);
        setDraft("");
        await wait(700);
        for (
          let index = 0;
          index < demo.lines.length && !cancelled;
          index += 1
        ) {
          const line = demo.lines[index];
          if (line.from === "visitor") {
            for (
              let length = 1;
              length <= line.text.length && !cancelled;
              length += 1
            ) {
              setDraft(line.text.slice(0, length));
              await wait(TYPE_MS);
            }
            await wait(350);
            setDraft("");
          } else if (line.from !== "note") {
            setTyping(line.from);
            await wait(THINK_MS);
            setTyping("");
          }
          if (cancelled) return;
          setShown(index + 1);
          await wait(READ_MS);
        }
        await wait(REST_MS);
      }
    };
    play();
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      setTyping("");
    };
  }, [inView, reduce, demo.lines]);

  return (
    <Window ref={ref} aria-label={demo.label} role="img">
      <Head>
        <Avatar aria-hidden="true">{demo.title.slice(0, 1)}</Avatar>
        <div>
          <Title>{demo.title}</Title>
          <Status>
            <Dot aria-hidden="true" />
            {demo.status}
          </Status>
        </div>
      </Head>
      <Body aria-hidden="true">
        {demo.lines.slice(0, shown).map((line, index) =>
          line.from === "note" ? (
            <Note key={index}>{line.text}</Note>
          ) : (
            <Bubble key={index} $from={line.from}>
              {line.from === "person" && <Who>{demo.personLabel}</Who>}
              {line.text}
            </Bubble>
          ),
        )}
        {typing && (
          <Bubble $from={typing}>
            <Typing>
              <i />
              <i />
              <i />
            </Typing>
          </Bubble>
        )}
      </Body>
      <Composer aria-hidden="true">
        <span className={draft ? "draft" : ""}>
          {draft || demo.placeholder}
        </span>
        <SendHorizontal size={16} />
      </Composer>
    </Window>
  );
};

export default ChatDemo;

const cafe = "#b4532a";

const rise = keyframes`
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: none; }
`;

const blink = keyframes`
  0%, 80%, 100% { opacity: 0.25; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`;

const Window = styled.div`
  width: min(360px, 100%);
  height: 470px;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: #fffaf5;
  box-shadow:
    0 0 0 1px rgba(24, 22, 29, 0.08),
    0 30px 60px -20px rgba(10, 6, 20, 0.55);
  overflow: hidden;
  font-family: "Libre Franklin", system-ui, sans-serif;
  color: #2b211c;
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid #efe4da;
  background: #ffffff;
`;

const Avatar = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${cafe};
  color: #ffffff;
  font-weight: 700;
`;

const Title = styled.div`
  font-weight: 700;
  font-size: 0.95rem;
`;

const Status = styled.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: #7a6a60;
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2f9e62;
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.55rem;
  padding: 1rem;
  overflow: hidden;
`;

const Bubble = styled.div<{ $from: string }>`
  max-width: 84%;
  padding: 0.6rem 0.8rem;
  border-radius: 14px;
  font-size: 0.86rem;
  line-height: 1.45;
  animation: ${rise} 0.32s ease-out both;
  ${({ $from }) =>
    $from === "visitor"
      ? css`
          align-self: flex-end;
          background: ${cafe};
          color: #ffffff;
          border-bottom-right-radius: 4px;
        `
      : $from === "person"
        ? css`
            align-self: flex-start;
            background: #ffffff;
            border: 1px solid #2f9e62;
            border-bottom-left-radius: 4px;
          `
        : css`
            align-self: flex-start;
            background: #f3e9df;
            border-bottom-left-radius: 4px;
          `}
`;

const Who = styled.span`
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  color: #2f7a52;
  margin-bottom: 0.15rem;
`;

const Note = styled.div`
  align-self: center;
  font-size: 0.74rem;
  color: #7a6a60;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  background: #efe4da;
  animation: ${rise} 0.32s ease-out both;
`;

const Typing = styled.span`
  display: inline-flex;
  gap: 4px;
  padding: 0.2rem 0;

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #8a776b;
    animation: ${blink} 1s infinite;
  }
  i:nth-child(2) {
    animation-delay: 0.15s;
  }
  i:nth-child(3) {
    animation-delay: 0.3s;
  }
`;

const Composer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0 0.8rem 0.8rem;
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  border: 1.5px solid #e6c9b6;
  background: #ffffff;
  font-size: 0.85rem;
  color: #a6968c;

  .draft {
    color: #2b211c;
  }

  .draft::after {
    content: "";
    display: inline-block;
    width: 1px;
    height: 1em;
    margin-left: 1px;
    vertical-align: -2px;
    background: #2b211c;
  }

  svg {
    color: ${cafe};
    flex-shrink: 0;
  }
`;
