# Updating the site

The site is one static page, `index.html`, styled by `style.css`. There is no JavaScript and no build step.

## Adding a paper

Put the PDF in `papers/`, then copy one `<li class="entry">` block in the Papers section of `index.html` and edit it. Papers are listed newest first.

```html
<li class="entry">
    <span class="year">2026</span>
    <div>
        <h3><a href="papers/your-paper.pdf" target="_blank" rel="noopener">Paper Title</a></h3>
        <p class="meta">Co-Author, <strong>Eashan Gandotra</strong> <span class="venue">· Venue</span></p>
        <p>One-paragraph description.</p>
        <p class="links">
            <a href="papers/your-paper.pdf" target="_blank" rel="noopener">PDF</a>
            <a href="https://..." target="_blank" rel="noopener">Code</a>
        </p>
    </div>
</li>
```

For a solo paper, leave out the author names and keep only `<span class="venue">Venue</span>` in the `meta` line.

## Adding a project

Copy one `<li class="entry">` block in the Projects section. Projects leave the year empty (`<span class="year"></span>`) and link to GitHub and, if there is one, a demo.

## Files

```
index.html      the page
style.css       styling, including dark mode
papers/         paper PDFs
resume/         resume.pdf, linked as CV
profile.jpg     photo
favicon.svg     tab icon
```
