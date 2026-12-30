(() => {
  const print = document.querySelector('#cv-print');
  print.hidden = false;
  print.onclick = () => window.print();
  const links = [...document.querySelectorAll('.cv-toc a')];
  const translation = document.querySelector('.language-switch');
  const url = translation.pathname;
  const sections = links.map(a => document.querySelector(a.hash));
  function update() {
    const reading = sections.findLastIndex(section => section.getBoundingClientRect().top < 155);
    links.forEach((link,i) => {
      if (i === reading) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    translation.href = url + (links.some(a => a.hash === location.hash) ? location.hash : '');
  }
  update();
  window.addEventListener('hashchange',update);
  window.addEventListener('scroll',update,{passive:true});
})();
