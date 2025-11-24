const personne={ 
    nom:"fatihi", 
    age:23, 
    adresse:{rue:14,ville:"casa"} 
}

//let Nom=personne.nom;
//let ville=personne.adresse.ville;
let {nom:nom1, age, adresse:{ville,rue}}=personne;
console.log(nom1, age, rue, ville);

function presentation({nom,age,adresse:{rue},adresse:{ville}}){ 
    console.log("salut ",nom,age,rue,ville) 
} 