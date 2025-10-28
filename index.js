//EXERCICE 1
var x = 5
let y = 10
const z = 15

x=50;
y=60;
//z=50;
console.log(x);
console.log(y);
console.log(z);

//EXERCICE 2
function testScope() {
    if (true) {
        var a = "var visible partout";
        let b = "let visible ici seulement";
    }
    console.log(a);
    //console.log(b); // Pourquoi erreur ?
                    //car let est lisible dans le bloc seulememt
}
testScope();


//EXERCICE 3
function sayHello(name) {
    return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHelloArrow("amine"));
console.log(sayHello("abdo"));




//EXERCICE 4
const person = {
    name: "Sara",
    sayHello: function () {
        console.log("Bonjour " + this.name);
    },
    sayHelloArrow: () => {
        console.log("Bonjour " + this.name);
    },
};

person.sayHello();
//person.sayHelloArrow();
//la fonction fléchée ne regarde pas l'objet person, elle regarde le contexte extérieur à l'objet.
//C'est le this du contexte global et le contexte globale na pas un attribut nomme name




//ETAPE 2
import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));



//EXERCICE 5
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);
// kiwi etait ajouter et supprimer





//EXERCICE 6
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));


//EXERCICE 7
console.log(nums.find(n => n > 3));// il affiche le premier element qui verifie la condition
console.log(nums.some(n => n < 0));// il
console.log(nums.every(n => n > 0));



//EXERCICE 8
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
//extraire des propriétés de l'objet user et les assigner à des variables.
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
//Prends la propriété name de l'objet user, mais au lieu de créer une variable appelée name, crée une variable appelée fullName
//ensuite il prends toutes les autres propriétés de l'objet user qui n'ont pas été déstructurées (id,city) et rassemble-les dans un nouvel objet appelé rest
console.log(fullName);
console.log(rest);
//affiche l'objet rest


//EXERCICE 9
const p = new Promise((resolve) => {
    setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));
//Le script crée une promesse. Cette promesse attend 2 secondes, puis elle se résout avec le message "Opération terminée !". La méthode .then() attend que cette résolution se produise et affiche ensuite ce message dans la console.


//EXERCICE 10
async function getUsers() {//fonction retourne une promess
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        //il arrete le code grace a "await" attend que fetch ait terminé et que le serveur ait répondu
        const data = await res.json();
        //On prend la réponse (res) et on utilise sa méthode .json() pour lire le corps de la réponse et le transformer de texte (format JSON) en un véritable objet ou tableau JavaScript
        console.log(data);
    } catch (e) {
        console.error("Erreur :", e.message);
        //catch sil y a une erreur , pas de connexion par exemple
    }
}

getUsers();



//EXERCICE 11
const name1 = "Nadia";
const hour = new Date().getHours();
// il prend juste lheure du temp actuel
console.log(`Bonjour ${name1}, il est ${hour}h`);



//EXERCICE 12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
//en realite  [1, 2, 3, 4] a cause de "..."
console.log(arr2);

function sum(...numbers) {
    //Le ...numbers dit : "Peu importe le nombre d'arguments passés à cette fonction, rassemble-les tous dans un seul tableau appelé numbers.
    return numbers.reduce((a, b) => a + b, 0);
    //accumule les valeurs avec 0 le point de depart
}
console.log(sum(1, 2, 3, 4));




//EXERCICE 13
const settings = { theme: null };
console.log(settings.theme ?? "light"); // light
//il renvoie la valeur de droite "light" uniquement car la valeur de gauche est null
const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
//lobjet profile existe donc il affiche lemail
console.log(user2.address?.city);  // undefined
//lobjet address nexiste pas donc il affiche undefined



//EXERCICE 14
const produits = [
    { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
    { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
    { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
//Filtre les produits non expirés
const total = valides.reduce((s, p) => s + p.prix, 0);
//Calcule la somme totale

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");
