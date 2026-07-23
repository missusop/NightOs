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

sendBtn.addEventListener("click", async () => {

    const message = messageInput.value.trim();

    if (message === "") {
        alert("Write something first!");
        return;
    }

    try {

        await addDoc(collection(db, "thoughts"), {

            message: message,
            createdAt: serverTimestamp()

        });

        messageInput.value = "";

    } catch (error) {

        console.error(error);
        alert(error.message);

    }

});

const q = query(
    collection(db, "thoughts"),
    orderBy("createdAt", "desc")
);

onSnapshot(q, (snapshot) => {

    thoughtList.innerHTML = "";

    snapshot.forEach((doc) => {

        const data = doc.data();

        thoughtList.innerHTML += `

            <div class="thought-card">

                ⭐ ${data.message}

            </div>

        `;

    });

});