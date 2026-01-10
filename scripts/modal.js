let pendingDelete = { type: null, index: null, button: null};
const modalEl = document.getElementById("exampleModal");
const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);


// modal elements
const deleteButton = document.getElementById("modalDelete");
const deleteMessage = document.getElementById("delete-message");


// confirm button handler (runs for ALL deletes)
deleteButton.addEventListener("click", () => {
    if (pendingDelete.type === "bookmark") {
        deleteBookmark(pendingDelete.index);
    } else if (pendingDelete.type === "streak") {
        removeTile(pendingDelete.index);
    } else if (pendingDelete.type === "theme") {
        deleteThemeSettings();
    }
    pendingDelete = { type: null, index: null }; // reset after delete
});