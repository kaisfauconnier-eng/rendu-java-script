
//début du combat
console.log('début du combat !'); 

//définitions des perssonages, des attaques et de la précision

let pv = 100

function precision(character1, character2) {
    console.log(math.random() );
}

function attaque(character1, character2) {
    console.log((pv - 15) );
}

let character1 = {
  name : "Tanjiro",
  PV: 100 ,
  attaque: "soufle du feu",
}

let character2 = {
  name : "tomioka",
  PV: 100 ,
  attaque: "soufle de l'eau",
}


// tant que les pv sont supérieure à 0 la partit continue, sinon le joueur a gagné

while (pv >= 0) {
    pv--

} if (pv <= 0){  
     console.log('vainqueur du combat !');  
}

// si la précision est égal à 1 le joueur attaque, sinon un message est envoyé dans la console "tu as raté ton coup !"

if (precision) == 1 {
    attaque
} else {
    console.log('tu as raté ton coup !'); 
}  