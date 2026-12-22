/* Grupo Varoj · Medios locales. Las claves de producto coinciden con app.js. */
const VarojMedia = (() => {
  'use strict';
  const lang = () => document.documentElement.lang === 'en' ? 1 : 0;
  const t = (es, en) => lang() ? en : es;
  const safe = str => String(str).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const icon = (name, size=20) => {
    const drawing = {
      play: '<path fill="currentColor" stroke="none" d="M6 3.8a1 1 0 0 1 1.5-.86l13 8.2a1 1 0 0 1 0 1.72l-13 8.2A1 1 0 0 1 6 20.2Z"/>',
      photos:'<rect x="6" y="3" width="15" height="15" rx="2"/><path d="m6 14 4-4 4 4 3-3 4 4M3 7v12a2 2 0 0 0 2 2h12"/><circle cx="16" cy="7.3" r="1.1"/>',
      prev: '<path d="m14.5 5-7 7 7 7"/>', next: '<path d="m9.5 5 7 7-7 7"/>',
      down:'<path d="m5 9 7 7 7-7"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
      full:'<path d="M8 4H4v4M16 4h4v4M4 16v4h4M20 16v4h-4"/>'
    };
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${drawing[name]}</svg>`;
  };
  const media = {};
  // Fotografía, textos accesibles, proporción visible, punto focal y luz en pantalla.
  function photo(id,es,en,ratio,position='50% 50%',filter='none',src='assets/fotos/'+id+'.webp') {
    media[id] = {src, captions:[es,en],ratio,position,filter};
  }
  function film(id,span,es,en,position='50% 50%') {
    media[id]={src:'assets/videos/'+id+'.webp',movie:'assets/videos/'+id+'.mp4',span,captions:[es,en],position,filter:'none'};
  }
  film('vuelo','2:37','Vista aérea de los cultivos y los caminos entre parcelas.','An aerial view of the crops and the paths between fields.');
  film('cosecha','0:38','Traslado de los racimos por cable entre las plantas.','Bunches travel on an overhead cable through the plantation.','50% 46%');
  film('recepcion','0:16','Los racimos llegan al área de selección.','Bunches arrive at the sorting area.','50% 58%');
  film('limones','0:06','Limones verdes en el tanque de lavado.','Green limes in the washing tank.','50% 47%');
  film('hass','0:14','Aguacates Hass sobre los rodillos de selección.','Hass avocados move along the sorting rollers.');
  film('clasificacion','0:15','Recorrido por la línea de clasificación del aguacate.','A look along the avocado grading line.','50% 55%');
  film('abono','1:29','Transporte y ensacado del material agrícola.','Conveying and bagging agricultural material.','50% 52%');

  photo('portada','Calidad desde el origen. Racimos verdes en el cable de la plantación.','Quality from the source. Green bunches along the plantation cable.',1);
  media.portada.thumb='assets/fotos/portada-720.webp';
  photo('equipo','El equipo en la planta de empaque.','The team at the packing facility.',0.94,'50% 63%','brightness(1.045) contrast(1.045) saturate(.95)');
  photo('instalaciones','Área de selección de aguacate y cajas de fruta.','The avocado sorting area and crates of fresh fruit.',0.79,'50% 100%','brightness(1.07) contrast(1.04)');
  photo('visita','Visita de campo junto a un racimo protegido.','A field visit beside a covered bunch.',0.71,'50% 56%','brightness(1.08) contrast(.92) saturate(.9)');
  photo('expo-guatemala','Encuentro comercial en el pabellón de Guatemala.','Trade fair participants at the Guatemala pavilion.',2.27,'50% 0%','brightness(1.08) contrast(1.02) saturate(.95)');
  photo('encuentro','Encuentro institucional.','An institutional meeting.',0.82,'50% 55%','brightness(1.045) contrast(1.065) saturate(.9)');
  photo('abono-organico','Sacos de abono orgánico en el área de preparación.','Organic fertilizer bags in the preparation area.',2.15,'50% 10%','brightness(1.07) contrast(1.11) saturate(.87)');
  photo('platanos-en-campo','Plátanos verdes suspendidos del cable de cosecha.','Green plantains hanging from the harvest cable.',0.58,'50% 64%','contrast(1.08) saturate(.93)');
  photo('en-la-planta','El racimo en la planta, bajo una cubierta protectora.','A bunch growing inside a protective sleeve.',0.72,'50% 72%','saturate(.88) contrast(.98) brightness(1.04)');
  photo('cubierta','Detalle de los frutos dentro de la cubierta azul.','Fruit inside the blue protective sleeve.',0.82,'50% 75%','brightness(1.16) contrast(.94) saturate(.81)');
  photo('proteccion','Protección del racimo durante el crecimiento.','The protective sleeve around a growing bunch.',0.8,'50% 0%','brightness(1.24) saturate(.92) contrast(1.04)');
  photo('detalle-racimo','Vista cercana del racimo antes del corte.','A closer look at the bunch before harvesting.',0.81,'50% 42%','brightness(1.23) contrast(1.07) saturate(1.1)');
  photo('cable','Racimos en tránsito por el cable de la plantación.','Bunches in transit along the plantation cable.',1.075,'50% 40%','brightness(1.085) contrast(1.08) saturate(.92)');
  photo('bandejas','Manos de banano separadas en bandejas.','Banana hands arranged in trays.',0.84,'50% 4%','brightness(.99) contrast(1.06) saturate(.90)');
  photo('caja-dividida','Vista superior de la caja con separador.','Top view of a carton with a divider.',.765,'50% 50%','brightness(1.055) contrast(1.02) saturate(.89)');
  photo('caja-fruta','Bananos acomodados en capas antes de cerrar la caja.','Bananas arranged in layers before the carton is closed.',1.28,'0% 48%','contrast(1.07) saturate(.93)');
  photo('caja-en-planta','Preparación de una caja de banano en la empacadora.','Preparing a carton of bananas in the packing facility.',1.72,'50% 76%','brightness(1.055) contrast(1.04) saturate(.95)');
  photo('linea-empaque','Una caja de fruta sobre la línea de rodillos.','A carton of fruit on the roller conveyor.',.81,'50% 36%','contrast(1.06) saturate(.95)');
  photo('cosecha-limon','Limones recién recolectados en el campo.','Freshly picked limes in the field.',.845,'50% 40%','contrast(1.15) brightness(.98) saturate(1.07)');
  photo('limon-caja','Vista del limón verde y su corteza.','A closer look at the skin of green limes.',.79,'50% 64%','brightness(1.055) saturate(.83) contrast(.98)');
  photo('limon-lotes','Cajas de limón verde preparadas en la línea de empaque.','Green limes packed in cartons.',.67,'50% 42%','brightness(1.09) saturate(.85) contrast(.97)');
  photo('limon-detalle','Limones verdes en una caja abierta.','Green limes in an open carton.',.81,'50% 75%','brightness(1.1) contrast(.97) saturate(.86)');
  photo('limon-seleccion','Vista superior del empaque de limón.','A top view of the lime carton.',1.45,'70% 53%','saturate(.78) brightness(.98) contrast(.98)');
  photo('mesa-empaque','El equipo prepara los plátanos en mallas.','The team prepares plantains in mesh bags.',.88,'50% 25%','brightness(1.095) contrast(.94) saturate(.95)');
  photo('etiquetado','Cierre y etiquetado de las mallas.','Closing and labeling the mesh bags.',.82,'50% 30%','brightness(1.08) contrast(.95) saturate(.95)');
  photo('mallas','Plátanos verdes en mallas individuales.','Green plantains in individual mesh bags.',1.1,'50% 54%','contrast(1.12) saturate(.90)');
  photo('embarque','Cajas de fruta aseguradas en tarimas dentro del contenedor.','Fruit cartons secured on pallets inside the container.',.74,'50% 48%','brightness(1.04) contrast(1.10) saturate(.93)');

  photo('banano','Banano verde en bandejas de selección.','Green bananas on sorting trays.',1.51);
  photo('banano-caja','Presentación de banano en caja con separador.','Bananas in a carton with a divider.',1.51);
  photo('platano','Detalle del plátano verde empacado.','A close look at packed green plantains.',1.51);
  photo('limon-portada','Limones verdes en caja.','Green limes in a carton.',1.51,'50% 50%','none','assets/fotos/limones.webp');
  photo('cafe','Ilustración botánica de una rama de café Arábica.','Botanical illustration of an Arabica coffee branch.',1.5);
  photo('cardamomo','Ilustración botánica de cápsulas de cardamomo.','Botanical illustration of cardamom pods.',1.5);
  // También se conserva el material del perfil de V4.
  photo('planta','Racimos en el área de recepción de la planta.','Bunches in the receiving area of the packing facility.',1.77,'50% 55%','brightness(1.07) contrast(1.04)','assets/bananas.webp');
  photo('seleccion','Selección de fruta en la línea de empaque.','Sorting fruit on the packing line.',.82,'50% 45%','contrast(1.06) saturate(.95)','assets/harvest.webp');
  photo('balanza','Pesaje de la caja en la empacadora.','Weighing a carton at the packing facility.',.68,'50% 52%','brightness(1.08) contrast(1.06)','assets/packing.webp');
  photo('carga','Tarimas de producto en el área de carga.','Pallets in the loading area.',1.74,'50% 52%','contrast(1.13) saturate(1.05)','assets/logistics.webp');
  photo('cajas','Cajas listas para el despacho.','Cartons ready for dispatch.',.73,'50% 55%','brightness(1.09) contrast(1.03)','assets/boxes.webp');
  photo('limon-cajas','Limones en cajas de distribución.','Limes in distribution crates.',1.85,'50% 55%','contrast(1.08)','assets/citrus.webp');
  photo('hojas','Hojas de banano enteras y cortadas.','Whole and cut banana leaves.',1.028,'50% 50%','none','assets/product-9.webp');
  media['expo-guatemala'].thumb = 'assets/fotos/expo-detalle.webp';

  // Título del álbum, contenido en orden de lectura y, si aplica, ID de cotización.
  const albums = {
    videos: [['Recorridos en video','Video tours'],['vuelo','cosecha','recepcion','limones','hass','clasificacion','abono']],
    personas: [['Equipo y encuentros','Team and events'],['equipo','instalaciones','visita','expo-guatemala','encuentro']],
    campo: [['Trabajo en el campo','In the field'],['portada','platanos-en-campo','en-la-planta','proteccion','detalle-racimo','cubierta','cable','abono-organico','abono']],
    coffee: [['Café Arábica','Arabica coffee'],['cafe'],'coffee'],
    banana: [['Banano Cavendish','Cavendish bananas'],['banano','cosecha','en-la-planta','bandejas','caja-dividida','banano-caja'],'banana'],
    cardamom: [['Cardamomo','Cardamom'],['cardamomo'],'cardamom'],
    avocado: [['Aguacate Hass','Hass avocados'],['hass','clasificacion','instalaciones'],'avocado'],
    plantain: [['Plátanos verdes','Green plantains'],['platano','platanos-en-campo','proteccion','detalle-racimo','mallas','etiquetado'],'7'],
    lime: [['Limones verdes','Green limes'],['limon-portada','limones','cosecha-limon','limon-caja','limon-seleccion','limon-lotes','limon-detalle','limon-cajas'],'8'],
    leaves: [['Hojas de banano','Banana leaves'],['hojas'],'9'],
    selection: [['Selección','Selection'],['seleccion','recepcion','planta','bandejas','hass']],
    packing: [['Empaque','Packing'],['mesa-empaque','mallas','etiquetado','caja-en-planta','caja-fruta','banano-caja']],
    logistics: [['Logística','Logistics'],['linea-empaque','balanza','carga']],
    shipping: [['Envío','Shipping'],['embarque','cajas','carga']]
  };
  const cardAlbum = {7:'plantain',8:'lime',9:'leaves'};
  const stages = ['selection','packing','logistics','shipping'];
  const info = a => albums[a][0][lang()];
  const imgStyle = data => `object-position:${data.position};filter:${data.filter}`;
  const titleFor = (a,film=false) => (film?t('Reproducir video de ','Play video of '):t('Ver galería de ','View gallery for ')) + info(a);
  const imageTag = id => {
    const data=media[id];
    return `<img loading="lazy" decoding="async" alt="${safe(data.captions[lang()])}" src="${data.src}" style="${imgStyle(data)}">`;
  };
  const tag = (name,txt) => `<span class="photo-tag">${icon(name,15)}${txt}</span>`;
  function cover(a,mode) {
    if (!albums[a]) return '';
    const ids=albums[a][1], start=ids[0], data=media[start];
    const illustration = a==='coffee'||a==='cardamom'||a==='leaves';
    const moving = !!data.movie;
    let badge;
    if(moving) badge=tag('play',data.span);
    else if(ids.some(id=>media[id].movie)) badge=tag("play",t("Fotos y video","Photos & video"));
    else if(ids.length>1) badge=tag('photos',String(ids.length));
    else badge=tag('full','');
    const name=titleFor(a,moving);
    return `<button type="button" data-album="${a}" class="photo-button ${mode} ${illustration?'paper':''}" aria-label="${safe(name)}" aria-haspopup="dialog">${imageTag(start)}${badge}</button>`;
  }
  const featured = id => cover(id,'feature-visual');
  const catalog = id => cover(cardAlbum[id],'agri-visual');
  function apply() {
    updateCoverControl();
    const coverButton=document.querySelector('.flight');
    coverButton.setAttribute('aria-label',t('Ver vuelo completo de 2 minutos y 37 segundos y otros seis videos','Watch full flight of 2 minutes and 37 seconds and six other videos'));
    coverButton.innerHTML=`<span class="flight-label">${icon('play',16)}${t('Ver vuelo completo','Watch full flight')}<small>2:37</small></span>`;
    const people=document.querySelector('.team-launch');
    people.setAttribute('aria-label',titleFor('personas'));
    people.innerHTML=imageTag('equipo')+tag('photos',t('Ver fotos','View photos'));
    const walk=document.querySelector('.field-launch');
    walk.innerHTML=icon('photos',18)+t('Trabajo en el campo','In the field')+icon('next',14);
    document.querySelectorAll('.trade-grid article').forEach((el,i)=>{
      el.querySelector('img,button[data-album]').outerHTML=cover(stages[i],'stage-visual');
    });
  }

  const viewer=document.createElement('dialog');
  viewer.id='varoj-viewer';
  viewer.className='viewer';
  viewer.innerHTML=`<div class="viewer-shell">
    <div class="viewer-head">
      <label class="album-label"><span id="album-name"></span>${icon('down',17)}<select id="album-switch"></select></label>
      <span class="viewer-count"></span>
      <button type="button" class="viewer-close circle" autofocus>${icon('close',20)}</button>
    </div>
    <div class="viewer-stage"></div>
    <div class="viewer-foot">
      <button type="button" class="viewer-prev circle">${icon('prev')}</button>
      <div aria-live="polite" aria-atomic="true" class="viewer-caption"></div>
      <button type="button" class="viewer-next circle">${icon('next')}</button>
    </div>
    <div class="viewer-strip"></div>
    <button type="button" class="viewer-quote"></button>
  </div>`;
  document.body.appendChild(viewer);
  // Portada de 18 s. Los videos completos se solicitan solo al abrir el visor.
  const filmCover=document.getElementById('hero-film');
  const toggle=document.querySelector('.hero-toggle');
  const progress=toggle.querySelector('.time-ring');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let wanted=!reduced.matches;
  let onScreen=filmCover.getBoundingClientRect().bottom>0;
  let playError=false;

  function updateCoverControl(){
    const paused=filmCover.paused;
    const label=paused ? t('Reproducir video de portada','Play cover video') : t('Pausar video de portada','Pause cover video');
    toggle.title=label;
    toggle.setAttribute('aria-label',label);
    toggle.classList.toggle('is-paused',paused);
    toggle.querySelector('span').textContent=t('Reproducir','Play');
  }
  function syncCover(){
    if(!wanted || !onScreen || document.hidden || viewer.open) {
      filmCover.pause();
    } else if(filmCover.paused && !playError) {
      filmCover.muted=true;
      const request=filmCover.play();
      if(request) request.catch(err=>{
        if(err.name!=='AbortError' && filmCover.paused)playError=true;
        updateCoverControl();
      });
    }
    updateCoverControl();
  }
  filmCover.muted=filmCover.defaultMuted=filmCover.playsInline=true;
  filmCover.autoplay=wanted;
  filmCover.addEventListener('play',updateCoverControl);
  filmCover.addEventListener('pause',updateCoverControl);
  filmCover.addEventListener('timeupdate',()=>{
    if(filmCover.duration>0)progress.style.strokeDashoffset=String(100-100*filmCover.currentTime/filmCover.duration);
  });
  toggle.addEventListener('click',()=>{
    wanted=filmCover.paused;
    playError=false;
    filmCover.autoplay=false;
    if(wanted && filmCover.error)filmCover.load();
    syncCover();
  });
  document.addEventListener('visibilitychange',syncCover);
  window.addEventListener('pageshow',syncCover);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      onScreen=entries[entries.length-1].isIntersecting;
      syncCover();
    });
    observer.observe(filmCover);
  }
  function motionChanged(event){
    wanted=!event.matches;
    filmCover.autoplay=wanted;
    syncCover();
  }
  if(reduced.addEventListener)reduced.addEventListener('change',motionChanged);
  else reduced.addListener(motionChanged);
  syncCover();

  const ui = selector=>viewer.querySelector(selector);
  const shell=ui('.viewer-shell'), stage=ui('.viewer-stage'), chooser=ui('#album-switch'), strip=ui('.viewer-strip');
  const close=ui('.viewer-close'), prev=ui('.viewer-prev'), next=ui('.viewer-next'), quote=ui('.viewer-quote');
  let album, current=0, drag;
  function clearStage() {
    const video=stage.querySelector('video');
    if(video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    stage.replaceChildren();
    drag=null;
  }
  function show(n, autoplay=false) {
    const ids=albums[album][1];
    current=(n+ids.length)%ids.length;
    const key=ids[current], item=media[key];
    const label=item.captions[lang()];
    clearStage();
    if(item.movie) {
      const player=document.createElement('video');
      player.controls=true;
      player.playsInline=true;
      player.muted=true;
      player.preload='none';
      player.poster=item.src;
      player.setAttribute('aria-label',label);
      player.setAttribute('controlslist','noplaybackrate');
      player.src=item.movie;
      stage.appendChild(player);
      if(autoplay) player.play().catch(()=>{ /* Los controles nativos permanecen disponibles. */ });
    } else {
      const frame=document.createElement('div');
      frame.className='gallery-frame';
      frame.style.setProperty('--ratio',item.ratio);
      const image=new Image();
      image.alt=label;
      image.style.cssText=imgStyle(item);
      image.src=item.src;
      image.draggable=false;
      frame.appendChild(image);
      stage.appendChild(frame);
    }
    ui('.viewer-count').textContent=String(current+1).padStart(2,'0')+' / '+String(ids.length).padStart(2,'0');
    ui('.viewer-caption').textContent=label;
    const thumbs=Array.from(strip.children);
    thumbs.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===current)));
    const active=thumbs[current];
    if(active && !strip.hidden) strip.scrollLeft=active.offsetLeft+(active.offsetWidth-strip.clientWidth)/2;
  }
  function setAlbum(a, play) {
    if(!Object.prototype.hasOwnProperty.call(albums,a))return;
    album=a;
    chooser.value=a;
    ui('#album-name').textContent=info(a);
    const [,ids,product]=albums[a];
    strip.hidden=prev.hidden=next.hidden=ids.length<2;
    shell.classList.toggle('single',ids.length<2);
    quote.hidden=!product;
    quote.textContent=t('Consultar producto','Inquire about product');
    strip.innerHTML=ids.length===1?'':ids.map((id,i)=>{
      const m=media[id],label=(m.movie?t('Video. ','Video. '):'')+m.captions[lang()];
      return `<button type="button" class="viewer-thumb" aria-label="${safe(label)}" data-index="${i}" title="${safe(label)}"><img alt="" src="${m.thumb||m.src}" style="${imgStyle(m)}" decoding="async">${m.movie?icon('play',18):''}</button>`;
    }).join('');
    show(0,play);
  }
  function openAlbum(a) {
    viewer.setAttribute('aria-label',t('Galería de Grupo Varoj','Grupo Varoj gallery'));
    chooser.setAttribute('aria-label',t('Elegir galería','Choose a gallery'));
    close.setAttribute('aria-label',t('Cerrar galería','Close gallery'));
    prev.setAttribute('aria-label',t('Anterior','Previous'));
    next.setAttribute('aria-label',t('Siguiente','Next'));
    chooser.innerHTML=Object.keys(albums).map(k=>`<option value="${k}">${safe(info(k))}</option>`).join('');
    if(!viewer.open) viewer.showModal();
    syncCover();
    document.documentElement.classList.add('viewing');
    setAlbum(a,true);
    close.focus({preventScroll:true});
  }
  function shutdown() {
    document.documentElement.classList.remove('viewing');
    clearStage();
    strip.replaceChildren();
    syncCover();
  }
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('button[data-album]');
    if(trigger) openAlbum(trigger.dataset.album);
  });
  chooser.addEventListener('change',()=>setAlbum(chooser.value,false));
  strip.addEventListener('click',event=>{
    const tile=event.target.closest('button[data-index]');
    if(tile) show(Number(tile.dataset.index),true);
  });
  prev.addEventListener('click',()=>show(current-1,true));
  next.addEventListener('click',()=>show(current+1,true));
  quote.addEventListener('click',()=>{
    const key=albums[album][2];
    viewer.close();
    shutdown();
    if(key)choose(key);
  });
  close.addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
  viewer.addEventListener('close',()=>{if(!viewer.open)shutdown()});
  viewer.addEventListener('keydown',e=>{
    if(e.target===chooser||e.target.tagName==='VIDEO'||e.altKey||e.metaKey||e.ctrlKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      show(current+(e.key==='ArrowLeft'?-1:1),true);
    }
  });
  stage.addEventListener('touchstart',e=>{
    drag=(e.touches.length===1 && !e.target.closest('video'))?e.touches[0]:null;
  },{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!drag||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-drag.clientX,dy=e.changedTouches[0].clientY-drag.clientY;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) show(current+(dx>0?-1:1));
    drag=null;
  },{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stage.querySelector('video')?.pause()});
  return {featured,catalog,apply};
})();
