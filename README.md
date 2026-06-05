# Modern Developer Portfolio

A visually stunning, high-performance, dark-themed developer portfolio website built using standard semantic HTML5, modern Vanilla CSS (featuring glassmorphism, responsive CSS grid/flexbox, and custom floating animations), and interactive JavaScript.

## 🚀 Features

- **Glassmorphism Design**: Frosted glass panels (`backdrop-filter`) with glowing border gradients.
- **Dynamic Backgrounds**: Floating and pulsing neon color blobs animating in the background.
- **Typing Animation**: Auto-typing header text changing between developer specialties.
- **Responsive Layout**: Designed mobile-first, looking gorgeous on both smartphones and wide monitors.
- **SEO Ready**: Features structural heading hierarchy, meta descriptions, and unique element IDs.
- **Contact Form Validation**: Interactive frontend form validator with loader animations and a custom success screen.

---

## 🛠️ Getting Started

### Prerequisites

Since this website is built with vanilla technologies (HTML, CSS, and JS), you don't need any complex build systems, servers, or compiler tools. All you need is a web browser.

### Running Locally

1. Clone or download this project.
2. Open the directory in your code editor (e.g., VS Code).
3. Open `index.html` directly in your browser, or run a local server (like the **Live Server** extension in VS Code).

---

## 🎨 How to Customize

- **Change your details**: Open `index.html` and search for the names/descriptions (e.g., "Alex Carter") and change them to your own.
- **Update your skills**: Modify the skills tags inside `<div class="skills-list">` to list your current toolbelt.
- **Add your projects**: Edit the project cards inside `<div class="projects-grid">`. You can replace the text, tech stack tags, and images in the `assets/` directory.
- **Customize colors**: Open `style.css` and modify the values in the `:root` section (such as `--accent-cyan`, `--accent-violet`, or `--bg-dark`).

---

## 🌐 Deploying to GitHub Pages

You can host this website online for free using GitHub Pages:

1. **Initialize Git**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of my portfolio"
   ```
2. **Create a GitHub Repository**:
   - Go to [github.com](https://github.com/) and create a new public repository (e.g., `modern-portfolio`).
   - Do **NOT** add a README, license, or .gitignore (we already have them here).
3. **Link & Push**:
   - Link your local folder to GitHub (replace `YOUR_USERNAME` and `REPO_NAME`):
     ```bash
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
     git push -u origin main
     ```
4. **Activate GitHub Pages**:
   - In your repository settings page, click **Pages** on the left menu.
   - Set the source branch to **`main`** and the folder to `/ (root)`.
   - Click **Save**.
   - Your site will be live at `https://YOUR_USERNAME.github.io/REPO_NAME/` in about 2 minutes!
