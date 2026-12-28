import imageSizes from '@/data/imageSizes';

// Smaller copies of a picture, so each screen downloads only the size it needs.
// The copies are made by scripts/make-image-sizes.py and saved next to the original
// (photo.webp, photo-640.webp, photo-960.webp ...). A picture without copies is left as it is.
//
// `sizes` tells the browser how wide the picture is shown, for example
// '100vw' for a full-width picture or '340px' for a small card.
function srcSetOf(src) {
    const widths = imageSizes[src];
    if (!widths) return undefined;
    const dot = src.lastIndexOf('.');
    const full = widths[widths.length - 1];
    return widths
        .map((width) => `${width === full ? src : `${src.slice(0, dot)}-${width}${src.slice(dot)}`} ${width}w`)
        .join(', ');
}

// For an <img> in JSX: <img {...responsive(src, '100vw')} src={src} ... />
export function responsive(src, sizes = '100vw') {
    const srcSet = srcSetOf(src);
    return srcSet ? { srcSet, sizes } : {};
}

// For a picture made in code (new Image()). Set before src, so the browser picks
// the same file as the page it opens and does not download the picture twice.
export function setResponsive(image, src, sizes = '100vw') {
    const srcSet = srcSetOf(src);
    if (srcSet) {
        image.sizes = sizes;
        image.srcset = srcSet;
    }
    image.src = src;
}