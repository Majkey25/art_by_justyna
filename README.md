# Art by Justyna

[Browse the paintings](https://majkey25.github.io/art_by_justyna/paintings.html) · [About the artist](https://majkey25.github.io/art_by_justyna/about.html)

Justýna’s acrylic landscapes and seascapes share a single gallery. Open a painting to see its title and medium, then move the pointer over the image to inspect the brushwork.

<a href="paintings.html"><img src="images/1.jpg" width="46%" alt="Cesta za cílem, a lighthouse on a rocky coast at dusk"></a>
<a href="paintings.html"><img src="images/2.jpg" width="46%" alt="Bouře, a crescent moon over a rough sea"></a>

## Add a painting

1. Save the image in [images](images/) and copy one `.painting-card` in [paintings.html](paintings.html).
2. Set `data-title` and `data-material` on the card. Give the image its actual dimensions and a description of the scene in `alt`.
3. Open `paintings.html` in a browser. Check the thumbnail, then open it with the keyboard and verify the caption and full image.

```mermaid
flowchart TD
    Card["Painting card"] --> Photo["Image source and alt text"]
    Card --> Details["Title and medium"]
    Photo --> Dialog["Gallery dialog"]
    Details --> Dialog
    Dialog --> Lens["Pointer magnifier"]
```

[The gallery script](js/script.js) reuses the card’s image in the dialog. A low-resolution thumbnail will also limit the detail visible through the lens.

Run `playwright test tests/gallery.spec.cjs` with Playwright and Chromium available. The [Instagram archive](archive/instagram.html) keeps links to individual posts separately from the paintings.
