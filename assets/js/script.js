/*1. Crie uma < div > no HTML e, usando JavaScript, adicione dentro dela um parágrafo com o texto “Elemento criado dinamicamente com JavaScript.”*/
let atv1 = document.getElementById("atv1")

let p = document.createElement("p")
p.textContent = "Elemento Criado Dinamicamente com JavaScript"

atv1.appendChild(p);

/*2. Crie três parágrafos diferentes dentro de uma mesma < div >, cada um com um
texto diferente.*/
let atv2 = document.getElementById("atv2")

let p1 = document.createElement("p")

p1.textContent="esse é o primeiro paragrafo."
atv2.appendChild(p1);

let p2 = document.createElement("p")
p2.textContent="esse é o segundo paragrafo."
atv2.appendChild(p2);

let p3 = document.createElement("p")

p3.textContent="esse é o segundo paragrafo."
atv2.appendChild(p3);

/*3. Crie uma lista(<ul>) e adicione três itens (<li>) dentro dela usando JavaScript.*/

let ul = document.getElementById("atv3")


let item =["Primeiro Item", "Segundo Item", "Terceiro Item"];

for (let i= 0; i<=2;i++){
    let li = document.createElement("li")

    li.textContent = item[i]
    ul.appendChild(li)
}

/*4. Modifique o exercício anterior para adicionar cinco itens em vez de três, com
os nomes de cinco frutas diferentes.*/

item =["Pera", "Maçã", "Abacate","Morango","Abacaxi"];

for (let i= 0; i<=4;i++){
    let li = document.createElement("li")

    li.textContent = item[i]
    ul.appendChild(li)
}



/*5. Crie dois parágrafos dentro de uma <div>, e em seguida, remova apenas o
    segundo parágrafo usando JavaScript.*/
let arr = ["primeiro","Segundo"]
    ul = document.getElementById("atv5")

    for (let i = 0; i<=1;i++){
        let p = document.createElement("p")
        p.textContent = arr[i]
        ul.appendChild(p)
      
    }
    let SegundoP = ul.getElementsByTagName("p")[1]
    ul.removeChild(SegundoP)

/*6. Crie três parágrafos dentro de uma <div> e depois remova o primeiro
    parágrafo.*/

div = document.getElementById("atv6")
arr = ["Primeiro Paragrafo","Segundo Paragrafo", "Terceiro Paragrafo"]
    for(let i = 0; i<=2;i++){
        let p = document.createElement("p")
        p.textContent = arr[i]

        div.appendChild(p)
    }
      primeiroP = div.getElementsByTagName("p")[0];
div.removeChild(primeiroP);

/*7. Crie uma lista com quatro itens (<li>) e depois remova o último item da lista.*/

ul = document.getElementById("atv7")

arr = ["LI 1","LI 2","LI 3" , "LI 4"]

for(let i= 0; i<=3;i++){
    li = document.createElement("li")
    li.textContent= arr[i]
    ul.appendChild(li)
}
let QuartoP = ul.getElementsByTagName("li")[3]
ul.removeChild(QuartoP)



/*8. Crie três elementos de texto (como <p> ou <div>) dentro de uma área e depois remova o elemento do meio.*/
let area = document.getElementById("area8")
let textos = ["Primeiro", "Segundo", "Terceiro"]

for (let i = 0; i < textos.length; i++) {
    let p = document.createElement("p")
    p.textContent = textos[i]
    area.appendChild(p)
}

area.removeChild(area.getElementsByTagName("p")[1])

/*9. Crie cinco blocos (divs) com cores e textos diferentes dentro de uma <div> e,
    ao final do script, remova todos os blocos com o uso de um laço (while ou for).*/

     area = document.getElementById("area9")

let blocos = [
    {cor: "red", texto: "Bloco 1"},
    {cor: "blue", texto: "Bloco 2"},
    {cor: "green", texto: "Bloco 3"},
    {cor: "orange", texto: "Bloco 4"},
    {cor: "purple", texto: "Bloco 5"}
]

for (let i = 0; i < blocos.length; i++) {
    let div = document.createElement("div")
    div.style.backgroundColor = blocos[i].cor
    div.style.color = "white"
    div.style.padding = "10px"
    div.style.margin = "5px 0"
    div.textContent = blocos[i].texto
    area.appendChild(div)
}

while (area.firstChild) {
    area.removeChild(area.firstChild)
}





/*10. Crie uma <div> vazia e adicione dentro dela um título (<h2>) e um parágrafo
    (<p>). Em seguida, remova apenas o título, deixando o parágrafo na tela.*/

area = document.getElementById("area10")

let h2 = document.createElement("h2")
h2.textContent = "Título da Div"
area.appendChild(h2)

 p = document.createElement("p")
p.textContent = "Este é um parágrafo."
area.appendChild(p)

// Remove apenas o título
area.removeChild(h2)

