const mainFunctions=[
{nome:"visao",icone:"icons/main/visao_geral.png"},
{nome:"pendencias",icone:"icons/main/pendencias.png"},
{nome:"planejamento",icone:"icons/main/planejamento.png"},
{nome:"materiais",icone:"icons/main/materiais.png"}
];

const subFunctions={
pendencias:["lista","criar","painel"],
planejamento:["gerar","agenda_dia","agenda_semana"]
};

function loadMain(){
const track=document.getElementById("mainTrack");
track.innerHTML="";
mainFunctions.forEach(f=>{
let img=document.createElement("img");
img.src=f.icone;
img.onclick=()=>loadSub(f.nome);
track.appendChild(img);
});
}

function loadSub(nome){
const track=document.getElementById("subTrack");
track.innerHTML="";
let inicio=document.createElement("img");
inicio.src="icons/sub/inicio.png";
track.appendChild(inicio);

(subFunctions[nome]||[]).forEach(s=>{
let img=document.createElement("img");
img.src="icons/sub/"+s+".png";
track.appendChild(img);
});
}

function scrollMain(d){document.getElementById("mainTrack").scrollBy({left:d*100,behavior:"smooth"});}
function scrollSub(d){document.getElementById("subTrack").scrollBy({left:d*100,behavior:"smooth"});}

// MOTOR
const manutentores=[{nome:"Joao",esp:"mec"},{nome:"Ana",esp:"geral"}];

const pendencias=[
{nome:"Motor",crit:5,temp:300,esp:"mec",mat:true},
{nome:"Lubrificacao",crit:2,temp:60,esp:"geral",mat:true}
];

function gerarDia(){
let agenda=[];
let horas=480;
pendencias.sort((a,b)=>b.crit-a.crit);
pendencias.forEach(p=>{
if(!p.mat)return;
let m=manutentores.find(x=>x.esp==p.esp||x.esp=="geral");
if(!m)return;
if(horas-p.temp>=0){
agenda.push(p.nome+" -> "+m.nome);
horas-=p.temp;
}
});
document.getElementById("output").innerText=agenda.join("\n");
}

window.onload=loadMain;
