/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Hébergement LWS mutualisé (Apache/PHP) : pas de runtime Node.
  // Le site est exporté en HTML/CSS/JS statique dans `out/`.
  output: "export",
  images: {
    // L'optimiseur d'images de Next requiert un serveur Node : désactivé.
    unoptimized: true,
  },
  // URLs propres sans slash final (/contact), cohérentes avec les canonicals.
  // Le fichier .htaccess fait la correspondance /contact -> /contact.html
  trailingSlash: false,
};
export default nextConfig;
