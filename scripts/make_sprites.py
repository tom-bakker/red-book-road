"""Cuts the character sheets in art/sprite-sheets/ into the evenly spaced,
single-row strips the game animates (assets/sprites/).

Every strip has the same 8 frames, which css/styles.css relies on:
    0-1 idle | 2-4 attack (wind-up, slash, follow-through) | 5 hit |
    6 stagger | 7 down
Being hit plays 5-6; dying plays 5-7 and stays on 7.

Usage:  pip install pillow numpy scipy && python scripts/make_sprites.py

Prints each strip's cell width and stance, which css/sprites.css and
js/illustrated-map.js need.
"""
import os

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
CELL_HEIGHT = 368
GROUND_MARGIN = 4   # transparent pixels kept below the feet
SOLID_ALPHA = 128   # ignores soft glows when locating the feet
BODY_ALPHA = 40     # what joins pixels into one drawn shape
FEET_BAND = 0.08    # share of the standing height searched for the feet
TOUCHING = 700      # a shape this wide is two neighbouring frames joined up

# height:  how tall the first idle frame stands in its cell, in pixels
# cuts:    source x between neighbouring frames; each drawn shape goes to the
#          frame its middle falls in
# foe:     sheets are drawn facing right, so foes are flipped to face left
# frames:  source frame shown in each of the 8 strip frames (default: in order)
# lift:    source pixels to raise a frame by, to keep the feet level
# reaches: (source frame, outline) for a part that pokes past a cut
# touching: overrides TOUCHING for a sheet whose neighbouring glows run together
CHARACTERS = {
    'frodo-sam': {'height': 310, 'cuts': [385, 751, 1130, 1530, 1910, 2236, 2558]},
    'frodo': {'height': 290, 'cuts': [342, 659, 985, 1460, 1899, 2244, 2532]},
    'sam': {'height': 273, 'cuts': [360, 658, 988, 1450, 1895, 2250, 2542]},
    'merry-pippin-pre-rohan-gondor': {'height': 300, 'cuts': [386, 748, 1100, 1480, 1873, 2240, 2592]},
    'merry-pippin-isengard': {'height': 334, 'cuts': [390, 750, 1121, 1472, 1852, 2225, 2530]},
    # No fallen frame on the sheet: dying ends on one of them kneeling.
    'merry-pippin': {'height': 302, 'cuts': [410, 850, 1268, 1700, 2150, 2560],
                     'frames': [0, 1, 2, 3, 4, 5, 6, 6]},
    'three-hunters': {'height': 336, 'cuts': [380, 741, 1118, 1492, 1864, 2240, 2611]},
    'gandalf': {'height': 343, 'cuts': [325, 690, 1112, 1462, 1895, 2203, 2540]},
    # Seven frames on the sheet: the burst of light doubles as hit and stagger.
    'gandalf-white': {'height': 308, 'cuts': [405, 801, 1222, 1768, 2075, 2500],
                      # The foot of the raised staff crosses into the next frame.
                      'reaches': [(2, [(1180, 500), (1199, 500), (1282, 670), (1265, 679)])],
                      'frames': [0, 1, 2, 3, 3, 5, 5, 6]},
    'witch-king': {'foe': True, 'height': 334, 'cuts': [382, 718, 1035, 1452, 1869, 2180, 2558]},
    'nine-ringwraiths': {'foe': True, 'height': 314, 'cuts': [398, 783, 1142, 1492, 1856, 2211, 2570]},
    'balrog': {'foe': True, 'height': 357, 'cuts': [393, 764, 1127, 1505, 1892, 2241, 2560]},
    'ugluk': {'foe': True, 'height': 320, 'cuts': [410, 783, 1090, 1492, 1855, 2195, 2560]},
    'uruk-band': {'foe': True, 'height': 320, 'cuts': [385, 706, 1037, 1480, 1927, 2262, 2546]},
    # The second idle frame swaps how the hammer is held, so the first is kept.
    'cave-troll': {'foe': True, 'height': 320, 'cuts': [374, 763, 1093, 1463, 1875, 2255, 2568],
                   'frames': [0, 0, 2, 3, 4, 5, 6, 7],
                   # In the other frames the hammer rests lower than the feet.
                   'lift': {2: 13, 4: 13, 5: 13, 6: 13}},
    'grishnakh': {'foe': True, 'height': 275, 'cuts': [335, 660, 980, 1475, 1945, 2250, 2570]},
    'saruman': {'foe': True, 'height': 344, 'cuts': [340, 737, 1110, 1510, 1938, 2244, 2562]},
    'gollum': {'foe': True, 'height': 230, 'cuts': [390, 715, 1095, 1520, 1940, 2248, 2550]},
    'sauron': {'foe': True, 'height': 355, 'cuts': [353, 718, 1075, 1502, 1945, 2248, 2550]},
    'wormtongue': {'foe': True, 'height': 290, 'cuts': [388, 739, 1095, 1510, 1945, 2260, 2535]},
    'king-of-the-dead': {'foe': True, 'height': 324, 'cuts': [400, 773, 1070, 1505, 1940, 2218, 2558]},
    'corsairs': {'foe': True, 'height': 315, 'cuts': [418, 781, 1092, 1515, 1950, 2276, 2555]},
    'mouth-of-sauron': {'foe': True, 'height': 324, 'cuts': [355, 725, 1065, 1495, 1932, 2250, 2550]},
    'shagrat': {'foe': True, 'height': 305, 'cuts': [258, 506, 743, 1006, 1292, 1510, 1712]},
    'shelob': {'foe': True, 'height': 250, 'cuts': [255, 514, 758, 1010, 1297, 1510, 1728]},
    'watcher': {'foe': True, 'height': 250, 'cuts': [258, 500, 735, 1016, 1272, 1510, 1743]},
    'boromir': {'foe': True, 'height': 340, 'cuts': [250, 500, 740, 996, 1305, 1525, 1745], 'touching': 450,
                # The tip of the first slash crosses into the next frame.
                'reaches': [(3, [(975, 468), (1040, 505), (1040, 522), (975, 494)])]},
}

# The Black Rider's sheet is hand-laid-out in rows, so each frame has its own box.
# box:      (left, top, right, bottom) of the frame on the source sheet
# anchor:   source x that must stay put between frames (roughly mid-stance)
# mirrored: frame was drawn facing away from the opponent, so flip it
BLACK_RIDER = [
    {'box': (660, 30, 990, 375), 'anchor': 825},
    {'box': (1000, 30, 1370, 375), 'anchor': 1205},
    {'box': (500, 376, 790, 740), 'anchor': 613, 'mirrored': True},
    {'box': (810, 400, 1188, 741), 'anchor': 985, 'mirrored': True},
    {'box': (1190, 400, 1590, 740), 'anchor': 1418},
    {'box': (680, 742, 1000, 1115), 'anchor': 805},
    {'box': (1010, 770, 1310, 1115), 'anchor': 1130},
    # No fallen frame on the sheet: dying holds the last hit frame.
    {'box': (1010, 770, 1310, 1115), 'anchor': 1130},
]


def solid_box(image):
    return image.getchannel('A').point(lambda a: 255 if a >= SOLID_ALPHA else 0).getbbox()


def split_frames(sheet, cuts, reaches=(), touching=TOUCHING):
    """Returns one cropped image per source frame, neighbours' pixels removed."""
    pixels = np.array(sheet)
    alpha = pixels[..., 3]
    alpha[alpha < 8] = 0   # stray specks far from the art would stretch the crop
    labels, count = ndimage.label(alpha >= BODY_ALPHA, structure=np.ones((3, 3)))
    centres = ndimage.center_of_mass(labels > 0, labels, range(1, count + 1))
    frame_of = np.array([0] + [np.searchsorted(cuts, x) for _, x in centres])
    # Soft edges belong to whichever shape is nearest.
    _, nearest = ndimage.distance_transform_edt(labels == 0, return_indices=True)
    shape = labels[tuple(nearest)]
    owner = frame_of[shape]
    # Shapes that span two frames are cut at the column between them instead.
    columns = np.broadcast_to(np.searchsorted(cuts, np.arange(sheet.width)), owner.shape)
    for i, (_, across) in enumerate(ndimage.find_objects(labels)):
        if across.stop - across.start > touching:
            owner = np.where(shape == i + 1, columns, owner)
    for frame, outline in reaches:
        area = Image.new('1', sheet.size)
        ImageDraw.Draw(area).polygon(outline, fill=1)
        owner = np.where(np.array(area), frame, owner)
    frames = []
    for i in range(len(cuts) + 1):
        mine = pixels.copy()
        mine[..., 3] = np.where(owner == i, alpha, 0)
        image = Image.fromarray(mine)
        frames.append(image.crop(image.getbbox()))
    return frames


def anchor_of(frame, standing_height):
    """The x midway between the feet, or the middle of a fallen figure."""
    left, top, right, bottom = solid_box(frame)
    if bottom - top < standing_height * 0.65:
        return (left + right) / 2
    band = frame.crop((0, bottom - int(standing_height * FEET_BAND), frame.width, bottom))
    feet = solid_box(band)
    return (feet[0] + feet[2]) / 2


def sheet_frames(sheet, character):
    """Returns (image, anchor x, lift) for each strip frame, at game size."""
    lifts = character.get('lift', {})
    frames = split_frames(sheet, character['cuts'], character.get('reaches', ()),
                          character.get('touching', TOUCHING))
    idle = solid_box(frames[0])
    standing = idle[3] - idle[1]
    # Shrunk a little if a raised weapon or wing wouldn't fit under the top edge.
    reach = max(solid_box(f)[3] - f.getbbox()[1] + lifts.get(i, 0) for i, f in enumerate(frames))
    scale = min(character['height'] / standing, (CELL_HEIGHT - GROUND_MARGIN - 2) / reach)
    placed = []
    for i, frame in enumerate(frames):
        anchor = anchor_of(frame, standing) * scale
        frame = frame.resize((round(frame.width * scale), round(frame.height * scale)),
                             Image.Resampling.LANCZOS)
        if character.get('foe'):
            frame = frame.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            anchor = frame.width - anchor
        placed.append((frame, round(anchor), round(lifts.get(i, 0) * scale)))
    order = character.get('frames', range(len(placed)))
    return [placed[i] for i in order]


def black_rider_frames(sheet):
    placed = []
    for spec in BLACK_RIDER:
        left, _, right, _ = spec['box']
        frame = sheet.crop(spec['box'])
        anchor = spec['anchor'] - left
        if spec.get('mirrored'):
            frame = frame.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            anchor = (right - left) - anchor
        placed.append((frame, anchor, 0))
    return placed


def build_strip(frames):
    """Lays the frames in equal cells, feet on the ground line, anchors aligned."""
    before = max(anchor for _, anchor, _ in frames)
    width = before + max(frame.width - anchor for frame, anchor, _ in frames)
    strip = Image.new('RGBA', (width * len(frames), CELL_HEIGHT))
    for i, (frame, anchor, lift) in enumerate(frames):
        y = CELL_HEIGHT - GROUND_MARGIN - lift - solid_box(frame)[3]
        over = -(y + frame.getbbox()[1])
        if over > 0:
            print(f'  warning: frame {i} is clipped at the top by {over}px')
        strip.paste(frame, (width * i + before - anchor, y))
    return strip, width, before


def main():
    out_dir = os.path.join(ROOT, 'assets', 'sprites')
    os.makedirs(out_dir, exist_ok=True)
    for name in [*CHARACTERS, 'black-rider']:
        path = os.path.join(ROOT, 'art', 'sprite-sheets', f'{name}.webp')
        sheet = Image.open(path).convert('RGBA')
        if name == 'black-rider':
            frames = black_rider_frames(sheet)
        else:
            frames = sheet_frames(sheet, CHARACTERS[name])
        strip, width, anchor = build_strip(frames)
        strip.save(os.path.join(out_dir, f'{name}.webp'), quality=90, method=6)
        print(f'{name}: width {width}, stance {anchor / width:.3f}')


if __name__ == '__main__':
    main()
