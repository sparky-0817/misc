/* ── Canada Map — zero-dependency interactive prototype ──────
   Pure SVG + vanilla JS. No CDN required; works fully offline.
   ───────────────────────────────────────────────────── */

// ── Province / Territory GeoJSON (simplified boundaries) ────
const provincesGeoJSON = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", id: "BC",
      properties: { name: "British Columbia", abbr: "BC", region: "West", centroid: [-124.0, 53.8] },
      geometry: { type: "Polygon", coordinates: [[[-139.06,60.00],[-136.50,59.50],[-133.50,57.50],[-130.00,54.80],[-127.50,50.90],[-124.73,48.37],[-123.00,49.00],[-114.07,49.00],[-114.07,60.00],[-139.06,60.00]]] }
    },
    { type: "Feature", id: "AB",
      properties: { name: "Alberta", abbr: "AB", region: "West", centroid: [-114.5, 54.5] },
      geometry: { type: "Polygon", coordinates: [[[-114.07,60.00],[-110.00,60.00],[-110.00,49.00],[-114.07,49.00],[-114.07,60.00]]] }
    },
    { type: "Feature", id: "SK",
      properties: { name: "Saskatchewan", abbr: "SK", region: "West", centroid: [-106.0, 54.5] },
      geometry: { type: "Polygon", coordinates: [[[-110.00,60.00],[-102.00,60.00],[-102.00,49.00],[-110.00,49.00],[-110.00,60.00]]] }
    },
    { type: "Feature", id: "MB",
      properties: { name: "Manitoba", abbr: "MB", region: "West", centroid: [-96.5, 54.5] },
      geometry: { type: "Polygon", coordinates: [[[-102.00,60.00],[-89.00,60.00],[-89.00,50.50],[-95.15,49.00],[-102.00,49.00],[-102.00,60.00]]] }
    },
    { type: "Feature", id: "ON",
      properties: { name: "Ontario", abbr: "ON", region: "East", centroid: [-86.0, 50.0] },
      geometry: { type: "Polygon", coordinates: [[[-95.00,52.80],[-89.00,52.80],[-84.50,55.50],[-79.50,56.50],[-74.70,45.50],[-76.40,44.20],[-79.00,43.50],[-82.40,41.70],[-84.00,42.50],[-88.50,42.50],[-84.00,46.00],[-89.00,48.00],[-95.00,52.80]]] }
    },
    { type: "Feature", id: "QC",
      properties: { name: "Quebec", abbr: "QC", region: "East", centroid: [-71.5, 52.0] },
      geometry: { type: "Polygon", coordinates: [[[-79.50,56.50],[-64.00,62.50],[-64.00,45.00],[-66.50,44.90],[-67.50,47.50],[-74.70,45.50],[-79.50,56.50]]] }
    },
    { type: "Feature", id: "NB",
      properties: { name: "New Brunswick", abbr: "NB", region: "Maritimes", centroid: [-66.0, 46.6] },
      geometry: { type: "Polygon", coordinates: [[[-67.50,47.50],[-64.00,47.50],[-64.00,45.00],[-66.50,44.90],[-67.50,47.50]]] }
    },
    { type: "Feature", id: "NS",
      properties: { name: "Nova Scotia", abbr: "NS", region: "Maritimes", centroid: [-63.0, 45.0] },
      geometry: { type: "Polygon", coordinates: [[[-64.30,46.20],[-61.50,46.00],[-59.80,45.00],[-59.80,44.00],[-65.50,43.50],[-66.00,44.50],[-64.30,46.20]]] }
    },
    { type: "Feature", id: "PE",
      properties: { name: "Prince Edward Island", abbr: "PE", region: "Maritimes", centroid: [-63.2, 46.55] },
      geometry: { type: "Polygon", coordinates: [[[-64.40,47.10],[-62.00,47.10],[-62.00,46.00],[-64.40,46.00],[-64.40,47.10]]] }
    },
    { type: "Feature", id: "NL",
      properties: { name: "Newfoundland and Labrador", abbr: "NL", region: "Maritimes", centroid: [-61.0, 54.5] },
      geometry: { type: "MultiPolygon", coordinates: [
        [[[-67.00,60.50],[-64.00,62.50],[-57.00,60.00],[-55.50,53.00],[-59.50,52.00],[-67.00,53.00],[-67.00,60.50]]],
        [[[-59.50,51.60],[-55.00,51.60],[-52.50,47.50],[-52.50,46.50],[-59.50,46.70],[-59.50,51.60]]]
      ]}
    },
    { type: "Feature", id: "YT",
      properties: { name: "Yukon", abbr: "YT", region: "Arctic", centroid: [-135.0, 64.0] },
      geometry: { type: "Polygon", coordinates: [[[-141.00,69.65],[-141.00,60.00],[-124.00,60.00],[-124.00,62.00],[-129.00,63.50],[-136.50,69.65],[-141.00,69.65]]] }
    },
    { type: "Feature", id: "NT",
      properties: { name: "Northwest Territories", abbr: "NT", region: "Arctic", centroid: [-114.0, 67.0] },
      geometry: { type: "Polygon", coordinates: [[[-136.50,69.65],[-129.00,63.50],[-124.00,62.00],[-124.00,60.00],[-110.00,60.00],[-102.00,60.00],[-102.00,73.00],[-120.00,79.00],[-136.50,69.65]]] }
    },
    { type: "Feature", id: "NU",
      properties: { name: "Nunavut", abbr: "NU", region: "Arctic", centroid: [-85.0, 70.0] },
      geometry: { type: "Polygon", coordinates: [[[-102.00,60.00],[-89.00,60.00],[-64.00,62.50],[-64.00,83.00],[-102.00,83.00],[-102.00,73.00],[-102.00,60.00]]] }
    }
  ]
};

const cities = [
  { name: "Vancouver",     province: "BC", region: "West",      lon: -123.12, lat: 49.25 },
  { name: "Victoria",      province: "BC", region: "West",      lon: -123.37, lat: 48.43 },
  { name: "Kelowna",       province: "BC", region: "West",      lon: -119.50, lat: 49.89 },
  { name: "Calgary",       province: "AB", region: "West",      lon: -114.07, lat: 51.05 },
  { name: "Edmonton",      province: "AB", region: "West",      lon: -113.49, lat: 53.55 },
  { name: "Regina",        province: "SK", region: "West",      lon: -104.62, lat: 50.45 },
  { name: "Saskatoon",     province: "SK", region: "West",      lon: -106.67, lat: 52.13 },
  { name: "Winnipeg",      province: "MB", region: "West",      lon: -97.14,  lat: 49.90 },
  { name: "Thunder Bay",   province: "ON", region: "East",      lon: -89.25,  lat: 48.38 },
  { name: "Toronto",       province: "ON", region: "East",      lon: -79.38,  lat: 43.70 },
  { name: "Ottawa",        province: "ON", region: "East",      lon: -75.69,  lat: 45.42 },
  { name: "Hamilton",      province: "ON", region: "East",      lon: -79.87,  lat: 43.25 },
  { name: "London",        province: "ON", region: "East",      lon: -81.23,  lat: 42.98 },
  { name: "Montreal",      province: "QC", region: "East",      lon: -73.57,  lat: 45.50 },
  { name: "Quebec City",   province: "QC", region: "East",      lon: -71.21,  lat: 46.81 },
  { name: "Saguenay",      province: "QC", region: "East",      lon: -71.06,  lat: 48.42 },
  { name: "Fredericton",   province: "NB", region: "Maritimes", lon: -66.64,  lat: 45.94 },
  { name: "Moncton",       province: "NB", region: "Maritimes", lon: -64.80,  lat: 46.09 },
  { name: "Halifax",       province: "NS", region: "Maritimes", lon: -63.57,  lat: 44.65 },
  { name: "Charlottetown", province: "PE", region: "Maritimes", lon: -63.13,  lat: 46.24 },
  { name: "St. John's",    province: "NL", region: "Maritimes", lon: -52.71,  lat: 47.56 },
  { name: "Whitehorse",    province: "YT", region: "Arctic",    lon: -135.05, lat: 60.72 },
  { name: "Yellowknife",   province: "NT", region: "Arctic",    lon: -114.38, lat: 62.45 },
  { name: "Iqaluit",       province: "NU", region: "Arctic",    lon: -68.52,  lat: 63.75 },
];

const regions = [
  { name: "West",      region: "West",      lon: -110.0, lat: 57.0 },
  { name: "East",      region: "East",      lon: -83.5,  lat: 52.5 },
  { name: "Maritimes", region: "Maritimes", lon: -64.5,  lat: 48.5 },
  { name: "Arctic",    region: "Arctic",    lon: -113.0, lat: 71.5 },
];

function makeAlbers() {
  const R = Math.PI / 180;
  const phi1 = 49*R, phi2 = 77*R, phi0 = 63*R, lam0 = -96*R;
  const n  = (Math.sin(phi1) + Math.sin(phi2)) / 2;
  const C  = Math.cos(phi1)**2 + 2*n*Math.sin(phi1);
  const p0 = Math.sqrt(C - 2*n*Math.sin(phi0)) / n;
  return function(lon, lat) {
    const lam = lon*R, phi = lat*R;
    const rho = Math.sqrt(C - 2*n*Math.sin(phi)) / n;
    const theta = n*(lam - lam0);
    return [rho*Math.sin(theta), p0 - rho*Math.cos(theta)];
  };
}

function fitToExtent(raw, features, [[x0,y0],[x1,y1]]) {
  let mnX=Infinity, mxX=-Infinity, mnY=Infinity, mxY=-Infinity;
  function scan(ring) {
    ring.forEach(([lon,lat]) => {
      const [x,y] = raw(lon,lat);
      if(x<mnX)mnX=x; if(x>mxX)mxX=x; if(y<mnY)mnY=y; if(y>mxY)mxY=y;
    });
  }
  features.forEach(f => {
    const g = f.geometry;
    if(g.type==="Polygon")      g.coordinates.forEach(scan);
    if(g.type==="MultiPolygon") g.coordinates.forEach(p=>p.forEach(scan));
  });
  const s = Math.min((x1-x0)/(mxX-mnX),(y1-y0)/(mxY-mnY));
  const tx = x0+((x1-x0)-s*(mxX-mnX))/2-s*mnX;
  const ty = y0+((y1-y0)-s*(mxY-mnY))/2-s*mnY;
  return (lon,lat) => { const [x,y]=raw(lon,lat); return [x*s+tx, y*s+ty]; };
}

function featureToPath(feature, project) {
  function ring(coords) {
    return coords.map(([lon,lat],i) => {
      const [x,y] = project(lon,lat);
      return `${i===0?"M":"L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join('')+'Z';
  }
  const g = feature.geometry;
  if(g.type==="Polygon")      return g.coordinates.map(ring).join('');
  if(g.type==="MultiPolygon") return g.coordinates.map(p=>p.map(ring).join('')).join('');
  return '';
}

const NS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs={}) {
  const el = document.createElementNS(NS,tag);
  for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  return el;
}
function svgGroup(attrs={}) { return svgEl('g',attrs); }

(function(){
  const mapEl  = document.getElementById('canada-map');
  const popup  = document.getElementById('map-popup');
  const pName  = document.getElementById('popup-name');
  const pBadge = document.getElementById('popup-region-badge');
  const closeBtn = document.getElementById('popup-close');
  const PAD = 24;

  function getSize() { const W=mapEl.parentElement.clientWidth||960; return {W,H:Math.round(W*0.58)}; }
  function buildProj(W,H) { return fitToExtent(makeAlbers(),provincesGeoJSON.features,[[PAD,PAD*0.7],[W-PAD,H-PAD*0.7]]); }

  let {W,H} = getSize();
  let project = buildProj(W,H);

  mapEl.setAttribute('viewBox',`0 0 ${W} ${H}`);
  mapEl.setAttribute('width',W);
  mapEl.setAttribute('height',H);

  const provGroup  = svgGroup({class:'provinces-group'});  mapEl.appendChild(provGroup);
  const labelGroup = svgGroup({class:'labels-group'});      mapEl.appendChild(labelGroup);

  provincesGeoJSON.features.forEach(f => {
    provGroup.appendChild(svgEl('path',{id:`province-${f.id}`,class:`province ${f.properties.region}`,d:featureToPath(f,project)}));
    const [cx,cy]=project(...f.properties.centroid);
    const t=svgEl('text',{class:'province-label',x:cx.toFixed(1),y:cy.toFixed(1)});
    t.textContent=f.properties.abbr; labelGroup.appendChild(t);
  });

  function showPopup(name,region,px,py) {
    pName.textContent=name; pBadge.textContent=region; pBadge.className=`popup-region-badge ${region}`;
    const wW=mapEl.parentElement.clientWidth, wH=mapEl.parentElement.clientHeight||H+40;
    let left=px+16, top=py-64;
    if(left+264>wW-8)  left=px-264-16;
    if(left<8)         left=8;
    if(top<8)          top=8;
    if(top+178>wH-8)   top=wH-178-8;
    popup.style.left=`${left}px`; popup.style.top=`${top}px`; popup.hidden=false;
  }
  function hidePopup(){ popup.hidden=true; }

  closeBtn.addEventListener('click', e=>{e.stopPropagation();hidePopup();});
  document.addEventListener('click', e=>{if(!popup.hidden&&!popup.contains(e.target))hidePopup();});
  popup.addEventListener('click', e=>e.stopPropagation());

  function makeDot(parent,{px,py,r,cls,label,ariaLabel,onActivate}) {
    const g=svgGroup({class:`dot-group ${cls}`,transform:`translate(${px.toFixed(1)},${py.toFixed(1)})`,role:'button',tabindex:'0','aria-label':ariaLabel});
    g.appendChild(svgEl('circle',{class:'dot-bg',r}));
    if(label){const t=svgEl('text',{dy:'0.35em'});t.textContent=label;g.appendChild(t);}
    g.addEventListener('click',   e=>{e.stopPropagation();onActivate();});
    g.addEventListener('keydown', e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onActivate();}});
    parent.appendChild(g); return g;
  }

  const regionGroup  = svgGroup({class:'dots-region'});   mapEl.appendChild(regionGroup);
  const provDotGroup = svgGroup({class:'dots-province'});  mapEl.appendChild(provDotGroup);
  const cityGroup    = svgGroup({class:'dots-city'});      mapEl.appendChild(cityGroup);

  regions.forEach(r => {
    const [px,py]=project(r.lon,r.lat);
    makeDot(regionGroup,{px,py,r:16,cls:`dot-region ${r.region}`,label:r.name.slice(0,3).toUpperCase(),ariaLabel:`${r.name} region`,onActivate:()=>showPopup(`${r.name} Region`,r.region,px,py)});
  });

  provincesGeoJSON.features.forEach(f => {
    const [px,py]=project(...f.properties.centroid);
    makeDot(provDotGroup,{px,py,r:7,cls:`dot-province ${f.properties.region}`,ariaLabel:f.properties.name,onActivate:()=>showPopup(f.properties.name,f.properties.region,px,py)});
  });

  cities.forEach(c => {
    const [px,py]=project(c.lon,c.lat);
    const g=makeDot(cityGroup,{px,py,r:4.5,cls:`dot-city ${c.region}`,ariaLabel:`${c.name}, ${c.province}`,onActivate:()=>showPopup(`${c.name} (${c.province})`,c.region,px,py)});
    const title=document.createElementNS(NS,'title'); title.textContent=`${c.name} (${c.province})`; g.appendChild(title);
  });

  let resizeTimer;
  window.addEventListener('resize', ()=>{
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(()=>{
      const s=getSize(); W=s.W; H=s.H; project=buildProj(W,H);
      mapEl.setAttribute('viewBox',`0 0 ${W} ${H}`); mapEl.setAttribute('width',W); mapEl.setAttribute('height',H);
      Array.from(provGroup.querySelectorAll('path')).forEach((p,i)=>p.setAttribute('d',featureToPath(provincesGeoJSON.features[i],project)));
      Array.from(labelGroup.querySelectorAll('text')).forEach((t,i)=>{const[cx,cy]=project(...provincesGeoJSON.features[i].properties.centroid);t.setAttribute('x',cx.toFixed(1));t.setAttribute('y',cy.toFixed(1));});
      function repos(grp,items,fn){Array.from(grp.querySelectorAll('g.dot-group')).forEach((g,i)=>{const[lon,lat]=fn(items[i]);const[px,py]=project(lon,lat);g.setAttribute('transform',`translate(${px.toFixed(1)},${py.toFixed(1)})`);});}
      repos(regionGroup,regions,r=>[r.lon,r.lat]);
      repos(provDotGroup,provincesGeoJSON.features,f=>f.properties.centroid);
      repos(cityGroup,cities,c=>[c.lon,c.lat]);
      hidePopup();
    },150);
  });
})();