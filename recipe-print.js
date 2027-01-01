/* Dedicated, non-destructive A4 print view. */
(function () {
  const cleanText = el => (el?.textContent || '').replace(/\s+/g, ' ').trim();
  const heading = el => /^H[1-6]$/.test(el.tagName) ||
    (el.tagName === 'P' && cleanText(el).length < 100);
  const preparation = el => heading(el) && /^(?:Zubereitung|Vorbereitung|Herstellung)(?:\b|\s|:)/i.test(cleanText(el));
  const ingredients = el => heading(el) && /^Zutaten(?:\b|\s|:)/i.test(cleanText(el));
  // Notes belong to the online recipe, not to the kitchen printout.
  const noteLabel = /^(?:Hinweise?|Anmerkungen?|Notiz(?:en)?|Tipps?|Entwicklung|Erfahrungen?|Varianten|Quellen?)(?:\s*[:–—-]|\s*$|\s+vom\b)/i;
  const noteSection = /^(?:Hinweise?|Anmerkungen?|Notiz(?:en)?|Tipps?|Entwicklung|Erfahrungen?|Varianten|Quellen?)\s*:?$/i;
  function omitPrintNotes(article) {
    // Keep explicitly marked essential metadata, e.g. the total cooking time.
    const extra = [...article.querySelectorAll('[data-print-summary]')].map(el => el.dataset.printSummary.trim()).filter(Boolean);
    article.querySelectorAll('.note, .tip, .print-omit, [data-print="omit"]').forEach(el => el.remove());
    let skip = false;
    for (const el of [...article.children]) {
      const t = cleanText(el);
      const isHeading = /^H[1-6]$/.test(el.tagName) ||
        (el.tagName === 'P' && /^(?:Zutaten|Zubereitung|Vorbereitung|Herstellung|Servieren|Anrichten|Verwendung|Aufbewahrung|Haltbarkeit|Einfrieren)(?:\b|\s|:)/i.test(t) && t.length < 65);
      if (isHeading) skip = false;
      if ((el.tagName === 'P' || /^H[1-6]$/.test(el.tagName)) && noteSection.test(t)) {
        skip = true;
        el.remove();
      } else if (skip || ((el.tagName === 'P' || /^H[1-6]$/.test(el.tagName)) && noteLabel.test(t))) {
        el.remove();
      }
    }
    return extra;
  }
  function ornament() {
    const node = document.createElement('div');
    node.className = 'print-flourish';
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 32" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><g id="vine"><path d="M104 17C89 4 77 5 64 16S37 25 25 15 8 11 4 16M95 13C86 3 81 2 76 5c-1 6 6 10 15 10M72 12C63 1 54 3 52 6c2 6 9 10 16 8M58 19C49 28 40 29 36 25c2-6 10-7 17-6M29 17C20 11 14 5 9 8c0 5 4 8 11 8M91 18C83 26 76 27 72 24c3-5 8-7 15-6"/></g><g transform="translate(220 0) scale(-1 1)"><path d="M104 17C89 4 77 5 64 16S37 25 25 15 8 11 4 16M95 13C86 3 81 2 76 5c-1 6 6 10 15 10M72 12C63 1 54 3 52 6c2 6 9 10 16 8M58 19C49 28 40 29 36 25c2-6 10-7 17-6M29 17C20 11 14 5 9 8c0 5 4 8 11 8M91 18C83 26 76 27 72 24c3-5 8-7 15-6"/></g><path d="M110 15C99 8 106 2 110 4c4-2 11 4 0 11ZM110 17C99 24 106 30 110 28c4 2 11-4 0-11ZM108 16C100 7 94 15 101 19c3 2 6-1 7-3ZM112 16C120 7 126 15 119 19c-3 2-6-1-7-3Z"/><circle cx="110" cy="16" r="1.7" fill="currentColor" stroke="none"/></svg>';
    return node;
  }
  function sectionHeading(el) {
    if (el.tagName !== 'P') return el;
    const h = document.createElement('h3');
    while (el.firstChild) h.append(el.firstChild);
    el.replaceWith(h);
    return h;
  }
  function makeSheet(recipe) {
    const article = recipe.querySelector('article').cloneNode(true);
    article.querySelectorAll('.recipe-pdf-button, .recipe-heading-logo, button').forEach(el => el.remove());
    const extra = omitPrintNotes(article);
    const existing = article.querySelector('h2');
    const title = cleanText(existing) || cleanText(recipe.querySelector('summary')).replace(/\s*·?\s*(?:Testrezept|Rezept) öffnen\s*$/i, '');
    const sheet = document.createElement('div');
    sheet.className = 'recipe-print-sheet';
    const masthead = document.createElement('div');
    masthead.className = 'print-masthead';
    const titleBox = document.createElement('div');
    titleBox.className = 'print-title-box';
    const h = document.createElement('h1');
    h.textContent = title;
    titleBox.append(h);
    let sub = article.querySelector('.sub');
    if (extra.length) {
      if (!sub) { sub = document.createElement('p'); sub.className = 'sub'; }
      sub.append(document.createTextNode((cleanText(sub) ? ' · ' : '') + extra.join(' · ')));
    }
    if (sub) titleBox.append(sub);
    masthead.append(titleBox);
    const photo = article.querySelector('.recipe-photo');
    if (photo) { photo.loading = 'eager'; masthead.append(photo); }
    const logo = document.createElement('img');
    logo.className = 'print-emblem';
    logo.src = 'logo-chef.webp'; logo.alt = 'Fancy-Shit-Dinner';
    masthead.append(logo);
    if (existing) { const wrap = existing.closest('.recipe-heading-with-logo'); (wrap || existing).remove(); }
    else {
      const first = article.firstElementChild;
      if (first?.tagName === 'P' && cleanText(first).toLowerCase() === title.toLowerCase()) first.remove();
    }
    const body = document.createElement('div');
    body.className = 'print-recipe-content';
    body.append(...article.childNodes);
    sheet.append(masthead, body);
    // Group only the consecutive ingredient blocks before preparation. Preserve source order;
    // later interleaved ingredient/preparation sections (e.g. Käsespätzle) stay intact.
    const children = [...body.children];
    let end = children.findIndex(preparation);
    if (end < 0) end = children.findIndex(el => el.tagName === 'OL');
    if (end < 0) end = children.length;
    const firstList = children.findIndex((el, i) => i < end && el.tagName === 'UL');
    if (firstList >= 0) {
      let start = firstList;
      while (start > 0 && (ingredients(children[start-1]) ||
        (heading(children[start-1]) && (children[start-1].tagName !== 'P' || cleanText(children[start-1]).length < 65)))) start--;
      let last = firstList;
      for (let i = firstList+1; i < end; i++) if (children[i].tagName === 'UL') last = i;
      const group = document.createElement('div');
      group.className = 'print-ingredients';
      body.insertBefore(ornament(), children[start]);
      body.insertBefore(group, children[start]);
      for (let i = start; i <= last; i++) {
        const el = children[i];
        if (el.tagName === 'P' && heading(el) && (ingredients(el) || children[i+1]?.tagName === 'UL')) group.append(sectionHeading(el));
        else group.append(el);
      }
    } else {
      body.prepend(ornament());
    }
    const prep = [...body.children].find(preparation);
    if (prep) {
      body.insertBefore(ornament(), prep);
      sectionHeading(prep);
    } else if (end < children.length && children[end]?.parentNode === body) {
      body.insertBefore(ornament(), children[end]);
    }
    // Normalise legacy recipe step titles without altering any text.
    for (const p of body.querySelectorAll(':scope > p')) {
      if (/^\d+\.\s+[^.!?]{2,100}$/.test(cleanText(p))) p.classList.add('print-step-title');
    }
    sheet.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
    return sheet;
  }
  async function readyImage(img) {
    if (!img.complete) await Promise.race([new Promise(resolve => {
      img.addEventListener('load', resolve, {once:true});
      img.addEventListener('error', resolve, {once:true});
    }), new Promise(resolve => setTimeout(resolve, 2000))]);
    if (img.naturalWidth) await img.decode().catch(()=>{});
  }
  window.prepareRecipePrint = async function(recipe) {
    document.querySelectorAll('.recipe-print-sheet').forEach(el=>el.remove());
    const sheet = makeSheet(recipe);
    document.body.append(sheet);
    await Promise.all([document.fonts.load('32pt "Fleur De Leah"'), document.fonts.load('400 11pt Nunito'), document.fonts.load('700 11pt Nunito'), ...[...sheet.querySelectorAll('img')].map(readyImage)]).catch(()=>{});
    const group = sheet.querySelector('.print-ingredients');
    const count = group?.querySelectorAll('li').length || 0;
    const columns = count > 26 ? [2,3] : count > 6 ? [2] : [1];
    const pageHeight = 277 * 96 / 25.4;
    const variants = [];
    // Try single-column first at comfortable size, then columns, then progressively tighten.
    for (let density=0; density<=4; density++) {
      for (const col of (density===0 ? [1,...columns.filter(c=>c!==1)] : columns)) variants.push([density,col]);
    }
    let best = variants[variants.length-1];
    for (const [density,col] of variants) {
      sheet.dataset.density=String(density); sheet.dataset.columns=String(col);
      if (sheet.getBoundingClientRect().height <= pageHeight-4) { best=[density,col]; break; }
    }
    sheet.dataset.density=String(best[0]); sheet.dataset.columns=String(best[1]);
    // If even minimum sizing cannot fit, use readable type and natural page breaks.
    if (sheet.getBoundingClientRect().height > pageHeight-4) {
      sheet.dataset.density='1';
      sheet.dataset.columns=String(columns[0]);
    }
    return sheet;
  };
  window.printRecipe = async function(recipe) {
    const sheet = await window.prepareRecipePrint(recipe);
    document.body.classList.add('printing-recipe-sheet');
    const cleanup=()=>{sheet.remove();document.body.classList.remove('printing-recipe-sheet');window.removeEventListener('afterprint',cleanup)};
    window.addEventListener('afterprint',cleanup);
    try { window.print(); } catch(e) { cleanup(); throw e; }
  };
})();
