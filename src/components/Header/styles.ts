import styled from "styled-components";

export const HeaderShell = styled.header`
  position: sticky;
  top: 0;
  z-index: 200;
  background: rgba(251, 250, 247, 0.94);
  border-bottom: 1px solid var(--line);
  backdrop-filter: saturate(140%) blur(8px);
  -webkit-backdrop-filter: saturate(140%) blur(8px);
`;

export const HeaderInner = styled.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  min-height: 64px;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  gap: 1.75rem;

  @media (max-width: 420px) {
    gap: 0.75rem;
  }
`;

export const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
`;

export const BrandMark = styled.img`
  width: 28px;
  height: 28px;
  display: block;
`;

export const BrandWord = styled.span`
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: var(--ink);
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.4rem;

  @media (max-width: 860px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: 0.95rem;
  color: var(--text-secondary);
  padding: 0.35rem 0;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: var(--ink);
    border-bottom-color: var(--accent-line);
  }
`;

export const Spacer = styled.div`
  flex: 1;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const GhostLink = styled.a`
  font-size: 0.95rem;
  color: var(--text-secondary);

  &:hover {
    color: var(--ink);
  }

  @media (max-width: 520px) {
    display: none;
  }
`;

export const PrimaryCta = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 1rem;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
  transition: background 0.15s ease;

  @media (max-width: 420px) {
    padding: 0 0.8rem;
    font-size: 0.9rem;
  }

  &:hover {
    background: var(--accent-strong);
  }
`;

export const MobileToggle = styled.button`
  display: none;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  color: var(--ink);
  cursor: pointer;

  @media (max-width: 860px) {
    display: inline-flex;
  }
`;

export const MobilePanel = styled.div<{ open: boolean }>`
  display: none;

  @media (max-width: 860px) {
    display: ${({ open }) => (open ? "flex" : "none")};
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.5rem 1.25rem 1rem;
    border-top: 1px solid var(--line);

    a {
      padding: 0.6rem 0;
    }
  }
`;
