# The Truth Behind the Injury (TBI)

A plain-language website about Traumatic Brain Injury (TBI) for a team science-communication project.
Live site: https://leilani8675-png.github.io/tbi-website/

The brand (name, purple and coral colors, Playfair Display and Open Sans fonts) comes from the team's Google Sites draft.
The name lives in `assets/js/site.js` (`SITE_NAME`, `SITE_TAGLINE`), and colors and fonts in `assets/js/tailwind-config.js`.

## Technology (and why)

| Piece | Choice | Why |
|---|---|---|
| Pages | Plain **HTML** files | Nothing to install. Every AI tool writes it well. Open a file in a browser to see it. |
| Styling | **Tailwind CSS** (loaded from a CDN link) | You style things by adding classes like `text-lg font-bold` right in the HTML, so prompts like "make this heading bigger" turn into small, easy edits. |
| Small features | Plain **JavaScript** (`assets/js/site.js`) | Shared header and footer, mobile menu, scroll animations, symptom word-cloud filter, recovery checklist, quote carousel, and home quiz. |
| Hosting | **GitHub Pages** (free) | Gives you a public link like `https://yourname.github.io/tbi-website/` to share with your teacher and classmates. |
| Videos | **YouTube** (Unlisted) embedded on the page | Keeps the site small. The page adds the context around each video, which the assignment requires. |
| Feedback | **Google Forms** and **Padlet** embedded on the page | The symptoms quiz (Google Form) and the story wall (Padlet) collect public responses you can quote in your analysis paper. |

## Folder structure

```
tbi-website/
├── index.html           Home: hero, why it matters, quote carousel, mini quiz
├── medical.html         PA interview, symptom word cloud, recovery checklist, symptoms quiz, prevention
├── experiences.html     First Hand Stories: featured stories + Padlet story wall
├── research.html        Lab-to-clinic timeline, papers, big questions, call to action
├── resources.html       Diagnosis, treatment, and sports protocol links, plus a feedback survey
├── assets/
│   ├── js/
│   │   ├── tailwind-config.js   Brand colors and fonts (edit here once)
│   │   └── site.js              Header, footer, menu, and quiz questions
│   └── images/                  Put your original photos, infographics, and memes here
└── README.md
```

## Adding images

Pages already point to these image files. Until a file exists, a dashed placeholder box shows in its place.
Upload a file with the exact name into `assets/images/` and the image appears automatically:

| File | Where it shows |
|---|---|
| `assets/images/brain-scans.jpg` | Home page hero ("Brain scan images") |
| `assets/images/story-football.jpg` | First Hand Stories: "Don't take me off the field" |
| `assets/images/story-2.jpg` | First Hand Stories: second story |

To upload, go to https://github.com/leilani8675-png/tbi-website/upload/main/assets/images, drag the image in (renamed to match the table), and click **Commit changes**.

## See the site on your computer

Double-click `index.html` to open it in your browser. You need an internet connection, because Tailwind and the fonts load from the web.
After editing a file, save it and refresh the browser.

## Put it online (GitHub Pages)

1. Create a free account at github.com.
2. Click **New repository**, name it `tbi-website`, set it to **Public**, and click **Create**.
3. On the new repository page, click **uploading an existing file**. Drag in everything *inside* the `tbi-website` folder (the `.html` files and the `assets` folder), then click **Commit changes**.
4. Go to **Settings → Pages**. Under "Branch," choose `main` and `/ (root)`, then click **Save**.
5. After about a minute, the page shows your site's link. Share that link.

To update the site, upload the changed files again the same way. It goes live within a minute or two.

**If you change `site.js` or `tailwind-config.js`:** browsers may keep showing the old copy. In every `.html` file, bump the number at the end of `site.js?v=6` and `tailwind-config.js?v=6` (to `v=7`, and so on) so visitors get the new version.

**Avoid Tailwind gradient classes** like `bg-gradient-to-r from-... to-...`. Use `bg-[linear-gradient(90deg,#6a4cc0,#e8657f)]` instead (the existing pages show how). Some browser setups render the class version as transparent.

## Building the site with prompts

Paste the file you want changed into your AI assistant along with a specific request. Prompts that work well:

- "Here is `medical.html`. Fill in the 'Signs & symptoms' section with plain-language symptoms from the CDC, written for a high-school reading level, and add the CDC page to the Sources list."
- "In `experiences.html`, add a fourth story card for a caregiver named Maria, matching the existing cards."
- "Here is `site.js`. Add three more quiz questions about concussion recovery myths."
- "Change the brand colors in `tailwind-config.js` to a deep purple and a warm yellow."
- "Replace the hero image placeholder in `index.html` with `assets/images/hero.jpg` and write good alt text for a photo of [describe it]."
- "Make the Research page cards filterable by topic tag."

Tips:
- Work on **one page or section at a time**.
- Ask the AI to "keep the existing style and only change X," so it doesn't redesign everything.
- Check every fact and link yourself. Every statistic should have a source.
- Look for `TODO` and `[placeholder]` text to find everything that still needs content.

## How the site meets the assignment

| Requirement | Where |
|---|---|
| Original images, video, infographics, memes (at least 3) | Symptom and treatment visuals (Medical), lab-to-clinic infographic (Research), image slots (see "Adding images"), interview video slots (Medical, Research) |
| Narration and character development | Stories on First Hand Stories, PA interview on Medical |
| Gamification | Mini quiz (Home), symptoms quiz and recovery checklist (Medical) |
| Branding | Name, logo, colors, and fonts set in `site.js` and `tailwind-config.js` |
| Public feedback | Padlet story wall (First Hand Stories), symptoms quiz (Medical), survey (Resources) |
| Videos hosted with context | Each video slot sits next to a written introduction explaining what to watch for |

## Later upgrade (optional)

The Tailwind CDN prints a "should not be used in production" warning in the browser console. That's fine for a class project.
If you want to remove it later, ask an AI assistant to "convert this site to use the Tailwind CLI build." No page content needs to change.
