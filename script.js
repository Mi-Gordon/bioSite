// Automatically update copywrite year

// Variable for current year
const currentYear = new Date().getFullYear();

// Use Id on HTML pages to find copyright year, then change it to variable
document.getElementById('copyright-year').textContent = currentYear;