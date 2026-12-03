# New video style: `showreel`

What it is: the Syed Automation motion-graphics reel (hook -> 3 illustrated moments -> recap -> gear payoff -> the REAL logo assembled layer by layer, 34 s,
1080x1920, voice-over + music + sound effects). The LLM writes only the TEXT; fixed, tested templates draw it, so every reel has the same quality.

## Turn it on
Add these keys to config.json (top level):

    "video_style": "showreel",
    "showreel_fps": 30,
    "showreel_sub": 3

(showreel_sub = motion-blur sub-frames per frame. 3 = smooth. 1 = faster, no blur. fps 30 + sub 3 takes roughly 8-15 min on a GitHub runner.)

## Files
- showreel.py            renderer + text validator (every text is checked, and the page shrinks long text to fit)
- showreel_js/           the scene templates: hook, chat+board, stock+chain, booking+chain, workflow, recap, logo end card
- assets/showreel/       Inter fonts + the logo split into layers (SA, swoosh, pixels, name, tagline, services)
- reel.py                + SYSTEM_S (THE COMMAND for the LLM) and make_showreel()
- render.py, main.py     + one branch each to select the style

## The command (prompt)
It is the constant SYSTEM_S in reel.py. Edit it to change tone, rules, text limits or the style of the 6 voice-over lines. The audience of the day
(restaurant owners, clinics, salons ...) comes from your existing pick_audience, so every reel speaks to a different business.

## Moment types the LLM can pick (3 different ones per reel)
chat (customer chat + board) | stock (list runs low + automatic actions) | book (calendar booking + automatic actions) | flow (4 connected steps)

## Voice
Uses your existing voice.py (Gemini TTS, falls back to Edge). If both fail the reel is still rendered with music only.
