// Beschriftet Tabellenzellen für die schmale Handy-Ansicht (CSS: .stack td::before { content: attr(data-l) }).
// Die Spaltenüberschrift der jeweiligen Zelle wird als data-l eingetragen, auch für später eingefügte Tabellen.
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})
