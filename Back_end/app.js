let tableau = document.getElementById('tableau')
let titre = document.getElementById('titre')
let EnTete 
let unknown = ["A", "B" ,"C" ,"D" ,"E" ,"F" ,"G" ,"H" ,"I" ,"J" ,"K" ,"L", "M",
            "N", "O" ,"P" ,"Q" ,"R" ,"S" ,"T" ,"U" ,"V" ,"W" ,"X" ,"Y" ,"Z"
            ]

let unknown1 = []
for (let i = 0; i < unknown.length; i++){
    unknown1.push(unknown[i].toLowerCase())
}

let unknownValue = [[]]
let numberline 
let nbreUnknown, resultat

// Fonction pour le calcul de l'expression
function Affiche(){
    resultat = "" 
    nbreUnknown = document.getElementById('nbreUnknown').value
    
    

    // Fonction pour déterminer le nombre de ligne
    
    numberline = 2**nbreUnknown
    
    // Fonction pour déterminer la valeur pour chaque [i,j]
         
        
    let compteurVar = numberline / 2
    let compteur = 1
    let inconnus = []                
    
    for (let i = 1; i <= nbreUnknown; i++){
        
        for (let j = 1; j <= compteur; j++){

            for (let k = 1; k <= compteurVar; k++){
                inconnus.push(0)
                
            }
            
            for (let k = 1; k <= compteurVar; k++ ){
                inconnus.push(1)
            }
        }
        compteur = compteur * 2
        compteurVar= compteurVar / 2
    }


    
    let begin = 0
    let end = (numberline-1)
    
    // Déterminer les correspondances de [i][j]
    
    for (let i = 0;  i <= (nbreUnknown - 1); i++){
        for (let j=begin; j <= end; j++){
            unknownValue[i].push(inconnus[j])
        }

        begin = begin + numberline
        end = end + numberline
        unknownValue.push([])    
        }            
        
    // Afficher le tableau
    resultat = "<td>" + unknown[0] + "</td>" 

    // Affiche les inconnu non bar
    for (let i = 1; i <= (nbreUnknown - 1); i++){
        resultat = resultat + "<td>" + unknown[i] + "</td>"
    } 

    // Affiche les inconnu bar
    for (let i = 0; i <= (nbreUnknown - 1); i++){
        resultat += "<td>" + unknown1[i] + "</td>"
    }

    resultat =  "<section><tr>" + resultat + "</tr></section>"
    tableau.innerHTML = resultat 
    EnTete = resultat
    // Chercher les informations sur chaque ligne et colonne
    for (let i = 0; i < numberline; i++){
        resultat = ""
        compteur = numberline - (1 + i)

        // Valeur des non bar
        for (let j = 0; j < nbreUnknown; j++){
            resultat +=  "<td>" + unknownValue[j][i] + "</td>"     
                    
        } 

        // Valeur des bar
        for (let j = 0; j < nbreUnknown; j++){
            resultat +=  "<td>" + unknownValue[j][compteur] + "</td>"
        }
        
        // Afficher le tableau   
        tableau.innerHTML += "<tr>" + resultat + "</tr>"
    }
    
    titre.innerHTML = EnTete 
}


// Calculer l'expression
function Calculate(){
// Special Expression
let expression = document.getElementById('expression').value
let termeAddition = expression.split("+") 
let answer = 0 
let terme, compte, reponse
let resultatProvisoir = [[]]
let resultatFinal 

for (let i = 0; i < numberline; i++){
    
    compte = numberline - (i + 1)

    for (let j = 0; j < termeAddition.length; j++){
        terme = []
        answer = 0 
        reponse = ""       
        terme = termeAddition[j].split("*")
        
        if (termeAddition[j].length < 2){
            for (let k = 0; k < nbreUnknown; k++){
                if (unknown[k] == terme[0]){
                    answer += unknownValue[k][i]
                }
                else if (unknown1[k] == terme[0]){
                    answer += unknownValue[k][compte]
                }
            }
        }
        else{

            for (let k = 0; k < terme.length; k++){
                
                if (k == 0){

                    for (let m = 0; m < nbreUnknown; m++){
                        if(terme[k] == unknown[m]){
                            answer += unknownValue[m][i]
                            reponse = unknown[m]                        
                        }
                        else if(terme[k] == unknown1[m]){
                            answer += unknownValue[m][compte]
                            reponse += " * " + unknown1[m]
                        }
                    }    
                }
                else{

                    for (let m = 0; m < nbreUnknown; m++){
                        if(terme[k] == unknown[m]){
                            answer =  answer && unknownValue[m][i]
                            reponse += " * " + unknown[m]
                        }
                        else if (terme[k] == unknown1[m]){
                            answer =  answer && unknownValue[m][compte]
                            reponse += " * " + unknown1[m]
                        } 
                    }
                }
            }
            
        }
        resultatProvisoir[i].push(answer)
    }
    resultatProvisoir.push([])   
}


// Afficher le tableau
resultat = "<td>" + unknown[0] + "</td>" 

// Affiche les inconnu non bar
for (let i = 1; i <= (nbreUnknown - 1); i++){
    resultat = resultat + "<td>" + unknown[i] + "</td>"
} 

// Affiche les inconnu bar
for (let i = 0; i <= (nbreUnknown - 1); i++){
    resultat += "<td>" + unknown1[i] + "</td>"
}

// Afficher les termes
for (let i = 0; i < termeAddition.length; i++){
    resultat += "<td>" + termeAddition[i] + "</td>"
}

// Afficher fonction
let totalInconnu = unknown[0]
for (let i = 1; i < nbreUnknown; i++){
    totalInconnu += ", " + unknown[i] 
}
resultat += "<td>" + "F(" + totalInconnu + ")</td>"
resultat =  "<tr>" + resultat + "</tr>"
tableau.innerHTML = resultat
EnTete = resultat 

// Chercher les informations sur chaque ligne et colonne
for (let i = 0; i < numberline; i++){
    resultat = ""
    resultatFinal = 0
    compteur = numberline - (1 + i)

    // Valeur des non bar
    for (let j = 0; j < nbreUnknown; j++){
        resultat +=  "<td>" + unknownValue[j][i] + "</td>"     
                
    } 

    // Valeur des bar
    for (let j = 0; j < nbreUnknown; j++){
        resultat +=  "<td>" + unknownValue[j][compteur] + "</td>"
    }

    for (let j = 0; j < termeAddition.length; j++){
        resultat += "<td>" + resultatProvisoir[i][j] + "</td>"
        resultatFinal = resultatFinal || resultatProvisoir[i][j]
    }

    resultat += "<td>" + resultatFinal + "</td>"
    // Afficher le tableau   
    tableau.innerHTML += "<tr>" + resultat + "</tr>"
}
titre.innerHTML = EnTete 
}