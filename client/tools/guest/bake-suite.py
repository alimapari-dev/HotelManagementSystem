"""Bake suite daylight via Embree. Requires Python, numpy, scipy, Pillow and embreex.
Run python client/tools/guest/bake-suite.py after moving the fixed suite's furniture.
The result is a light volume, independent of both the camera and the fabric UVs.
"""
import argparse
import math
from pathlib import Path
import subprocess
import tempfile
import time
import numpy as np
from scipy.ndimage import gaussian_filter
from embreex.rtcore_scene import EmbreeScene
from embreex.mesh_construction import TriangleMesh
from PIL import Image

tools = Path(__file__).resolve().parent
default_target = tools.parents[1] / "public/assets/arrival/suite-light.webp"
parser = argparse.ArgumentParser()
parser.add_argument("--output", type=Path, default=default_target)
parser.add_argument("--draft", action="store_true")
args = parser.parse_args()
with tempfile.TemporaryDirectory() as tmp:
    path = Path(tmp) / "suite.bin"
    subprocess.run(["node", tools / "suite-geometry.mjs", path], check=True)
    triangles = np.fromfile(path, dtype="<f4").reshape(-1, 3, 3)

scene = EmbreeScene()
model = TriangleMesh(scene, triangles)
# The padding provides exterior samples on the reverse side of cut walls.
nx, ny, nz = 256, 96, 160
lower = np.array([-2.86, -.10, -5.5], np.float32)
scale = np.array([8.67/nx, 3.20/ny, 5.6/nz], np.float32)
y, z, x = np.indices((ny, nz, nx), dtype=np.float32)
locations = (np.stack((x, y, z), axis=-1).reshape(-1, 3)+.5)*scale + lower
del x, y, z
field = np.zeros((len(locations), 3), np.float32)
start = time.monotonic()
n_ao, n_sky, n_sun = (14, 8, 3) if args.draft else (68, 40, 11)
# Trace coherent rays per direction, keeping the working set small.
for segment, begin in enumerate(range(0, len(locations), nx*nz*6)):
    points = locations[begin:begin+nx*nz*6]
    direction = np.empty_like(points)
    out = field[begin:begin+len(points)]
    def trace():
        return scene.run(points, direction, query="DISTANCE")
    # Spherical openness. Weight near hits more than the opposite wall.
    for j in range(n_ao):
        y = 2*(j+.5)/n_ao-1
        r = math.sqrt(1-y*y)
        a = j*2.39996323
        direction[:] = [math.sin(a)*r, y, math.cos(a)*r]
        dist = trace()
        out[:,0] += (1 - .225/(dist+.225))/n_ao
    # Sample the two actual window apertures. Mullions, valances, the
    # chair, drapes and every solid object can block these rays.
    wet = points[:,0] > 2.75
    for j in range(n_sky):
        u, v = (j+.5)/n_sky, (j*.61803399+.37) % 1
        direction[:,0] = np.where(wet, 2.84+2.76*u, -2.55+5.10*u) - points[:,0]
        direction[:,1] = np.where(wet, .87+1.52*v, .28+2.35*v) - points[:,1]
        direction[:,2] = -5.48-points[:,2]
        out[:,1] += (trace() > .998)/n_sky
    for j in range(n_sun):
        a = 2.39996323*j
        r = .036*math.sqrt((j+.5)/n_sun)
        direction[:] = [.62+r*math.sin(a), .59+r*math.cos(a), -1.]
        out[:,2] += (trace() > points[:,2]+5.46)/n_sun
    if segment % 4 == 0:
        print(f"{segment+1}/16 batches, {time.monotonic()-start:.1f}s", flush=True)
volume = field.reshape(ny, nz, nx, 3)
for i, blur in enumerate([.50, 1.12, .68]):
    volume[:,:,:,i] = gaussian_filter(volume[:,:,:,i], blur)
# Pack 96 horizontal slices into eight columns. This data is linear;
# keep all three bands independent with lossless compression.
atlas = volume.reshape(12, 8, nz, nx, 3).transpose(0, 2, 1, 3, 4).reshape(12*nz, 8*nx, 3)
data = (np.clip(atlas, 0, 1)*63).round().astype(np.uint8)*4
Image.fromarray(data).save(args.output, lossless=True, method=4)
print(args.output, args.output.stat().st_size, f"bytes, {time.monotonic()-start:.1f}s")
