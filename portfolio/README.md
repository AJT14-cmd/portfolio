# Personal Portfolio Website Template

A minimal, clean template for CS students to create their personal portfolio website on GitHub Pages.

## Features

- 🎨 Clean and minimal design
- 📱 Fully responsive (mobile-friendly)
- ⚡ Fast and lightweight
- 🚀 Easy to customize
- 📄 Resume download section
- 🔗 Social links section

## Setup Instructions

### 1. Fork or Clone This Repository

If you're using this as a template:
- Fork this repository to your GitHub account
- Or clone it locally and push to your own repository

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings**
3. Scroll down to **Pages** section
4. Under **Source**, select **Deploy from a branch**
5. Choose **main** branch and **/ (root)** folder
6. Click **Save**
7. Your site will be available at `https://yourusername.github.io/repository-name/`

### 3. Customize Your Portfolio

#### Update `index.html`:

1. **Replace "Your Name"** with your actual name (appears in multiple places)
2. **Update the About section** with your own information
3. **Add your projects** in the Projects section
4. **Update resume link** - replace `jakes-resume.pdf` with your resume filename
5. **Update contact links**:
   - Replace email address
   - Update GitHub and LinkedIn URLs

#### Update `styles.css` (Optional):

- Change color scheme by modifying CSS variables in `:root`:
  ```css
  --primary-color: #2563eb;  /* Main brand color */
  --secondary-color: #1e40af; /* Hover/secondary color */
  ```

#### Add Your Resume:

- Place your resume PDF in the portfolio folder
- Update the filename in `index.html` if different from `jakes-resume.pdf`

### 4. Commit and Push

```bash
git add .
git commit -m "Customize portfolio"
git push
```

Your changes will be live on GitHub Pages within a few minutes!

## File Structure

```
portfolio/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # JavaScript for interactivity
├── README.md       # This file
└── your-resume.pdf # Your resume (add this)
```

## Customization Ideas

- Add more sections (Skills, Education, Experience)
- Add project images or screenshots
- Integrate a contact form
- Add animations or transitions
- Change fonts and typography
- Add a dark mode toggle
- Integrate with a blog or CMS

## Tips

- Keep your projects section updated with your latest work
- Use high-quality images if you add project screenshots
- Test your site on mobile devices
- Keep the design clean and professional
- Update your resume regularly

## License

Feel free to use this template for your personal portfolio!

## Support

If you have questions or need help customizing, feel free to:
- Check GitHub Pages documentation
- Look at other portfolio examples
- Ask for help in CS communities

---

**Happy coding! 🚀**

