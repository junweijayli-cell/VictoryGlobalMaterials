(() => {
  if (!['victoryglobalmaterials.com', 'www.victoryglobalmaterials.com'].includes(location.hostname)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-G62KT54MPQ');
  document.addEventListener('click', event => {
    const a=event.target.closest('a[href]');
    if (a && a.href.startsWith('https://wa.me/')) window.gtag('event','whatsapp_click',{page_path:location.pathname});
    else if (a && a.getAttribute('href').startsWith('mailto:')) window.gtag('event','email_click',{page_path:location.pathname});
  });
  document.addEventListener('submit', event => { if(event.target.matches('.contact-form')) window.gtag('event','enquiry_form_submit',{page_path:location.pathname}); });
  if (location.pathname === '/thank-you.html') window.gtag('event','enquiry_confirmation',{page_path:location.pathname});
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-G62KT54MPQ';
  document.head.append(script);
})();
