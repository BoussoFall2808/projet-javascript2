// creer une fonction qui prend deux nombres en parametre et retourne leur somme 
function sommeDeDeuxNombres (nbre1,nbre2) {
    return nbre1 + nbre2
}
console.log(sommeDeDeuxNombres(2,4))
//  creer une fonction qui prend deux nombres en paramétre et retourne leurs produit
 function produitDeDeuxNombres(nbre1,nbre2) {
    return nbre1*nbre2
 }
 console.log(produitDeDeuxNombres(5,6));
 
//  fonction qui retourne notre nom et prenom
function saluer(prenom) {
    return 'bonjour '+ prenom
    
}

    console.log(saluer ('MAMEDIARRAFALL') );
    // verification d'age
    var age = parseFloat(prompt('saisi un age quelconque'))
    if (age>= 18) {
        alert('Majeur') 
    }
else{
    alert('Mineur')
}
    
// verification Nombre positif ou negatif
var Nombre = parseFloat(prompt('saisi un nombre quelconque'))
if (Nombre>0) {
    alert ('le Nombre est positif')
}
else if (Nombre<0) {
    alert('le Nombre est negatif')
} else {
    alert ('le Nombre est nul')
}
// Switch case jour de la semaine
var num = parseFloat(prompt('saisi un nombre entre 1 a 7'))
switch (num) {
    case 1:
        alert ('Lundi')
        break;
    case 2:
        alert ('Mardi')
        break;
    case 3:
        alert ('Mercredi')
        break;
    case 4:
        alert ('Jeudi')
        break;
    case 5:
        alert ('Vendredi')
        break;
    case 6:
        alert ('Samedi')
        break
    case 7:
        alert ('Dimanche')
        break;
    default:
        alert('ce numero nen fait pas parti')
        break;
}
// Appreciation scolaire 
var note = (prompt('saisi une note quelconque'))
switch (note) {
case 'A':
        alert('excellent')
        
        break;
case 'B':
        alert('bien')
        
        break;
 case 'C':
        alert('passable')
        
        break;
case 'D':
        alert('insuffisant')
        
        break;
    default:
        alert('neant')
        break;
}
// SWitch avec les mois de l'annee 
var mois = parseFloat(prompt ('saisi un mois quelconque'))
switch (mois) {
    case 1:
        alert('Janvier')
        break;
case 2:
        alert('Fevrier')
        break;
case 3:
        alert('Mars')
        break;
case 4:
        alert('Avril')
        break;
    default:
        break;
}
// Affichage nombres paires entre 0 et 10

    for(let i = 0; i<=10; i++) {
        if (i% 2 === 0) {
            alert(i)
            
        }
    }
    // Affichage simple 
    for(let i = 0; i<=5; i++) {
        alert(i)
            
        }



          // affichage compte a rebours 
       let i = 5
       while (i>=1) {
        alert(i ,  'decallage'  ) ;
        i--;
       }

        // affichage nombres de 1 A 3
        let k = 0
        while (k<=3) {
        alert(k);
            k++ ;
            
        }
       