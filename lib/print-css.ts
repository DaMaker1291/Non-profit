// The subset of globals.css that the printable pupil worksheet uses.
// Kept inline in the plain-HTML worksheet response so reading and printing need
// no external stylesheet, JavaScript bundle or web font. The rule values and
// cascade order match app/globals.css.
export const PRINT_CSS = String.raw`
:root{
  --paper:#f6f8f6;--paper-deep:#edf2ef;--surface:#fff;--grid:#e7edea;
  --accent:#126b68;--accent-ink:#0e5551;--accent-soft:#e4f2ef;--accent-line:#b4d9d3;
  --ink:#183247;--ink-soft:#273640;--pencil:#566772;--line:#d8e1dc;--line-soft:#e6ede9;--line-strong:#aebfb9;
  --rule:var(--line);--ui-stroke:var(--line);--ui-strong:var(--ink);--ui-muted:var(--pencil);
  --shadow-1:0 1px 2px rgba(24,50,71,.06);--shadow-2:0 2px 6px rgba(24,50,71,.06),0 10px 28px rgba(24,50,71,.08);
  --s1:8px;--s2:16px;--s3:24px;--t13-5:13.5px;--t14:14px;--t15:15px;--t16:16px;--t17:17px;--radius-btn:9px;
  --font:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans","Noto Sans Arabic","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans Ethiopic","Nirmala UI","Ebrima","Nyala","Geeza Pro","Kefa","Bangla Sangam MN","Kohinoor Devanagari","Helvetica Neue",Arial,sans-serif;
  --font-read:"Times New Roman", "Noto Serif", "Liberation Serif", "DejaVu Serif", "Noto Sans Arabic", "Noto Sans Devanagari", "Noto Sans Bengali", "Noto Sans Ethiopic", "Geeza Pro", "Kefa", "Bangla Sangam MN", "Kohinoor Devanagari", "Nirmala UI", "Ebrima", "Nyala", serif;
  --text:var(--ink);--text-soft:var(--ink-soft);--text-muted:var(--pencil);--text-on-strong:var(--paper);
  --surface-sunken:var(--paper-deep)
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{
  background-color:var(--paper);
  background-image:radial-gradient(1200px 600px at 10% -10%,rgba(18,107,104,.05),transparent 65%),radial-gradient(900px 480px at 100% 10%,rgba(24,50,71,.035),transparent 70%);
  background-attachment:fixed;color:var(--text);font-family:var(--font);font-size:var(--t17);line-height:1.65;
  min-height:100vh;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;-webkit-text-size-adjust:100%;text-rendering:optimizeLegibility
}
::selection{background:color-mix(in srgb,var(--accent) 24%,transparent)}
a{color:var(--text);text-decoration-color:var(--accent-line);text-decoration-thickness:1.5px;text-underline-offset:3px}
a:hover{color:var(--accent-ink)}
:focus-visible{outline:2px solid var(--ui-stroke);outline-offset:2px;border-radius:var(--radius-btn);box-shadow:0 0 0 2px var(--accent-soft)}
:where(button,select,input,textarea){font-family:inherit;letter-spacing:inherit}
:where(button,select,input:not([type="checkbox"]):not([type="radio"]),textarea){font-size:var(--t14);line-height:1.35}
h3{font-weight:650;letter-spacing:0;font-size:var(--t16);margin:0 0 6px;line-height:1.3}
h1{font-size:clamp(28px,3.4vw,36px);margin:0 0 var(--s2);line-height:1.12;letter-spacing:-.018em}
.reading{font-family:var(--font-read);line-height:1.75}
.page-shell{width:100%;margin-inline:auto;padding-inline:var(--s3)}
@media (max-width:640px){.page-shell{padding-inline:18px}}
.small{font-size:var(--t13-5)}
.muted{color:var(--text-muted)}
.btn{
  display:inline-flex;align-items:center;gap:var(--s1);justify-content:center;
  background:var(--accent);color:var(--text-on-strong);
  font-family:var(--font);font-weight:650;font-size:var(--t15);
  border:1.5px solid var(--accent);border-radius:var(--radius-btn);
  padding:13px 22px;cursor:pointer;min-height:50px;text-decoration:none;
  box-shadow:var(--shadow-1);transition:background .14s ease,border-color .14s ease,box-shadow .18s ease
}
.btn:hover{background:var(--accent-ink);border-color:var(--accent-ink);color:var(--text-on-strong);text-decoration:none;box-shadow:var(--shadow-2)}
.btn:focus-visible{outline:2px solid var(--ui-stroke);outline-offset:2px;border-radius:var(--radius-btn);box-shadow:0 0 0 2px var(--accent-soft),0 0 0 4px var(--accent)}
.btn:focus-visible.focus-accent{outline:2px solid var(--ui-stroke);outline-offset:2px;border-radius:var(--radius-btn);box-shadow:0 0 0 2px var(--accent-soft),0 0 0 4px var(--accent)}
.btn:active{box-shadow:var(--shadow-1) inset 0 1px 3px rgba(0,0,0,.1)}
.btn.ghost{background:transparent;color:var(--text);border-color:var(--line);box-shadow:none}
.btn.ghost:hover{background:var(--surface-sunken);color:var(--text);border-color:var(--ui-muted);box-shadow:none}
.print-page{max-width:940px;margin:0 auto;padding:24px 20px 64px}
.print-toolbar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.print-sheet{background:#fff;color:#111;border:1px solid #d8dcd9;border-radius:4px;padding:38px 44px 46px;font-family:var(--font-read);font-size:12.5pt;line-height:1.5}
.print-sheet h1{font-size:25pt;line-height:1.12;margin:2px 0 6px;color:#111}
.print-sheet h2{font-size:15pt;margin:26px 0 10px;padding-bottom:3px;border-bottom:1.5px solid #222;color:#111}
.print-sheet h3{font-size:12.5pt;margin:14px 0 4px;color:#111}
.print-sheet p{margin:7px 0;color:#111}
.print-sheet li{margin:5px 0;color:#111}
.print-sheet a{color:#111;text-decoration:underline}
.print-kicker,.print-meta,.print-small{font-family:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Noto Sans Mono",monospace}
.print-kicker{font-size:8.5pt;letter-spacing:.12em;text-transform:uppercase;margin:0}
.print-meta{font-size:8.5pt;color:#444;margin:0 0 12px}
.print-small{font-size:9.5pt;color:#333}
.print-namebar{display:flex;flex-wrap:wrap;gap:18px;border-top:1px solid #999;border-bottom:1px solid #999;padding:8px 0;font-size:10pt}
.print-block{margin:12px 0 18px}
.print-item{border-top:1px solid #ddd;padding:12px 0 8px;margin:0;break-inside:avoid}
.print-item-head{display:flex;gap:12px;align-items:baseline;justify-content:space-between;break-after:avoid}
.print-marks{white-space:nowrap;font-family:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Noto Sans Mono",monospace;font-size:9pt}
.print-answer{margin:8px 0 10px}
.print-rule{border-bottom:1px solid #aaa;height:26px}
.print-parts{margin-top:8px}
.print-part{margin:10px 0 16px;break-inside:avoid}
.print-table{width:100%;border-collapse:collapse;margin:10px 0;font-size:10.5pt}
.print-table th,.print-table td{border:1px solid #555;padding:7px 8px;text-align:left;vertical-align:top}
.print-table th{background:#f0f2f0;font-weight:700}
.print-table td{min-height:28px;height:28px}
.print-blank-cell{min-width:54px}
.print-code,.print-notation{background:#f4f5f4;border:1px solid #bbb;padding:10px;white-space:pre-wrap;font-family:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Noto Sans Mono",monospace;font-size:9.5pt}
.print-template{font-size:13pt;line-height:2}
.print-bank{margin:8px 0;padding-left:22px}
.print-order-box{font-family:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Noto Sans Mono",monospace;font-size:9pt;margin-left:8px}
.print-figure{margin:12px 0}
.print-grid{display:block;width:100%;max-width:430px;height:auto;margin:10px 0;border:1px solid #999;background:#fff}
.print-figure figcaption{font-size:9.5pt;color:#333;margin-top:4px}
.print-label-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px 18px;margin-top:8px}
.print-steps{padding-left:22px}
.print-answer-line{border-top:1px solid #999;padding-top:6px}
.print-footer{margin-top:28px;border-top:1px solid #999;padding-top:8px;font-size:8.5pt;color:#444}
.print-key{border-top:8px solid #111}
.print-break-avoid{break-inside:avoid}
.print-page-break{break-before:page}
@media (max-width:640px){
  .print-page{margin:0;width:100%}
  .print-sheet{overflow-x:auto}
  .print-label-grid{grid-template-columns:1fr}
  .print-page table,.print-table{table-layout:fixed;width:100%}
  .print-page th,.print-page td,.print-table th,.print-table td{padding:5px 5px;overflow-wrap:anywhere}
  .print-namebar{overflow-wrap:anywhere}
  .print-sheet .print-marks,.print-sheet .print-order-box{white-space:normal}
  .print-blank-cell{min-width:0}
}
@media print{
  .print-hide{display:none !important}
  body{background:#fff}
  .print-page{max-width:none;padding:0}
  .print-sheet{border:0;border-radius:0;padding:0;font-size:11.5pt}
  .print-sheet h1{font-size:22pt}
  .print-sheet h2{font-size:14pt}
  .print-rule{height:24px}
  a{color:#111 !important;text-decoration:none !important}
}
p{margin:0 0 var(--s2);text-wrap:pretty}
p:last-child{margin-bottom:0}
ul,ol{margin:0 0 var(--s2);padding-inline-start:1.35em}
ul:last-child,ol:last-child{margin-bottom:0}
h1{overflow-wrap:break-word}
.authored-figure{container-type:inline-size}
@media (max-width:520px){
  .authored-figure[data-figure="number-line"] svg text{font-size:15px}
  .authored-figure[data-figure="circle"] svg text,.authored-figure[data-figure="wave"] svg text{font-size:12.5px}
  .authored-figure[data-figure="flow"] svg text,.authored-figure[data-figure="hierarchy"] svg text{font-size:13.5px}
  .authored-figure[data-figure="chem"] svg text,.authored-figure[data-figure="atom"] svg text,.authored-figure[data-figure="cell"] svg text,.authored-figure[data-figure="particles"] svg text{font-size:14px}
  .authored-figure[data-figure="axes"] [data-axis-title]{display:none}
}
@container (max-width:320px){
  .authored-figure svg text{font-size:26px}
  .authored-figure [data-bar-total]{font-size:26px}
  .authored-figure[data-figure="vertical-line"] svg text,.authored-figure[data-figure="right-triangle"] svg text{font-size:22px}
  .authored-figure [data-venn-note]{display:none}
  .authored-figure[data-figure="scatter"] [data-axis-title]{display:none}
}
@container (max-width:280px){
  .authored-figure[data-figure="scatter"] svg text{font-size:20px}
}

.toolbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px}
.eyebrow{font-family:var(--mono);font-size:11px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:var(--text-muted);display:flex;align-items:center;gap:10px;margin:0 0 12px}
.eyebrow::before{content:"";flex:0 0 auto;width:3px;height:14px;border-radius:1px;background:var(--ui-strong)}
.lede{font-family:var(--font-read);font-size:clamp(17px,1.7vw,19px);line-height:1.65;color:var(--text-soft);max-width:68ch;margin:0 0 var(--s3);text-wrap:pretty}
.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:var(--s3);box-shadow:var(--shadow-1)}
.card.soft{background:var(--surface-sunken);box-shadow:none}
.lesson-list{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}
.lesson-list li{font-size:.9375rem;line-height:1.5}
.guide-context{border-left:4px solid #222;padding:7px 10px;margin:10px 0 4px;font-size:10.5pt;background:#f4f5f4}
.guide-table{width:100%;border-collapse:collapse;margin:10px 0;font-size:10.5pt}
.guide-table th,.guide-table td{border:1px solid #555;padding:7px 8px;text-align:left;vertical-align:top}
.guide-table th{background:#f0f2f0;font-weight:700}
.guide-table td:first-child{width:44px;white-space:nowrap;font-family:ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Noto Sans Mono",monospace}
.guide-table td:nth-child(2){width:22%}
.guide-groups td:first-child{width:15%}
.guide-groups td:nth-child(2){width:20%}
.teacher-guide section{break-inside:auto}
.teacher-guide .guide-table tr{break-inside:avoid}
.print-sheet .guide-context,.print-sheet .guide-table{color:#111}
@media (max-width:640px){
  .print-sheet .guide-table td:first-child{white-space:normal}
  .print-sheet .guide-table{font-size:9.5pt}
  .print-sheet .guide-table th,.print-sheet .guide-table td{overflow-wrap:break-word;word-break:normal}
  .guide-table th:nth-child(1),.guide-table td:nth-child(1){width:46px}
  .guide-table th:nth-child(2),.guide-table td:nth-child(2){width:32%}
  .guide-groups th:nth-child(1),.guide-groups td:nth-child(1){width:21%}
  .guide-groups th:nth-child(2),.guide-groups td:nth-child(2){width:21%}
  .guide-groups th:nth-child(3),.guide-groups td:nth-child(3){width:36%}
  .card{padding:16px}
}
@media print{
  .toolbar,.eyebrow{display:none !important}
  .print-sheet .guide-table th,.print-sheet .guide-table td{border-color:#555}
}
`;
