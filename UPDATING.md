# Updating the site

The site is one static page, `index.html`, styled by `style.css`. The only script is `surface.js`, which draws the volatility surface at the top of the page. There is no build step.

## Adding a paper

Put the PDF in `papers/`, then copy one `<li>` block in the `timeline` list under Papers in `index.html` and edit it. Papers are listed newest first.

```html
<li>
    <span class="year">2026</span>
    <article>
        <h3><a href="papers/your-paper.pdf" target="_blank" rel="noopener">Paper Title</a></h3>
        <p class="authors">Co-Author and <strong>Eashan Gandotra</strong></p>
        <p class="venue">Venue</p>
        <p>One-paragraph description.</p>
        <p class="links">
            <a href="papers/your-paper.pdf" target="_blank" rel="noopener">PDF</a>
            <a href="https://..." target="_blank" rel="noopener">Code</a>
        </p>
    </article>
</li>
```

For a solo paper, leave out the `authors` line.

## Adding a project

Copy one `<li>` block in the `projects` list. Each project has a title, a short description and links to GitHub and, if there is one, a demo.

## Files

```
index.html      the page
style.css       styling, including dark mode
surface.js      the volatility surface drawing
papers/         paper PDFs
resume/         resume.pdf, linked as CV
profile.jpg     photo
favicon.svg     tab icon
```
