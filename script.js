// Show message for unavailable sections
function showMessage(section) {
  alert(section + " section will open soon!");
}

// Page navigation
function goToPage(pageName) {
  window.location.href = pageName + ".html";
}

// Go Back Logic (based on current page)
function goBack() {
  const currentPage = window.location.pathname;

  if (currentPage.includes("first-year")) {
    // From first-year PDFs -> back to first-year page
    window.location.href = "first-year.html";
  } 
  else if (currentPage.includes("syllabus")) {
    // From syllabus PDFs -> back to syllabus page
    window.location.href = "syllabus.html";
  } 
  else {
    // Default back behavior
    window.history.back();
  }
}
