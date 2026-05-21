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

let unknownValue
let numberline
let nbreUnknown, resultat
let termeAddition 

let answer = 0 
let terme, compte, reponse, begin, termine, x, choix
let resultatProvisoir
let resultatFinal
let numberlineSuite
let numberlineTab

function AfficherTableau(Colonne, colonne1, valeur, indice){
    // Afficher le tableau
    resultat = "<td><pre>  i  </pre></td>" + "<td>" + Colonne[0] + "</td>" 

    // Affiche les inconnu non bar
    for (let i = 1; i <= (nbreUnknown - 1); i++){
        resultat = resultat + "<td>" + Colonne[i] + "</td>"
    } 

    // Affiche les inconnu bar
    for (let i = 0; i <= (nbreUnknown - 1); i++){
        resultat += "<td><pre> " + colonne1[i] + " </pre></td>"
    }

    if (indice){   
        // Afficher les termes
        for (let i = 0; i < termeAddition.length; i++){
        resultat += "<td>" + termeAddition[i] + "</td>"
        }

        // Afficher fonction
        let totalInconnu = Colonne[0]
        for (let i = 1; i < nbreUnknown; i++){
            totalInconnu += ", " + Colonne[i] 
        }
        resultat += "<td>F()</td>"
    }
    // Afficher le tableau
    resultat =  "<section><tr>" + resultat + "</tr></section>"
    tableau.innerHTML = resultat 
    EnTete = resultat
    // Chercher les informations sur chaque ligne et colonne
    
    if(numberline >= 20){
        for (let i = 0; i < numberlineTab[0]; i++){
            resultatFinal = 0
            resultat = "<td>" + (i+1) + "</td>" 
            compte = numberline - (1 + i)

            // Valeur des non bar
            for (let j = 0; j < nbreUnknown; j++){
                resultat += "<td>" + valeur[j][i] + "</td>"     
                        
            } 

            // Valeur des bar
            for (let j = 0; j < nbreUnknown; j++){
                resultat +=  "<td>" + valeur[j][compte] + "</td>"
            }
            
            if(indice){
                for (let j = 0; j < termeAddition.length; j++){
                resultat += "<td>" + resultatProvisoir[i][j] + "</td>"
                resultatFinal = resultatFinal || resultatProvisoir[i][j]
                }
                resultat += "<td>" + resultatFinal + "</td>"
            }

            // Afficher le tableau   
            tableau.innerHTML += "<tr>" + resultat + "</tr>"
        }    
    }
    else{
        for (let i = 0; i < numberline; i++){
            resultatFinal = 0
            resultat = "<td>" + (i+1) + "</td>"
            compte = numberline - (1 + i)

            // Valeur des non bar
            for (let j = 0; j < nbreUnknown; j++){
                resultat +=  "<td>" + valeur[j][i] + "</td>"     
                        
            } 

            // Valeur des bar
            for (let j = 0; j < nbreUnknown; j++){
                resultat +=  "<td>" + valeur[j][compte] + "</td>"
            }
            
            if(indice){
                for (let j = 0; j < termeAddition.length; j++){
                    resultat += "<td>" + resultatProvisoir[i][j] + "</td>"
                    resultatFinal = resultatFinal || resultatProvisoir[i][j]
                }
                alert(resultatFinal)
                resultat += "<td>" + resultatFinal + "</td>"
            }

            // Afficher le tableau   
            tableau.innerHTML += "<tr>" + resultat + "</tr>"
        }
    }
    
    titre.innerHTML = EnTete
}


// Fonction pour le calcul de l'expression
function Affiche(){
    choix = false
    resultat = "" 
    termine = 20
    x = 0
    unknownValue = [[]]
    nbreUnknown = document.getElementById('nbreUnknown').value
    numberlineTab = []
    

    // Fonction pour déterminer le nombre de ligne
    
    numberline = 2**nbreUnknown
    numberlineSuite = numberline    
    // Fonction pour déterminer la valeur pour chaque [i,j]
    
    while (numberlineSuite >= 20){
        numberlineSuite = numberlineSuite -20
        numberlineTab.push(20)
        
    }   

    numberlineTab.push(numberlineSuite)          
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
    
    begin = 0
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
    AfficherTableau(unknown, unknown1, unknownValue, false)    
}


// Calculer l'expression
function Calculate(){
    choix = true
    let expression = document.getElementById('expression').value
    resultatProvisoir =[[]]
    begin = 0
    termeAddition = expression.split("+")
    // Special Expression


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
    AfficherTableau(unknown, unknown1, unknownValue, true)

}

function suivant(){
    if (termine < numberline){
        let resultatSuite = ""
        begin = begin + 20
        x += 1
        tableau.innerHTML = " "
        termine  = termine + numberlineTab[x]

        // Afficher le tableau
        resultatSuite = "<td><pre>  i  </pre></td>" + "<td>" + unknown[0] + "</td>" 

        // Affiche les inconnu non bar
        for (let i = 1; i <= (nbreUnknown - 1); i++){
            resultatSuite = resultatSuite + "<td>" + unknown[i] + "</td>"
        } 

        // Affiche les inconnu bar
        for (let i = 0; i <= (nbreUnknown - 1); i++){
            resultatSuite += "<td><pre> " + unknown1[i] + " </pre></td>"
        }

        if (choix){   
            // Afficher les termes
            for (let i = 0; i < termeAddition.length; i++){
            resultatSuite += "<td>" + termeAddition[i] + "</td>"
            }

            // Afficher fonction
            let totalInconnu = unknown[0]
            for (let i = 1; i < nbreUnknown; i++){
                totalInconnu += ", " + unknown[i] 
            }
            resultatSuite += "<td>F()</td>"
        }
        // Afficher le tableau
        resultatSuite =  "<section><tr>" + resultatSuite + "</tr></section>"
        tableau.innerHTML = resultatSuite 
        EnTete = resultatSuite

        


        for (let i = begin; i < termine; i++){
            resultatSuite = "<td>" + (i + 1) + "</td>" 
            compte = numberline - (1 + i)
            resultatFinal = 0
                
            // Valeur des non bar
            for (let j = 0; j < nbreUnknown; j++){
                resultatSuite += "<td>" + unknownValue[j][i] + "</td>"     
                
            } 
            
            // Valeur des bar
            for (let j = 0; j < nbreUnknown; j++){
                resultatSuite +=  "<td>" + unknownValue[j][compte] + "</td>"
                
            }
            
            if(choix){
                for (let j = 0; j < termeAddition.length; j++){
                resultatSuite += "<td>" + resultatProvisoir[i][j] + "</td>"
                resultatFinal = resultatFinal || resultatProvisoir[i][j]
            }
            resultatSuite += "<td>" + resultatFinal + "</td>"
        }
        
        // Afficher le tableau   
        tableau.innerHTML += "<tr>" + resultatSuite + "</tr>"
        }        
    }

}


function retour(){
    if (begin > 0){
        let resultatSuite = ""
        begin = begin - 20
        
        tableau.innerHTML = " "
        termine  = termine - numberlineTab[x]
        
        // Afficher le tableau
        resultatSuite = "<td><pre>  i  </pre></td>" + "<td>" + unknown[0] + "</td>" 

        // Affiche les inconnu non bar
        for (let i = 1; i <= (nbreUnknown - 1); i++){
            resultatSuite = resultatSuite + "<td>" + unknown[i] + "</td>"
        } 

        // Affiche les inconnu bar
        for (let i = 0; i <= (nbreUnknown - 1); i++){
            resultatSuite += "<td><pre> " + unknown1[i] + " </pre></td>"
        }

        if (choix){   
            // Afficher les termes
            for (let i = 0; i < termeAddition.length; i++){
            resultatSuite += "<td>" + termeAddition[i] + "</td>"
            }

            // Afficher fonction
            let totalInconnu = unknown[0]
            for (let i = 1; i < nbreUnknown; i++){
                totalInconnu += ", " + unknown[i] 
            }
            resultatSuite += "<td>F()</td>"
        }
        // Afficher le tableau
        resultatSuite =  "<section><tr>" + resultatSuite + "</tr></section>"
        tableau.innerHTML = resultatSuite 
        EnTete = resultatSuite

        for (let i = begin; i < termine; i++){
            resultatSuite = "<td> " + (i + 1) + " </td>" 
            compte = numberline - (1 + i)
            resultatFinal = 0        
            // Valeur des non bar
            for (let j = 0; j < nbreUnknown; j++){
                resultatSuite += "<td>" + unknownValue[j][i] + "</td>"     
                
            } 
            
            // Valeur des bar
            for (let j = 0; j < nbreUnknown; j++){
                resultatSuite +=  "<td>" + unknownValue[j][compte] + "</td>"
                
            }
            
            if(choix){
                for (let j = 0; j < termeAddition.length; j++){
                resultatSuite += "<td>" + resultatProvisoir[i][j] + "</td>"
                resultatFinal = resultatFinal || resultatProvisoir[i][j]
            }
            resultatSuite += "<td>" + resultatFinal + "</td>"
        }
        
        // Afficher le tableau   
        tableau.innerHTML += "<tr>" + resultatSuite + "</tr>"
        } 
        x -= 1       
    }

}
