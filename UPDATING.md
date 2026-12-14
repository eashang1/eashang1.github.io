# Updating the site

The site is one static page, `index.html`, styled by `style.css`. The only script is `nav.js`, which underlines the tab for the section in view. There is no build step.

## Adding a research paper

Put the PDF in `papers/` and a figure from it in `images/` (a wide plot or diagram works best). Then copy one `<li class="paper">` block under Research in `index.html` and edit it. Papers are listed newest first.

```html
<li class="paper">
    <a class="figure" href="papers/your-paper.pdf" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
        <img src="images/your-paper.png" alt="" loading="lazy">
    </a>
    <div>
        <h3><a href="papers/your-paper.pdf" target="_blank" rel="noopener">Paper Title</a></h3>
        <p class="authors">Co-Author and <strong>Eashan Gandotra</strong></p>
        <p class="venue">Venue, Year</p>
        <p class="summary">One or two sentences on what the paper finds.</p>
        <p class="links">
            <a href="papers/your-paper.pdf" target="_blank" rel="noopener">PDF</a>
            <a href="https://..." target="_blank" rel="noopener">Code</a>
        </p>
    </div>
</li>
```

To cut a figure out of a PDF, render the page region with poppler, for example
`pdftoppm -f 7 -l 7 -singlefile -r 200 -x 410 -y 1125 -W 900 -H 380 -png paper.pdf images/name`.

## Adding writing or a project

Writing and Projects are short lists. Copy one `<li>` in the right list and edit the title, link and one-line description. Writing entries keep a year; projects don't.

## Files

```
index.html      the page
style.css       styling, including dark mode
nav.js          highlights the current tab
papers/         paper PDFs
images/         one figure per research paper
resume/         resume.tex and the resume.pdf built from it, linked as CV
profile.jpg     photo
favicon.svg     tab icon
```

## Updating the resume

The CV is built from `resume/resume.tex`. Edit it on Overleaf (pdfLaTeX) or locally, then replace `resume/resume.pdf` with the new PDF. Locally, [Tectonic](https://tectonic-typesetting.github.io/) builds it in one step:

```
cd resume && tectonic resume.tex
```

Keep it to one page; check with `pdfinfo resume.pdf | grep Pages`.
