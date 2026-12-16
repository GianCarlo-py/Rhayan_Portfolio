# Personal Portfolio Website

A simple one-page portfolio built with HTML, CSS and JavaScript.
Sections: **Home, About, Projects & Certificates, Contact**.

## Folder structure

```
index.html              <- all the content (edit this first)
assets/
  css/style.css         <- colors and layout (colors are at the top)
  js/script.js          <- menu, animations, contact form
  img/                  <- your photos, screenshots, certificates
  resume.pdf            <- your resume (add this yourself)
robots.txt              <- tells search engines they can visit the site
```

## Step 1: Fill in the template

1. Open `index.html` and press `Ctrl + F`, then search for `TODO`.
2. Replace every placeholder with your own information.
3. Put your images inside `assets/img/` using the same file names:
   `profile.jpg`, `project1.png`, `project2.png`, `project3.png`,
   `cert1.png`, `cert2.png`, `cert3.png`.
4. To add another project or certificate, copy one whole `<article>` block and paste it below.
5. Keep the `alt="..."` text on every image. It helps accessibility and SEO.

## Step 2: Set up the contact form (optional but recommended)

Follow the steps in the comments inside `assets/js/script.js` (EmailJS is free).

## Step 3: Deploy (put it online)

### Option A: GitHub Pages (free)
1. Create a GitHub account and make a new repository named `your-username.github.io`.
2. Upload all the files (`index.html`, `assets`, etc.).
3. Go to **Settings -> Pages**, choose the `main` branch, and click **Save**.
4. After a minute, your site is live at `https://your-username.github.io`.

### Option B: Netlify (free)
1. Go to https://app.netlify.com/drop.
2. Drag and drop your whole portfolio folder.
3. Netlify gives you a link. You can change the name under **Site settings**.

After deploying, update the `og:url` link in the `<head>` of `index.html`.

## Step 4: Test before submitting

- [ ] Every link works (nav, projects, certificates, socials)
- [ ] Looks good on phone, tablet and laptop (press `F12`, then the device icon)
- [ ] Opens correctly in Chrome, Edge, Firefox and Safari
- [ ] No spelling or grammar mistakes
- [ ] Every image has alt text

## Update and maintenance plan

| When | What I will do |
|------|----------------|
| After finishing a new project | Add a project card with a screenshot, description and links |
| After earning a certificate | Add a certificate card |
| Every month | Check that all links still work and update my skills list |
| Every semester | Refresh the About section, resume and education details |
| Ongoing improvements | Add a dark/light mode toggle, learn and add a JavaScript framework, improve loading speed |

Tip: save every change with Git (`git add .`, `git commit -m "Add new project"`, `git push`)
so the live site updates automatically and you keep a history of your work.
