
window.RWStore = {
  get(key, fallback){ try { return JSON.parse(localStorage.getItem('rw_'+key)) ?? fallback; } catch(e){ return fallback; } },
  set(key, value){ localStorage.setItem('rw_'+key, JSON.stringify(value)); },
  cart(){ return this.get('cart', []); },
  wishlist(){ return this.get('wishlist', []); },
  addCart(id, size='M', color='Beige', qty=1){
    const cart=this.cart(), found=cart.find(x=>x.id===id&&x.size===size&&x.color===color);
    if(found) found.qty+=qty; else cart.push({id,size,color,qty});
    this.set('cart',cart);
  },
  toggleWish(id){ let w=this.wishlist(); w=w.includes(id)?w.filter(x=>x!==id):[...w,id]; this.set('wishlist',w); return w.includes(id); },
  money(n){ return new Intl.NumberFormat('uz-UZ').format(n)+' so‘m'; }
};
