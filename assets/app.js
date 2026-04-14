function brl(v){return "R$ " + Math.round(v).toLocaleString("pt-BR")}
function pct(v){return v.toFixed(1).replace(".", ",")+"%"}
function setRange(id,out){const e=document.getElementById(id),o=document.getElementById(out); if(e&&o)o.innerText=pct(parseFloat(e.value||0))}
function renderSimulator(){
 const vgv=+document.getElementById("vgv").value||0,d=+document.getElementById("discount").value||0,c=+document.getElementById("channel").value||0,v=+document.getElementById("velocity").value||0,m=+document.getElementById("mix").value||0;
 setRange("discount","discountVal"); setRange("channel","channelVal"); setRange("velocity","velocityVal"); setRange("mix","mixVal");
 const ld=vgv*(d/100),lc=vgv*(c/100),lv=vgv*(v/100),lm=vgv*(m/100),total=ld+lc+lv+lm,rec=total*0.58,marginNow=Math.max(11,24-((d+c+v+m)*0.62)),marginOpt=Math.min(28,marginNow+((d+c+v+m)*0.28)),protectedRev=vgv-(ld*0.35)-(lc*0.15);
 const max=Math.max(ld,lc,lv,lm,1), W=x=>Math.max(6,Math.round((x/max)*100));
 document.getElementById("lossTotal").innerText=brl(total); document.getElementById("recoverable").innerText=brl(rec); document.getElementById("marginNow").innerText=pct(marginNow); document.getElementById("marginOptimized").innerText=pct(marginOpt); document.getElementById("revenueProtected").innerText=brl(protectedRev);
 [["Discount",ld],["Channel",lc],["Velocity",lv],["Mix",lm]].forEach(([k,val])=>{document.getElementById("bar"+k).style.width=W(val)+"%";document.getElementById("bar"+k+"Val").innerText=brl(val);});
 const top=Math.max(ld,lc,lv,lm); let r=""; if(top===ld)r="Maior alavanca imediata: reduzir desconto sem base em elasticidade real."; else if(top===lc)r="Maior alavanca imediata: recalibrar canais de menor contribuição."; else if(top===lv)r="Maior alavanca imediata: revisar incentivos de aceleração."; else r="Maior alavanca imediata: reordenar a lógica de venda do mix."; document.getElementById("recommendation").innerText=r;
}
function sendLead(){
 const body=`Nome: ${document.getElementById("leadName")?.value||""}
Empresa: ${document.getElementById("leadCompany")?.value||""}
Email: ${document.getElementById("leadEmail")?.value||""}

VGV: ${document.getElementById("vgv").value}
Desconto: ${document.getElementById("discount").value}%
Canal: ${document.getElementById("channel").value}%
Velocidade: ${document.getElementById("velocity").value}%
Mix: ${document.getElementById("mix").value}%`;
 window.location.href="mailto:contact@profitos.ai?subject="+encodeURIComponent("ProfitOS — Solicitação de diagnóstico")+"&body="+encodeURIComponent(body)
}
function renderAgent(){
 const profile=document.getElementById("buyerProfile").value, price=+document.getElementById("unitPrice").value||0, area=+document.getElementById("unitArea").value||0, disc=+document.getElementById("agentDiscount").value||0, rent=+document.getElementById("futureRent").value||0, appr=+document.getElementById("appreciation").value||0, rate=+document.getElementById("finRate").value||0, years=+document.getElementById("finYears").value||0, income=+document.getElementById("monthlyIncome").value||0;
 const adjusted=price*(1-disc/100), psm=area>0?adjusted/area:0; document.getElementById("agentPrice").innerText=brl(adjusted); document.getElementById("agentPsm").innerText=brl(psm)+"/m²";
 let h="",sl="",sv="",db="",ins="",act="",s1="",s2="";
 if(profile==="investor"){
  const annual=rent*12, gy=adjusted>0?(annual/adjusted)*100:0, resale=adjusted*(1+appr/100);
  h="Perfil identificado: investidor com foco em renda e revenda."; sl="Yield bruto"; sv=pct(gy); db=gy>=6.5?"0,5%–1,5%":"1,5%–3,0%"; ins="Para investidor, desconto importa porque melhora preço por m², eleva yield e melhora o ponto de entrada para revenda."; act="Próxima melhor ação: argumentar por retorno, preço por m² e valorização futura."; s1="Yield anual estimado: "+pct(gy); s2="Preço potencial de revenda: "+brl(resale);
 } else {
  const mr=rate/100/12,n=years*12; let pay=0; if(mr>0&&n>0){pay=adjusted*(mr*Math.pow(1+mr,n))/(Math.pow(1+mr,n)-1)} const burden=income>0?(pay/income)*100:0;
  h="Perfil identificado: comprador para moradia com foco em financiamento e parcela."; sl="Comprometimento de renda"; sv=income>0?pct(burden):"N/D"; db=burden>32?"2,0%–4,0%":"0,5%–2,0%"; ins="Para moradia, desconto importa principalmente por acessibilidade, entrada, parcela e conforto financeiro no longo prazo."; act="Próxima melhor ação: focar em parcela, renda e segurança financeira."; s1="Parcela estimada: "+brl(pay); s2="Comprometimento de renda: "+(income>0?pct(burden):"N/D");
 }
 document.getElementById("agentHeadline").innerText=h; document.getElementById("agentScoreLabel").innerText=sl; document.getElementById("agentScoreValue").innerText=sv; document.getElementById("agentDiscountLabel").innerText=db; document.getElementById("agentInsight").innerText=ins; document.getElementById("agentAction").innerText=act; document.getElementById("agentScenario1").innerText=s1; document.getElementById("agentScenario2").innerText=s2;
}
document.addEventListener("DOMContentLoaded",()=>{["vgv","discount","channel","velocity","mix"].forEach(id=>{const e=document.getElementById(id); if(e)e.addEventListener("input",renderSimulator)});["buyerProfile","unitPrice","unitArea","agentDiscount","futureRent","appreciation","finRate","finYears","monthlyIncome"].forEach(id=>{const e=document.getElementById(id); if(e)e.addEventListener("input",renderAgent)}); if(document.getElementById("vgv")) renderSimulator(); if(document.getElementById("buyerProfile")) renderAgent();});
