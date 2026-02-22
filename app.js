const products = [
  {id:1,title:'Floral Summer Dress',category:'Dress',price:29.99,img:'C:/Users/Lenovo/Desktop/abc/photo.jpg'},
  {id:2,title:'Evening Gown',category:'Dress',price:79.00,img:'C:/Users/Lenovo/Desktop/abc/OIP (4).webp'},
  {id:3,title:'Gentle Face Cream',category:'Skincare',price:14.5,img:'C:/Users/Lenovo/Desktop/abc/3.jpg'},
  {id:4,title:'Vitamin C Serum',category:'Skincare',price:22.0,img:'C:/Users/Lenovo/Desktop/abc/la.webp'},
  {id:5,title:'Scented Candle Set',category:'Home',price:18.99,img:'C:/Users/Lenovo/Desktop/abc/5.jpg'},
  {id:6,title:'Throw Pillow',category:'Home',price:12.5,img:'C:/Users/Lenovo/Desktop/abc/6.jpg'},
  {id:7,title:'Casual Shirt',category:'Dress',price:24.0,img:'https://via.placeholder.com/300x200?text=Dress+3'},
  {id:8,title:'Hand Cream Trio',category:'Skincare',price:19.99,img:'C:/Users/Lenovo/Desktop/abc/8.jpg'},
  {id:9,title:'Kitchen Towels',category:'Home',price:9.5,img:'C:/Users/Lenovo/Desktop/abc/9.webp'}
];

const qs = s => document.querySelector(s);
let cart = JSON.parse(localStorage.getItem('fc_cart')||'[]');

function init(){
  renderProducts('All');
  bindUI();
  updateCartCount();
}

function bindUI(){
  document.querySelectorAll('.cats button').forEach(btn=>{
    btn.addEventListener('click',e=>{
      document.querySelectorAll('.cats button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.cat);
    })
  });
  qs('#search').addEventListener('input',e=>renderProducts(getActiveCat(), e.target.value));
  qs('#cartBtn').addEventListener('click',()=>qs('#cartModal').classList.remove('hidden'));
  qs('#closeCart').addEventListener('click',()=>qs('#cartModal').classList.add('hidden'));
  qs('#checkout').addEventListener('click',()=>{alert('Checkout is demo-only.');});
  qs('#registerBtn').addEventListener('click',()=>qs('#registerModal').classList.remove('hidden'));
  qs('#closeRegister').addEventListener('click',()=>qs('#registerModal').classList.add('hidden'));
  qs('#registerForm').addEventListener('submit',onRegister);
  qs('#loginBtn').addEventListener('click',()=>qs('#loginModal').classList.remove('hidden'));
  qs('#closeLogin').addEventListener('click',()=>qs('#loginModal').classList.add('hidden'));
  qs('#loginForm').addEventListener('submit',onLogin);
  qs('#logoutBtn').addEventListener('click',onLogout);
}

function getActiveCat(){
  return document.querySelector('.cats .active')?.dataset.cat || 'All';
}

function renderProducts(category, q=''){
  const list = qs('#products'); list.innerHTML='';
  let showing = products.filter(p=> (category==='All' || p.category===category));
  if(q) showing = showing.filter(p=>p.title.toLowerCase().includes(q.toLowerCase()));
  showing.forEach(p=>{
    const card = document.createElement('article'); card.className='card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div class="card-body">
        <div class="card-title">${p.title}</div>
        <div class="card-meta">${p.category}</div>
        <div class="card-price">$${p.price.toFixed(2)}</div>
        <div class="card-actions">
          <button data-id="${p.id}" class="add">Add to cart</button>
        </div>
      </div>`;
    list.appendChild(card);
  });
  document.querySelectorAll('.add').forEach(b=>b.addEventListener('click',e=>addToCart(Number(e.target.dataset.id))));
}

function addToCart(id){
  const p = products.find(x=>x.id===id); if(!p) return;
  const item = cart.find(i=>i.id===id);
  if(item) item.qty++;
  else cart.push({id:p.id,title:p.title,price:p.price,qty:1});
  saveCart(); updateCartCount();
  alert('Added to cart');
}

function saveCart(){ localStorage.setItem('fc_cart', JSON.stringify(cart)); }

function updateCartCount(){ qs('#cartCount').textContent = cart.reduce((s,i)=>s+i.qty,0); renderCart(); }

function renderCart(){
  const wrap = qs('#cartItems'); wrap.innerHTML='';
  if(cart.length===0){ wrap.innerHTML='<p>Your cart is empty.</p>'; qs('#cartTotal').textContent='$0.00'; return; }
  cart.forEach(i=>{
    const el = document.createElement('div'); el.className='cart-row';
    el.innerHTML = `${i.title} — $${i.price.toFixed(2)} x ${i.qty} <button data-id="${i.id}" class="rm">Remove</button>`;
    wrap.appendChild(el);
  });
  wrap.querySelectorAll('.rm').forEach(b=>b.addEventListener('click',e=>{ removeFromCart(Number(e.target.dataset.id)); }));
  const total = cart.reduce((s,i)=>s + i.price * i.qty,0);
  qs('#cartTotal').textContent = '$'+total.toFixed(2);
}

function removeFromCart(id){ cart = cart.filter(i=>i.id!==id); saveCart(); updateCartCount(); }

function onRegister(e){
  e.preventDefault(); const fm = e.target;
  const user = {name:fm.name.value,email:fm.email.value,password:fm.password.value,address:fm.address.value};
  localStorage.setItem('fc_user', JSON.stringify(user));
  alert('Account created — demo stored locally.');
  qs('#registerModal').classList.add('hidden'); fm.reset();
  updateAuthUI();
}
function onLogin(e){
  e.preventDefault();
  const fm = e.target;
  const email = fm.email.value;
  const password = fm.password.value;
  const user = JSON.parse(localStorage.getItem('fc_user'));
  if(user && user.email === email && user.password === password){
    localStorage.setItem('fc_logged_in', 'true');
    alert('Login successful!');
    qs('#loginModal').classList.add('hidden');
    fm.reset();
    updateAuthUI();
  }else{
    alert('Invalid credentials.');
  }
}

function onLogout(){
  localStorage.removeItem('fc_logged_in');
  updateAuthUI();
  alert('Logged out successfully.');
}

function updateAuthUI(){
  const loggedIn = localStorage.getItem('fc_logged_in') === 'true';
  qs('#loginBtn').style.display = loggedIn ? 'none' : '';
  qs('#registerBtn').style.display = loggedIn ? 'none' : '';
  qs('#logoutBtn').style.display = loggedIn ? '' : 'none';
}

window.addEventListener('DOMContentLoaded',()=>{
  init();
  updateAuthUI();
});
