# Sabetna (صابتنا) · financer la récolte avant qu'elle ne pousse

**Zayneb Ben Trad** · Licence Informatique de Gestion, spécialité E-Business · ESSECT 2026

Ce dépôt réunit mon projet de Marketing Digital & IA, **Sabetna** (« notre récolte »), mon portfolio et mon CV.

## Liens en ligne

| | |
|---|---|
| Site du projet + démo interactive | https://sabetna.vercel.app |
| Portfolio | https://zayneb-ben-trad.vercel.app |
| CV (PDF) | https://zayneb-ben-trad.vercel.app/assets/CV_Zayneb_Ben_Trad.pdf |

## Contenu du dépôt

```
sabetna/      site du projet Sabetna (HTML, CSS, JavaScript) avec la démo du dossier de financement
portfolio/    portfolio personnel (à propos, parcours, cas pratique, projets, compétences, contact)
cv/           CV en HTML et en PDF
projet/       dossier en 7 étapes (version complète et version courte de 2 pages), en Markdown et en PDF
```

## L'idée

Avant la récolte, les petits producteurs d'olives doivent payer la taille, l'engrais et la main-d'œuvre sans aucun revenu, et les banques hésitent car le risque est mal connu. Sabetna rassemble l'historique de la parcelle, la météo et les images satellites (NDVI) ; trois agents IA préparent un dossier de préfinancement clair, et **la coopérative et la banque gardent la décision finale**. L'argent sert uniquement à payer les intrants, directement aux fournisseurs.

## La démo en bref

Dans la section **« Démo »** du site Sabetna :

1. Choisir une parcelle, sa surface et la prévision de pluie.
2. Régler les garanties : coopérative, contrat avec une huilerie, assurance sécheresse.
3. Lancer les trois agents :
   - **Agent Risque** : fourchette de récolte et score de risque ;
   - **Agent Décision** : montant (40 % maximum de la valeur basse) et plan de paiement aux fournisseurs ;
   - **Agent Contrôleur** : vérifie les règles de la banque et de l'assurance (RAG) et cite chaque article.
4. Valider ou demander un complément en tant que **coopérative** et **banque**.
5. Suivre la saison de mars à décembre (saison normale ou sécheresse) et voir les alertes.

Les données et les documents de la démo sont fictifs, à but pédagogique.

## Les 7 étapes du projet

1. Problème → idée
2. Fonctionnalités et originalité
3. Approche IA : multi-agents + RAG + LLM
4. Données, connaissances et outils
5. Schéma de fonctionnement
6. Scénario concret sur une saison
7. Contraintes, éthique et checklist

Le détail se trouve dans `projet/Sabetna_7_etapes.pdf` (version complète, avec préparation à l'oral) et `projet/Sabetna_7_etapes_court.pdf` (2 pages).

## Lancer en local

```bash
# Site du projet
cd sabetna
python -m http.server 8000
# puis ouvrir http://localhost:8000

# Portfolio
cd portfolio
python -m http.server 8001
# puis ouvrir http://localhost:8001
```

## Déploiement (Vercel)

```bash
cd sabetna
vercel deploy --prod

cd ../portfolio
vercel deploy --prod
```

## Technologies

HTML, CSS et JavaScript, sans framework ni dépendance. Polices Google Fonts. Hébergement sur Vercel.
