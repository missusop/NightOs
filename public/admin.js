import { db, auth } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const loginWindow = document.getElementById("loginWindow");
const editorWindow = document.getElementById("editorWindow");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginError = document.getElementById("loginError");

loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    loginError.textContent = "";

    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        loginError.textContent = "Login failed. Check your email and password.";
        console.error(error);
    }
});

logoutBtn.addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (user) => {
    if (user) {
        loginWindow.style.display = "none";
        editorWindow.style.display = "block";
    } else {
        loginWindow.style.display = "block";
        editorWindow.style.display = "none";
    }
});

const tabJournalBtn = document.getElementById("tabJournalBtn");
const tabMusicBtn = document.getElementById("tabMusicBtn");
const journalPanel = document.getElementById("journalPanel");
const musicPanel = document.getElementById("musicPanel");

function showJournalTab() {
    journalPanel.style.display = "block";
    musicPanel.style.display = "none";
    tabJournalBtn.classList.add("tab-active");
    tabMusicBtn.classList.remove("tab-active");
}

function showMusicTab() {
    journalPanel.style.display = "none";
    musicPanel.style.display = "block";
    tabMusicBtn.classList.add("tab-active");
    tabJournalBtn.classList.remove("tab-active");
}

tabJournalBtn.addEventListener("click", showJournalTab);
tabMusicBtn.addEventListener("click", showMusicTab);
showJournalTab();

const postEntryBtn = document.getElementById("postEntryBtn");
const entryList = document.getElementById("entryList");

postEntryBtn.addEventListener("click", async () => {
    const title = document.getElementById("entryTitle").value.trim();
    const text = document.getElementById("entryText").value.trim();

    if (text === "") {
        alert("Write something first!");
        return;
    }

    try {
        await addDoc(collection(db, "journal"), {
            title: title,
            text: text,
            createdAt: serverTimestamp()
        });

        document.getElementById("entryTitle").value = "";
        document.getElementById("entryText").value = "";
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});

const journalQuery = query(collection(db, "journal"), orderBy("createdAt", "desc"));

onSnapshot(journalQuery, (snapshot) => {
    if (snapshot.empty) {
        entryList.innerHTML = `<div class="empty-state">No journal entries yet.</div>`;
        return;
    }

    entryList.innerHTML = "";

    snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const dateStr = data.createdAt ? data.createdAt.toDate().toLocaleDateString() : "just now";

        entryList.innerHTML += `
            <div class="admin-card">
                <div class="admin-card-title">${data.title || "Untitled"}</div>
                <div class="admin-card-date">${dateStr}</div>
                <div class="admin-card-text">${data.text}</div>
                <div class="admin-card-footer">
                    <span></span>
                    <button data-id="${docSnap.id}" data-col="journal" class="pixel-btn danger small deleteBtn">
                        Delete
                    </button>
                </div>
            </div>
        `;
    });

    attachDeleteHandlers();
});

const postMusicBtn = document.getElementById("postMusicBtn");
const musicAdminList = document.getElementById("musicAdminList");

postMusicBtn.addEventListener("click", async () => {
    const artist = document.getElementById("trackArtist").value.trim();
    const track = document.getElementById("trackName").value.trim();

    if (artist === "" || track === "") {
        alert("Fill in both artist and song title!");
        return;
    }

    try {
        await addDoc(collection(db, "music"), {
            artist: artist,
            track: track,
            createdAt: serverTimestamp()
        });

        document.getElementById("trackArtist").value = "";
        document.getElementById("trackName").value = "";
    } catch (error) {
        console.error(error);
        alert(error.message);
    }
});

const musicQuery = query(collection(db, "music"), orderBy("createdAt", "desc"));

onSnapshot(musicQuery, (snapshot) => {
    if (snapshot.empty) {
        musicAdminList.innerHTML = `<div class="empty-state">No songs added yet.</div>`;
        return;
    }

    musicAdminList.innerHTML = "";

    snapshot.forEach((docSnap) => {
        const data = docSnap.data();

        musicAdminList.innerHTML += `
            <div class="music-card">
                <span class="music-card-name">${data.artist} - ${data.track}</span>
                <button data-id="${docSnap.id}" data-col="music" class="pixel-btn danger small deleteBtn">
                    Delete
                </button>
            </div>
        `;
    });

    attachDeleteHandlers();
});

function attachDeleteHandlers() {
    document.querySelectorAll(".deleteBtn").forEach((btn) => {
        btn.addEventListener("click", async (e) => {
            const id = e.target.getAttribute("data-id");
            const col = e.target.getAttribute("data-col");
            if (confirm("Delete this entry?")) {
                await deleteDoc(doc(db, col, id));
            }
        });
    });
}