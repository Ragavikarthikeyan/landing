const form = document.querySelector("#sections-form");
const preview = document.querySelector("#preview");
const exportBtn = document.querySelector("#export-btn");

// Section templates
const sections = {
    hero: `
        <div class="section hero">
            <h1>Welcome to Our Landing Page</h1>
            <p>We build amazing web experiences</p>
            <button class="btn">Get Started</button>
        </div>
    `,
    services: `
        <div class="section services">
            <div class="service-card">
                <img src="service1.jpg" alt="Service 1">
                <h3>Web Design</h3>
                <p>Creative and responsive web designs</p>
            </div>
            <div class="service-card">
                <img src="service2.jpg" alt="Service 2">
                <h3>Development</h3>
                <p>Modern frontend and backend development</p>
            </div>
            <div class="service-card">
                <img src="service3.jpg" alt="Service 3">
                <h3>SEO Optimization</h3>
                <p>Boost your site ranking on search engines</p>
            </div>
        </div>
    `,
    footer: `
        <div class="section footer">
            <p>&copy; 2025 Landing Page Generator</p>
            <p>Follow us: Twitter | Facebook | Instagram</p>
        </div>
    `
};

// Render selected sections in preview
form.addEventListener("change", () => {
    preview.innerHTML = "";
    const selectedSections = Array.from(form.querySelectorAll("input[type=checkbox]:checked")).map(c => c.value);
    selectedSections.forEach(section => {
        preview.innerHTML += sections[section];
    });
});

// Export HTML
exportBtn.addEventListener("click", () => {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Generated Landing Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    ${preview.innerHTML}
</body>
</html>
    `;
    const blob = new Blob([htmlContent], {type: "text/html"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "landing-page.html";
    link.click();
});
