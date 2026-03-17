const prompt = require("prompt-sync")()
let name = prompt("Entrer votre nom ")

let pvlutin = 50
console.log(" ");
let pvguerrier = 50



const skills = [
    {
        name: "Frappe Rapide",
        description: "Frappe Rapide, inflige 10 point de dégats, 1 chance sur 2 de toucher",
        dmg: 10,
        chance: 2
    },
    {
        name: "Soin léger",
        description: "Soin léger, soigne 15 points de vie, 1 chance sur 3 de toucher",
        dmg: 15,
        chance: 3
    },
    {
        name: "Coup Puissant",
        description: "Coup puissant, inflige 20 points de dégats, 1 chance sur 3 de toucher",
        dmg: 20,
        chance: 3
    },
    {
        name: "Frappe Dévastatrice",
        description: "Frappe dévastatrice, inflige 30 points de dégats, 1 chance sur 4 de toucher",
        dmg: 30,
        chance: 4
    }
]

console.log(" ");
console.log("Bienvenue " + name + " dans ce jeu de combat ou vous controller le guerrier de feu et affronter le sombre lutin");
console.log(" ");
console.log("vous dever choisir entre 4 attaque pour vaincre votre adversaire");
console.log(" ");

//randomizer

function randomazer(min, max) {
    return Math.round(Math.random() * (max - min) + min)
}

//function attacque du lutin

function attaquelutin() {
    let skilllutin = randomazer(0, skills.length - 1)
    let chancelutin = randomazer(1, skills[skilllutin].chance)
    if (skilllutin != 1 && chancelutin == skills[skilllutin].chance) {
        pvguerrier = pvguerrier - skills[skilllutin].dmg
        console.log(" ");
        console.log("Le sombre lutin utilise " + skills[skilllutin].name + " et inflige " + skills[skilllutin].dmg + " de dégats a vos points de vie");
        console.log(" ");
    } else if (skilllutin == 1 && chancelutin == skills[skilllutin].chance) {
        pvlutin = pvlutin + 15
        console.log(" ");
        console.log("Le sombre lutin se soigne de 15 points de vie");
    } else {
        console.log(" ");
        console.log("Le sombre lutin rate son attaque");
        console.log(" ");
    }
}

//function attaque du joueur

function attackplayer(choix) {
    let chanceguerrier = randomazer(1, skills[choix].chance)
    if (chanceguerrier == skills[choix].chance && choix != 1) {
        pvlutin = pvlutin - skills[choix].dmg
        console.log(" ");
        console.log(name + " utilise " + skills[choix].name + " et inflige " + skills[choix].dmg + " de dégats au sombre lutin");
        console.log(" ");
    } else if (chanceguerrier == skills[choix].chance && choix == 1) {
        pvguerrier = pvguerrier + 15
        console.log(" ");
        console.log(name + " récupére 15 points de vie");
        console.log(" ");
    } else {
        console.log(" ");
        console.log(name + " rate son attaque");
        console.log(" ");
    }
}

//boucle du combat

while (pvlutin > 0 || pvguerrier > 0) {
    console.log("Vos points de vie " + pvguerrier);
    console.log("Points de vie de l'ennemie " + pvlutin);
    console.log(" ");
    console.log("choisiser votre attaque");
    console.log(" ");
    for (let i = 0; i < skills.length; i++) {
        console.log(i + 1 + ") " + skills[i].description);
        console.log(" ");

    }
    let choix = parseFloat(prompt("Choisis le numéro de ton attaque "));
    while (isNaN(choix) || choix < 1 || choix > 4) {
        choix = parseFloat(prompt("Tu t'es tromper choisi entre les 4 compétence "));
    }
    attaquelutin();
    attackplayer(choix - 1);
    if (pvguerrier <= 0) {
        console.log(" ");
        console.log("Défaite le sombre lutin vous a battu");
        console.log(" ");
        break
    } else if (pvlutin <= 0) {
        console.log(" ");
        console.log("Victoire " + name + " a vaicu le sombre lutin");
        console.log(" ");
        break
    }
}
