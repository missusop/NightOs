import { db } from "./firebase-config.js";

import {
    collection,
    onSnapshot,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const journalEntries = document.getElementById("journalEntries");

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

function formatDate(timestamp) {
    if (!timestamp) return "";
    return timestamp.toDate().toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

const q = query(collection(db, "journal"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {

    if (snapshot.empty) {
        journalEntries.innerHTML = `<div class="empty-state">No entries yet. Check back soon.</div>`;
        return;
    }

    journalEntries.innerHTML = "";

    snapshot.forEach((docSnap) => {

        const data = docSnap.data();
        const safeTitle = escapeHTML(data.title || "Untitled");
        const safeText = escapeHTML(data.text || "");
        const dateStr = formatDate(data.createdAt);

        journalEntries.innerHTML += `
            <div class="journal-card">
                <div class="journal-card-title">${safeTitle}</div>
                <div class="journal-card-date">${dateStr}</div>
                <div class="journal-card-text">${safeText}</div>
            </div>
        `;

    });

});