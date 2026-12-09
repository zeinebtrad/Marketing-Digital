# Sabetna (صابتنا) · financer la récolte avant qu'elle ne pousse

Zayneb Ben Trad · Marketing Digital & IA · ESSECT 2026 · sabetna.vercel.app

| Étape | Essentiel |
|---|---|
| **1. Problème → idée** | Avant la récolte, le producteur d'olives paie taille, engrais, traitements et main-d'œuvre sans revenu. La banque hésite (peu de garanties, pluie, **alternance** des oliviers) ; le producteur vend parfois « sur pied » à bas prix. **Cibles :** coopératives (producteurs), acheteurs (huileries, hôtels), banques. **Idée :** rendre le risque lisible pour la banque et l'argent utile pour le producteur. **Nom :** Sabetna (صابتنا) = « notre récolte ». |
| **2. Fonctionnalités** | ① **Évaluer le risque** avant la récolte (historique + météo + satellite NDVI). ② **Financer en sécurité** : lots groupés, **paiement direct des intrants** aux fournisseurs, **assurance climatique** qui couvre la banque, **contrat avec une huilerie**. ③ **Suivre et alerter** pendant la saison. **Existant (à vérifier) :** crédits saisonniers (BNA), micro-crédits (BTS), assurance agricole (CTAMA), modèles étrangers (Apollo Agriculture, ACRE Africa). **Différence :** pas d'espèces, risque partagé, IA qui cite ses règles, validation humaine. |
| **3. Approche IA** | **Multi-agents + RAG + LLM** (ex. Gemini). **Agent Risque** : fourchette de récolte et score expliqué. **Agent Décision** : montant ≤ 40 % de la valeur basse + plan de paiement. **Agent Contrôleur** : vérifie les règles de la banque et de l'assurance retrouvées par RAG et **cite** chaque article. Les calculs restent des règles simples ; aucune décision automatique. |
| **4. Données & outils** | Fiche parcelle (producteur + coopérative), règles de crédit et contrat d'assurance (RAG), météo (API, ex. Open-Meteo), NDVI (Sentinel-2, Copernicus), contrats huilerie et fournisseurs. Outils : LLM, base vectorielle, application web, **SMS**, tableau de bord banque. |
| **5. Schéma** | Fiche parcelle → données (historique, météo, NDVI) → Agent Risque → Agent Décision → Agent Contrôleur (citations) → **validation coopérative + banque** → paiement des fournisseurs → suivi mensuel et alertes → récolte vendue à l'huilerie → remboursement à la source. |
| **6. Scénario** | Février : fiche parcelle avec la coopérative. Mars : **40 %** de préfinancement proposé, assurance sécheresse et contrat huilerie ajoutés. Avril : **la banque valide**, l'engrais est payé au fournisseur. Juillet : stress hydrique détecté, SMS de conseil ; l'assurance couvre la banque si la sécheresse se confirme. Novembre : récolte vendue à l'huilerie, crédit remboursé. |
| **7. Contraintes & éthique** | **Contraintes :** coût de l'analyse → **regroupement par zone** ; données incomplètes ; partenaires à convaincre ; producteurs peu connectés (SMS, coopérative). **Éthique :** estimation fausse → **aide à la décision**, validation humaine, fourchette basse, **traçabilité** ; données personnelles protégées ; explications en darija ; possibilité de contester. |
| **Marketing** | « Votre récolte finance votre saison. » Coopératives sur le terrain, groupes Facebook et WhatsApp, vidéos en darija ; LinkedIn pour les banques ; contrats anticipés pour les huileries. Indicateurs : dossiers, taux de validation, montant financé, taux de remboursement. |

## Résumé pour l'oral (5 lignes)

1. Avant la récolte, les petits producteurs d'olives manquent d'argent, et les banques hésitent car le risque est mal connu.
2. Sabetna rassemble l'historique de la parcelle, la météo et les images satellites pour rendre ce risque lisible.
3. Trois agents IA estiment la récolte, proposent un préfinancement et vérifient les règles de la banque et de l'assurance grâce au RAG.
4. L'argent paie directement les fournisseurs, l'assurance couvre la sécheresse et la récolte est vendue à une huilerie sous contrat.
5. L'IA prépare le dossier, mais la coopérative et la banque gardent la décision finale.
