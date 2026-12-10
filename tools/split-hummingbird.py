"""Usage: python tools/split-hummingbird.py path/to/hummingbird.jpg

Cut the hummingbird out of its black background and split it into a body layer and a wing layer."""
import sys
import cv2
import numpy as np

src = cv2.imread(sys.argv[1] if len(sys.argv) > 1 else "hummingbird.jpg")  # BGR, bird on a black background
H, W = src.shape[:2]

# Alpha from brightness: the background is near-black, the bird is bright.
mx = src.max(axis=2).astype(np.float32)
alpha = np.clip((mx - 16) / 34.0, 0, 1)
# keep only the largest connected shape (the bird), drop speckle
m = (alpha > 0.5).astype(np.uint8)
n, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
big = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
keep = (lab == big).astype(np.uint8)
keep = cv2.dilate(keep, np.ones((9, 9), np.uint8))
alpha *= keep
# fill small holes inside the silhouette (dark eye, shadows)
solid = (alpha > 0.35).astype(np.uint8)  # only truly enclosed holes (e.g. the pupil) get filled
cnts, _ = cv2.findContours(solid, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
filled = np.zeros_like(solid)
cv2.drawContours(filled, cnts, -1, 1, -1)
yy, xx = np.mgrid[0:H, 0:W]
below_back = (yy - 300) > (xx - 515) * 1.02
fill_ok = filled == 1
alpha = np.maximum(alpha, fill_ok.astype(np.float32))

# Both wings, traced around the shoulder
wing_pts = np.array([
    (532, 335), (545, 298), (600, 212), (680, 140), (740, 105), (776, 110), (772, 162), (748, 232), (722, 268),
    (782, 232), (880, 172), (960, 140), (1016, 140), (1016, 178), (962, 222), (902, 292), (842, 352),
    (782, 422), (722, 482), (690, 500), (655, 470), (628, 440), (600, 402), (566, 370)
], np.int32)
wing = np.zeros((H, W), np.uint8)
cv2.fillPoly(wing, [wing_pts], 1)
# grow the wing outward (away from the body) so no feather edges are left behind
grown = cv2.dilate(wing, np.ones((31, 31), np.uint8))
wing = (wing == 1) | ((grown == 1) & ~below_back & (xx > 545))
wing = wing.astype(np.uint8)

# The body continues under the wing below the dorsal line from the neck to the tail base
hidden_body = (wing == 1) & below_back & (filled == 1)

# Body layer: wings removed, the covered patch of back painted in from its surroundings
inpaint_mask = (hidden_body | (wing == 1) & (filled == 1)).astype(np.uint8) * 255
body_rgb = cv2.inpaint(src, inpaint_mask, 18, cv2.INPAINT_TELEA)
soft_wing = cv2.GaussianBlur(wing.astype(np.float32), (0, 0), 2.0)
soft_hidden = cv2.GaussianBlur(hidden_body.astype(np.float32), (0, 0), 2.0)
body_a = alpha * (1 - soft_wing) + soft_hidden
body_a = np.clip(body_a, 0, 1)

# Wing layer: only the wing pixels, fully opaque where they sit over the body
wing_a = soft_wing * alpha

# Crop both layers to the same box, then scale down for the web
x0, y0, x1, y1 = 140, 95, 1030, 785
pivot = (590, 352)


def save(rgb, a, name):
    rgba = np.dstack([rgb, (a * 255).astype(np.uint8)])[y0:y1, x0:x1]
    w = 640
    h = round(rgba.shape[0] * w / rgba.shape[1])
    rgba = cv2.resize(rgba, (w, h), interpolation=cv2.INTER_AREA)
    cv2.imwrite(name, rgba, [cv2.IMWRITE_WEBP_QUALITY, 88])
    return w, h


print(save(body_rgb, body_a, "images/hummingbird-body.webp"))
print(save(src, wing_a, "images/hummingbird-wings.webp"))
print("pivot %%: %.1f%% %.1f%%" % ((pivot[0] - x0) / (x1 - x0) * 100, (pivot[1] - y0) / (y1 - y0) * 100))
