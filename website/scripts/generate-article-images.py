#!/usr/bin/env python3
"""Generate unique article cover images (public/images/articles/<slug>.jpg).

Each article gets a completely different SVG illustration with custom shapes,
icons, colors and composition. Rendered to 1200x630 JPEG via Playwright.

Usage:  python3 scripts/generate-article-images.py
Needs:  pip install playwright && python3 -m playwright install chromium
"""

import pathlib
import tempfile

from playwright.sync_api import sync_playwright

W, H = 1200, 630
FONT = "-apple-system, 'SF Pro Display', 'Helvetica Neue', Helvetica, Arial, sans-serif"
MONO = "ui-monospace, 'SF Mono', Menlo, monospace"

FOOTER = f"""
  <text x="84" y="566" font-family="{FONT}" font-size="27" font-weight="700"
        fill="#f5f7fa">mutka.app</text>
  <text x="244" y="566" font-family="{FONT}" font-size="22"
        fill="#8b93a1">the free file explorer made of modules</text>
"""


def modular_architecture():
    """Grid of colorful puzzle-piece module tiles snapping together."""
    tiles = ""
    colors = ["#0a84ff", "#5ac8fa", "#bf5af2", "#ff9f0a", "#30d158", "#ff375f",
              "#5e5ce6", "#64d2ff", "#0a84ff"]
    labels = ["nav", "copy", "tabs", "fs", "clip", "AI", "ui", "vfs", "+"]
    for i in range(9):
        col, row = i % 3, i // 3
        x, y = 700 + col * 140, 80 + row * 140
        c = colors[i]
        op = "0.3" if i == 8 else "1"
        dash = 'stroke-dasharray="8 6" fill="none"' if i == 8 else f'fill="{c}"'
        stroke = f'stroke="{c}" stroke-width="2"' if i == 8 else ""
        tiles += f'<rect x="{x}" y="{y}" width="120" height="120" rx="22" {dash} {stroke} opacity="{op}"/>\n'
        tiles += f'<text x="{x+60}" y="{y+68}" text-anchor="middle" font-family="{MONO}" font-size="22" font-weight="700" fill="{"#fff" if i < 8 else c}">{labels[i]}</text>\n'
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a1628"/>
      <stop offset="1" stop-color="#0d1f3c"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="url(#bg)"/>
  {tiles}
  <line x1="696" y1="60" x2="696" y2="520" stroke="#0a84ff" stroke-width="2" opacity="0.3" stroke-dasharray="6 4"/>
  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#0a84ff">MODULAR ARCHITECTURE</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Built entirely</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">out of modules</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">Even copy-paste is a module.</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">The core is just infrastructure.</text>
  {FOOTER}
</svg>"""


def free_forever():
    """Big open heart with radiating lines, gift-box metaphor."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <radialGradient id="glow" cx="0.75" cy="0.4" r="0.6">
      <stop offset="0" stop-color="#ff375f" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#ff375f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#110a10"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>

  <!-- radiating lines from heart center -->
  <g stroke="#ff375f" stroke-width="1.5" opacity="0.2">
    <line x1="920" y1="260" x2="1120" y2="120"/>
    <line x1="920" y1="260" x2="1140" y2="220"/>
    <line x1="920" y1="260" x2="1100" y2="340"/>
    <line x1="920" y1="260" x2="1080" y2="420"/>
    <line x1="920" y1="260" x2="760" y2="100"/>
    <line x1="920" y1="260" x2="740" y2="380"/>
  </g>

  <!-- heart shape -->
  <path d="M920 360 C920 360, 820 260, 820 200 C820 150, 860 120, 920 170 C980 120, 1020 150, 1020 200 C1020 260, 920 360, 920 360Z"
        fill="#ff375f" opacity="0.9"/>
  <path d="M920 360 C920 360, 820 260, 820 200 C820 150, 860 120, 920 170 C980 120, 1020 150, 1020 200 C1020 260, 920 360, 920 360Z"
        fill="none" stroke="#ff6b8a" stroke-width="2"/>

  <!-- price tags with $0 -->
  <rect x="780" y="420" width="80" height="36" rx="8" fill="#ff375f" opacity="0.2" stroke="#ff375f" stroke-width="1"/>
  <text x="820" y="444" text-anchor="middle" font-family="{MONO}" font-size="16" font-weight="700" fill="#ff375f">$0</text>
  <rect x="980" y="420" width="120" height="36" rx="8" fill="#ff375f" opacity="0.2" stroke="#ff375f" stroke-width="1"/>
  <text x="1040" y="444" text-anchor="middle" font-family="{MONO}" font-size="16" font-weight="700" fill="#ff375f">forever</text>
  <rect x="870" y="100" width="100" height="36" rx="8" fill="#30d158" opacity="0.2" stroke="#30d158" stroke-width="1"/>
  <text x="920" y="124" text-anchor="middle" font-family="{MONO}" font-size="16" font-weight="700" fill="#30d158">MIT</text>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#ff375f">FREE FOREVER</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">No plan, no sub.</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Just free.</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">Open source, MIT licensed.</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">Donations welcome, never required.</text>
  {FOOTER}
</svg>"""


def compare():
    """Three columns with product silhouettes and vs badges."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <rect width="{W}" height="{H}" fill="#0e1218"/>

  <!-- three product columns -->
  <rect x="700" y="80" width="140" height="400" rx="16" fill="#0a84ff" opacity="0.12" stroke="#0a84ff" stroke-width="1.5"/>
  <rect x="860" y="80" width="140" height="400" rx="16" fill="#5ac8fa" opacity="0.08" stroke="#5ac8fa" stroke-width="1"/>
  <rect x="1020" y="80" width="140" height="400" rx="16" fill="#ff9f0a" opacity="0.08" stroke="#ff9f0a" stroke-width="1"/>

  <!-- Mutka column: check marks -->
  <text x="770" y="120" text-anchor="middle" font-family="{FONT}" font-size="18" font-weight="700" fill="#0a84ff">Mutka</text>
  <g fill="#30d158" font-family="{FONT}" font-size="22" font-weight="700">
    <text x="770" y="180" text-anchor="middle">✓</text>
    <text x="770" y="220" text-anchor="middle">✓</text>
    <text x="770" y="260" text-anchor="middle">✓</text>
    <text x="770" y="300" text-anchor="middle">✓</text>
    <text x="770" y="340" text-anchor="middle">✓</text>
    <text x="770" y="380" text-anchor="middle">✓</text>
    <text x="770" y="420" text-anchor="middle">✓</text>
    <text x="770" y="460" text-anchor="middle">✓</text>
  </g>

  <!-- Spacedrive column: some checks, some crosses -->
  <text x="930" y="120" text-anchor="middle" font-family="{FONT}" font-size="16" font-weight="600" fill="#5ac8fa">Spacedrive</text>
  <g font-family="{FONT}" font-size="22" font-weight="700">
    <text x="930" y="180" text-anchor="middle" fill="#30d158">✓</text>
    <text x="930" y="220" text-anchor="middle" fill="#30d158">✓</text>
    <text x="930" y="260" text-anchor="middle" fill="#30d158">✓</text>
    <text x="930" y="300" text-anchor="middle" fill="#555">✗</text>
    <text x="930" y="340" text-anchor="middle" fill="#555">✗</text>
    <text x="930" y="380" text-anchor="middle" fill="#555">✗</text>
    <text x="930" y="420" text-anchor="middle" fill="#555">✗</text>
    <text x="930" y="460" text-anchor="middle" fill="#30d158">✓</text>
  </g>

  <!-- Path Finder column: fewer checks -->
  <text x="1090" y="120" text-anchor="middle" font-family="{FONT}" font-size="16" font-weight="600" fill="#ff9f0a">Path Finder</text>
  <g font-family="{FONT}" font-size="22" font-weight="700">
    <text x="1090" y="180" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="220" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="260" text-anchor="middle" fill="#30d158">✓</text>
    <text x="1090" y="300" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="340" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="380" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="420" text-anchor="middle" fill="#555">✗</text>
    <text x="1090" y="460" text-anchor="middle" fill="#30d158">✓</text>
  </g>

  <!-- VS badges -->
  <circle cx="840" cy="280" r="18" fill="#1a2030" stroke="#0a84ff" stroke-width="1.5"/>
  <text x="840" y="286" text-anchor="middle" font-family="{FONT}" font-size="12" font-weight="700" fill="#0a84ff">VS</text>
  <circle cx="1000" cy="280" r="18" fill="#1a2030" stroke="#ff9f0a" stroke-width="1.5"/>
  <text x="1000" y="286" text-anchor="middle" font-family="{FONT}" font-size="12" font-weight="700" fill="#ff9f0a">VS</text>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#0a84ff">COMPARE</text>
  <text x="84" y="240" font-family="{FONT}" font-size="48" font-weight="700" fill="#f5f7fa">Mutka vs</text>
  <text x="84" y="300" font-family="{FONT}" font-size="48" font-weight="700" fill="#5ac8fa">Spacedrive</text>
  <text x="84" y="356" font-family="{FONT}" font-size="48" font-weight="700" fill="#ff9f0a">vs Path Finder</text>
  <text x="84" y="420" font-family="{FONT}" font-size="22" fill="#8b93a1">Feature-by-feature comparison.</text>
  {FOOTER}
</svg>"""


def safety():
    """Shield with lock icon, permission chips floating around."""
    perms = [
        (740, 100, "fs:read", "#30d158"),
        (920, 90, "clipboard:write", "#ff375f"),
        (740, 200, "navigation", "#0a84ff"),
        (950, 200, "dialog", "#bf5af2"),
        (780, 310, "network", "#ff9f0a"),
        (960, 320, "ui", "#5e5ce6"),
        (740, 410, "storage", "#5ac8fa"),
        (950, 430, "fs:write", "#ff375f"),
    ]
    chips = ""
    for x, y, label, color in perms:
        w = len(label) * 11 + 30
        denied = label in ("clipboard:write", "fs:write", "network")
        op = "0.35" if denied else "0.85"
        strike = f'text-decoration="line-through"' if denied else ""
        icon = "✗" if denied else "✓"
        icon_color = "#ff453a" if denied else "#30d158"
        chips += f"""<g opacity="{op}">
  <rect x="{x}" y="{y}" width="{w}" height="34" rx="8" fill="{color}" opacity="0.15" stroke="{color}" stroke-width="1"/>
  <text x="{x+16}" y="{y+22}" font-family="{FONT}" font-size="14" font-weight="800" fill="{icon_color}">{icon}</text>
  <text x="{x+32}" y="{y+23}" font-family="{MONO}" font-size="14" fill="{color}" {strike}>{label}</text>
</g>\n"""

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <radialGradient id="glow" cx="0.72" cy="0.45" r="0.5">
      <stop offset="0" stop-color="#30d158" stop-opacity="0.15"/>
      <stop offset="1" stop-color="#30d158" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#0a120e"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>

  <!-- shield outline -->
  <path d="M870 150 L870 350 Q870 480, 870 480 L870 480" fill="none" stroke="#30d158" stroke-width="0" opacity="0"/>

  {chips}

  <!-- central gateway bar -->
  <rect x="830" y="240" width="200" height="50" rx="12" fill="#30d158" opacity="0.2" stroke="#30d158" stroke-width="2"/>
  <text x="930" y="270" text-anchor="middle" font-family="{MONO}" font-size="16" font-weight="800" fill="#30d158">GATEWAY</text>

  <!-- arrows into gateway -->
  <line x1="790" y1="140" x2="850" y2="240" stroke="#30d158" stroke-width="1" opacity="0.3"/>
  <line x1="990" y1="140" x2="1000" y2="240" stroke="#ff375f" stroke-width="1" opacity="0.3" stroke-dasharray="4 3"/>
  <line x1="810" y1="430" x2="850" y2="290" stroke="#5ac8fa" stroke-width="1" opacity="0.3"/>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#30d158">SAFETY</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Permission</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">sandbox</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">One gateway. Declared permissions.</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">Denied = physically unreachable.</text>
  {FOOTER}
</svg>"""


def extension_manager():
    """Module cards with install/toggle UI mockup."""
    cards = [
        (720, 80, "com.webdav", "WebDAV Mount", "#bf5af2", True),
        (720, 190, "com.sqlite", "SQLite Browser", "#0a84ff", True),
        (720, 300, "com.stats", "Dir Stats", "#ff9f0a", False),
        (720, 410, "ai.wordcount", "Word Count", "#30d158", True),
    ]
    elems = ""
    for x, y, mid, name, color, enabled in cards:
        elems += f"""<rect x="{x}" y="{y}" width="420" height="90" rx="14" fill="{color}" opacity="0.07" stroke="{color}" stroke-width="1"/>
  <text x="{x+20}" y="{y+35}" font-family="{FONT}" font-size="18" font-weight="700" fill="#f5f7fa">{name}</text>
  <text x="{x+20}" y="{y+60}" font-family="{MONO}" font-size="13" fill="{color}">{mid}</text>
  <rect x="{x+340}" y="{y+25}" width="48" height="28" rx="14" fill="{"#30d158" if enabled else "#333"}" opacity="{"0.9" if enabled else "0.5"}"/>
  <circle cx="{x + 340 + (32 if enabled else 16)}" cy="{y+39}" r="10" fill="#fff"/>\n"""

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <rect width="{W}" height="{H}" fill="#0e0a18"/>
  <rect x="700" y="60" width="460" height="470" rx="20" fill="#1a1228" stroke="#bf5af2" stroke-width="1" opacity="0.6"/>
  <text x="730" y="50" font-family="{FONT}" font-size="14" font-weight="600" fill="#bf5af2">MODULES</text>
  {elems}
  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#bf5af2">EXTENSION MANAGER</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Install, toggle,</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">remove. Live.</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">Browse, review permissions,</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">install in one click. No restart.</text>
  {FOOTER}
</svg>"""


def ai_built_modules():
    """Prompt bubble flowing into a code file."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <linearGradient id="flow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff9f0a" stop-opacity="0.3"/>
      <stop offset="1" stop-color="#ff9f0a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#151008"/>

  <!-- prompt bubble -->
  <rect x="700" y="70" width="440" height="90" rx="16" fill="#ff9f0a" opacity="0.1" stroke="#ff9f0a" stroke-width="1.5"/>
  <text x="720" y="105" font-family="{FONT}" font-size="15" fill="#ff9f0a" font-style="italic">"Add a word-count column</text>
  <text x="720" y="130" font-family="{FONT}" font-size="15" fill="#ff9f0a" font-style="italic">for .txt files"</text>
  <text x="1120" y="120" font-family="{FONT}" font-size="28" fill="#ff9f0a">✦</text>

  <!-- arrow down -->
  <line x1="920" y1="170" x2="920" y2="220" stroke="#ff9f0a" stroke-width="2" opacity="0.5"/>
  <polygon points="910,218 930,218 920,232" fill="#ff9f0a" opacity="0.5"/>

  <!-- generated code card -->
  <rect x="700" y="240" width="440" height="250" rx="16" fill="#1a1408" stroke="#ff9f0a" stroke-width="1" opacity="0.8"/>
  <rect x="700" y="240" width="440" height="34" rx="16" fill="#ff9f0a" opacity="0.08"/>
  <circle cx="722" cy="257" r="5" fill="#ff453a"/>
  <circle cx="740" cy="257" r="5" fill="#ff9f0a"/>
  <circle cx="758" cy="257" r="5" fill="#30d158"/>
  <text x="800" y="262" font-family="{MONO}" font-size="12" fill="#8b93a1">ai.wordcount/index.js</text>

  <text x="720" y="300" font-family="{MONO}" font-size="14" fill="#bf5af2">export default</text>
  <text x="870" y="300" font-family="{MONO}" font-size="14" fill="#0a84ff"> defineModule</text>
  <text x="1000" y="300" font-family="{MONO}" font-size="14" fill="#8b93a1">({{</text>
  <text x="720" y="324" font-family="{MONO}" font-size="14" fill="#f5f7fa">  id: </text>
  <text x="770" y="324" font-family="{MONO}" font-size="14" fill="#30d158">"ai.wordcount"</text>
  <text x="720" y="348" font-family="{MONO}" font-size="14" fill="#f5f7fa">  permissions: [</text>
  <text x="870" y="348" font-family="{MONO}" font-size="14" fill="#30d158">"fs:read"</text>
  <text x="960" y="348" font-family="{MONO}" font-size="14" fill="#f5f7fa">]</text>
  <text x="720" y="372" font-family="{MONO}" font-size="14" fill="#0a84ff">  setup</text>
  <text x="780" y="372" font-family="{MONO}" font-size="14" fill="#8b93a1">(host) {{ ... }}</text>
  <text x="720" y="396" font-family="{MONO}" font-size="14" fill="#8b93a1">}})</text>

  <text x="720" y="468" font-family="{MONO}" font-size="13" fill="#30d158">✓ 1 file, 0 imports, 0 build steps</text>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#ff9f0a">AI-BUILT MODULES</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Prompt it.</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Drop it in.</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">One file, zero imports.</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">The perfect shape for an LLM.</text>
  {FOOTER}
</svg>"""


def declarative_ui():
    """JSON tree on left flowing into rendered native widgets on right."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <rect width="{W}" height="{H}" fill="#0c0a14"/>

  <!-- JSON side -->
  <rect x="700" y="70" width="220" height="420" rx="14" fill="#5e5ce6" opacity="0.06" stroke="#5e5ce6" stroke-width="1"/>
  <text x="720" y="55" font-family="{MONO}" font-size="12" font-weight="600" fill="#5e5ce6">UINode JSON</text>
  <text x="720" y="110" font-family="{MONO}" font-size="13" fill="#5e5ce6">{{ type: "panel"</text>
  <text x="720" y="135" font-family="{MONO}" font-size="13" fill="#8b93a1">  title: "Stats"</text>
  <text x="720" y="165" font-family="{MONO}" font-size="13" fill="#5e5ce6">  children: [</text>
  <text x="720" y="195" font-family="{MONO}" font-size="13" fill="#30d158">    {{ text }}</text>
  <text x="720" y="225" font-family="{MONO}" font-size="13" fill="#0a84ff">    {{ list }}</text>
  <text x="720" y="255" font-family="{MONO}" font-size="13" fill="#ff9f0a">    {{ form }}</text>
  <text x="720" y="285" font-family="{MONO}" font-size="13" fill="#bf5af2">    {{ button }}</text>
  <text x="720" y="315" font-family="{MONO}" font-size="13" fill="#5e5ce6">  ]</text>
  <text x="720" y="340" font-family="{MONO}" font-size="13" fill="#5e5ce6">}}</text>

  <!-- arrow -->
  <line x1="930" y1="280" x2="970" y2="280" stroke="#5e5ce6" stroke-width="2" opacity="0.6"/>
  <polygon points="968,272 984,280 968,288" fill="#5e5ce6" opacity="0.6"/>

  <!-- rendered widgets side -->
  <rect x="990" y="70" width="170" height="420" rx="14" fill="#1a1428" stroke="#5e5ce6" stroke-width="1" opacity="0.5"/>
  <text x="1010" y="55" font-family="{MONO}" font-size="12" font-weight="600" fill="#5e5ce6">Native render</text>
  <rect x="1010" y="100" width="130" height="24" rx="6" fill="#30d158" opacity="0.15"/>
  <text x="1020" y="118" font-family="{FONT}" font-size="13" fill="#30d158">42 files, 3.2 MB</text>
  <rect x="1010" y="140" width="130" height="20" rx="5" fill="#0a84ff" opacity="0.12"/>
  <text x="1020" y="155" font-family="{FONT}" font-size="12" fill="#0a84ff">report.pdf</text>
  <rect x="1010" y="166" width="130" height="20" rx="5" fill="#0a84ff" opacity="0.08"/>
  <text x="1020" y="181" font-family="{FONT}" font-size="12" fill="#0a84ff">cover.png</text>
  <rect x="1010" y="200" width="130" height="60" rx="8" fill="#ff9f0a" opacity="0.1" stroke="#ff9f0a" stroke-width="1"/>
  <text x="1020" y="222" font-family="{FONT}" font-size="12" fill="#ff9f0a">Server URL</text>
  <rect x="1020" y="232" width="110" height="18" rx="4" fill="#ff9f0a" opacity="0.08"/>
  <rect x="1010" y="280" width="130" height="34" rx="8" fill="#bf5af2" opacity="0.8"/>
  <text x="1075" y="302" text-anchor="middle" font-family="{FONT}" font-size="14" font-weight="600" fill="#fff">Connect</text>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#5e5ce6">DECLARATIVE UI</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">UI as data.</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Rendered native.</text>
  <text x="84" y="370" font-family="{FONT}" font-size="22" fill="#8b93a1">No React in modules.</text>
  <text x="84" y="400" font-family="{FONT}" font-size="22" fill="#8b93a1">JSON in, Liquid Glass out.</text>
  {FOOTER}
</svg>"""


def virtual_file_system():
    """Cloud icon with folder tree below, sidebar places."""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <defs>
    <radialGradient id="glow" cx="0.75" cy="0.3" r="0.55">
      <stop offset="0" stop-color="#5ac8fa" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#5ac8fa" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="{W}" height="{H}" fill="#0a1118"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>

  <!-- cloud shape -->
  <ellipse cx="900" cy="140" rx="100" ry="50" fill="#5ac8fa" opacity="0.12" stroke="#5ac8fa" stroke-width="1.5"/>
  <ellipse cx="860" cy="150" rx="60" ry="40" fill="#5ac8fa" opacity="0.08"/>
  <ellipse cx="950" cy="145" rx="55" ry="38" fill="#5ac8fa" opacity="0.08"/>
  <text x="900" y="148" text-anchor="middle" font-family="{FONT}" font-size="20" font-weight="700" fill="#5ac8fa">☁</text>

  <!-- connection lines down from cloud -->
  <line x1="900" y1="190" x2="900" y2="240" stroke="#5ac8fa" stroke-width="1.5" opacity="0.4"/>

  <!-- sidebar mock -->
  <rect x="740" y="240" width="180" height="260" rx="12" fill="#5ac8fa" opacity="0.06" stroke="#5ac8fa" stroke-width="1"/>
  <text x="760" y="270" font-family="{FONT}" font-size="13" font-weight="700" fill="#5ac8fa" opacity="0.7">PLACES</text>
  <text x="772" y="300" font-family="{FONT}" font-size="14" fill="#0a84ff">📁 Home</text>
  <text x="772" y="326" font-family="{FONT}" font-size="14" fill="#0a84ff">📁 Documents</text>
  <rect x="755" y="345" width="150" height="24" rx="6" fill="#5ac8fa" opacity="0.15"/>
  <text x="772" y="362" font-family="{FONT}" font-size="14" font-weight="600" fill="#5ac8fa">☁ Nextcloud</text>
  <text x="772" y="390" font-family="{FONT}" font-size="14" fill="#ff9f0a">☁ S3 Bucket</text>
  <text x="772" y="418" font-family="{FONT}" font-size="14" fill="#bf5af2">☁ WebDAV</text>

  <!-- file listing mock -->
  <rect x="940" y="240" width="220" height="260" rx="12" fill="#0e1820" stroke="#5ac8fa" stroke-width="1" opacity="0.5"/>
  <text x="960" y="270" font-family="{MONO}" font-size="12" fill="#8b93a1">nextcloud://photos/</text>
  <text x="960" y="302" font-family="{FONT}" font-size="14" fill="#f5f7fa">📸 vacation.jpg</text>
  <text x="1100" y="302" font-family="{FONT}" font-size="12" fill="#8b93a1">5.2 MB</text>
  <text x="960" y="328" font-family="{FONT}" font-size="14" fill="#f5f7fa">📄 notes.md</text>
  <text x="1100" y="328" font-family="{FONT}" font-size="12" fill="#8b93a1">12 KB</text>
  <text x="960" y="354" font-family="{FONT}" font-size="14" fill="#f5f7fa">📁 receipts</text>
  <text x="1100" y="354" font-family="{FONT}" font-size="12" fill="#8b93a1">folder</text>

  <text x="84" y="160" font-family="{MONO}" font-size="18" font-weight="600" letter-spacing="3" fill="#5ac8fa">VIRTUAL FILE SYSTEMS</text>
  <text x="84" y="240" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">Mount the</text>
  <text x="84" y="300" font-family="{FONT}" font-size="52" font-weight="700" fill="#f5f7fa">cloud as</text>
  <text x="84" y="360" font-family="{FONT}" font-size="52" font-weight="700" fill="#5ac8fa">a folder.</text>
  <text x="84" y="420" font-family="{FONT}" font-size="22" fill="#8b93a1">WebDAV, S3, Nextcloud</text>
  <text x="84" y="448" font-family="{FONT}" font-size="22" fill="#8b93a1">as sidebar Places.</text>
  {FOOTER}
</svg>"""


ARTICLES = {
    "modular-architecture": modular_architecture,
    "free-forever": free_forever,
    "compare": compare,
    "safety": safety,
    "extension-manager": extension_manager,
    "ai-built-modules": ai_built_modules,
    "declarative-ui": declarative_ui,
    "virtual-file-system": virtual_file_system,
}


def main() -> None:
    out_dir = pathlib.Path(__file__).resolve().parent.parent / "public" / "images" / "articles"
    out_dir.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as p, tempfile.TemporaryDirectory() as tmp:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": W, "height": H})
        for slug, svg_fn in ARTICLES.items():
            svg_content = svg_fn()
            svg_path = pathlib.Path(tmp) / f"{slug}.svg"
            svg_path.write_text(svg_content, encoding="utf-8")

            # Also save SVG to the source tree
            src_svg = out_dir / f"{slug}.svg"
            src_svg.write_text(svg_content, encoding="utf-8")

            page.goto(svg_path.as_uri())
            page.screenshot(path=out_dir / f"{slug}.jpg", type="jpeg", quality=90)
            print(f"  {slug}.jpg + .svg")
        browser.close()
    print(f"Done: {len(ARTICLES)} covers generated.")


if __name__ == "__main__":
    main()
