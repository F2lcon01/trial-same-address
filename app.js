const K='trial_saved_v1',show=()=>{document.getElementById('saved').textContent=localStorage.getItem(K)||'لا شيء'};
document.getElementById('b').onclick=()=>{localStorage.setItem(K,new Date().toISOString());show()};show();
navigator.serviceWorker.register('sw.js').then(r=>r.update());navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());
