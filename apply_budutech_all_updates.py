from pathlib import Path

ROOT = Path.cwd()

globals_css = ROOT / "app" / "globals.css"
css = globals_css.read_text()

css = css.replace(
'''body {
  margin: 0;
  color: var(--ink);
  background: white;
  font-family: Arial, Helvetica, sans-serif;
}''',
'''body {
  margin: 0;
  color: var(--ink);
  background: #f4f7fb;
  font-family: Arial, Helvetica, sans-serif;
  overflow-x: hidden;
}'''
)

extra = '''
/* BuduTech visual depth: less white, more movement, still premium and corporate. */
.site-surface {
  background: linear-gradient(135deg, #ffffff 0%, #f4f8fd 52%, #eaf2fb 100%);
}

.glass-card {
  background: rgba(255, 255, 255, .78);
  border: 1px solid rgba(255, 255, 255, .9);
  box-shadow: 0 24px 70px rgba(11, 18, 32, .09);
  backdrop-filter: blur(14px);
}

.interactive-card {
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}

.interactive-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 24px 60px rgba(11, 18, 32, .12);
  border-color: rgba(11, 99, 206, .28);
}

.section-dark {
  position: relative;
  overflow: hidden;
  color: white;
  background:
    radial-gradient(circle at 10% 10%, rgba(11, 99, 206, .38), transparent 32%),
    radial-gradient(circle at 90% 80%, rgba(244, 197, 66, .16), transparent 26%),
    #0b1220;
}

.section-dark::before {
  content: "";
  position: absolute;
  width: 360px;
  height: 360px;
  right: -180px;
  top: -180px;
  border-radius: 999px;
  background: rgba(229, 57, 53, .12);
  filter: blur(8px);
}

.section-dark > * { position: relative; z-index: 1; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .interactive-card { transition: none; }
  .interactive-card:hover { transform: none; }
}
'''

if "/* BuduTech visual depth:" not in css:
    css += "\n" + extra

globals_css.write_text(css)

header = ROOT / "components" / "Header.tsx"
s = header.read_text()

replacements = [
(
'className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur"',
'className="sticky top-0 z-50 border-b border-white/10 bg-brand-ink/95 text-white shadow-lg backdrop-blur"'
),
(
'className="block text-lg font-black tracking-tight"',
'className="block text-lg font-black tracking-tight text-white"'
),
(
'className="block text-[10px] font-bold uppercase tracking-[.22em] text-slate-500"',
'className="block text-[10px] font-bold uppercase tracking-[.22em] text-slate-400"'
),
(
'className="text-sm font-semibold text-slate-700 hover:text-brand-blue"',
'className="text-sm font-semibold text-slate-200 transition hover:text-brand-yellow"'
),
(
'className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold"',
'className="rounded-xl border border-white/20 px-4 py-2.5 text-sm font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow"'
),
(
'className="border-t border-slate-200 bg-white lg:hidden"',
'className="border-t border-white/10 bg-brand-ink lg:hidden"'
),
(
'className="rounded-xl px-3 py-3 font-semibold hover:bg-slate-50"',
'className="rounded-xl px-3 py-3 font-semibold text-slate-200 hover:bg-white/10 hover:text-white"'
),
(
'className="rounded-xl px-3 py-3 font-semibold"',
'className="rounded-xl px-3 py-3 font-semibold text-slate-200 hover:bg-white/10 hover:text-white"'
)
]

for old, new in replacements:
    s = s.replace(old, new)

header.write_text(s)

print("BuduTech visual update applied.")
print("Changed: global background, richer surfaces, interactive hover states, and dark premium header.")
print("Next: npm run build")

# --- COLOUR SYSTEM UPDATE ---

from pathlib import Path

ROOT = Path.cwd()
css_path = ROOT / "app" / "globals.css"
css = css_path.read_text()

colour_system = r"""
/* BuduTech brand colour system */
:root {
  --budu-blue: #0B63CE;
  --budu-navy: #0B1220;
  --budu-yellow: #F4C542;
  --budu-red: #E53935;
  --budu-surface: #F4F7FB;
  --budu-white: #FFFFFF;
}

.bg-brand-blue { background-color: var(--budu-blue); }
.text-brand-blue { color: var(--budu-blue); }
.border-brand-blue { border-color: var(--budu-blue); }

.bg-brand-ink { background-color: var(--budu-navy); }
.text-brand-ink { color: var(--budu-navy); }

.bg-brand-yellow { background-color: var(--budu-yellow); }
.text-brand-yellow { color: var(--budu-yellow); }

.bg-brand-red { background-color: var(--budu-red); }
.text-brand-red { color: var(--budu-red); }

.budutech-accent {
  background: linear-gradient(135deg, var(--budu-blue), #174ea6);
}

.budutech-highlight {
  background: linear-gradient(135deg, #fff9df, #fffdf5);
  border: 1px solid rgba(244, 197, 66, .35);
}

.budutech-page {
  background:
    radial-gradient(circle at 8% 12%, rgba(11, 99, 206, .055), transparent 25%),
    radial-gradient(circle at 92% 42%, rgba(244, 197, 66, .045), transparent 22%),
    var(--budu-surface);
}
"""

if "/* BuduTech brand colour system */" not in css:
    css += "\n" + colour_system

css_path.write_text(css)

print("BuduTech colour system applied.")
print("Run: npm run build")
