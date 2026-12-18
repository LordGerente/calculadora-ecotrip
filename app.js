// Calculadora EcoTrip — rotas mockadas, configuração, cálculo e UI
const RoutesDB = {
  rotas: [
    {origem:'São Paulo', destino:'Rio de Janeiro', distancia:430},
    {origem:'São Paulo', destino:'Belo Horizonte', distancia:586},
    {origem:'São Paulo', destino:'Curitiba', distancia:408},
    {origem:'São Paulo', destino:'Brasília', distancia:1015},
    {origem:'Rio de Janeiro', destino:'Belo Horizonte', distancia:434},
    {origem:'Fortaleza', destino:'Recife', distancia:800},
    {origem:'Fortaleza', destino:'Natal', distancia:537},
    {origem:'Fortaleza', destino:'Juazeiro do Norte', distancia:493},
    {origem:'Brasília', destino:'Goiânia', distancia:209},
    {origem:'Porto Alegre', destino:'Florianópolis', distancia:476}
  ],
  normalizar(s){return s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');},
  getAllCities(){return [...new Set(this.rotas.flatMap(r=>[r.origem,r.destino]))].sort();},
  findDistance(origem,destino){
    const o=this.normalizar(origem), d=this.normalizar(destino);
    const r=this.rotas.find(r=>(this.normalizar(r.origem)===o&&this.normalizar(r.destino)===d)||(this.normalizar(r.origem)===d&&this.normalizar(r.destino)===o));
    return r ? r.distancia : null;
  }
};
const Config = {
  fatores:{bicicleta:0,carro:0.12,onibus:0.089,caminhao:0.96},
  modos:{bicicleta:{nome:'Bicicleta',emoji:'🚲'},carro:{nome:'Carro',emoji:'🚗'},onibus:{nome:'Ônibus',emoji:'🚌'},caminhao:{nome:'Caminhão',emoji:'🚚'}},
  credito:{kgPorCredito:1000,precoMin:50,precoMax:150}
};
const Calculator = {
  calculateEmission(distancia,modo){return distancia*Config.fatores[modo];},
  calculateAllModes(distancia){return Object.keys(Config.fatores).map(modo=>({modo,emissao:this.calculateEmission(distancia,modo)}));},
  calculateCredits(emissaoKg){const creditos=emissaoKg/Config.credito.kgPorCredito;return{creditos,min:creditos*Config.credito.precoMin,max:creditos*Config.credito.precoMax};}
};
const fmt=(n,casas=2)=>n.toLocaleString('pt-BR',{minimumFractionDigits:casas,maximumFractionDigits:casas});
const dinheiro=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const $=id=>document.getElementById(id);
function popularCidades(){$('cidades').innerHTML=RoutesDB.getAllCities().map(c=>`<option value="${c}">`).join('');}
function atualizarDistancia(){
  if($('manual').checked) return;
  const d=RoutesDB.findDistance($('origem').value,$('destino').value);
  $('distancia').value=d===null?'':d;
}
function renderizar(origem,destino,distancia,modo){
  const emissao=Calculator.calculateEmission(distancia,modo);
  const info=Config.modos[modo];
  $('resultado').innerHTML=`<h2>Resultado</h2><p>${origem} → ${destino}</p><p>Distância: <strong>${fmt(distancia,0)} km</strong></p><p>Meio de transporte: ${info.emoji} ${info.nome}</p><p class="destaque">${fmt(emissao)} kg de CO₂</p>`;
  const todos=Calculator.calculateAllModes(distancia);
  const maior=Math.max(...todos.map(t=>t.emissao),1);
  $('comparacao').innerHTML='<h2>Comparação entre meios de transporte</h2>'+todos.map(t=>`<div class="modo"><p>${Config.modos[t.modo].emoji} ${Config.modos[t.modo].nome}: <strong>${fmt(t.emissao)} kg de CO₂</strong></p><div class="barra"><div style="width:${(t.emissao/maior)*100}%"></div></div></div>`).join('')+'<p>Dica: bicicleta e ônibus reduzem bastante a emissão em relação ao carro e ao caminhão.</p>';
  const c=Calculator.calculateCredits(emissao);
  $('creditos').innerHTML=`<h2>Créditos de carbono</h2><p>Créditos necessários: <strong>${fmt(c.creditos,4)}</strong> (1 crédito = 1.000 kg de CO₂)</p><p>Custo estimado para compensar: <strong>${dinheiro(c.min)} a ${dinheiro(c.max)}</strong></p>`;
  ['resultado','comparacao','creditos'].forEach(id=>$(id).classList.remove('hidden'));
}
document.addEventListener('DOMContentLoaded',()=>{
  popularCidades();
  ['origem','destino','manual'].forEach(id=>$(id).addEventListener('change',atualizarDistancia));
  $('form').addEventListener('submit',e=>{
    e.preventDefault(); $('erro').textContent=''; atualizarDistancia();
    const origem=$('origem').value.trim(), destino=$('destino').value.trim();
    const distancia=Number($('distancia').value);
    const modo=document.querySelector('input[name=modo]:checked').value;
    if(!origem||!destino){$('erro').textContent='Informe origem e destino.';return;}
    if(!distancia||distancia<=0){$('erro').textContent='Rota não encontrada nas rotas pré-calculadas. Marque "Inserir distância manualmente" e informe a distância em km.';return;}
    renderizar(origem,destino,distancia,modo);
  });
});
