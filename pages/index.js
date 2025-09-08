
import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function Home(){
  const [form, setForm] = useState({
    title: '',
    brand: '',
    model: '',
    year: '',
    mileage: '',
    price: '',
    fuel: '',
    gearbox: '',
    power: '',
    color: '',
    warranty: '',
    equipment: '',
    description: ''
  });
  const [photos, setPhotos] = useState([]); // data URLs
  const [url, setUrl] = useState('');
  const posterRef = useRef();

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value});
  }

  function handleFiles(e){
    const files = Array.from(e.target.files).slice(0,4);
    const readers = files.map(f => {
      return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = ()=> res(r.result);
        r.onerror = rej;
        r.readAsDataURL(f);
      });
    });
    Promise.all(readers).then(results => setPhotos(results)).catch(()=>{});
  }

  async function handleDownloadPDF(){
    if(!posterRef.current) return;
    const el = posterRef.current;
    const canvas = await html2canvas(el, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: [595.28, 841.89] }); // A4 in pt
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
    pdf.save((form.title || 'affiche') + '.pdf');
  }

  function handleImportUrl(){
    if(!url) return alert('La récupération automatique d\\'URL nécessite le backend. Pour l’instant colle manuellement les infos.');
  }

  return (
    <div className="container">
      <div className="card no-print">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <h2 style={{margin:0}}>Ewigo Saumur — Générateur d'affiches</h2>
            <p style={{margin:0,color:'#6b7280'}}>Remplis les informations ci-dessous puis génère l'affiche.</p>
          </div>
          <div><img src="/ewigo-logo.svg" alt="logo" style={{height:56}}/></div>
        </div>
        <div style={{height:12}}/>
        <div className="grid" style={{gridTemplateColumns:'1fr 420px'}}>
          <div>
            <div className="card">
              <label>Importer URL (optionnel)</label>
              <div className="row"><input type="text" placeholder="https://..." value={url} onChange={e=>setUrl(e.target.value)} /><button className="btn" onClick={handleImportUrl}>Importer</button></div>
              <hr style={{margin:'12px 0'}}/>
              <label>Marque</label>
              <input name="brand" value={form.brand} onChange={handleChange} placeholder="Peugeot" />
              <label>Modèle</label>
              <input name="model" value={form.model} onChange={handleChange} placeholder="208 Allure" />
              <label>Titre affiché</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="Peugeot 208 Allure 2021" />
              <div style={{display:'flex',gap:12}}>
                <div style={{flex:1}}>
                  <label>Année</label>
                  <input name="year" value={form.year} onChange={handleChange} type="number" />
                </div>
                <div style={{flex:1}}>
                  <label>Kilométrage (km)</label>
                  <input name="mileage" value={form.mileage} onChange={handleChange} type="text" />
                </div>
              </div>
              <label>Prix</label>
              <input name="price" value={form.price} onChange={handleChange} />
              <div style={{display:'flex',gap:12}}>
                <div style={{flex:1}}>
                  <label>Carburant</label>
                  <input name="fuel" value={form.fuel} onChange={handleChange} />
                </div>
                <div style={{flex:1}}>
                  <label>Boîte</label>
                  <input name="gearbox" value={form.gearbox} onChange={handleChange} />
                </div>
              </div>
              <div style={{display:'flex',gap:12}}>
                <div style={{flex:1}}>
                  <label>Puissance</label>
                  <input name="power" value={form.power} onChange={handleChange} />
                </div>
                <div style={{flex:1}}>
                  <label>Couleur</label>
                  <input name="color" value={form.color} onChange={handleChange} />
                </div>
              </div>
              <label>Garantie</label>
              <input name="warranty" value={form.warranty} onChange={handleChange} />
              <label>Équipements (séparés par ; )</label>
              <input name="equipment" value={form.equipment} onChange={handleChange} />
              <label>Description courte</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
              <div style={{height:8}}/>
              <label>Photos (max 4)</label>
              <input type="file" accept="image/*" multiple onChange={handleFiles} />
              <div className="photos-preview">
                {photos.map((p,i)=> <img key={i} src={p} className="photo-thumb" />)}
              </div>
            </div>
          </div>

          <div>
            <div className="card poster" ref={posterRef}>
              <div className="top">
                <div><img src="/ewigo-logo.svg" alt="logo" style={{height:48}}/></div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontSize:12,color:'#6b7280'}}>Agence Ewigo • Saumur</div>
                  <div style={{fontSize:12,color:'#6b7280'}}>15 Rue d'Orléans — 02 00 00 00 00</div>
                </div>
              </div>
              <div className="photos">
                {photos.length > 0 ? photos.slice(0,2).map((p,i)=>(<img key={i} src={p} />)) : <img src="/ewigo-logo.svg" style={{objectFit:'cover'}}/>}
                {photos.length > 1 ? photos.slice(2,4).map((p,i)=>(<img key={i+2} src={p} />)) : <img src="/ewigo-logo.svg" style={{objectFit:'cover'}}/>}
              </div>
              <div style={{paddingTop:12}}>
                <div className="title">{form.title || `${form.brand} ${form.model}`}</div>
                <div style={{marginTop:8,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div style={{color:'#6b7280'}}>{form.year} • {form.mileage} km • {form.fuel} • {form.gearbox}</div>
                  <div className="price">{form.price ? form.price + ' €' : '—'}</div>
                </div>
                <div style={{marginTop:10}}>
                  <strong>Couleur :</strong> {form.color} &nbsp; <strong>Garantie :</strong> {form.warranty}
                </div>
                <div style={{marginTop:8,color:'#374151'}}>{form.description}</div>
                <div style={{marginTop:12,color:'#374151'}}><strong>Équipements :</strong> {form.equipment}</div>
              </div>
            </div>

            <div style={{display:'flex',gap:8,marginTop:12}} className="no-print">
              <button className="btn" onClick={handleDownloadPDF}>Télécharger en PDF</button>
              <button className="btn secondary" onClick={()=>window.print()}>Imprimer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
