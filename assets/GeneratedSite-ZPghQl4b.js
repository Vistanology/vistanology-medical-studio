import{h as e,s as t}from"./projects-D6pZGGZW.js";import{n,o as r}from"./index-DIeGqyZd.js";var i={name:`phone`,size:24,node:[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]};i.node;var a=r(i),o=`#ffffff`,s=`#081827`;function c(e){let[t,n,r]=(e.replace(`#`,``).match(/.{2}/g)?.map(e=>Number.parseInt(e,16)/255)??[0,0,0]).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4);return .2126*t+.7152*n+.0722*r}function l(e,t){let n=c(e),r=c(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function u(e){let t=l(e,o),n=l(e,s);return t>=4.5?o:n>=4.5?s:`#000000`}function d(e){let t=e.replace(/\D/g,``);return t?!e.trim().startsWith(`+`)&&(t.length===10||t.length===11)?`55${t}`:t.length>=11&&t.length<=15?t:``:``}var f=`
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; min-width: 320px; background: #f7f3ec; }
  body, button, input, textarea, select { font-family: Arial, Helvetica, sans-serif; }
  img { display: block; max-width: 100%; }
  a { color: inherit; text-decoration: none; }
  button, a { -webkit-tap-highlight-color: transparent; }
  :focus-visible { outline: 3px solid var(--site-accent, #a94f4f); outline-offset: 4px; }
  .generated-site {
    --site-accent: #a94f4f;
    --site-deep: #703232;
    --site-soft: #f4e7e4;
    --site-ink: #14232e;
    --site-muted: #5d6972;
    --site-paper: #f7f3ec;
    --site-white: #fffdf9;
    min-height: 100vh;
    color: var(--site-ink);
    background: var(--site-paper);
    font-family: Arial, Helvetica, sans-serif;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }
  .generated-site h1, .generated-site h2, .generated-site h3, .generated-site p { margin-top: 0; }
  .generated-site h1, .generated-site h2, .generated-site h3 { text-wrap: balance; }
  .generated-site p { text-wrap: pretty; }
  .gs-shell { width: min(1180px, calc(100% - 64px)); margin-inline: auto; }
  .gs-nav { position: sticky; top: 0; z-index: 8; border-bottom: 1px solid rgba(20,35,46,.12); background: rgba(255,253,249,.92); backdrop-filter: blur(16px); }
  .gs-nav__inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
  .gs-brand { display: inline-flex; align-items: center; gap: 12px; }
  .gs-brand__mark { width: 42px; height: 42px; display: grid; place-items: center; flex: 0 0 42px; border-radius: 50%; color: var(--site-on-deep); background: var(--site-deep); font-family: Georgia, serif; font-size: 1.05rem; }
  .gs-brand strong, .gs-brand small { display: block; }
  .gs-brand strong { font-size: .78rem; letter-spacing: .06em; }
  .gs-brand small { margin-top: 2px; color: var(--site-muted); font-size: .58rem; letter-spacing: .08em; text-transform: uppercase; }
  .gs-nav__links { display: flex; align-items: center; gap: 28px; font-size: .76rem; font-weight: 700; }
  .gs-nav__cta, .gs-button { display: inline-flex; min-height: 48px; align-items: center; justify-content: center; gap: 10px; padding: 12px 22px; border-radius: 999px; color: var(--site-on-deep); background: var(--site-deep); font-size: .78rem; font-weight: 800; }
  .gs-nav__cta { min-height: 42px; padding: 10px 18px; }
  .gs-hero { position: relative; overflow: hidden; padding: clamp(58px, 8vw, 108px) 0 clamp(64px, 8vw, 110px); background: linear-gradient(135deg, var(--site-paper) 48%, var(--site-soft) 100%); }
  .gs-hero::after { content: ''; position: absolute; top: -180px; right: -120px; width: 440px; height: 440px; border: 1px solid color-mix(in srgb, var(--site-accent) 22%, transparent); border-radius: 50%; pointer-events: none; }
  .gs-hero__grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.04fr .96fr; align-items: center; gap: clamp(40px, 7vw, 92px); }
  .gs-hero__copy > * { animation: gs-rise 700ms both; }
  .gs-hero__copy > :nth-child(2) { animation-delay: 70ms; }
  .gs-hero__copy > :nth-child(3) { animation-delay: 140ms; }
  .gs-hero__copy > :nth-child(4) { animation-delay: 210ms; }
  .gs-hero__visual { animation: gs-rise 900ms 120ms both; }
  @keyframes gs-rise { from { opacity: .25; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
  .gs-kicker { display: inline-flex; align-items: center; gap: 9px; margin-bottom: 22px; color: var(--site-deep); font-size: .65rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; }
  .gs-kicker::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: var(--site-accent); }
  .gs-hero h1 { max-width: 760px; margin-bottom: 24px; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(3.2rem, 6.2vw, 6.2rem); font-weight: 400; line-height: .98; letter-spacing: -.045em; }
  .gs-hero__description { max-width: 590px; margin-bottom: 32px; color: var(--site-muted); font-size: 1.02rem; }
  .gs-hero__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
  .gs-button--ghost { color: var(--site-deep); background: transparent; border: 1px solid rgba(20,35,46,.2); }
  .gs-hero__note { display: flex; align-items: center; gap: 10px; margin-top: 30px; color: var(--site-muted); font-size: .72rem; }
  .gs-hero__note::before { content: ''; width: 26px; height: 1px; background: var(--site-accent); }
  .gs-hero__visual { position: relative; }
  .gs-hero__photo-wrap { position: relative; overflow: hidden; min-height: 510px; border-radius: 220px 220px 28px 28px; background: var(--site-soft); box-shadow: 0 30px 70px rgba(20,35,46,.12); }
  .gs-hero__photo { width: 100%; height: 100%; min-height: 510px; object-fit: cover; object-position: center 28%; }
  .gs-hero__badge { position: absolute; right: 18px; bottom: 18px; left: 18px; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 20px; border: 1px solid rgba(255,255,255,.35); border-radius: 16px; color: #fff; background: rgba(8,24,39,.82); backdrop-filter: blur(12px); }
  .gs-hero__badge small { display: block; margin-bottom: 4px; color: rgba(255,255,255,.66); font-size: .56rem; letter-spacing: .13em; text-transform: uppercase; }
  .gs-hero__badge strong { font-family: Georgia, serif; font-size: 1.2rem; font-weight: 400; }
  .gs-hero__badge span { font-size: 1.5rem; }
  .gs-strip { border-block: 1px solid rgba(20,35,46,.12); background: var(--site-white); }
  .gs-strip__inner { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); }
  .gs-strip__item { display: grid; align-content: center; gap: 5px; min-height: 108px; padding: 22px 24px; color: var(--site-deep); text-align: center; }
  .gs-strip__item strong { font-size: .66rem; letter-spacing: .06em; text-transform: uppercase; }
  .gs-strip__item small { color: var(--site-muted); font-size: .68rem; line-height: 1.45; }
  .gs-strip__item + .gs-strip__item { border-left: 1px solid rgba(20,35,46,.12); }
  .gs-section { padding: clamp(72px, 9vw, 120px) 0; scroll-margin-top: 82px; }
  .gs-section--soft { background: var(--site-soft); }
  .gs-section__heading { max-width: 760px; margin-bottom: 44px; }
  .gs-section__heading h2 { margin-bottom: 16px; font-family: Georgia, serif; font-size: clamp(2.6rem, 5vw, 4.8rem); font-weight: 400; line-height: 1.02; letter-spacing: -.035em; }
  .gs-section__heading p { max-width: 620px; margin-bottom: 0; color: var(--site-muted); }
  .gs-services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
  .gs-service { min-height: 230px; padding: 30px; border: 1px solid rgba(20,35,46,.12); border-radius: 22px; background: var(--site-white); }
  .gs-service__number { display: grid; width: 42px; height: 42px; place-items: center; margin-bottom: 32px; border-radius: 50%; color: var(--site-deep); background: var(--site-soft); font-family: Georgia, serif; }
  .gs-service h3 { margin-bottom: 12px; font-size: 1rem; }
  .gs-service p { margin-bottom: 0; color: var(--site-muted); font-size: .86rem; }
  .gs-about__grid { display: grid; grid-template-columns: .9fr 1.1fr; align-items: center; gap: clamp(40px, 7vw, 90px); }
  .gs-about__photo { width: 100%; height: 540px; object-fit: cover; object-position: center; border-radius: 26px; }
  .gs-about h2 { margin-bottom: 24px; font-family: Georgia, serif; font-size: clamp(2.6rem, 5vw, 4.8rem); font-weight: 400; line-height: 1.02; letter-spacing: -.035em; }
  .gs-about p { color: var(--site-muted); }
  .gs-signature { display: flex; align-items: center; gap: 14px; margin-top: 30px; }
  .gs-signature__mark { display: grid; width: 46px; height: 46px; place-items: center; border-radius: 50%; color: var(--site-on-deep); background: var(--site-deep); font-family: Georgia, serif; }
  .gs-signature strong, .gs-signature small { display: block; }
  .gs-signature small { color: var(--site-muted); }
  .gs-faq { display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(40px, 7vw, 90px); }
  .gs-faq h2 { margin-bottom: 0; font-family: Georgia, serif; font-size: clamp(2.6rem, 5vw, 4.6rem); font-weight: 400; line-height: 1.02; letter-spacing: -.035em; }
  .gs-faq__item { border-bottom: 1px solid rgba(20,35,46,.16); }
  .gs-faq__item summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 24px 0; cursor: pointer; font-weight: 800; list-style: none; }
  .gs-faq__item summary::-webkit-details-marker { display: none; }
  .gs-faq__item summary::after { content: '+'; color: var(--site-deep); font-size: 1.5rem; font-weight: 400; }
  .gs-faq__item[open] summary::after { content: '−'; }
  .gs-faq__item p { margin-bottom: 24px; color: var(--site-muted); }
  .gs-contact { padding: clamp(64px, 8vw, 100px) 0; color: var(--site-on-deep); background: var(--site-deep); }
  .gs-contact__grid { display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; gap: clamp(40px, 7vw, 90px); }
  .gs-contact h2 { margin-bottom: 20px; font-family: Georgia, serif; font-size: clamp(3rem, 5.8vw, 5.6rem); font-weight: 400; line-height: 1; letter-spacing: -.04em; }
  .gs-contact p { color: var(--site-on-deep); }
  .gs-contact .gs-button { color: var(--site-on-deep); background: var(--site-white); }
  .gs-contact__card { display: grid; gap: 18px; padding: 32px; border: 1px solid color-mix(in srgb, var(--site-on-deep) 22%, transparent); border-radius: 24px; background: color-mix(in srgb, var(--site-on-deep) 6%, transparent); }
  .gs-contact__row { display: grid; gap: 3px; }
  .gs-contact__row small { color: var(--site-on-deep); font-size: .58rem; letter-spacing: .12em; text-transform: uppercase; }
  .gs-contact__row a, .gs-contact__row strong { font-size: .94rem; }
  .gs-footer { padding: 34px 0; color: var(--site-muted); background: var(--site-white); font-size: .7rem; }
  .gs-footer__inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
  .gs-floating-contact { position: fixed; right: max(22px, env(safe-area-inset-right)); bottom: max(22px, env(safe-area-inset-bottom)); z-index: 12; display: inline-flex; min-height: 50px; align-items: center; gap: 9px; padding: 12px 18px; border: 1px solid rgba(255,255,255,.3); border-radius: 999px; color: #fff; background: #1f8f5f; box-shadow: 0 14px 34px rgba(8,24,39,.2); font-size: .74rem; font-weight: 800; transition: transform 180ms ease, box-shadow 180ms ease; }
  .gs-floating-contact--instagram { background: #493660; }
  .gs-floating-contact--phone { background: #294b63; }
  .gs-floating-contact:hover { transform: translateY(-2px); box-shadow: 0 18px 40px rgba(8,24,39,.26); }
  .generated-site--clinical .gs-hero { background: var(--site-white); }
  .generated-site--clinical .gs-hero__photo-wrap { min-height: 460px; border-radius: 26px; }
  .generated-site--clinical .gs-hero__photo { min-height: 460px; }
  .generated-site--clinical .gs-hero h1 { font-family: Arial, Helvetica, sans-serif; font-size: clamp(3rem, 5.4vw, 5.4rem); font-weight: 800; line-height: 1.02; letter-spacing: -.055em; }
  .generated-site--clinical .gs-service { border-radius: 16px; }
  .generated-site--impact { color: var(--site-white); background: #081827; }
  .generated-site--impact .gs-nav { color: var(--site-white); background: #081827; border-color: rgba(255,255,255,.14); }
  .generated-site--impact .gs-brand small { color: rgba(255,255,255,.58); }
  .generated-site--impact .gs-brand__mark { color: var(--site-on-accent); background: var(--site-accent); }
  .generated-site--impact .gs-nav__cta, .generated-site--impact .gs-button { color: var(--site-on-accent); background: var(--site-accent); }
  .generated-site--impact .gs-hero { color: var(--site-white); background: #081827; }
  .generated-site--impact .gs-kicker { color: var(--site-accent); }
  .generated-site--impact .gs-hero__description, .generated-site--impact .gs-hero__note { color: rgba(255,255,255,.68); }
  .generated-site--impact .gs-button--ghost { color: var(--site-white); border-color: rgba(255,255,255,.25); }
  .generated-site--impact .gs-hero__photo-wrap { border-radius: 26px; box-shadow: none; }
  .generated-site--impact .gs-strip { color: #081827; background: var(--site-accent); border: 0; }
  .generated-site--impact .gs-strip__item { color: var(--site-on-accent); }
  .generated-site--impact .gs-strip__item small { color: color-mix(in srgb, var(--site-on-accent) 76%, transparent); }
  .generated-site--impact .gs-strip__item + .gs-strip__item { border-color: rgba(8,24,39,.2); }
  .generated-site--impact .gs-section { color: var(--site-white); background: #081827; }
  .generated-site--impact .gs-section--soft { color: var(--site-ink); background: var(--site-soft); }
  .generated-site--impact .gs-section__heading p, .generated-site--impact .gs-about p { color: rgba(255,255,255,.66); }
  .generated-site--impact .gs-section--soft .gs-section__heading p, .generated-site--impact .gs-section--soft .gs-about p { color: var(--site-muted); }
  .generated-site--impact .gs-service { color: var(--site-ink); }
  .generated-site--impact .gs-signature small { color: rgba(255,255,255,.6); }
  .generated-site--impact .gs-faq__item { border-color: rgba(255,255,255,.16); }
  .generated-site--impact .gs-faq__item summary::after { color: var(--site-accent); }
  .generated-site--impact .gs-faq__item p { color: rgba(255,255,255,.66); }
  .generated-site--impact .gs-contact { color: var(--site-on-accent); background: var(--site-accent); }
  .generated-site--impact .gs-contact p, .generated-site--impact .gs-contact__card { color: var(--site-on-accent); }
  .generated-site--impact .gs-contact p { color: var(--site-on-accent); }
  .generated-site--impact .gs-contact__card { border-color: color-mix(in srgb, var(--site-on-accent) 22%, transparent); background: color-mix(in srgb, var(--site-on-accent) 6%, transparent); }
  .generated-site--impact .gs-contact__row small { color: var(--site-on-accent); }
  .generated-site--impact .gs-contact .gs-button { color: var(--site-on-accent); background: #fff; }
  .generated-site--minimal .gs-hero { padding-block: 64px 84px; background: var(--site-white); }
  .generated-site--minimal .gs-hero__grid { grid-template-columns: 1.1fr .9fr; gap: 54px; }
  .generated-site--minimal .gs-hero h1 { font-size: clamp(3rem, 5.3vw, 5.3rem); }
  .generated-site--minimal .gs-hero__photo-wrap { min-height: 430px; border-radius: 18px; box-shadow: none; }
  .generated-site--minimal .gs-hero__photo { min-height: 430px; }
  .generated-site--minimal .gs-hero__badge { display: none; }
  .generated-site--minimal .gs-strip__item { min-height: 92px; }
  .generated-site--minimal .gs-service { min-height: 0; border: 0; border-top: 1px solid rgba(20,35,46,.16); border-radius: 0; background: transparent; }
  @media (max-width: 900px) {
    .gs-nav__links { display: none; }
    .gs-hero__grid, .gs-about__grid, .gs-faq, .gs-contact__grid { grid-template-columns: 1fr; }
    .gs-hero__visual { max-width: 620px; }
    .gs-services { grid-template-columns: 1fr; }
    .gs-strip__inner { grid-template-columns: repeat(2, 1fr); }
    .gs-strip__item:nth-child(3) { border-left: 0; border-top: 1px solid rgba(20,35,46,.12); }
    .gs-strip__item:nth-child(4) { border-top: 1px solid rgba(20,35,46,.12); }
    .gs-about__photo { height: 420px; }
  }
  @media (max-width: 600px) {
    .gs-shell { width: min(100% - 36px, 1180px); }
    .gs-nav__inner { min-height: 72px; }
    .gs-nav__cta { display: none; }
    .gs-hero { padding-block: 46px 56px; }
    .gs-hero h1 { font-size: clamp(2.9rem, 15vw, 4.5rem); }
    .gs-hero__description { font-size: .94rem; }
    .gs-hero__photo-wrap, .gs-hero__photo { min-height: 390px; }
    .gs-hero__photo-wrap { border-radius: 160px 160px 22px 22px; }
    .gs-hero__badge { padding: 14px; }
    .gs-hero__badge strong { font-size: 1rem; }
    .gs-strip__item { padding: 16px 8px; font-size: .54rem; }
    .gs-section { padding-block: 62px; }
    .gs-section__heading h2, .gs-about h2, .gs-faq h2, .gs-contact h2 { font-size: clamp(2.5rem, 13vw, 3.7rem); }
    .gs-service { min-height: 0; padding: 24px; }
    .gs-about__photo { height: 340px; }
    .gs-contact__card { padding: 24px; }
    .gs-footer__inner { align-items: flex-start; flex-direction: column; }
    .generated-site--minimal .gs-hero__grid { gap: 34px; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .gs-hero__copy > *, .gs-hero__visual { animation: none; }
    .gs-floating-contact { transition: none; }
  }
`,p=n();function m(e){return e.replace(/\D/g,``)}function h(e){let t=e.trim().split(/\s+/).filter(Boolean);return`${t[0]?.[0]??``}${t.length>1?t.at(-1)?.[0]??``:``}`.toUpperCase()}function g({project:n,embedded:r=!1}){let{profile:i,content:o,contact:s,sections:c,theme:l}=n,g=n.contactMode===`social`,_=i.clinicName||i.doctorName,v=d(s.whatsapp),y=g?``:m(s.phone),b=v?`https://wa.me/${v}${s.whatsappMessage?`?text=${encodeURIComponent(s.whatsappMessage)}`:``}`:``,x=y?`tel:${y}`:``,S=s.instagram.trim().replace(/^@/,``),C=S?`https://www.instagram.com/${encodeURIComponent(S)}/`:``,w=b||(g?C:x||C),T=w||(c.contact?`#contato`:`#inicio`),E=w,D=!!(b||x||C||s.city||!g&&(s.email||s.address)),O=b?`whatsapp`:C?`instagram`:`phone`,k=r?`div`:`main`,A={"--site-accent":l.accent,"--site-deep":l.deep,"--site-soft":l.soft,"--site-on-deep":u(l.deep),"--site-on-accent":u(l.accent)},j=[c.services?{href:`#servicos`,label:`Serviços`}:null,c.about?{href:`#sobre`,label:`Sobre`}:null,c.faq?{href:`#duvidas`,label:`Dúvidas`}:null,c.contact?{href:`#contato`,label:`Contato`}:null].filter(Boolean);return(0,p.jsxs)(`div`,{className:`generated-site generated-site--${n.templateId}`,style:A,children:[(0,p.jsx)(`style`,{children:f}),(0,p.jsx)(`header`,{className:`gs-nav`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-nav__inner`,children:[(0,p.jsxs)(`a`,{className:`gs-brand`,href:`#inicio`,title:`${_} — início`,children:[(0,p.jsx)(`span`,{className:`gs-brand__mark`,"aria-hidden":`true`,children:h(i.doctorName||_)}),(0,p.jsxs)(`span`,{children:[(0,p.jsx)(`strong`,{children:_}),(0,p.jsx)(`small`,{children:i.specialty})]})]}),(0,p.jsx)(`nav`,{className:`gs-nav__links`,"aria-label":`Navegação do site`,children:j.map(e=>(0,p.jsx)(`a`,{href:e.href,children:e.label},e.href))}),c.contact&&(0,p.jsx)(`a`,{className:`gs-nav__cta`,href:T,children:o.primaryCta})]})}),(0,p.jsxs)(k,{id:`inicio`,children:[(0,p.jsx)(`section`,{className:`gs-hero`,"aria-labelledby":`site-hero-title`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-hero__grid`,children:[(0,p.jsxs)(`div`,{className:`gs-hero__copy`,children:[(0,p.jsxs)(`p`,{className:`gs-kicker`,children:[i.specialty,` · `,i.role]}),(0,p.jsx)(`h1`,{id:`site-hero-title`,children:o.heroTitle}),(0,p.jsx)(`p`,{className:`gs-hero__description`,children:o.heroDescription}),(0,p.jsxs)(`div`,{className:`gs-hero__actions`,children:[(0,p.jsxs)(`a`,{className:`gs-button`,href:T,children:[o.primaryCta,` `,(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]}),c.services&&(0,p.jsx)(`a`,{className:`gs-button gs-button--ghost`,href:`#servicos`,children:`Conhecer serviços`})]}),(0,p.jsx)(`p`,{className:`gs-hero__note`,children:o.tagline})]}),(0,p.jsx)(`div`,{className:`gs-hero__visual`,children:(0,p.jsxs)(`div`,{className:`gs-hero__photo-wrap`,children:[(0,p.jsx)(`img`,{className:`gs-hero__photo`,src:i.photo,alt:i.photoAlt}),(0,p.jsxs)(`div`,{className:`gs-hero__badge`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`small`,{children:i.doctorName}),(0,p.jsx)(`strong`,{children:o.tagline})]}),(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`+`})]})]})})]})}),c.highlights&&o.highlights.length>0&&(0,p.jsx)(`div`,{className:`gs-strip`,"aria-label":`Diferenciais do atendimento`,children:(0,p.jsx)(`div`,{className:`gs-shell gs-strip__inner`,children:o.highlights.map(e=>(0,p.jsxs)(`span`,{className:`gs-strip__item`,children:[(0,p.jsx)(`strong`,{children:e.title}),(0,p.jsx)(`small`,{children:e.description})]},e.id))})}),c.services&&(0,p.jsx)(`section`,{className:`gs-section`,id:`servicos`,"aria-labelledby":`services-title`,children:(0,p.jsxs)(`div`,{className:`gs-shell`,children:[(0,p.jsxs)(`div`,{className:`gs-section__heading`,children:[(0,p.jsx)(`p`,{className:`gs-kicker`,children:`Áreas de atendimento`}),(0,p.jsx)(`h2`,{id:`services-title`,children:`Como posso ajudar você.`}),(0,p.jsx)(`p`,{children:`Conheça os principais serviços e encontre o cuidado que faz sentido para o seu momento.`})]}),(0,p.jsx)(`div`,{className:`gs-services`,children:o.services.map((e,t)=>(0,p.jsxs)(`article`,{className:`gs-service`,children:[(0,p.jsx)(`span`,{className:`gs-service__number`,children:String(t+1).padStart(2,`0`)}),(0,p.jsx)(`h3`,{children:e.title}),(0,p.jsx)(`p`,{children:e.description})]},e.id))})]})}),c.about&&(0,p.jsx)(`section`,{className:`gs-section gs-section--soft`,id:`sobre`,"aria-labelledby":`about-title`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-about__grid`,children:[(0,p.jsx)(`img`,{className:`gs-about__photo`,src:i.photo,alt:i.photoAlt,loading:`lazy`}),(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`gs-kicker`,children:i.doctorName}),(0,p.jsx)(`h2`,{id:`about-title`,children:o.aboutTitle}),(0,p.jsx)(`p`,{children:o.aboutText}),(0,p.jsxs)(`div`,{className:`gs-signature`,children:[(0,p.jsx)(`span`,{className:`gs-signature__mark`,children:h(i.doctorName)}),(0,p.jsxs)(`span`,{children:[(0,p.jsx)(`strong`,{children:i.doctorName}),(0,p.jsxs)(`small`,{children:[i.role,` · `,i.specialty]})]})]})]})]})}),c.faq&&(0,p.jsx)(`section`,{className:`gs-section`,id:`duvidas`,"aria-labelledby":`faq-title`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-faq`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`gs-kicker`,children:`Perguntas frequentes`}),(0,p.jsx)(`h2`,{id:`faq-title`,children:`Respostas antes do primeiro contato.`})]}),(0,p.jsx)(`div`,{children:o.faqs.map(e=>(0,p.jsxs)(`details`,{className:`gs-faq__item`,children:[(0,p.jsx)(`summary`,{children:e.question}),(0,p.jsx)(`p`,{children:e.answer})]},e.id))})]})}),c.contact&&(0,p.jsx)(`section`,{className:`gs-contact`,id:`contato`,"aria-labelledby":`contact-title`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-contact__grid`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`p`,{className:`gs-kicker`,children:`Vamos conversar`}),(0,p.jsx)(`h2`,{id:`contact-title`,children:`O próximo passo pode começar aqui.`}),(0,p.jsx)(`p`,{children:g?`Chame ${_} no WhatsApp ou Instagram para entender o atendimento e esclarecer suas dúvidas.`:`Fale com ${_} para entender o atendimento e esclarecer suas dúvidas.`}),w&&(0,p.jsxs)(`a`,{className:`gs-button`,href:w,target:w===x?void 0:`_blank`,rel:w===x?void 0:`noreferrer`,children:[b?`Conversar no WhatsApp`:C?`Conversar no Instagram`:`Ligar agora`,` `,(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`↗`})]})]}),(0,p.jsxs)(`div`,{className:`gs-contact__card`,children:[x&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`Telefone`}),(0,p.jsx)(`a`,{href:x,children:s.phone})]}),b&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`WhatsApp`}),(0,p.jsx)(`a`,{href:b,target:`_blank`,rel:`noreferrer`,children:s.whatsapp})]}),!g&&s.email&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`E-mail`}),(0,p.jsx)(`a`,{href:`mailto:${s.email}`,children:s.email})]}),!g&&s.address&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`Localização`}),(0,p.jsx)(`strong`,{children:[s.address,s.city].filter(Boolean).join(` · `)})]}),C&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`Instagram`}),(0,p.jsxs)(`a`,{href:C,target:`_blank`,rel:`noreferrer`,children:[`@`,S]})]}),g&&s.city&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`Atendimento`}),(0,p.jsx)(`strong`,{children:s.city})]}),!D&&(0,p.jsxs)(`div`,{className:`gs-contact__row`,children:[(0,p.jsx)(`small`,{children:`Contato`}),(0,p.jsx)(`strong`,{children:`Informações de contato em edição`})]})]})]})})]}),(0,p.jsx)(`footer`,{className:`gs-footer`,children:(0,p.jsxs)(`div`,{className:`gs-shell gs-footer__inner`,children:[(0,p.jsx)(`strong`,{children:_}),(0,p.jsxs)(`span`,{children:[`© `,new Date().getFullYear(),` · `,i.specialty]})]})}),c.floatingContact&&E&&(0,p.jsxs)(`a`,{className:`gs-floating-contact gs-floating-contact--${O}`,href:E,target:O===`phone`?void 0:`_blank`,rel:O===`phone`?void 0:`noreferrer`,"aria-label":O===`whatsapp`?`Falar no WhatsApp`:O===`instagram`?`Falar no Instagram`:`Ligar agora`,children:[O===`whatsapp`?(0,p.jsx)(e,{size:20,"aria-hidden":`true`}):O===`instagram`?(0,p.jsx)(t,{width:20,height:20}):(0,p.jsx)(a,{size:20,"aria-hidden":`true`}),(0,p.jsx)(`span`,{children:O===`whatsapp`?`WhatsApp`:O===`instagram`?`Instagram`:`Ligar`})]})]})}export{u as i,d as n,l as r,g as t};