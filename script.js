const STORAGE_KEY="organizaja_crud_demo_v1";
const DEMO=[
{id:"demo-1",title:"Revisar conteúdo de matemática",description:"Repassar os exercícios e anotações da semana.",category:"Estudos",date:"2026-12-12",priority:"high",status:"pending",created:Date.now()-500000},
{id:"demo-2",title:"Organizar a mesa de trabalho",description:"Separar materiais e deixar o espaço mais funcional.",category:"Casa",date:"2026-12-11",priority:"normal",status:"done",created:Date.now()-400000},
{id:"demo-3",title:"Planejar atividades da semana",description:"Montar uma lista com as principais tarefas.",category:"Pessoal",date:"2026-12-14",priority:"low",status:"pending",created:Date.now()-300000},
{id:"demo-4",title:"Preparar apresentação fictícia",description:"Criar os tópicos e revisar o material demonstrativo.",category:"Trabalho",date:"2026-12-16",priority:"high",status:"pending",created:Date.now()-200000},
{id:"demo-5",title:"Separar um tempo para leitura",description:"Ler algumas páginas de um livro de exemplo.",category:"Lazer",date:"",priority:"normal",status:"done",created:Date.now()-100000}
];
const $=s=>document.querySelector(s);
let records=load(),activeFilter="all",editingId=null,deletingId=null,toastTimer;
function load(){try{const x=JSON.parse(localStorage.getItem(STORAGE_KEY));if(Array.isArray(x))return x;}catch(e){}return DEMO.map(x=>({...x}));}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(records));}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function dateLabel(d){if(!d)return"Sem prazo";const [y,m,day]=d.split("-");return `${day}/${m}/${y}`;}
function notify(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2100);}
function render(){
 const total=records.length,done=records.filter(r=>r.status==="done").length,pending=total-done;
 $("#statTotal").textContent=total;$("#statDone").textContent=done;$("#statPending").textContent=pending;$("#navTotal").textContent=total;
 $("#doneBar").style.width=(total?done/total*100:0)+"%";$("#pendingBar").style.width=(total?pending/total*100:0)+"%";
 const categories=[...new Set(records.map(r=>r.category))].sort();const selected=$("#categoryFilter").value;
 $("#categoryFilter").innerHTML='<option value="all">Todas as categorias</option>'+categories.map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
 $("#categoryFilter").value=categories.includes(selected)?selected:"all";
 const term=$("#search").value.trim().toLocaleLowerCase("pt-BR"),status=$("#statusFilter").value,cat=$("#categoryFilter").value;
 const list=records.filter(r=>{
 const matches=(r.title+" "+r.description+" "+r.category).toLocaleLowerCase("pt-BR").includes(term);
 return matches&&(status==="all"||r.status===status)&&(cat==="all"||r.category===cat)&&(activeFilter==="all"||r.status===activeFilter);
 }).sort((a,b)=>b.created-a.created);
 $("#recordCount").textContent=list.length;$("#recordsBody").innerHTML="";
 $("#empty").hidden=list.length>0;
 list.forEach(r=>{
  const tr=document.createElement("tr");
  const priority=r.priority==="high"?"Alta":r.priority==="low"?"Baixa":"Normal";
  const pClass=r.priority==="high"?"priority-high":r.priority==="low"?"priority-low":"priority-normal";
  const statusText=r.status==="done"?"Concluído":"Pendente";
  tr.innerHTML=`<td><div class="activity-cell"><span class="activity-icon">${iconFor(r.category)}</span><div class="activity-copy"><b>${escapeHTML(r.title)}</b><small>${escapeHTML(r.description||"Sem descrição")}</small></div></div></td><td><span class="category-pill">${escapeHTML(r.category)}</span></td><td>${dateLabel(r.date)}</td><td><span class="priority-pill ${pClass}">${priority}</span></td><td><span class="status-pill ${r.status==="done"?"status-done":"status-pending"}">${statusText}</span></td><td><div class="actions"><button title="Editar registro" aria-label="Editar registro" data-edit="${r.id}">✎</button><button class="delete" title="Excluir registro" aria-label="Excluir registro" data-delete="${r.id}">×</button></div></td>`;
  $("#recordsBody").append(tr);
 });
 $("#tableInfo").textContent=`Exibindo ${list.length} de ${total} registro(s)`;
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));
 $("#crumbName").textContent=activeFilter==="all"?"Visão geral":activeFilter==="done"?"Concluídas":"Pendentes";
}
function iconFor(cat){return ({Estudos:"▤",Pessoal:"✦",Trabalho:"▣",Casa:"⌂",Lazer:"☼"})[cat]||"✳";}
function openForm(record=null){
 editingId=record?.id||null;$("#recordForm").reset();$("#dialogTitle").textContent=record?"Editar registro":"Cadastrar atividade";
 if(record){$("#title").value=record.title;$("#description").value=record.description||"";$("#category").value=record.category;$("#date").value=record.date||"";$("#priority").value=record.priority;$("#status").value=record.status;}
 else $("#status").value="pending";
 $("#recordDialog").showModal();$("#title").focus();
}
function closeForm(){$("#recordDialog").close();}
$("#newBtn").addEventListener("click",()=>openForm());$("#emptyNew").addEventListener("click",()=>openForm());
$("#closeDialog").addEventListener("click",closeForm);$("#cancelDialog").addEventListener("click",closeForm);
$("#recordForm").addEventListener("submit",e=>{
 e.preventDefault();const title=$("#title").value.trim();if(!title)return;
 const data={title,description:$("#description").value.trim(),category:$("#category").value,date:$("#date").value,priority:$("#priority").value,status:$("#status").value};
 if(editingId){const item=records.find(r=>r.id===editingId);Object.assign(item,data);notify("Registro atualizado com sucesso!");}
 else{records.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),...data,created:Date.now()});notify("Registro cadastrado com sucesso!");}
 save();closeForm();render();
});
$("#recordsBody").addEventListener("click",e=>{
 const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
 if(edit){const record=records.find(r=>r.id===edit.dataset.edit);if(record)openForm(record);}
 if(del){deletingId=del.dataset.delete;$("#deleteDialog").showModal();}
});
$("#keepRecord").addEventListener("click",()=>$("#deleteDialog").close());
$("#confirmDelete").addEventListener("click",()=>{records=records.filter(r=>r.id!==deletingId);save();$("#deleteDialog").close();render();notify("Registro excluído.");});
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;render();}));
["#search","#statusFilter","#categoryFilter"].forEach(s=>$(s).addEventListener(s==="#search"?"input":"change",render));
$("#resetDemo").addEventListener("click",()=>{if(confirm("Restaurar os cinco registros fictícios iniciais?")){records=DEMO.map(x=>({...x,created:Date.now()+Math.random()}));save();render();notify("Dados de demonstração restaurados.");}});
$("#exportBtn").addEventListener("click",()=>{
 const blob=new Blob([JSON.stringify(records,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="organizaja-dados-ficticios.json";a.click();URL.revokeObjectURL(url);notify("Arquivo de demonstração exportado.");
});
$("#todayLabel").textContent=new Date().toLocaleDateString("pt-BR",{day:"numeric",month:"short",year:"numeric"});
render();
