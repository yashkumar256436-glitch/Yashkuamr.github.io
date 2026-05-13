const openNoteBtn = document.getElementById('openNoteBtn');
const modal = document.getElementById('modalOverlay');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const closeNoteBtn = document.getElementById('closeNoteBtn');
const noteInput = document.getElementById('noteInput');
const notesGrid = document.getElementById('notesGrid');

// Modal kholne ke liye
openNoteBtn.onclick = () => {
    modal.style.display = 'flex';
    noteInput.focus();
};

// Modal band karne ke liye
closeNoteBtn.onclick = () => {
    modal.style.display = 'none';
    noteInput.value = '';
};

// Note save aur display karne ka logic
saveNoteBtn.onclick = () => {
    const noteText = noteInput.value.trim();

    if (noteText !== "") {
        // Naya note element banana
        const noteCard = document.createElement('div');
        noteCard.classList.add('note-card');

        noteCard.innerHTML = `
            <i class="fa-solid fa-trash delete-btn"></i>
            <p>${noteText}</p>
            <small style="color: #64748b;">${new Date().toLocaleTimeString()}</small>
        `;

        // Delete button ko kaam pe lagana
        noteCard.querySelector('.delete-btn').onclick = function() {
            noteCard.style.transform = "scale(0)";
            setTimeout(() => noteCard.remove(), 300);
        };

        // Sabse pehli jagah (Top) par add karna
        notesGrid.prepend(noteCard);

        // Modal band karna
        modal.style.display = 'none';
        noteInput.value = '';
    } else {
        alert("Pehle kuch likhiye!");
    }
};
