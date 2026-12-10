
// Display current year in footer
const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()} Manasa Munaga. All Rights Reserved.</p>
`;
