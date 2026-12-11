// Mike Gordon
// CSD-340 Module 10.2
// bioSite Assignment
// 12/11/2026

// Automatically update copywrite year

// Variable for current year
const currentYear = new Date().getFullYear();

// Use Id on HTML pages to find copyright year, then change it to variable
document.getElementById('copyright-year').textContent = currentYear;