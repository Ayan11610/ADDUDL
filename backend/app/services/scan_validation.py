"""validateScan (UC-07, sequence 5.4.7): the checks an MRI file must pass before it is stored (D2,
decided 6 Dec 2026). PNG or JPG only, up to 50 MB; the extension and the real type must agree; the
image must decode fully. The Phase 1 "brain MRI check" is rule based, from how a brain MRI slice
looks: greyscale, at least 128 × 128 px, not blank, roughly square, a dark background around the
edges and one bright shape near the middle (decided 6 Dec 2026). It makes a random picture unlikely
to pass, not impossible; a model check may replace it in the 8th semester. No database or HTTP here,
so the checks are easy to run on their own."""
from dataclasses import dataclass
from io import BytesIO

from PIL import Image, ImageChops, ImageStat, UnidentifiedImageError

MAX_BYTES = 50 * 1024 * 1024
MIN_SIDE = 128
# Average difference between colour channels below which an image counts as greyscale; MRI exports
# saved as RGB carry tiny colour noise.
GREY_TOLERANCE = 6
# Spread of grey values below which an image counts as blank (one flat colour).
BLANK_SPREAD = 4
# MRI slices are square or close to it.
MAX_ASPECT = 1.5
# The shape checks run on a small copy of the image.
SAMPLE = 128
# A pixel is background when darker than this share of the image's bright level (99th percentile),
# so low-contrast exports are judged the same way as bright ones.
DARK_SHARE = 0.15
# Most of the edge strip (5 % of the side) must be background; the neck may reach one edge.
BORDER = 0.05
MIN_DARK_BORDER = 0.6
# The bright shape covers this share of the image and its centre sits near the image centre.
FOREGROUND = (0.10, 0.85)
MAX_OFF_CENTRE = 0.2
# Extension → the type Pillow must find in the file, and the format name stored in MRIScan.
FORMATS = {".png": "PNG", ".jpg": "JPEG", ".jpeg": "JPEG"}

Image.MAX_IMAGE_PIXELS = 100_000_000


@dataclass
class ScanRejected(Exception):
    step: str
    code: str
    message: str


def _megabytes(size: int) -> str:
    return f"{size / (1024 * 1024):.0f} MB"


def check_size(size: int) -> None:
    if size > MAX_BYTES:
        raise ScanRejected("size", "FILE_TOO_LARGE", f"File is {_megabytes(size)}. Max is {_megabytes(MAX_BYTES)}.")


def validate_scan(data: bytes, filename: str) -> str:
    """Returns the stored file format (PNG or JPEG), or raises ScanRejected naming the problem."""
    check_size(len(data))
    extension = "." + filename.rsplit(".", 1)[-1].lower() if "." in filename else ""
    expected = FORMATS.get(extension)
    if expected is None:
        raise ScanRejected("format", "WRONG_FORMAT", "Only JPG or PNG files can be uploaded. Choose another file.")

    try:
        with Image.open(BytesIO(data)) as probe:
            found = probe.format
            probe.verify()
        with Image.open(BytesIO(data)) as image:
            image.load()
            image = image.convert("RGB")
    except (UnidentifiedImageError, OSError, SyntaxError, ValueError, Image.DecompressionBombError):
        raise ScanRejected("readable", "UNREADABLE", "The image could not be read. Choose another file.") from None
    if found != expected:
        raise ScanRejected("format", "WRONG_FORMAT", "The file type does not match its name. Choose another file.")

    if not _looks_like_brain_mri(image):
        raise ScanRejected("brain", "NOT_BRAIN_MRI", "Not a brain MRI. Choose another file.")
    return expected


def _looks_like_brain_mri(image: Image.Image) -> bool:
    width, height = image.size
    if min(width, height) < MIN_SIDE or max(width, height) / min(width, height) > MAX_ASPECT:
        return False
    if not _is_greyscale(image) or _is_blank(image):
        return False
    return _has_brain_layout(image.convert("L").resize((SAMPLE, SAMPLE)))


def _is_greyscale(image: Image.Image) -> bool:
    red, green, blue = image.split()
    differences = (ImageChops.difference(red, green), ImageChops.difference(green, blue))
    return all(ImageStat.Stat(part).mean[0] <= GREY_TOLERANCE for part in differences)


def _is_blank(image: Image.Image) -> bool:
    return ImageStat.Stat(image.convert("L")).stddev[0] < BLANK_SPREAD


def _has_brain_layout(grey: Image.Image) -> bool:
    pixels = grey.tobytes()
    bright = sorted(pixels)[int(len(pixels) * 0.99)]
    dark = bright * DARK_SHARE
    edge = max(1, int(SAMPLE * BORDER))
    border = dark_border = count = sum_x = sum_y = 0
    for at, value in enumerate(pixels):
        y, x = divmod(at, SAMPLE)
        if x < edge or y < edge or x >= SAMPLE - edge or y >= SAMPLE - edge:
            border += 1
            dark_border += value <= dark
        if value > dark:
            count += 1
            sum_x += x
            sum_y += y
    share = count / len(pixels)
    if dark_border / border < MIN_DARK_BORDER or not FOREGROUND[0] <= share <= FOREGROUND[1]:
        return False
    centre = (SAMPLE - 1) / 2
    off_centre = max(abs(sum_x / count - centre), abs(sum_y / count - centre)) / SAMPLE
    return off_centre <= MAX_OFF_CENTRE
