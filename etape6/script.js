let ligne = 0;
let total_points = 0;

const persons = [
    {nom: "nom1", prenom: "prenom1", points: 5},
    {nom: "nom2", prenom: "prenom2", points: 10},
    {nom: "nom3", prenom: "prenom3", points: 15}
];

function doInsertRowTable(id_num, nom, prenom, points) {
    const table = document.getElementById("table_container");
    const row = document.createElement("tr");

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

    checkbox.setAttribute("type", "checkbox");

    col5.appendChild(checkbox);

    row.appendChild(col1);
    row.appendChild(col2);
    row.appendChild(col3);
    row.appendChild(col4);
    row.appendChild(col5);

    table.appendChild(row);
}

function init() {
    for (const person of persons) {
        ligne++;
        doInsert(ligne, person.nom, person.prenom, person.points);
    }
}

function doInsert(ligne_num, nom, prenom, points) {
    doInsertRowTable(ligne_num, nom, prenom, points);

    total_points += points;

    updateSummary();
}

function updateSummary() {
    const p1 = document.getElementById("p1");
    const p3 = document.getElementById("p3");

    p1.innerText = ligne + " ligne(s)";
    p3.innerText = "Total Point(s) = " + total_points;
}

function ConsoleTableau() {
    console.table(persons);
}

function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    if (elt_nom.value.trim() === "" ||
        elt_prenom.value.trim() === "" ||
        elt_points.value === "") {
        alert("Veuillez remplir tous les champs");
        return;
    }

    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    const points = Number(elt_points.value);

    if (!Number.isFinite(points)) {
        alert("Veuillez saisir un nombre valide de points");
        return;
    }

    persons.push({
        nom: nom,
        prenom: prenom,
        points: points
    });

    ligne++;

    doInsert(ligne, nom, prenom, points);

    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";
}

function deleteRow() {
    if (ligne === 0) {
        alert("Le tableau est vide !");
        return;
    }

    const table = document.getElementById("table_container");

    const checkboxes = table.querySelectorAll(
        "input[type='checkbox']:checked"
    );

    if (checkboxes.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    if (!confirm("Voulez-vous vraiment supprimer les lignes sélectionnées ?")) {
        return;
    }

    const rows = table.querySelectorAll("tr");

    for (let i = rows.length - 1; i >= 1; i--) {
        const checkbox = rows[i].querySelector(
            "input[type='checkbox']"
        );

        if (checkbox.checked) {
            const points = Number(rows[i].cells[3].innerText);

            total_points -= points;
            ligne--;

            persons.splice(i - 1, 1);

            rows[i].remove();
        }
    }

    const remainingRows = table.querySelectorAll("tr");

    for (let i = 1; i < remainingRows.length; i++) {
        remainingRows[i].cells[0].innerText = i;
    }

    updateSummary();

    alert("Suppression effectuée avec succès !");
}

function deletRow() {
    deleteRow();
}

init();
