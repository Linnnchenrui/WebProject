let products = [
    {id:1, name:"Sour", artist:"Olivia Rodrigo", type:"Vinyl", price:30},
    {id:2, name:"Justice", artist:"Justin Bieber", type:"CD", price:20},
    {id:3, name:"After Hours", artist:"The Weeknd", type:"Vinyl", price:35}
];

// SEARCH (3 CRITERIA)
function searchProducts(){
    let name = document.getElementById("searchInput").value.toLowerCase();
    let artist = document.getElementById("artistFilter").value.toLowerCase();
    let type = document.getElementById("typeFilter").value;

    let result = products.filter(p =>
        p.name.toLowerCase().includes(name) &&
        p.artist.toLowerCase().includes(artist) &&
        (type === "" || p.type === type)
    );

    displayResults(result);
}

function displayResults(list){
    let div = document.getElementById("results");
    div.innerHTML = "";

    list.forEach(p=>{
        div.innerHTML += `
        <div class="card">
            <h3>${p.name}</h3>
            <p>${p.artist}</p >
            <p>${p.type}</p >
            <button onclick="goDetail(${p.id})">View</button>
        </div>`;
    });
}

// DETAIL
function goDetail(id){
    localStorage.setItem("id", id);
    window.location.href="detail.html";
}

function loadDetail(){
    let id = localStorage.getItem("id");
    let p = products.find(x=>x.id==id);

    document.getElementById("detail").innerHTML = `
        <h2>${p.name}</h2>
        <p>Artist: ${p.artist}</p >
        <p>Type: ${p.type}</p >
        <p>Price: $${p.price}</p >
    `;
}

// ADMIN CRUD
function showAdmin(){
    let table = document.getElementById("table");
    table.innerHTML="";

    products.forEach(p=>{
        table.innerHTML+=`
        <tr>
            <td>${p.name}</td>
            <td>${p.artist}</td>
            <td>${p.type}</td>
            <td>
                <button onclick="edit(${p.id})">Edit</button>
                <button onclick="del(${p.id})">Delete</button>
            </td>
        </tr>`;
    });
}

function add(){
    let name = document.getElementById("name").value;
    let artist = document.getElementById("artist").value;
    let type = document.getElementById("type").value;

    products.push({id:Date.now(), name, artist, type, price:20});
    showAdmin();
}

function del(id){
    products = products.filter(p=>p.id!=id);
    showAdmin();
}

// UPDATE（重点：很多人漏这个直接扣分）
function edit(id){
    let p = products.find(x=>x.id==id);

    document.getElementById("name").value = p.name;
    document.getElementById("artist").value = p.artist;
    document.getElementById("type").value = p.type;

    window.currentEdit = id;
}

function update(){
    let p = products.find(x=>x.id==window.currentEdit);

    p.name = document.getElementById("name").value;
    p.artist = document.getElementById("artist").value;
    p.type = document.getElementById("type").value;

    showAdmin();
}