import { db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");
const thoughtList = document.getElementById("thoughtList");
const charCount = document.getElementById("charCount");

const MAX_LEN = 500;

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[ch]));
}

messageInput.addEventListener("input", () => {
    const len = messageInput.value.length;
    charCount.textContent = `${len} / ${MAX_LEN}`;
    sendBtn.disabled = messageInput.value.trim().length === 0;
});

sendBtn.addEventListener("click", async () => {
    const message = messageInput.value.trim();

    if (message === "") {
        return;
    }

    sendBtn.disabled = true;

    try {
        await addDoc(collection(db, "thoughts"), {
            message: message,
            createdAt: serverTimestamp()
        });

        messageInput.value = "";
        charCount.textContent = `0 / ${MAX_LEN}`;
    } catch (error) {
        console.error(error);
        alert(error.message);
        sendBtn.disabled = false;
    }
});

function timeAgo(timestamp) {
    if (!timestamp) return "just now";

    const seconds = Math.floor((Date.now() - timestamp.toDate().getTime()) / 1000);

    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

const q = query(
    collection(db, "thoughts"),
    orderBy("createdAt", "desc")
);

onSnapshot(q, (snapshot) => {
    if (snapshot.empty) {
        thoughtList.innerHTML = `<div class="empty-state">No thoughts yet. Be the first.</div>`;
        return;
    }

    thoughtList.innerHTML = "";

    snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const safeMessage = escapeHTML(data.message || "");

        thoughtList.innerHTML += `
            <div class="thought-card">
                <div class="thought-card-text">⭐ ${safeMessage}</div>
                <div class="thought-card-time">${timeAgo(data.createdAt)}</div>
            </div>
        `;
    });
});