"""Cuts the hand-laid-out character sheets in art/sprite-sheets/ into the
evenly spaced, single-row strips the game animates (assets/sprites/).

Every strip uses the same frame order, which css/styles.css relies on:
    0-1 idle | 2-4 attack (wind-up, slash, follow-through) | 5-6 hit

Usage:  pip install pillow && python3 scripts/make_sprites.py
"""
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CELL_HEIGHT = 368
GROUND_MARGIN = 4  # transparent pixels kept below the feet
SOLID_ALPHA = 128  # ignores soft glows when locating the feet

# box:      (left, top, right, bottom) of the frame on the source sheet
# anchor:   source x that must stay put between frames (roughly mid-stance)
# mirrored: frame was drawn facing away from the opponent, so flip it
CHARACTERS = {
    'frodo-sam': {
        'reach': (250, 345),  # cell pixels to the left/right of the anchor
        'frames': [
            {'box': (440, 20, 960, 375), 'anchor': 685},
            {'box': (1040, 20, 1540, 375), 'anchor': 1280},
            {'box': (60, 376, 620, 745), 'anchor': 317},
            {'box': (690, 420, 1290, 745), 'anchor': 941},
            {'box': (1350, 420, 1950, 745), 'anchor': 1603},
            {'box': (460, 770, 960, 1115), 'anchor': 690},
            {'box': (1060, 770, 1560, 1115), 'anchor': 1284},
        ],
    },
    'black-rider': {
        'reach': (230, 185),
        'frames': [
            {'box': (660, 30, 990, 375), 'anchor': 825},
            {'box': (1000, 30, 1370, 375), 'anchor': 1205},
            {'box': (500, 376, 790, 740), 'anchor': 613, 'mirrored': True},
            {'box': (810, 400, 1188, 741), 'anchor': 985, 'mirrored': True},
            {'box': (1190, 400, 1590, 740), 'anchor': 1418},
            {'box': (680, 742, 1000, 1115), 'anchor': 805},
            {'box': (1010, 770, 1310, 1115), 'anchor': 1130},
        ],
    },
}


def cut_frame(sheet, spec, reach):
    """Returns one cell with the frame's feet on the shared ground line."""
    left, _, right, _ = spec['box']
    frame = sheet.crop(spec['box'])
    anchor = spec['anchor'] - left
    if spec.get('mirrored'):
        frame = frame.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        anchor = (right - left) - anchor
    solid = frame.getchannel('A').point(lambda a: 255 if a >= SOLID_ALPHA else 0)
    feet = solid.getbbox()[3]
    cell = Image.new('RGBA', (sum(reach), CELL_HEIGHT))
    cell.paste(frame, (reach[0] - anchor, CELL_HEIGHT - GROUND_MARGIN - feet))
    return cell


def main():
    out_dir = os.path.join(ROOT, 'assets', 'sprites')
    os.makedirs(out_dir, exist_ok=True)
    for name, character in CHARACTERS.items():
        path = os.path.join(ROOT, 'art', 'sprite-sheets', f'{name}.webp')
        sheet = Image.open(path).convert('RGBA')
        reach = character['reach']
        frames = character['frames']
        strip = Image.new('RGBA', (sum(reach) * len(frames), CELL_HEIGHT))
        for i, spec in enumerate(frames):
            strip.paste(cut_frame(sheet, spec, reach), (sum(reach) * i, 0))
        strip.save(os.path.join(out_dir, f'{name}.webp'), quality=90, method=6)
        print(f'{name}: {len(frames)} frames, {strip.width}x{strip.height}')


if __name__ == '__main__':
    main()
