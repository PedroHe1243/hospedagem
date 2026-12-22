var n=new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"})),d=n.getDay(),h=n.getHours()+n.getMinutes()/60;
var a=d>0&&d<6&&h>=8&&h<18&&!(d==1&&h>=13&&h<14);
document.querySelector('[data-d="'+d+'"]').className="hoje";document.getElementById("st").textContent=a?"Aberto agora":"Fechado agora";
document.getElementById("f").onsubmit=function(e){e.preventDefault();var v=this.elements;location.href="https://wa.me/5561982413121?text="+encodeURIComponent("Olá, meu nome é "+v.n.value+". Quero agendar: "+v.s.value+". Melhor período: "+v.t.value+".")};
