# Sabetna (صابتنا) · financer la récolte avant qu'elle ne pousse

Zayneb Ben Trad · Marketing Digital & IA · ESSECT 2026 · sabetna.vercel.app

> **En une phrase :** Sabetna (« notre récolte ») aide les petits producteurs d'olives à obtenir un préfinancement avant la récolte. Trois agents IA évaluent le risque, montent le dossier et contrôlent les garanties ; la coopérative et la banque gardent la décision finale.

## Étape 1 : du problème à l'idée

**Le problème.** Le producteur d'olives dépense pendant des mois avant de vendre : taille, engrais, traitements, irrigation d'appoint, main-d'œuvre de récolte. À ce moment-là, il n'a souvent pas de trésorerie.

- **La banque hésite** : peu de garanties, une récolte qui dépend de la pluie et de l'**alternance** des oliviers (une bonne année est souvent suivie d'une année plus faible). Sans information fiable, elle refuse ou demande trop de garanties.
- **Le producteur vend trop tôt** : pour tenir, il vend parfois sa récolte « sur pied » à un intermédiaire, avant la cueillette, à un prix qui lui est défavorable.
- **L'argent peut être mal utilisé** : un crédit versé en espèces peut servir à autre chose que la saison, ce qui augmente le risque pour tout le monde.

**Les cibles.**

| Public | Ce qu'il cherche |
|---|---|
| Petits producteurs (via les **coopératives**) | Financer la saison sans vendre la récolte à bas prix |
| **Acheteurs** : huileries, hôtels | Sécuriser leur approvisionnement en olives ou en huile |
| **Banques** (et assureurs) | Un risque agricole lisible, des fonds bien utilisés, un remboursement plus sûr |

**L'idée.** Rendre le risque **lisible** pour la banque et l'argent **utile** pour le producteur : on rassemble l'historique de la parcelle, la météo et les images satellites ; des agents IA en tirent un dossier clair, et le financement sert uniquement à payer les intrants, **directement aux fournisseurs**.

**Le nom.** *Sabetna* (صابتنا) veut dire « notre récolte » en tunisien : un nom simple, local, que les producteurs reconnaissent tout de suite.

## Étape 2 : fonctionnalités et originalité

### Trois fonctionnalités clés

1. **Évaluer le risque avant la récolte.** À partir de l'historique de la parcelle, des prévisions météo et de l'indice de végétation satellite (NDVI), Sabetna estime une **fourchette** de récolte et un niveau de risque, avec ses raisons.
2. **Financer en sécurité.** Lots groupés par coopérative, **paiement direct des intrants** au fournisseur (pas d'espèces), **assurance climatique** qui couvre la banque, **contrat d'achat** avec une huilerie comme garantie de vente.
3. **Suivre et alerter.** Suivi mensuel de la parcelle pendant la saison ; alerte en cas de stress hydrique, conseil au producteur par SMS et déclenchement de l'assurance si la sécheresse se confirme.

### Solutions existantes et différence

| Ce qui existe | Limite pour notre problème |
|---|---|
| Crédits agricoles saisonniers des banques (par exemple la BNA) | Dossiers lourds, garanties difficiles pour un petit producteur *(conditions exactes à vérifier)* |
| Micro-crédits agricoles (par exemple la BTS) | Montants limités, peu de lien avec la vente de la récolte *(à vérifier)* |
| Assurance agricole mutualiste (par exemple la CTAMA) | Rarement liée au crédit et au suivi de la parcelle *(offres à vérifier)* |
| À l'étranger : crédit aux agriculteurs avec données satellites (Apollo Agriculture, Kenya), assurance indicielle (ACRE Africa) | Modèles intéressants mais non adaptés à l'olivier tunisien *(à vérifier)* |
| Vente « sur pied » à un intermédiaire | Trésorerie immédiate mais prix défavorable au producteur |

**Ce qui rend Sabetna original :**

- **Pas d'argent liquide** : le crédit paie l'engrais ou la taille, il ne peut pas être détourné.
- **Le risque est partagé** entre la coopérative, l'huilerie, l'assureur et la banque, au lieu d'être porté par le seul producteur.
- **L'IA explique, l'humain décide** : chaque proposition cite la règle appliquée et rien n'est accordé sans validation humaine.

## Étape 3 : choisir et justifier l'approche IA

**Choix : un système multi-agents + RAG, avec un LLM (par exemple Gemini) pour les explications.**

| Agent | Rôle | Entrées | Sortie |
|---|---|---|---|
| **Agent Risque** | Estimer la récolte et le risque | Historique, météo, NDVI | Fourchette de récolte (t/ha) + score de risque expliqué |
| **Agent Décision** | Proposer le financement | Estimation basse, coûts des intrants, prix du contrat | Montant + plan de paiement aux fournisseurs |
| **Agent Contrôleur** | Vérifier les règles | Dossier + documents de la banque et de l'assureur (RAG) | Conforme / complément requis, avec **citations** |

### Pourquoi cette approche

- **Plusieurs agents** car les tâches sont différentes (estimer, calculer, contrôler) : chaque agent est plus simple à tester et à expliquer.
- **RAG** car les règles de crédit et le contrat d'assurance changent et sont longs : l'IA répond **à partir des documents**, et cite l'article, au lieu d'inventer une règle.
- **LLM** pour rédiger des explications claires en français ou en darija, pour le producteur comme pour le banquier.
- **Ce qui ne doit pas être « deviné » par l'IA** : les calculs (plafond de 40 %, coûts) restent des règles simples et vérifiables.
- **Pas de décision automatique** : la coopérative et la banque valident. L'IA prépare, elle n'accorde pas.

## Étape 4 : données, connaissances et outils

| Donnée | Source | Utilisée par |
|---|---|---|
| Fiche parcelle : surface, variété, irrigation, récoltes passées | Producteur, saisie avec la coopérative | Agent Risque |
| Règles de crédit et contrat d'assurance | Documents de la banque et de l'assureur, indexés (RAG) | Agent Contrôleur |
| Météo : pluie prévue et observée | API météo (par exemple Open-Meteo) | Agent Risque, suivi |
| Images satellites : indice NDVI | Sentinel-2, programme Copernicus (données ouvertes) | Agent Risque, suivi |
| Contrats : huilerie, fournisseurs d'intrants | Partenaires de la plateforme | Agent Décision |

### Connaissances nécessaires

- Cycle de l'olivier (floraison, grossissement du fruit, récolte) et phénomène d'alternance.
- Coûts moyens des intrants par hectare, par zone (fournis par les coopératives).
- Règles de crédit saisonnier et clauses d'assurance (documents partenaires).

### Outils

LLM (par exemple Gemini), base vectorielle pour le RAG, API météo, données Sentinel-2, application web pour la coopérative, **SMS** pour le producteur, tableau de bord pour la banque.

## Étape 5 : schéma de fonctionnement

```
Producteur + coopérative : fiche parcelle
        ↓
Données : historique · météo · NDVI satellite
        ↓
Agent Risque : fourchette de récolte + score de risque
        ↓
Agent Décision : montant (≤ 40 % de la valeur basse) + plan de paiement
        ↓
Agent Contrôleur : règles banque et assurance (RAG) → citations
        ↓
Validation humaine : coopérative puis banque
   (valider  ou  demander un complément)
        ↓
Paiement direct des fournisseurs d'intrants
        ↓
Suivi mensuel : NDVI + pluie → alertes SMS, assurance si sécheresse
        ↓
Récolte vendue à l'huilerie → remboursement à la source
```

## Étape 6 : scénario concret d'utilisation

- **Février** : un petit producteur, membre d'une coopérative, a besoin d'argent pour la taille et l'engrais. Avec l'aide de la coopérative, il crée sa fiche parcelle.
- **Mars** : les agents estiment sa récolte et proposent un **préfinancement de 40 %** de la valeur estimée basse, versé **directement aux fournisseurs**. Une **assurance sécheresse** et un **contrat avec une huilerie** sont ajoutés au dossier.
- **Avril** : la coopérative puis la banque relisent le dossier et les citations des règles ; **la banque valide**. Le fournisseur d'engrais est payé, le producteur n'avance rien.
- **Juillet** : le satellite montre un stress hydrique. Sabetna prévient le producteur par SMS et conseille une irrigation d'appoint. Si l'indice reste sous le seuil prévu au contrat, **l'assurance couvre la banque**.
- **Novembre** : la récolte est vendue à l'huilerie au prix du contrat, le crédit est remboursé à la source et l'historique de la parcelle s'enrichit pour la saison suivante.

> Dans la démo du site, on peut rejouer ce scénario : choisir une parcelle, régler les garanties, lancer les trois agents, puis valider ou refuser en tant que coopérative et banque. Les données sont fictives.

## Étape 7 : contraintes et responsabilité

### Contraintes techniques et économiques

- **Coût de l'analyse** : analyser chaque petite parcelle une par une coûte cher → **regroupement par zone** et par coopérative.
- **Qualité des données** : historiques parfois incomplets → estimation prudente (fourchette basse) et saisie accompagnée.
- **Partenariats nécessaires** : banque, assureur, huileries et coopératives doivent s'engager dès le départ (projet pilote dans une zone).
- **Connexion et équipement** : beaucoup de producteurs n'ont pas de smartphone → SMS et accompagnement par la coopérative.

### Enjeux éthiques

- **Estimation fausse** : une erreur peut endetter un producteur → l'IA reste une **aide à la décision**, validation humaine obligatoire, **traçabilité** de chaque dossier (données, règles citées, décideurs).
- **Données personnelles** : la parcelle et les dettes sont sensibles → consentement explicite, accès limité, aucune revente.
- **Équité** : ne pas exclure les producteurs les plus fragiles → règles expliquées, possibilité de contester, explications en darija.
- **Transparence** : chaque proposition indique la règle appliquée et la source.

## Stratégie marketing digital

| Public | Message | Canaux |
|---|---|---|
| Producteurs et coopératives | « Votre récolte finance votre saison. » | Journées de terrain avec les coopératives, groupes Facebook et WhatsApp d'agriculteurs, vidéos courtes en darija |
| Banques et assureurs | « Un risque agricole enfin lisible. » | LinkedIn, études de cas, démonstration du tableau de bord et des citations RAG |
| Huileries et hôtels | « Une huile sécurisée dès le printemps. » | Contrats d'achat anticipé, communication sur l'origine et la traçabilité |

**Indicateurs suivis :** dossiers déposés, taux de validation, montant financé, taux de remboursement, nombre de coopératives partenaires.

## Checklist finale

- [x] Problème réel, cibles identifiées et nom expliqué
- [x] Trois fonctionnalités + solutions existantes + originalité
- [x] Approche IA justifiée : 3 agents + RAG + LLM
- [x] Données, connaissances et outils précisés
- [x] Schéma de fonctionnement
- [x] Scénario complet sur une saison
- [x] Contraintes, éthique et validation humaine
- [x] Stratégie marketing digital et indicateurs
- [x] Démo interactive en ligne : sabetna.vercel.app

## Préparation à l'oral : réponses courtes

**Pourquoi des agents et pas un seul modèle ?** Les tâches sont différentes : estimer, calculer, contrôler. Séparer les agents rend chaque étape plus simple à vérifier et à expliquer.

**À quoi sert le RAG ?** À ce que l'IA réponde à partir des vrais documents de la banque et de l'assureur, et cite l'article appliqué, au lieu d'inventer une règle.

**Et si l'IA se trompe ?** Elle ne décide pas : la coopérative et la banque valident. L'estimation part de la fourchette basse, l'assurance couvre la sécheresse et chaque dossier est tracé.

**Pourquoi payer les fournisseurs directement ?** Pour que l'argent serve vraiment à la saison et ne soit pas détourné. C'est aussi ce qui rassure la banque.

**Pourquoi 40 % ?** C'est une marge de sécurité : on finance une partie de la valeur basse estimée, pas la récolte entière, pour limiter le risque en cas de mauvaise année.

**Comment toucher des producteurs peu connectés ?** Par les coopératives, sur le terrain, avec des SMS et des explications en darija.

**Qu'est-ce que le NDVI ?** Un indice calculé à partir d'images satellites qui mesure la vigueur de la végétation : s'il baisse, l'arbre souffre, souvent par manque d'eau.

## Résumé pour l'oral (5 lignes)

1. Avant la récolte, les petits producteurs d'olives manquent d'argent, et les banques hésitent car le risque est mal connu.
2. Sabetna rassemble l'historique de la parcelle, la météo et les images satellites pour rendre ce risque lisible.
3. Trois agents IA estiment la récolte, proposent un préfinancement et vérifient les règles de la banque et de l'assurance grâce au RAG.
4. L'argent paie directement les fournisseurs, l'assurance couvre la sécheresse et la récolte est vendue à une huilerie sous contrat.
5. L'IA prépare le dossier, mais la coopérative et la banque gardent la décision finale.
