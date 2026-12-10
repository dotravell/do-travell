import Image from "next/image";
import localFont from "next/font/local";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

const WHATSAPP =
  "https://wa.me/919400242883?text=" +
  encodeURIComponent("Hi do travell, I want to plan a trip.");

export default function Hero() {
  return (
    <section id="home" className={`wh ${adventor.className}`}>
      <style>{css}</style>

      <Image className="wh-bg" src="/window/clouds.png" alt="" fill sizes="100vw" loading="eager" />

      <div className="wh-nav nv-space" />

      <div className="wh-window">
        <div className="wh-view">
          <Image className="wh-sky" src="/window/sky.png" alt="View of clouds from a plane window" fill sizes="(min-width: 860px) 40vw, 70vw" loading="eager" fetchPriority="high" />
          <Image className="wh-mark" src="/brand/logo-cream.png" alt="" width={800} height={497} sizes="(min-width: 860px) 20vw, 40vw" loading="eager" />
        </div>
        <Image className="wh-frame" src="/window/frame.png" alt="" fill sizes="(min-width: 860px) 50vw, 100vw" loading="eager" />
      </div>

      <div className="wh-copy">
        <h1>
          <span>do travel.</span>
          <span>do it the right way.<i>.</i></span>
        </h1>
        <p>Explore. Experience. Discover.</p>
        <a className="wh-btn" href={WHATSAPP}>Plan my trip</a>
      </div>

      <a className="wh-scroll" href="#destinations">↓&nbsp;&nbsp;Scroll to explore</a>
    </section>
  );
}

const css = `
.wh { position: relative; isolation: isolate; overflow: hidden; height: 100vh; height: 100svh; min-height: 560px;
  display: grid; grid-template-rows: auto minmax(0, 1fr) auto auto; padding: 0 20px 14px; background: #fdf7ea; color: #032a1c; }
.wh-bg { object-fit: cover; object-position: left bottom; z-index: -1; animation: wh-drift 18s ease-in-out infinite alternate; transform-origin: left bottom; }
.wh-nav { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-top: 16px; }
.wh-logo { width: 78px; height: auto; display: block; }
.wh-nav nav { display: flex; gap: 14px; font-size: .74rem; }
.wh-nav nav a { padding: 8px 0; }
.wh-window { position: relative; justify-self: center; align-self: center; height: 100%; max-height: 118vw; aspect-ratio: 2 / 3; max-width: 100%;
  animation: wh-in 1.1s cubic-bezier(.2,.7,.2,1) both; }
.wh-view { position: absolute; inset: 16.8% 13.8% 14.8%; overflow: hidden; border-radius: 40% / 27%; background: #022013; }
.wh .wh-sky { object-fit: cover; object-position: center bottom; transform-origin: center bottom; animation: wh-fly 14s ease-in-out infinite alternate; }
.wh-mark { position: absolute; left: 17%; top: 23%; width: 66%; height: auto; animation: wh-rise 1s .5s both; }
.wh .wh-frame { object-fit: contain; pointer-events: none; filter: drop-shadow(0 18px 26px #4a3b2430); }
.wh-copy { text-align: center; }
.wh h1 { font-family: inherit; font-weight: 700; font-size: clamp(1.65rem, 7.6vw, 2.6rem); line-height: 1.12; letter-spacing: -.015em; }
.wh h1 span { display: block; animation: wh-rise .8s .25s both; }
.wh h1 span + span { animation-delay: .4s; }
.wh h1 i { font-style: normal; color: #d8cdb4; }
.wh-copy p { margin: 10px 0 16px; font-size: .78rem; letter-spacing: .14em; animation: wh-rise .8s .6s both; }
.wh-btn { display: inline-block; background: #032a1c; color: #fdf7ea; padding: .75rem 1.6rem; border-radius: 99px; font-size: .85rem; }
.wh-scroll { justify-self: center; margin-top: 12px; font-size: .62rem; letter-spacing: .24em; text-transform: uppercase; animation: wh-bob 1.8s ease-in-out infinite; }

@media (min-width: 860px) {
  .wh { grid-template-columns: 1fr 1fr; grid-template-rows: auto minmax(0, 1fr) auto; column-gap: 2vw; padding: 0 4vw 24px; }
  .wh-nav { grid-column: 1 / -1; align-items: flex-start; padding-top: 4vh; }
  .wh-logo { width: clamp(110px, 10vw, 165px); }
  .wh-nav nav { gap: 44px; font-size: 1rem; }
  .wh-window { grid-column: 2; grid-row: 2 / 4; max-height: none; justify-self: start; margin-top: -7vh; height: calc(100% + 7vh); }
  .wh-copy { grid-column: 1; grid-row: 2; align-self: center; text-align: left; }
  .wh h1 { font-size: min(4.1vw, 7.4vh); white-space: nowrap; }
  .wh-copy p { margin: 4vh 0; font-size: 1.1rem; }
  .wh-scroll { grid-column: 2; grid-row: 3; justify-self: end; position: relative; z-index: 1; }
}
@keyframes wh-in { from { opacity: 0; transform: translateY(30px) scale(.96); } }
@keyframes wh-rise { from { opacity: 0; transform: translateY(18px); } }
@keyframes wh-fly { from { transform: scale(1); } to { transform: scale(1.14); } }
@keyframes wh-drift { from { transform: scale(1); } to { transform: scale(1.08); } }
@keyframes wh-bob { 50% { transform: translateY(5px); } }
@media (prefers-reduced-motion: reduce) { .wh * { animation: none !important; } }
`;