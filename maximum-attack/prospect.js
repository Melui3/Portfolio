const prospectPreview = {
  overview() {
    return `<ol class="prospect-flow" aria-label="Parcours de prospection"><li>Découverte</li><li>Qualification</li><li>Contact</li><li>Suivi</li></ol>`;
  },
  engineering() {
    return `<figure class="prospect-architecture"><figcaption>Schéma illustratif de l’application privée</figcaption><ol class="prospect-flow"><li>Interface React</li><li>API Django / DRF</li><li>Base locale et worker</li></ol><p>Services d’envoi associés au worker · SMTP et Brevo</p></figure>`;
  },
};
