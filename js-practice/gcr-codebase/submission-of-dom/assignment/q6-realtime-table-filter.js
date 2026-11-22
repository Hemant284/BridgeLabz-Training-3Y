(() => {
  const searchInput = document.querySelector("#student-search");
  const studentRows = Array.from(document.querySelectorAll("#student-rows tr"));
  const noResultsMessage = document.querySelector("#no-student-results");

  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase();
    let visibleRows = 0;

    studentRows.forEach((row) => {
      const rowText = row.textContent.toLocaleLowerCase();
      const matches = rowText.includes(searchTerm);
      row.hidden = !matches;
      if (matches) visibleRows += 1;
    });

    noResultsMessage.hidden = visibleRows !== 0;
  });
})();
