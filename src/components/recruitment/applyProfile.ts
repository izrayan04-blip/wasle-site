// Sélectionne un profil dans le formulaire de candidature et y fait défiler.
// Appelé côté client uniquement.
export function applyProfile(id: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.set("profil", id);
  window.history.replaceState(null, "", url.toString());
  window.dispatchEvent(new CustomEvent("wasle:profile", { detail: id }));
  document.getElementById("candidature")?.scrollIntoView({ behavior: "smooth" });
}
