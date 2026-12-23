/* Menu button for phones and tablets */
(function(){
  var links=document.querySelector(".nav-links"),nav=links&&links.parentNode;if(!links)return;
  links.id='site-menu';
  var b=document.createElement('button');b.type='button';b.className='menu-btn';
  b.setAttribute('aria-controls','site-menu');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  function set(o){nav.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}
  set(false);nav.appendChild(b);
  b.addEventListener('click',function(){set(!nav.classList.contains('open'));});
  links.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))set(false);});
})();
