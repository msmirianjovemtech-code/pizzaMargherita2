const url = 'https://dummyjson.com/recipes/search?q=Margherita'

function capturarDado() {
let inputrecet = document.getElementById("receitas").value
 buscarAPI(inputrecet)
 console.log(inputrecet);
}

async function buscarAPI(inputrecet) {
 let dados = await fetch(`https://dummyjson.com/recipes/search?q=${inputrecet}`).then(Response => Response.json())

 console.log(dados);
 tela(dados)
}


function tela(dados){

const listaReceitas = dados.recipes; 

const containerReceita = document.getElementById("receita");

containerReceita.innerHTML = '';




const criarLista = (array, tipo = 'ul') =>`<${tipo}>${array.map(item => `<li>${item}</li>`).join('')}</${tipo}>`;


listaReceitas.forEach(receita => {

 const ingredientesHtml = criarLista(receita.ingredients, 'ul');
 const instrucoesHtml = criarLista(receita.instructions, 'ol');


 const cardHtml = ` <div class="receita-card">
<h2>${receita.name}</h2>
<img src="${receita.image}" alt="Imagem de ${receita.name}"  class="receita-imagem">

 <p><strong>Dificuldade:</strong> ${receita.difficulty}</p>
<p><strong>Tempo Total:</strong> ${receita.prepTimeMinutes + receita.cookTimeMinutes} min</p>

<h3>Ingredientes</h3>
${ingredientesHtml}
 
<h3>Instruções</h3>
${instrucoesHtml}
 </div>
`;
 containerReceita.innerHTML += cardHtml});
}