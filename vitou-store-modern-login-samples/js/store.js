const TELEGRAM_USERNAME = 'Vitouhuot';

function render(list){
  const grid = document.getElementById('grid');
  if(!list.length){ grid.innerHTML='<div class="empty">មិនមានផលិតផលនៅឡើយទេ</div>'; return; }
  grid.innerHTML = list.map(p => `
    <article class="card">
      <img src="${p.image || '/assets/icon-key.svg'}" alt="${p.name}"/>
      <div class="body">
        <span class="badge">${p.tag||'Digital'}</span>
        <h3>${p.name}</h3>
        <div class="price">$${money(p.price)}</div>
        <button class="btn btn-primary" onclick="buy('${encodeURIComponent(p.name)}','${money(p.price)}')">ទិញតាម Telegram</button>
      </div>
    </article>
  `).join('');
}

function buy(name, price){
  const text = encodeURIComponent(`Hello, I want to buy: ${decodeURIComponent(name)} ($${price})`);
  window.open(`https://t.me/${TELEGRAM_USERNAME}?text=${text}`, '_blank');
}

function init(){
  const q = document.getElementById('search');
  render(getProducts());
  q.addEventListener('input', e=>{
    const s = e.target.value.toLowerCase();
    const filtered = getProducts().filter(p =>
      (p.name||'').toLowerCase().includes(s) || (p.tag||'').toLowerCase().includes(s)
    );
    render(filtered);
  });
}
document.addEventListener('DOMContentLoaded', init);
