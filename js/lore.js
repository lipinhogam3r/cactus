const lores=[

{

id:"fundacao",

icon:"🌵",

title:"Fundação do Condado",

description:"Lore do Condado"

},

{

id:"ilegal",

icon:"🏴",

title:"Ilegal",

description:"O nascimento dos fora da lei"

},

{

id:"nativos",

icon:"🏹",

title:"Indígenas",

description:"À resisténcia."

},

{

id:"nordicos",

icon:"⚔",

title:"Nórdicos",

description:"O legado dos povos do norte."

},

{

id:"sobrenatural",

icon:"🔮",

title:"Sobrenatural",

description:"Universo mitológico CACTUS."

}

];

const grid=document.getElementById("loreGrid");

lores.forEach(lore=>{

grid.innerHTML+=`

<div class="lore-card">

<div class="lore-icon">${lore.icon}</div>

<h2>${lore.title}</h2>

<p>${lore.description}</p>

<a href="lore-page.html?id=${lore.id}">

Ler História →

</a>

</div>

`;

});