# Personal Developer Portfolio

A responsive personal portfolio website built with **HTML5**, **CSS3**, **Vanilla JavaScript**, **Bootstrap 5**, **Bootstrap Icons**, and **Google Fonts (Poppins & Plus Jakarta Sans)**.

## Project Folder Structure

```text
my_personal_portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   ├── profile-placeholder.jpg
│   ├── project-feedback.jpg
│   ├── project-hospital.jpg
│   └── project-personal.jpg
│
├── assets/
│   └── cv/
│       └── README.txt
│
└── README.md
```

## Implemented Features

- **Sticky Responsive Navigation**: Smooth scrolling, active section highlighting, and automatic mobile menu closing after link selection.
- **Hero & About Sections**: Editable personal profile, academic background (Samara University — Information Technology), and CV download detection (`assets/cv/cv.pdf`).
- **Categorized Technical Skills**: Easy-to-edit skills across Frontend, Backend & Databases, and Version Control without fabricated percentages.
- **Education Card**: Official institution and field of study with editable academic background, coursework, and study period fields.
- **Interactive Project Filtering**: Filter projects by technology (`All`, `HTML/CSS/JS`, `PHP`, `MySQL`, `Python`) with zero page reloads plus a project details modal.
- **Certificates & Achievements**: Editable placeholder cards ready for verified certificates, workshops, and awards.
- **Validated Contact Form**: Frontend required-field and email validation with explicit feedback explaining that backend email delivery requires connecting `contact.php` or an email service.
- **Footer & Back-to-Top**: Automatically updated copyright year, quick links, and floating/footer back-to-top controls.

## Setup & Customization Guide

1. **Open in Visual Studio Code**: Launch VS Code and select **File > Open Folder...**, then choose the portfolio folder.
2. **Install Live Server**: Open the Extensions panel (`Ctrl+Shift+X`), search for **Live Server** (by Ritwick Dey), and click **Install**.
3. **Run Locally**: Right-click `index.html` and choose **Open with Live Server**.
4. **Replace Profile Image**: Save your own portrait photo as `images/profile-placeholder.jpg` (recommended square `1:1` ratio).
5. **Update Personal Information**: Open `index.html` and search for `[YOUR FULL NAME]`, `[EDITABLE`, and `[Placeholder]` comments to fill in your biography, coursework, email, and social URLs.
6. **Add Project Images & Links**: Replace images in `images/` and update `data-project-url` and `href` attributes on each project card in `index.html`.
7. **Add Your CV**: Place your PDF resume at `assets/cv/cv.pdf` to activate direct CV downloads.
8. **Update Skills & Achievements**: Edit skill level notes and verified certificates/workshops in `index.html`.
9. **Upload to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/your-username/your-portfolio-repo.git
   git push -u origin main
   ```
