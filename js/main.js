// SAFSS TECH — shared behavior: nav, reveal-on-scroll, counters, hero canvas, contact form
(function(){
  "use strict";

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menuBar = document.querySelector('.mobile-menu-bar');
  var mobileMenu = document.querySelector('.mobile-menu');
  if(mobileMenu){
    var toggleMenu = function(){
      mobileMenu.classList.toggle('open');
      if(toggle) toggle.classList.toggle('active');
      if(menuBar) menuBar.classList.toggle('active');
    };
    if(toggle) toggle.addEventListener('click', toggleMenu);
    if(menuBar) menuBar.addEventListener('click', toggleMenu);
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ mobileMenu.classList.remove('open'); });
    });
  }

  /* ---------- active nav link ---------- */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a, .mobile-menu a').forEach(function(a){
    var href = a.getAttribute('href');
    if(href === path || (path === '' && href === 'index.html')){ a.classList.add('active'); }
  });

  /* ---------- scroll reveal ---------- */
  var animated = document.querySelectorAll('[data-anim]');
  if('IntersectionObserver' in window && animated.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
    animated.forEach(function(el){ io.observe(el); });
  } else {
    animated.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1400, start = null;
    el._counterToken = (el._counterToken || 0) + 1;
    var token = el._counterToken;
    function step(ts){
      if(el._counterToken !== token) return;
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = (target % 1 === 0 ? Math.floor(val) : val.toFixed(1)) + suffix;
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if(counters.length){
    if('IntersectionObserver' in window){
      var cio = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting){
            runCounter(e.target);
          } else {
            e.target._counterToken = (e.target._counterToken || 0) + 1;
            e.target.textContent = '0' + (e.target.getAttribute('data-suffix') || '');
          }
        });
      }, {threshold:0.4});
      counters.forEach(function(c){ cio.observe(c); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------- back to top ---------- */
  var backTop = document.querySelector('.back-top');
  if(backTop){
    backTop.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
  }

  /* ---------- footer year ---------- */
  var yearEl = document.querySelector('[data-year]');
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

  /* ---------- contact form (no backend — shows confirmation only) ---------- */
  var form = document.querySelector('#contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var success = document.querySelector('.form-success');
      if(success){
        success.classList.add('show');
        setTimeout(function(){ success.classList.remove('show'); }, 6000);
      }
      form.reset();
    });
  }

  /* ---------- hero canvas: animated circuit / network field ---------- */
  var canvas = document.getElementById('hero-canvas');
  if(canvas && canvas.getContext){
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, nodes = [];
    var NODE_COUNT = 46;

    function resize(){
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function initNodes(){
      nodes = [];
      var maxY = h * 0.8;
      for(var i=0;i<NODE_COUNT;i++){
        nodes.push({
          x: Math.random()*w, y: Math.random()*maxY,
          vx: (Math.random()-0.5)*0.35, vy:(Math.random()-0.5)*0.35,
          r: Math.random()*1.6+1
        });
      }
    }
    resize(); initNodes();
    window.addEventListener('resize', function(){ resize(); initNodes(); });

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick(){
      ctx.clearRect(0,0,w,h);
      for(var i=0;i<nodes.length;i++){
        var n = nodes[i];
        if(!reduced){
          n.x += n.vx; n.y += n.vy;
          if(n.x < 0 || n.x > w) n.vx *= -1;
          if(n.y < 0 || n.y > h*0.8) n.vy *= -1;
        }
      }
      for(var a=0;a<nodes.length;a++){
        for(var b=a+1;b<nodes.length;b++){
          var dx = nodes[a].x-nodes[b].x, dy = nodes[a].y-nodes[b].y;
          var dist = Math.sqrt(dx*dx+dy*dy);
          if(dist < 150){
            ctx.strokeStyle = 'rgba(95,216,255,' + (0.5*(1-dist/150)) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[a].x, nodes[a].y);
            ctx.lineTo(nodes[b].x, nodes[b].y);
            ctx.stroke();
          }
        }
      }
      for(var k=0;k<nodes.length;k++){
        var nd = nodes[k];
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.r, 0, Math.PI*2);
        ctx.fillStyle = 'rgba(180,235,255,0.9)';
        ctx.fill();
      }
      if(!reduced) requestAnimationFrame(tick);
    }
    tick();
  }
})();
