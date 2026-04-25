import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { carregarServicos, carregarMeusServicos } from "./servicos-list-ui.js";

onAuthStateChanged(auth, async (user) => {

  if (!user) {
    window.location.href = "index.html";
    return;
  }

  document.body.style.display = "block";

  const snap = await getDoc(doc(db, "usuarios", user.uid));
  const data = snap.data();

  document.getElementById("boasVindas").innerText =
    "Bem-vindo: " + data.tipo;

  // carregar telas
  carregarServicos();
  carregarMeusServicos(data.tipo);

});

window.logout = async function () {
  await signOut(auth);
  window.location.href = "index.html";
};