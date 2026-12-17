import styled from "styled-components";

export const FooterShell = styled.footer`
  border-top: 1px solid var(--line);
  background: var(--bg-band);
`;

export const FooterInner = styled.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 3.5rem 1.25rem 2.5rem;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 2fr);
  gap: 3rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const FooterBrandBlock = styled.div`
  display: grid;
  gap: 0.9rem;
  align-content: start;
`;

export const FooterBrandRow = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
`;

export const FooterMark = styled.img`
  width: 26px;
  height: 26px;
`;

export const FooterBrandName = styled.span`
  font-weight: 700;
  color: var(--ink);
`;

export const FooterTag = styled.p`
  font-size: 0.93rem;
  color: var(--text-muted);
  max-width: 34ch;
`;

export const FooterCols = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const FooterCol = styled.div`
  display: grid;
  gap: 0.55rem;
  align-content: start;
`;

export const FooterColTitle = styled.h2`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
`;

export const FooterLink = styled.a`
  font-size: 0.95rem;
  color: var(--text-secondary);

  &:hover {
    color: var(--accent);
    text-decoration: underline;
  }
`;

export const FooterBottom = styled.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 1.25rem 1.25rem 2rem;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`;

export const FooterLegalLinks = styled.div`
  display: flex;
  gap: 1.25rem;
`;
