function doInsertRowTable(id_num,nom , prenom,points){
    const table = document.getElementById("table_container");
    const row= document.createElement("tr");
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");
    const checkbox = document.createElement("input");
    col1.innerText = id_num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;
    checkbox.setAttribute("type","checkbox");
    col5.appendChild(checkbox);
    row.appendChild(col1);
    row.appendChild(col2);
    row.appendChild(col3);
    row.appendChild(col4);
    row.appendChild(col5);

    table.appendChild(row);
    
}



const persons=[
    {nom:"nom1",prenom:"prenom1",points:5},
    {nom:"nom2",prenom:"prenom2",points:10},
    {nom:"nom3",prenom:"prenom3",points:15}
];
intit();
function intit(){
    ligne=0;
    total_points=0;
    for (const person of persons) {
        ligne++;
        doInsert(ligne, person.nom, person.prenom, person.points);
    }
}
function doInsert(ligne , nom , prenom,points){
    doInsertRowTable(ligne,nom , prenom,points);
    updateSummary(points);
}

function updateSummary(points){
    const p1 = document.getElementById("p1");

    const p3 = document.getElementById("p3");
    p1.innerText=ligne+" linge(s)";
    total_points+=points;
    p3.innerText="Totale Point(s) = "+total_points;
}

function ConsoleTableau(){
    console.table(persons);
}

function doNewData(){
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");
    if(elt_nom.value=="" || elt_prenom.value=="" || elt_points.value==""){
        alert("Veuillez remplir tous les champs");
        return;
    }
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);
    persons.push({
    nom: nom,
    prenom: prenom,
    points: points
    });
    doInsert(++ligne, nom, prenom, points);
    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";
    
}