import localFont from "next/font/local";
import { wa } from "./site";

const adventor = localFont({
  src: [
    { path: "../app/fonts/adventor-regular.otf", weight: "400" },
    { path: "../app/fonts/adventor-bold.otf", weight: "700" },
  ],
  display: "swap",
});

export default function Footer() {
  return (
    <footer className={`ft ${adventor.className}`}>
      <style>{css}</style>
      <div className="ft-top">
        <div>
          <p className="ft-brand">do travell<i>.</i></p>
          <p className="ft-line">Trips from Kerala to the mountains.</p>
        </div>
        <nav aria-label="Footer">
          <a href="#reviews">Reviews</a>
          <a href="#plan">Plan a trip</a>
          <a href={wa("Hi do travell, I have a question.")}>WhatsApp us</a>
        </nav>
      </div>
      <div className="ft-bottom">
        <small>© {new Date().getFullYear()} do travell</small>
        <a href="#">Back to top ↑</a>
      </div>
    </footer>
  );
}

const css = `
.ft { padding: 32px 22px 22px; background: #032a1c; color: #fdf7ea; }
.ft-top, .ft-bottom { max-width: 960px; margin: 0 auto; }
.ft-top { display: grid; gap: 22px; }
.ft-brand { font-weight: 700; font-size: 1.5rem; }
.ft-brand i { font-style: normal; color: #f0a63a; }
.ft-line { margin-top: 4px; font-size: .82rem; opacity: .75; }
.ft nav { display: flex; flex-wrap: wrap; gap: 10px 22px; font-size: .88rem; }
.ft nav a { padding: 6px 0; background: linear-gradient(#f0a63a, #f0a63a) left bottom / 0 2px no-repeat; transition: background-size .3s; }
.ft nav a:hover, .ft nav a:active { background-size: 100% 2px; }
.ft-bottom { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 26px; padding-top: 16px; border-top: 1px dashed #fdf7ea40; font-size: .76rem; }
.ft a:focus-visible { outline: 2px solid #f0a63a; outline-offset: 3px; }

@media (min-width: 860px) {
  .ft { padding: 54px 9vw 28px; }
  .ft-top { grid-template-columns: 1fr auto; align-items: end; }
  .ft-brand { font-size: 2.2rem; }
}
@media (prefers-reduced-motion: reduce) { .ft * { transition: none !important; } }
`;