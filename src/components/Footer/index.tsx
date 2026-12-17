import siteContent from "../../content/SiteContent.json";
import {
  FooterShell,
  FooterInner,
  FooterBrandBlock,
  FooterBrandRow,
  FooterMark,
  FooterBrandName,
  FooterTag,
  FooterCols,
  FooterCol,
  FooterColTitle,
  FooterLink,
  FooterBottom,
  FooterLegalLinks,
} from "./styles";

type FooterLinkItem = { label: string; url: string };

const Footer = () => {
  const source = typeof window !== "undefined" ? window.location.hostname : siteContent.brand.domain;
  const query = new URLSearchParams({ source, product: siteContent.product, placement: "footer" }).toString();
  const registerUrl = `${siteContent.appUrls.register}?${query}`;
  const loginUrl = `${siteContent.appUrls.login}?${query}`;
  const { crossLink, columns } = siteContent.footer as {
    crossLink?: { text: string; label: string; url: string };
    columns: { title: string; links: FooterLinkItem[] }[];
  };
  const privacyUrl = siteContent.legalUrls.privacyPolicy;
  const termsUrl = siteContent.legalUrls.termsAndConditions;
  const refundUrl = siteContent.legalUrls.refundPolicy;

  return (
    <FooterShell>
      <FooterInner>
        <FooterBrandBlock>
          <FooterBrandRow href="/" aria-label={`${siteContent.brand.name} home`}>
            <FooterMark src="/img/svg/logo.svg" alt="" width={26} height={26} />
            <FooterBrandName>{siteContent.brand.name}</FooterBrandName>
          </FooterBrandRow>
          <FooterTag>{siteContent.brand.tagline}</FooterTag>
          <FooterTag>
            <FooterLink href={`mailto:${siteContent.contactEmail}`}>{siteContent.contactEmail}</FooterLink>
          </FooterTag>
          {crossLink && (
            <FooterTag>
              {crossLink.text}{" "}
              <FooterLink href={crossLink.url} style={{ textDecoration: "underline" }}>
                {crossLink.label}
              </FooterLink>
            </FooterTag>
          )}
        </FooterBrandBlock>

        <FooterCols>
          {columns.map((column) => (
            <FooterCol key={column.title}>
              <FooterColTitle>{column.title}</FooterColTitle>
              {column.links.map((link) => (
                <FooterLink key={link.label} href={link.url}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterCol>
          ))}
          <FooterCol>
            <FooterColTitle>Account</FooterColTitle>
            <FooterLink href={registerUrl}>Start free trial</FooterLink>
            <FooterLink href={loginUrl}>Sign in</FooterLink>
            <FooterLink href={`mailto:${siteContent.contactEmail}`}>Contact</FooterLink>
          </FooterCol>
        </FooterCols>
      </FooterInner>

      <FooterBottom>
        <span>{siteContent.footer.copyright}</span>
        <FooterLegalLinks>
          <FooterLink href={privacyUrl}>Privacy</FooterLink>
          <FooterLink href={termsUrl}>Terms</FooterLink>
          <FooterLink href={refundUrl}>Refunds</FooterLink>
        </FooterLegalLinks>
      </FooterBottom>
    </FooterShell>
  );
};

export default Footer;
