import { db } from "./firebase-config.js";

import {
    collection,
    onSnapshot,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const musicList = document.getElementById("musicList");

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

const q = query(collection(db, "music"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {

    if (snapshot.empty) {
        musicList.innerHTML = `<div class="empty-state">Nothing on rotation right now.</div>`;
        return;
    }

    musicList.innerHTML = "";

    snapshot.forEach((docSnap) => {

        const data = docSnap.data();
        const safeArtist = escapeHTML(data.artist || "");
        const safeTrack = escapeHTML(data.track || "");

        musicList.innerHTML += `
            <div class="music-track-card">
                <span class="music-note">♪</span>
                <span class="music-track-name">${safeArtist} — ${safeTrack}</span>
            </div>
        `;

    });

});