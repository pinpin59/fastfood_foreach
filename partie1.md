# Partie 1 : Théorie

## Q1 : Pourquoi MongoDB est adapté à FastFood Express ?
**R :** Parce que les données sont un peu compliquées avec des tableaux et des objets dedans, comme les menus et les commandes. MongoDB peut stocker tout ça dans un seul document et c’est flexible si on veut rajouter des infos plus tard.

## Q2 : Donnez la structure JSON d’une commande avec 2 plats
**R :**
```json
{
  "restaurant_id": "64f2c0a5e1d3a7b123456789",
  "customer": "Alice Dupont",
  "items": [
    { "dish": "Burger Cheese", "quantity": 2, "price": 5.5 },
    { "dish": "Frites", "quantity": 1, "price": 2.0 }
  ],
  "total": 13.0,
  "date": "2025-12-03T12:30:00Z"
}
```

## Q3 : Citez 3 opérateurs MongoDB pour filtrer des données
**R :** `$eq`, `$gt` et `$in`.

**Exemples :**
- `$eq` : pour l’égalité  
- `$gt` : pour "plus grand que"  
- `$in` : pour chercher dans une liste  

## Q4 : Expliquez le rôle des agrégations dans MongoDB
**R :** Les agrégations servent à faire des calculs ou des résumés sur les données, comme :
- compter les commandes
- faire la somme des totaux
- calculer la note moyenne des restaurants

## Q5 : Quelle est la différence entre éclater un tableau et regrouper des données ?
**R :**
- **Éclater ($unwind)** : transforme chaque élément d’un tableau en document séparé  
- **Regrouper ($group)** : combine plusieurs documents pour calculer des totaux ou des moyennes
