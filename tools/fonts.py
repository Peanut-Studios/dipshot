"""Cuts the fonts (Google Fonts, OFL) down to the letters the game uses.
Usage: python3 tools/fonts.py <folder with Rye-Regular.ttf, Chango-Regular.ttf, ZillaSlab-SemiBold.ttf, ZillaSlab-Bold.ttf>"""
import subprocess, sys
for src, out in (('Rye-Regular', 'Rye'), ('Chango-Regular', 'Chango'), ('ZillaSlab-SemiBold', 'Zilla'), ('ZillaSlab-Bold', 'ZillaBold')):
    subprocess.run(['pyftsubset', f'{sys.argv[1]}/{src}.ttf', '--unicodes=U+0020-007E,U+00D7,U+2019,U+2026', '--flavor=woff2',
                    '--layout-features=kern,liga,lnum', f'--output-file=game/assets/fonts/{out}.woff2'], check=True)
