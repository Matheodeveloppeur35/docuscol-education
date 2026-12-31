const formulaire = document.querySelector("#auth");
const champs = formulaire.querySelector("fieldset");
const statut = document.querySelector("#statut");
const autrePage = document.querySelector("#autre-page");
const deconnexion = document.querySelector("#deconnexion");
const inscription = formulaire.dataset.mode === "inscription";

async function demarrer() {
  const { supabase } = await import("./supabase.js");

  supabase.auth.onAuthStateChange((evenement, session) => {
    const connecte = Boolean(session);
    formulaire.hidden = connecte;
    autrePage.hidden = connecte;
    deconnexion.hidden = !connecte;

    if (connecte) {
      statut.textContent = `Connecté avec ${session.user.email}.`;
    } else if (evenement === "SIGNED_OUT") {
      statut.textContent = "Tu es déconnecté.";
    } else if (evenement === "INITIAL_SESSION") {
      statut.textContent = inscription
        ? "Utilise un mot de passe d’au moins 12 caractères."
        : "Connecte-toi avec ton adresse e-mail confirmée.";
    }
  });

  formulaire.addEventListener("submit", async (event) => {
    event.preventDefault();

    const saisie = new FormData(formulaire);
    const email = String(saisie.get("email")).trim();
    const password = String(saisie.get("password"));
    champs.disabled = true;
    statut.textContent = "Demande en cours…";

    try {
      const { data, error } = inscription
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: new URL("./connexion.html", location.href).href
            }
          })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        statut.textContent = inscription
          ? "Inscription impossible pour le moment. Vérifie l’adresse et réessaie."
          : "Connexion impossible. Vérifie tes identifiants et la confirmation de ton adresse.";
        return;
      }

      formulaire.reset();
      if (inscription && !data.session) {
        statut.textContent = "Si un e-mail de confirmation t’est envoyé, ouvre-le pour activer ton compte.";
      }
    } catch {
      statut.textContent = "Le service est momentanément inaccessible.";
    } finally {
      champs.disabled = false;
    }
  });

  deconnexion.addEventListener("click", async () => {
    deconnexion.disabled = true;
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      statut.textContent = "La déconnexion a échoué. Réessaie.";
    } finally {
      deconnexion.disabled = false;
    }
  });

  champs.disabled = false;
}

demarrer().catch(() => {
  statut.textContent = "Impossible de charger la connexion. Vérifie la configuration Supabase.";
});
