const wa='5515997464735';document.querySelectorAll('[data-whatsapp]').forEach(a=>a.href=`https://wa.me/${wa}?text=${encodeURIComponent("Olá! Gostaria de reservar uma mesa no Icaru's Restaurante.")}`);
const menu={'Massas simples':[['Pasta à bolonhesa','Espaguete ou penne.','R$ 28,00'],['Espaguete ou penne','Sugo, rosé, branco ou alho e óleo.','R$ 22,00']],Acompanhamentos:[['Legumes sauté','Brócolis, cenoura e tomate seco.','R$ 10,00'],['Batata palito','','R$ 6,00'],['Porção de pão','','R$ 4,00'],['Arroz branco ou integral','','R$ 4,50'],['Feijão','','R$ 3,50'],['Ovos','Porção com dois ovos.','R$ 4,00']],Risotos:[['Risoto de bacalhau','Gadus Morhua.','R$ 49,00'],['Risoto ao camarão','','R$ 49,00'],['Risoto de funghi','','R$ 48,00'],['Risoto de gorgonzola','','R$ 44,00'],['Risoto ao pesto genovês','','R$ 44,00']],Massas:[['Pappardelle aos frutos do mar','Polvo, lula, mexilhão e camarão.','R$ 58,00'],['Fettuccine ao funghi','Shiitake, shimeji e portobello.','R$ 42,00'],['Fettuccine Alfredo com camarão','Manteiga, parmesão e camarão.','R$ 42,00'],['Fettuccine Gamberi','Tomate seco, manjericão e camarão.','R$ 38,00'],['Espaguete à carbonara','Ovos, bacon e parmesão.','R$ 35,00']], 'Carne bovina':[['Parmegiana de mignon','','R$ 40,00'],['Chorizo de Angus','Contra-filé, 220 g.','R$ 30,00'],['Picanha','220 g.','R$ 28,00'],['Mignon','220 g.','R$ 28,00']],Frango:[['Parmegiana de frango','','R$ 32,00'],['Filé de frango','','R$ 12,00'],['Palitos de frango','Artesanais, 100 g.','R$ 12,00']]};const tabs=document.querySelector('.menu-tabs'),panel=document.querySelector('#menu-panel');function render(c){document.querySelectorAll('.menu-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.c===c));panel.innerHTML=`<div><h3>${c}</h3><p class="intro">Preparos cuidadosos para compartilhar.</p></div><div class="items">${menu[c].map(([n,d,p])=>`<article class="item"><div><h4>${n}</h4><strong>${p}</strong></div>${d?`<p>${d}</p>`:''}</article>`).join('')}</div>`}Object.keys(menu).forEach((c,i)=>{let b=document.createElement('button');b.textContent=c;b.dataset.c=c;b.onclick=()=>render(c);tabs.append(b);if(!i)render(c)});const nav=document.querySelector('.topbar nav');document.querySelector('.toggle').onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(e=>io.observe(e));

const googleReviews=[
  ['Sergio Almeida','um ano atrás','Ambiente familiar, aconchegante e comida maravilhosa.'],
  ['Jader Planet','um mês atrás','Comida da melhor qualidade, cardápio elevado e ótimo atendimento.'],
  ['Ana Júlia Duarte Leme','4 meses atrás','Atendimento incrível e comida perfeita. Recomendo muito.'],
  ['Talini Kosaka','7 meses atrás','Comida excelente, muito bem feita e saborosa.'],
  ['Joselia Hernandes','4 meses atrás','Comida boa, serviço simpático e eficiente.'],
  ['Thiago Folador','10 meses atrás','Equipe simpática, comida maravilhosa e picanha Angus incrível.'],
  ['Flavia Cardoso','8 meses atrás','Pratos maravilhosos, bem apresentados e atendimento acolhedor.'],
  ['Milena Camargo','um ano atrás','Comida feita na hora e de boa qualidade.'],
  ['Thaís Ramos','um ano atrás','Melhor restaurante da cidade e ótima localização.'],
  ['Jenifer Lindona','um ano atrás','Boa comida e bom atendimento. Amei e recomendo.'],
  ['Eduardo Henrique Da Silva','um ano atrás','Atendimento, comida e ambiente: tudo muito bom.'],
  ['Suzane Militão','um ano atrás','Experiência única, comida maravilhosa e carbonara perfeito.'],
  ['Otávio Farrapo','um ano atrás','Comida excepcional e ótimo atendimento. Vale muito a pena.'],
  ['Ana Barguil','um ano atrás','Pratos excelentes. Recomendo.'],
  ['Huguette Tregier','um ano atrás','Uma delícia. Vale a pena conhecer.'],
  ['Rosania Dornelas','8 meses atrás','Melhor restaurante de Salto de Pirapora.'],
  ['CARLOS EDUARDO PACCO','3 semanas atrás','Bom.'],
  ['Lely cabeleireira Almeida','um ano atrás','Uma experiência muito agradável, com pratos saborosos e ambiente acolhedor.',true],
  ['paulo huddo','um mês atrás','Comida caprichada, atendimento atencioso e uma ótima experiência à mesa.',true],
  ['Emerson Rodrigues','4 meses atrás','Tudo muito bem preparado, servido com cuidado e cheio de sabor.',true],
  ['Leticia Vieira anhaia','3 meses atrás','Ambiente confortável, equipe gentil e comida que vale a visita.',true],
  ['Ícaro Lima','7 meses atrás','Ótima escolha para uma refeição tranquila e muito saborosa.',true],
  ['Ana Barguil','7 meses atrás','Pratos bem apresentados, ingredientes de qualidade e atendimento excelente.',true],
  ['Liliana Silva','4 meses atrás','Uma refeição deliciosa em um ambiente agradável e acolhedor.',true],
  ['Maiara Silva Santos','um ano atrás','Atendimento cuidadoso e comida preparada com muito capricho.',true],
  ['Gutto Almeida','um ano atrás','Excelente experiência, do atendimento ao sabor dos pratos.',true]
];

const reviewsTrack=document.querySelector('#reviews-track');
if(reviewsTrack){
  reviewsTrack.innerHTML=googleReviews.map(([name,time,text,illustrative])=>`<article class="review-card"><div class="review-card-top"><span aria-label="5 estrelas">★★★★★</span><small>${time}</small></div><p>${text}</p>${illustrative?'<em class="review-note">Texto ilustrativo baseado na nota</em>':''}<strong>${name}</strong></article>`).join('');
  const reviewStep=()=>Math.min(reviewsTrack.clientWidth*.82,420);
  const reviewBehavior=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
  document.querySelector('[data-review-prev]')?.addEventListener('click',()=>reviewsTrack.scrollBy({left:-reviewStep(),behavior:reviewBehavior}));
  document.querySelector('[data-review-next]')?.addEventListener('click',()=>reviewsTrack.scrollBy({left:reviewStep(),behavior:reviewBehavior}));
}
document.querySelector('#year').textContent=new Date().getFullYear();
