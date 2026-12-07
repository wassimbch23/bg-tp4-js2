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