import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Check, CheckCircle2, Minus, Plus } from "lucide-react";
import siteContent from "../../content/SiteContent.json";
import {
  Page,
  Container,
  Section,
  SectionHead,
  Eyebrow,
  DisplayTitle,
  SectionLead,
  BtnPrimary,
  BtnSecondary,
  TextLink,
  Hero,
  HeroGrid,
  HeroCopy,
  HeroTitle,
  HeroLead,
  HeroActions,
  HeroNote,
  HeroShot,
  Shot,
  ShotFrame,
  ShotBar,
  ShotImg,
  ShotCaption,
  FactRow,
  FactItem,
  FactTitle,
  FactText,
  StepList,
  StepRow,
  StepNumber,
  StepTitle,
  StepText,
  StepPoints,
  Point,
  Tour,
  TourTabs,
  TourTab,
  TourPanel,
  TourText,
  TourTitle,
  Gallery,
  ControlGrid,
  ControlItem,
  ControlTitle,
  ControlText,
  NoteBox,
  NoteList,
  Proof,
  GuideGrid,
  GuideCard,
  GuideTitle,
  GuideText,
  GuideMeta,
  BillingToggle,
  BillingToggleBtn,
  PricingToggles,
  TrialOffer,
  TrialText,
  TrialTitle,
  TrialFacts,
  PlanGrid,
  PlanCard,
  PlanBadge,
  PlanName,
  PlanPrice,
  PlanAmount,
  PlanCycle,
  PlanDesc,
  PlanCta,
  PlanBilled,
  PlanSave,
  ToggleSave,
  PlanKeyList,
  PlanKeyItem,
  PlanPlusTitle,
  PricingNote,
  CompareBlock,
  CompareSummary,
  CompareScroll,
  CompareTable,
  SrOnly,
  PlanFeatureList,
  PlanIncludes,
  PlanIncludesTitle,
  PlanIncludesList,
  PlanProducts,
  PlanFeatureItem,
  FaqLayout,
  FaqList,
  FaqRow,
  FaqSummary,
  FaqBody,
  Closing,
  ClosingInner,
  ClosingActions,
} from "./styles";

/** A product screenshot: a file under /img/product (with a 760px copy), what it shows, and the bar text. */
type ShotContent = { src: string; alt: string; caption?: string; bar?: string; width?: number; height?: number };
type LinkContent = { label: string; url: string };
type StepContent = { title: string; text: string; points?: string[]; shot: ShotContent; link?: LinkContent };
type TourItem = { id: string; label: string; title: string; text: string; points?: string[]; shot: ShotContent; link?: LinkContent };

const ProductShot = ({ shot, priority = false }: { shot: ShotContent; priority?: boolean }) => {
  // Each picture has a full copy and a smaller one: 760px wide, or a cropped picture's width / 1.6.
  const full = shot.width || 1440;
  const small = shot.width ? Math.round(shot.width / 1.6) : 760;
  return (
    <Shot>
      <ShotFrame>
        {shot.bar && (
          <ShotBar aria-hidden="true">
            <span>{shot.bar}</span>
          </ShotBar>
        )}
        <ShotImg
          src={`/img/product/${shot.src}.webp`}
          srcSet={`/img/product/${shot.src}-760.webp ${small}w, /img/product/${shot.src}.webp ${full}w`}
          sizes={priority ? "(max-width: 980px) 100vw, 520px" : "(max-width: 860px) 100vw, 760px"}
          width={shot.width || 1440}
          height={shot.height || 900}
          alt={shot.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          {...(priority ? { fetchpriority: "high" } : {})}
        />
      </ShotFrame>
      {shot.caption && <ShotCaption>{shot.caption}</ShotCaption>}
    </Shot>
  );
};

const Points = ({ items }: { items?: string[] }) =>
  items && items.length > 0 ? (
    <StepPoints>
      {items.map((item) => (
        <Point key={item}>
          <Check size={17} aria-hidden="true" />
          <span>{item}</span>
        </Point>
      ))}
    </StepPoints>
  ) : null;

const Head = ({ eyebrow, title, lead, id }: { eyebrow?: string; title?: string; lead?: ReactNode; id?: string }) => (
  <SectionHead>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <DisplayTitle id={id}>{title}</DisplayTitle>
    {lead && <SectionLead>{lead}</SectionLead>}
  </SectionHead>
);


type BillingCycle = "monthly" | "yearly";

type PlanFeatureResponse = {
  name: string;
  description?: string;
  isIncluded: boolean;
  displayOrder?: number;
  /** "limits" for a line written from a plan limit; the numbers are shown from the plan instead. */
  category?: string | null;
};

type PricingPlanResponse = {
  id: string;
  name: string;
  description?: string;
  code?: string;
  monthlyPrice: number;
  yearlyPrice: number;
  monthlyCredits: number;
  yearlyCredits: number;
  yearlyBonusCredits?: number;
  features?: PlanFeatureResponse[];
  buttonText?: string;
  isPopular?: boolean;
  badgeText?: string;
  isTrial?: boolean;
  trialDurationDays?: number;
  trialRequiresPaymentMethod?: boolean;
  trialConvertsToPaid?: boolean;
  trialConversionPlanId?: string;
  isActive?: boolean;
  isVisible?: boolean | null;
  displayOrder?: number;
  isCustomPricing?: boolean;
  products?: string[];
  /** The plan's limits and options (maxUsers, maxWebsites, hasApiAccess…), read by name. */
  [field: string]: unknown;
};

type ProductResponse = { key: string; name?: string; highlights?: string[]; limits?: string[] };

/** A plan number the site shows: the plan field, and its words with {n} for the number. */
type LimitRow = { field: string; label?: string; text?: string; one?: string; unlimited?: string; type?: "yes" };

const APP_URL: string = (siteContent as any).appUrls?.base || "https://app.divvylore.com";
const PRODUCT: string = (siteContent as any).product;
const PRICING_API_BASE = (import.meta.env.VITE_PORTAL_API_BASE || APP_URL).replace(/\/$/, "");
const PRICING_LIVE_HOSTS: string[] = (siteContent as any).pricing?.liveHosts || [];
const REGISTER_PATH = "/register";
const LOGIN_PATH = "/login";
const easeOut = [0.22, 1, 0.36, 1] as const;

const formatUsd = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);

const fill = (text: string = "", values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");

/**
 * A plan number in words, or null when the plan does not say (the site's own fallback plans): 0 is
 * unlimited, shown only where the row words it, so limits that use credits never read as unlimited.
 */
const limitLine = (row: LimitRow, value: unknown): string | null => {
  if (typeof value !== "number") return null;
  if (value <= 0) return row.unlimited || null;
  return value === 1 && row.one ? row.one : fill(row.text, { n: value.toLocaleString("en-US") });
};

/** A line with its first number in bold, so the numbers lead. */
const withNumber = (text: string) => {
  const match = /\d[\d,.]*/.exec(text);
  if (!match) return text;
  return (
    <>
      {text.slice(0, match.index)}
      <strong>{match[0]}</strong>
      {text.slice(match.index + match[0].length)}
    </>
  );
};

const toNumber = (value: unknown): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const buildFallbackPlans = (raw: any): PricingPlanResponse[] => {
  const items = Array.isArray(raw?.pricing?.plans) ? raw.pricing.plans : [];
  return items.map((plan: any, idx: number) => {
    const numericPrice = Number(String(plan.price || "").replace(/[^\d.]/g, ""));
    const monthly = Number.isFinite(numericPrice) ? numericPrice : 0;
    return {
      id: plan.planCode || `${plan.name}-${idx}`,
      name: plan.name,
      description: plan.description,
      code: plan.planCode,
      monthlyPrice: monthly,
      yearlyPrice: monthly > 0 ? Math.round(monthly * 10) : 0,
      monthlyCredits: 0,
      yearlyCredits: 0,
      yearlyBonusCredits: 0,
      features: (plan.features || []).map((name: string, i: number) => ({
        name,
        isIncluded: true,
        displayOrder: i,
      })),
      buttonText: plan.ctaLabel,
      isPopular: !!plan.highlighted,
      isActive: true,
      isVisible: true,
      displayOrder: idx,
      isCustomPricing: String(plan.price || "").toLowerCase().includes("custom"),
    } as PricingPlanResponse;
  });
};

const Home = () => {
  const content = siteContent as any;
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const fallbackPlans = useMemo(() => buildFallbackPlans(content), [content]);
  const [plans, setPlans] = useState<PricingPlanResponse[]>(fallbackPlans);
  // The comparison table needs the platform's plans: the site's own fallback copy has no limits.
  const [plansLive, setPlansLive] = useState(false);
  // What every plan of this site's product includes, and the names of the products a bundle sells:
  // the platform's product catalog, else the site's own copy.
  const [includes, setIncludes] = useState<string[]>(content.pricing?.includes || []);
  const [productNames, setProductNames] = useState<Record<string, string>>({});
  // Which product each product-only limit belongs to (the catalog's `limits`), so a card shows only
  // the limits of the products its plan sells.
  const [limitOwners, setLimitOwners] = useState<Record<string, string>>({});

  useEffect(() => {
    // Only call the portal from hosts it allows (CORS). Elsewhere (local preview,
    // audits) the content plans are shown and nothing is logged.
    const host = typeof window !== "undefined" ? window.location.hostname : "";
    if (!import.meta.env.VITE_PORTAL_API_BASE && !PRICING_LIVE_HOSTS.includes(host)) return;
    const controller = new AbortController();
    const loadPlans = async () => {
      try {
        const query = new URLSearchParams({ product: PRODUCT }).toString();
        const response = await fetch(`${PRICING_API_BASE}/account/tenant/plans?${query}`, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Pricing API returned ${response.status}`);
        const data = (await response.json()) as PricingPlanResponse[];
        if (!Array.isArray(data)) throw new Error("Pricing API response is not a plan list");
        const normalized = data
          .map((plan) => ({
            ...plan,
            monthlyPrice: toNumber(plan.monthlyPrice),
            yearlyPrice: toNumber(plan.yearlyPrice),
            monthlyCredits: toNumber(plan.monthlyCredits),
            yearlyCredits: toNumber(plan.yearlyCredits),
            yearlyBonusCredits: toNumber(plan.yearlyBonusCredits ?? 0),
            displayOrder: toNumber(plan.displayOrder ?? 999),
            features: Array.isArray(plan.features) ? plan.features : [],
          }))
          .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
        if (normalized.length > 0) {
          setPlans(normalized);
          setPlansLive(true);
        }
      } catch {
        // Keep the fallback plans silently.
      }
    };
    const loadProducts = async () => {
      try {
        const response = await fetch(`${PRICING_API_BASE}/account/tenant/products`, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Products API returned ${response.status}`);
        const data = (await response.json()) as ProductResponse[];
        if (!Array.isArray(data)) throw new Error("Products API response is not a product list");
        setProductNames(Object.fromEntries(data.map((product) => [product.key, product.name || product.key])));
        setLimitOwners(
          Object.fromEntries(data.flatMap((product) => (product.limits || []).map((limit) => [limit, product.key]))),
        );
        const own = data.find((product) => product.key === PRODUCT)?.highlights || [];
        if (own.length > 0) setIncludes(own);
      } catch {
        // Keep the site's own copy silently.
      }
    };
    loadPlans();
    loadProducts();
    return () => controller.abort();
  }, []);

  const activePlans = useMemo(() => plans.filter((plan) => plan.name), [plans]);
  // The plan groups a visitor switches between, read from the plans themselves: this site's product
  // on its own first, then each bundle (one group per set of products the plans sell). A trial shows
  // in every group whose products it gives.
  const isTrialOffer = (plan: PricingPlanResponse) => !!plan.isTrial && plan.trialConvertsToPaid !== false;
  const planViews = useMemo(() => {
    const sells = (plan: PricingPlanResponse) => (plan.products?.length ? plan.products : [PRODUCT]);
    const keyOf = (plan: PricingPlanResponse) => Array.from(new Set(sells(plan))).sort().join("+");
    const keys = Array.from(new Set(activePlans.filter((plan) => !plan.isTrial).map(keyOf))).sort(
      (a, b) =>
        Number(b === PRODUCT) - Number(a === PRODUCT) ||
        a.split("+").length - b.split("+").length ||
        a.localeCompare(b),
    );
    return keys.map((key) => {
      const parts = key.split("+");
      return {
        key,
        parts,
        plans: activePlans.filter((plan) => !isTrialOffer(plan) && keyOf(plan) === key),
        // The trial for exactly these products (a product's own trial becomes that product's plan),
        // else a trial that gives them all.
        trial:
          activePlans.find((plan) => isTrialOffer(plan) && keyOf(plan) === key) ||
          activePlans.find((plan) => isTrialOffer(plan) && parts.every((k) => sells(plan).includes(k))),
      };
    });
  }, [activePlans]);
  const [viewKey, setViewKey] = useState("");
  const currentView = planViews.find((view) => view.key === viewKey) || planViews[0];
  const shownPlans = currentView?.plans || activePlans.filter((plan) => !isTrialOffer(plan));
  const trial = currentView ? currentView.trial : activePlans.find(isTrialOffer);
  // The trial line, every value from the trial plan set in Admin; the words are the site's.
  const trialFacts = (() => {
    if (!trial) return [];
    const words = content.pricing?.trial || {};
    const facts: string[] = [];
    if (trial.monthlyCredits > 0) facts.push(fill(words.credits, { credits: trial.monthlyCredits.toLocaleString() }));
    if (!trial.trialRequiresPaymentMethod) {
      facts.push(words.noCard);
    } else {
      const next = plans.find((plan) => plan.id === trial.trialConversionPlanId);
      facts.push(
        next && !next.isCustomPricing
          ? fill(words.cardThenPlan, { plan: next.name, price: formatUsd(next.monthlyPrice), cycle: "/month" })
          : words.card,
      );
    }
    return facts.filter(Boolean);
  })();
  // The switch waits for the product names, so it never shows raw keys.
  const showViews = planViews.length > 1 && planViews.every((view) => view.parts.every((k) => productNames[k]));
  const pricing = content.pricing || {};
  const sellsOf = (plan: PricingPlanResponse) => (plan.products?.length ? plan.products : [PRODUCT]);
  // A product-only limit shows only on plans that sell its product.
  const hasRow = (plan: PricingPlanResponse, field: string) =>
    !limitOwners[field] || sellsOf(plan).includes(limitOwners[field]);
  const yearlySaving = (plan: PricingPlanResponse) =>
    plan.monthlyPrice > 0 && plan.yearlyPrice > 0
      ? Math.round((1 - plan.yearlyPrice / (plan.monthlyPrice * 12)) * 100)
      : 0;
  const bestSaving = Math.max(0, ...shownPlans.map(yearlySaving));
  const creditsLine = (plan: PricingPlanResponse) => {
    const words = pricing.credits || {};
    if (cycle === "monthly") {
      return plan.monthlyCredits > 0 ? fill(words.monthly, { n: plan.monthlyCredits.toLocaleString("en-US") }) : null;
    }
    const bonus = plan.yearlyBonusCredits || 0;
    const total = plan.yearlyCredits + bonus;
    if (total <= 0) return null;
    return bonus > 0
      ? fill(words.yearlyBonus, { n: total.toLocaleString("en-US"), bonus: bonus.toLocaleString("en-US") })
      : fill(words.yearly, { n: total.toLocaleString("en-US") });
  };
  // The lines written in Admin that are not limits; a higher plan lists only what the plan before it lacks.
  const extrasOf = (plan: PricingPlanResponse) =>
    (plan.features || [])
      .filter((feature) => feature.isIncluded && feature.category !== "limits")
      .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  const compareRows = ((pricing.compare?.rows || []) as LimitRow[]).filter((row) =>
    shownPlans.some((plan) => hasRow(plan, row.field) && plan[row.field] !== undefined),
  );
  const showCompare = plansLive && shownPlans.length > 1 && compareRows.length > 0;
  const source =
    typeof window !== "undefined" ? window.location.hostname : content.brand?.domain || "";

  const buildAuthUrl = (path: string, params?: Record<string, string>) => {
    const query = new URLSearchParams({ source, product: PRODUCT, ...(params || {}) }).toString();
    return `${APP_URL}${path}?${query}`;
  };

  const tourItems = (content.tour?.items || []) as TourItem[];
  const [tourId, setTourId] = useState(tourItems[0]?.id || "");
  const tourItem = tourItems.find((item) => item.id === tourId) || tourItems[0];
  // The trial line under the hero comes from the live trial plan, so it never promises what Admin changed.
  const heroNote = trial
    ? [fill(content.pricing?.trial?.title, { days: String(trial.trialDurationDays || 0) }), ...trialFacts].join(" · ")
    : content.hero?.note;

  return (
    <Page>
      <Hero id="top">
        <Container>
          <HeroGrid>
          <HeroCopy>
            {content.hero?.eyebrow && <Eyebrow>{content.hero.eyebrow}</Eyebrow>}
            <HeroTitle>{content.hero?.title}</HeroTitle>
            <HeroLead>{content.hero?.description}</HeroLead>
            <HeroActions>
              <BtnPrimary href={buildAuthUrl(REGISTER_PATH, { placement: "hero" })}>
                {content.hero?.primaryCta?.label}
                <ArrowRight size={17} aria-hidden="true" />
              </BtnPrimary>
              <BtnSecondary href={content.hero?.secondaryCta?.url || "#pricing"}>
                {content.hero?.secondaryCta?.label}
              </BtnSecondary>
            </HeroActions>
            {heroNote && <HeroNote>{heroNote}</HeroNote>}
          </HeroCopy>
          {content.hero?.shot && (
            <HeroShot>
              <ProductShot shot={content.hero.shot} priority />
            </HeroShot>
          )}
          </HeroGrid>
        </Container>
      </Hero>

      {(content.facts || []).length > 0 && (
        <Container>
          <FactRow>
            {(content.facts as { title: string; text: string }[]).map((fact) => (
              <FactItem key={fact.title}>
                <FactTitle>{fact.title}</FactTitle>
                <FactText>{fact.text}</FactText>
              </FactItem>
            ))}
          </FactRow>
        </Container>
      )}

      {content.steps && (
        <Section id={content.steps.id} aria-labelledby="steps-title">
          <Container>
            <Head eyebrow={content.steps.eyebrow} title={content.steps.title} lead={content.steps.lead} id="steps-title" />
            <StepList>
              {(content.steps.items as StepContent[]).map((step, index) => (
                <StepRow key={step.title} $flip={index % 2 === 1}>
                  <div>
                    <StepNumber aria-hidden="true">{index + 1}</StepNumber>
                    <StepTitle>{step.title}</StepTitle>
                    <StepText>{step.text}</StepText>
                    <Points items={step.points} />
                    {step.link && (
                      <p style={{ marginTop: "1.2rem" }}>
                        <TextLink href={step.link.url}>
                          {step.link.label}
                          <ArrowRight size={16} aria-hidden="true" />
                        </TextLink>
                      </p>
                    )}
                  </div>
                  <ProductShot shot={step.shot} />
                </StepRow>
              ))}
            </StepList>
          </Container>
        </Section>
      )}

      {content.gallery && (
        <Section id={content.gallery.id} aria-labelledby="gallery-title">
          <Container>
            <Head
              eyebrow={content.gallery.eyebrow}
              title={content.gallery.title}
              lead={content.gallery.lead}
              id="gallery-title"
            />
            <Gallery>
              {(content.gallery.items as ShotContent[]).map((shot) => (
                <ProductShot key={shot.src} shot={shot} />
              ))}
            </Gallery>
            {content.gallery.link && (
              <p style={{ marginTop: "1.75rem" }}>
                <TextLink href={content.gallery.link.url}>
                  {content.gallery.link.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </TextLink>
              </p>
            )}
          </Container>
        </Section>
      )}

      {tourItem && (
        <Section id={content.tour.id} $band aria-labelledby="tour-title">
          <Container>
            <Head eyebrow={content.tour.eyebrow} title={content.tour.title} lead={content.tour.lead} id="tour-title" />
            <Tour>
              <TourTabs role="tablist" aria-label={content.tour.title}>
                {tourItems.map((item) => (
                  <TourTab
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={item.id === tourItem.id}
                    aria-controls="tour-panel"
                    $active={item.id === tourItem.id}
                    onClick={() => setTourId(item.id)}
                  >
                    {item.label}
                  </TourTab>
                ))}
              </TourTabs>
              <TourPanel role="tabpanel" id="tour-panel" aria-labelledby={`tab-${tourItem.id}`}>
                <TourText>
                  <TourTitle>{tourItem.title}</TourTitle>
                  <p>{tourItem.text}</p>
                  <Points items={tourItem.points} />
                  {tourItem.link && (
                    <p style={{ marginTop: "0.6rem" }}>
                      <TextLink href={tourItem.link.url}>
                        {tourItem.link.label}
                        <ArrowRight size={16} aria-hidden="true" />
                      </TextLink>
                    </p>
                  )}
                </TourText>
                <ProductShot shot={tourItem.shot} />
              </TourPanel>
            </Tour>
          </Container>
        </Section>
      )}

      {content.proof && (
        <Section aria-labelledby="proof-title">
          <Container>
            <Proof>
              <div>
                <Eyebrow>{content.proof.eyebrow}</Eyebrow>
                <DisplayTitle id="proof-title">{content.proof.title}</DisplayTitle>
                <SectionLead>{content.proof.text}</SectionLead>
                <Points items={content.proof.points} />
                {content.proof.link && (
                  <p style={{ marginTop: "1.4rem" }}>
                    <TextLink href={content.proof.link.url}>
                      {content.proof.link.label}
                      <ArrowRight size={16} aria-hidden="true" />
                    </TextLink>
                  </p>
                )}
              </div>
              <ProductShot shot={content.proof.shot} />
            </Proof>
          </Container>
        </Section>
      )}

      {content.control && (
        <Section id={content.control.id} aria-labelledby="control-title">
          <Container>
            <Head
              eyebrow={content.control.eyebrow}
              title={content.control.title}
              lead={content.control.lead}
              id="control-title"
            />
            <ControlGrid>
              {(content.control.items as { title: string; text: string }[]).map((item) => (
                <ControlItem key={item.title}>
                  <ControlTitle>{item.title}</ControlTitle>
                  <ControlText>{item.text}</ControlText>
                </ControlItem>
              ))}
            </ControlGrid>
          </Container>
        </Section>
      )}

      {content.goodToKnow && (
        <Container>
          <NoteBox aria-labelledby="good-to-know-title">
            <div>
              <DisplayTitle id="good-to-know-title" style={{ fontSize: "clamp(1.5rem, 2.6vw, 2rem)" }}>
                {content.goodToKnow.title}
              </DisplayTitle>
              <SectionLead style={{ fontSize: "1rem" }}>{content.goodToKnow.lead}</SectionLead>
            </div>
            <NoteList>
              {(content.goodToKnow.items as string[]).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </NoteList>
          </NoteBox>
        </Container>
      )}

      <Section id="pricing" $band aria-labelledby="pricing-title">
          <Container>
            <Head eyebrow={content.pricing?.eyebrow} title={content.pricing?.title} lead={content.pricing?.subtitle} id="pricing-title" />
            {includes.length > 0 && (
              <PlanIncludes aria-label={content.pricing?.includesTitle}>
                <PlanIncludesTitle>{content.pricing?.includesTitle}</PlanIncludesTitle>
                <PlanIncludesList>
                  {includes.map((line) => (
                    <PlanFeatureItem key={line}>
                      <CheckCircle2 size={16} color="#2dd4bf" aria-hidden="true" />
                      <span>{line}</span>
                    </PlanFeatureItem>
                  ))}
                </PlanIncludesList>
              </PlanIncludes>
            )}
            <PricingToggles>
            {showViews && (
              <BillingToggle role="group" aria-label={content.pricing?.viewsLabel}>
                {planViews.map((view) => (
                  <BillingToggleBtn
                    key={view.key}
                    type="button"
                    className={view.key === currentView?.key ? "active" : ""}
                    aria-pressed={view.key === currentView?.key}
                    onClick={() => setViewKey(view.key)}
                  >
                    {/* Named in the catalog's order, the same on every site. */}
                    {[...view.parts]
                      .sort((a, b) => Object.keys(productNames).indexOf(a) - Object.keys(productNames).indexOf(b))
                      .map((k) => productNames[k])
                      .join(" + ")}
                  </BillingToggleBtn>
                ))}
              </BillingToggle>
            )}
            <BillingToggle role="group" aria-label="Billing cycle">
              <BillingToggleBtn
                type="button"
                className={cycle === "monthly" ? "active" : ""}
                aria-pressed={cycle === "monthly"}
                onClick={() => setCycle("monthly")}
              >
                Monthly
              </BillingToggleBtn>
              <BillingToggleBtn
                type="button"
                className={cycle === "yearly" ? "active" : ""}
                aria-pressed={cycle === "yearly"}
                onClick={() => setCycle("yearly")}
              >
                Yearly
                {bestSaving > 0 && (
                  <ToggleSave>
                    {fill(
                      shownPlans.every((plan) => yearlySaving(plan) === bestSaving) ? pricing.save : pricing.saveUpTo,
                      { percent: String(bestSaving) },
                    )}
                  </ToggleSave>
                )}
              </BillingToggleBtn>
            </BillingToggle>
            </PricingToggles>

            {trial && (
              <TrialOffer aria-label={trial.name}>
                <TrialText>
                  <TrialTitle>
                    {(content.pricing?.trial?.title || "").replace("{days}", String(trial.trialDurationDays || 0))}
                  </TrialTitle>
                  <TrialFacts>{trialFacts.join(" · ")}</TrialFacts>
                </TrialText>
                <PlanCta
                  href={`${APP_URL}${REGISTER_PATH}?${new URLSearchParams({
                    source,
                    product: PRODUCT,
                    placement: "pricing",
                    plan: trial.code || trial.id,
                  }).toString()}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {trial.buttonText || content.pricing?.trial?.cta}
                </PlanCta>
              </TrialOffer>
            )}

            <PlanGrid $count={shownPlans.length}>
              {shownPlans.map((plan, index) => {
                const isUnavailable = plan.isActive === false || plan.isVisible === false;
                const isYearly = cycle === "yearly" && plan.yearlyPrice > 0;
                // Yearly shows what a month costs, with what is billed and what it saves.
                const planPrice = isYearly ? Math.round((plan.yearlyPrice / 12) * 100) / 100 : plan.monthlyPrice;
                // What a year costs less than twelve months, in dollars on the card.
                const saving = isYearly ? Math.round((plan.monthlyPrice * 12 - plan.yearlyPrice) * 100) / 100 : 0;
                const keyLines = [
                  creditsLine(plan),
                  ...((pricing.keyRows || []) as LimitRow[])
                    .filter((row) => hasRow(plan, row.field))
                    .map((row) => limitLine(row, plan[row.field])),
                ].filter((line): line is string => !!line);
                const previous = index > 0 ? shownPlans[index - 1] : null;
                const previousExtras = new Set(previous ? extrasOf(previous).map((feature) => feature.name) : []);
                const extras = extrasOf(plan).filter((feature) => !previousExtras.has(feature.name));
                const query = new URLSearchParams({
                  source,
                  product: PRODUCT,
                  placement: "pricing",
                  plan: plan.code || plan.id,
                  billing: cycle,
                }).toString();

                return (
                  <PlanCard key={plan.id || plan.name} featured={!!plan.isPopular} muted={isUnavailable}>
                    {!isUnavailable && (plan.badgeText || (plan.isPopular && content.pricing?.popularLabel)) && (
                      <PlanBadge>{plan.badgeText || content.pricing?.popularLabel}</PlanBadge>
                    )}
                    {isUnavailable && <PlanBadge>Unavailable</PlanBadge>}
                    <PlanName>{plan.name}</PlanName>
                    {(plan.products?.length || 0) > 1 && (
                      <PlanProducts>
                        Includes {plan.products!.map((key) => productNames[key] || key).join(" + ")}
                      </PlanProducts>
                    )}
                    <PlanPrice>
                      {plan.isCustomPricing ? (
                        <PlanAmount>Custom</PlanAmount>
                      ) : (
                        <>
                          <PlanAmount>{formatUsd(planPrice)}</PlanAmount>
                          <PlanCycle>{pricing.perMonth}</PlanCycle>
                        </>
                      )}
                    </PlanPrice>
                    {isYearly && !plan.isCustomPricing && (
                      <PlanBilled>
                        {fill(pricing.billedYearly, { total: formatUsd(plan.yearlyPrice) })}
                        {saving > 0 && (
                          <>
                            {" · "}
                            <PlanSave>{fill(pricing.saveAmount, { amount: formatUsd(saving) })}</PlanSave>
                          </>
                        )}
                      </PlanBilled>
                    )}
                    <PlanDesc>{plan.description}</PlanDesc>
                    <PlanCta
                      href={isUnavailable ? undefined : `${APP_URL}${REGISTER_PATH}?${query}`}
                      muted={isUnavailable}
                      aria-disabled={isUnavailable}
                      onClick={(event) => {
                        if (isUnavailable) event.preventDefault();
                      }}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {isUnavailable ? "Not available" : plan.buttonText || "Get started"}
                    </PlanCta>
                    {keyLines.length > 0 && (
                      <PlanKeyList>
                        {keyLines.map((line) => (
                          <PlanKeyItem key={`${plan.name}-${line}`}>
                            <CheckCircle2 size={16} color="#2dd4bf" aria-hidden="true" />
                            <span>{withNumber(line)}</span>
                          </PlanKeyItem>
                        ))}
                      </PlanKeyList>
                    )}
                    {extras.length > 0 && previous && (
                      <PlanPlusTitle>{fill(pricing.plusTitle, { plan: previous.name })}</PlanPlusTitle>
                    )}
                    {extras.length > 0 && (
                      <PlanFeatureList>
                        {extras.map((feature) => (
                          <PlanFeatureItem key={`${plan.name}-${feature.name}`}>
                            <CheckCircle2 size={16} color="#2dd4bf" aria-hidden="true" />
                            <span>{feature.name}</span>
                          </PlanFeatureItem>
                        ))}
                      </PlanFeatureList>
                    )}
                  </PlanCard>
                );
              })}
            </PlanGrid>

            {pricing.creditsNote && <PricingNote>{pricing.creditsNote}</PricingNote>}

            {showCompare && (
              <CompareBlock>
                <CompareSummary>
                  <span>{pricing.compare?.title}</span>
                  <Plus size={18} aria-hidden="true" />
                </CompareSummary>
                <CompareScroll>
                  <CompareTable aria-label={pricing.compare?.label}>
                    <thead>
                      <tr>
                        <th scope="col">
                          <SrOnly>{pricing.compare?.featureHeading}</SrOnly>
                        </th>
                        {shownPlans.map((plan) => (
                          <th scope="col" key={plan.id || plan.name}>
                            {plan.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {compareRows.map((row) => (
                        <tr key={row.field}>
                          <th scope="row">{row.label}</th>
                          {shownPlans.map((plan) => {
                            const value = plan[row.field];
                            const yes = row.type === "yes" ? value === true : null;
                            const text = row.type === "yes" ? null : hasRow(plan, row.field) ? limitLine(row, value) : null;
                            return (
                              <td key={plan.id || plan.name}>
                                {yes === true && (
                                  <>
                                    <Check size={18} color="#2dd4bf" aria-hidden="true" />
                                    <SrOnly>{pricing.compare?.included}</SrOnly>
                                  </>
                                )}
                                {(yes === false || (row.type !== "yes" && !text)) && (
                                  <>
                                    <Minus size={18} aria-hidden="true" />
                                    <SrOnly>{pricing.compare?.notIncluded}</SrOnly>
                                  </>
                                )}
                                {text}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </CompareTable>
                </CompareScroll>
              </CompareBlock>
            )}
          </Container>
        </Section>

      {content.guides && (
        <Section $band aria-labelledby="guides-title">
          <Container>
            <Head eyebrow={content.guides.eyebrow} title={content.guides.title} lead={content.guides.lead} id="guides-title" />
            <GuideGrid>
              {(content.guides.items as { title: string; text: string; url: string }[]).map((guide) => (
                <GuideCard key={guide.url} href={guide.url}>
                  <GuideTitle>{guide.title}</GuideTitle>
                  <GuideText>{guide.text}</GuideText>
                  <GuideMeta>{content.guides.readLabel}</GuideMeta>
                </GuideCard>
              ))}
            </GuideGrid>
            {content.guides.more && (
              <p style={{ marginTop: "1.75rem" }}>
                <TextLink href={content.guides.more.url}>
                  {content.guides.more.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </TextLink>
              </p>
            )}
          </Container>
        </Section>
      )}

      <Section id="faq" aria-labelledby="faq-title">
        <Container>
          <FaqLayout>
            <div>
              <DisplayTitle id="faq-title">{content.faq?.title}</DisplayTitle>
              {content.faq?.lead && (
                <SectionLead style={{ fontSize: "1rem" }}>
                  {content.faq.lead}{" "}
                  <a href={`mailto:${content.contactEmail}`} style={{ color: "var(--accent)", textDecoration: "underline" }}>
                    {content.contactEmail}
                  </a>
                </SectionLead>
              )}
            </div>
            <FaqList>
              {(content.faq?.items || []).map(
                (item: { question: string; answer: string; link?: LinkContent }) => (
                  <FaqRow key={item.question}>
                    <FaqSummary>
                      <span>{item.question}</span>
                      <Plus size={20} aria-hidden="true" />
                    </FaqSummary>
                    <FaqBody>
                      {item.answer}
                      {item.link && (
                        <>
                          {" "}
                          <a href={item.link.url}>{item.link.label}</a>
                        </>
                      )}
                    </FaqBody>
                  </FaqRow>
                ),
              )}
            </FaqList>
          </FaqLayout>
        </Container>
      </Section>

      <Closing aria-labelledby="closing-title">
        <Container>
          <ClosingInner>
            <DisplayTitle id="closing-title">{content.closing?.title}</DisplayTitle>
            <SectionLead>{content.closing?.subtitle}</SectionLead>
            <ClosingActions>
              <BtnPrimary href={buildAuthUrl(REGISTER_PATH, { placement: "bottom-cta" })}>
                {content.closing?.cta}
                <ArrowRight size={17} aria-hidden="true" />
              </BtnPrimary>
              <BtnSecondary href={`mailto:${content.contactEmail}`}>{content.closing?.contactLabel}</BtnSecondary>
            </ClosingActions>
          </ClosingInner>
        </Container>
      </Closing>
    </Page>
  );
};

export default Home;
