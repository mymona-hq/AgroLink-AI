"use client";

import { useMemo, useRef, useState } from "react";

const cropData = {
  "Rabi": [
    {icon:"🥔", name:"Potato", duration:"90–120 days", water:"Moderate water", desc:"A familiar Rabi-season crop option. Confirm variety, planting window and local soil suitability before planting."},
    {icon:"🥬", name:"Leafy vegetables", duration:"30–60 days", water:"Moderate water", desc:"A flexible crop group that may suit small plots and local market supply."},
    {icon:"🫘", name:"Mustard", duration:"80–100 days", water:"Low–moderate", desc:"A potential Rabi-season option; suitability depends on local conditions."}
  ],
  "Kharif-1": [
    {icon:"🌽", name:"Maize", duration:"90–110 days", water:"Moderate water", desc:"A possible warm-season crop option. Check local sowing windows and drainage."},
    {icon:"🥒", name:"Cucumber", duration:"45–60 days", water:"Moderate water", desc:"A short-duration vegetable option for suitable warm conditions."},
    {icon:"🫘", name:"Mung bean", duration:"60–70 days", water:"Low–moderate", desc:"A pulse crop option that may fit selected Kharif-1 rotations."}
  ],
  "Kharif-2": [
    {icon:"🌾", name:"Aman rice", duration:"110–140 days", water:"High water", desc:"A major monsoon-season crop; variety selection depends on land and water conditions."},
    {icon:"🥬", name:"Water spinach", duration:"30–45 days", water:"High water", desc:"A leafy vegetable that grows in moist conditions."},
    {icon:"🎃", name:"Pumpkin", duration:"90–120 days", water:"Moderate water", desc:"Can be considered where space and drainage are suitable."}
  ]
};

const buyers = [
  {id:1,icon:"🍅",type:"WHOLESALE BUYER",title:"Fresh tomato needed",buyer:"Green Bazar Wholesale",location:"Cumilla",category:"Vegetables",qty:"500 kg",price:"৳ 38 / kg",pickup:"Local collection",note:"Looking for fresh, sorted tomatoes for wholesale distribution."},
  {id:2,icon:"🌾",type:"MILL / PROCESSOR",title:"Paddy procurement",buyer:"Rahman Agro Mill",location:"Chandina",category:"Grains",qty:"1,000 kg",price:"৳ 34 / kg",pickup:"To be discussed",note:"Sample procurement request for paddy. Quality and moisture terms to be agreed."},
  {id:3,icon:"🍌",type:"LOCAL RETAILER",title:"Fresh banana supply",buyer:"Local Mart",location:"Daudkandi",category:"Fruits",qty:"200 kg",price:"৳ 42 / kg",pickup:"Buyer collection",note:"Sample local retailer request for fresh banana supply."},
  {id:4,icon:"🥔",type:"FOOD TRADER",title:"Potato supply request",buyer:"North Market Traders",location:"Cumilla",category:"Vegetables",qty:"750 kg",price:"৳ 25 / kg",pickup:"Market point",note:"Illustrative listing for the prototype only."}
];

function Icon({children}) { return <span className="icon" aria-hidden="true">{children}</span>; }

export default function Home() {
  const [page,setPage] = useState("overview");
  const [district,setDistrict] = useState("Cumilla");
  const [season,setSeason] = useState("Rabi");
  const [land,setLand] = useState("Loamy soil");
  const [water,setWater] = useState("Moderate");
  const [marketSearch,setMarketSearch] = useState("");
  const [marketFilter,setMarketFilter] = useState("All categories");
  const [selectedBuyer,setSelectedBuyer] = useState(null);
  const [imageUrl,setImageUrl] = useState("");
  const [modal,setModal] = useState(null);
  const [notice,setNotice] = useState(true);
  const imageRef = useRef(null);

  const filteredBuyers = useMemo(() => buyers.filter(b => {
    const q = marketSearch.toLowerCase();
    const matchesText = `${b.title} ${b.buyer} ${b.location} ${b.category}`.toLowerCase().includes(q);
    const matchesCategory = marketFilter === "All categories" || b.category === marketFilter;
    return matchesText && matchesCategory;
  }), [marketSearch,marketFilter]);

  function showModal(title,body) { setModal({title,body}); }
  function changePage(next) { setPage(next); setSelectedBuyer(null); window.scrollTo({top:0,behavior:"smooth"}); }
  function handleImage(file) {
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type)) {
      showModal("Unsupported image","Please select a JPG, PNG or WEBP image.");
      return;
    }
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setImageUrl(URL.createObjectURL(file));
  }

  const nav = [
    ["overview","⌂","Overview"],
    ["crop","✳","Crop Planner"],
    ["market","▤","Fair Market"],
    ["disease","⌕","Crop Health"],
    ["tracking","↗","Deal Tracker"]
  ];

  return (
    <div className="appShell">
      <aside className="sidebar">
        <a className="brand" onClick={() => changePage("overview")}>
          <span className="brandMark">A<span>+</span></span>
          <span><b>AgroLink</b><small>SMART AGRICULTURE</small></span>
        </a>
        <div className="workspaceLabel">WORKSPACE</div>
        <nav className="navMenu">
          {nav.map(([id,icon,label]) => <button key={id} className={`navLink ${page===id?"active":""}`} onClick={() => changePage(id)}><span>{icon}</span>{label}{id==="crop"&&<em>NEW</em>}</button>)}
        </nav>
        <div className="sidebarBottom">
          <div className="helpCard">
            <div className="helpIcon">✦</div><b>Growing together</b>
            <p>Better decisions. Fairer opportunities. Stronger farms.</p>
            <span className="sdgPill">SDG 2 · ZERO HUNGER</span>
          </div>
          <div className="profile"><div className="avatar">FR</div><div><b>Farmer account</b><small>Demo workspace</small></div><span className="dots">•••</span></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="crumb">Workspace <span>/</span> <b>{nav.find(n=>n[0]===page)?.[2]}</b></div>
          <div className="topActions"><span className="demoTag"><i/> BANGLADESH · BDT (৳)</span><span className="bell">♧<i/></span><div className="topAvatar">FR</div></div>
        </header>

        {page==="overview" && <section className="page">
          <div className="welcomeRow"><div><div className="eyebrow"><i className="liveDot"/> YOUR FARMING OVERVIEW</div><h1>Good day, Farmer <span>🌱</span></h1><p className="subhead">Make informed decisions for a healthier harvest and a fairer sale.</p></div><button className="primaryBtn" onClick={()=>changePage("crop")}>✳ Plan my next crop <b>→</b></button></div>
          {notice && <div className="notice"><span>ⓘ</span><div><b>Prototype notice</b><p>This is a static Round 1 frontend demonstration. Sample figures and interactions are illustrative, not live agricultural or market data.</p></div><button className="closeNotice" onClick={()=>setNotice(false)}>×</button></div>}
          <div className="statGrid">
            <Stat title="Crop planning" value="3" suffix="ideas" detail="Season-based suggestions" icon="✳" tone="green" width="72%"/>
            <Stat title="Market opportunities" value="04" suffix="sample listings" detail="Illustrative buyer listings" icon="↗" tone="orange" width="58%"/>
            <Stat title="Deal transparency" value="02" suffix="demo deals" detail="Track each deal milestone" icon="▤" tone="blue" width="82%"/>
            <Stat title="Crop health" value="Ready" suffix="to check" detail="Image upload interface" icon="⌕" tone="pink" width="42%"/>
          </div>
          <div className="sectionHeading"><div><div className="eyebrow">START HERE</div><h2>Your farm, one connected platform</h2></div><span className="muted">Explore the main tools</span></div>
          <div className="featureGrid">
            <Feature tone="cropFeature" art="🌾" number="01 · PLAN" title="Choose the right crop" text="Explore crop ideas based on season, location, land type and water availability." action="Open crop planner" onClick={()=>changePage("crop")}/>
            <Feature tone="marketFeature" art="🤝" number="02 · SELL FAIRLY" title="Reach better markets" text="Browse buyer requests and compare indicative prices in one place." action="Explore marketplace" onClick={()=>changePage("market")}/>
            <Feature tone="healthFeature" art="🍃" number="03 · PROTECT" title="Check crop health" text="See how the future image-based crop health guidance flow will work." action="Open crop health" onClick={()=>changePage("disease")}/>
          </div>
          <div className="bottomGrid">
            <div className="panel"><div className="panelHead"><div><div className="eyebrow">MARKET SNAPSHOT</div><h3>বাংলাদেশের নমুনা বাজারদর</h3></div><span className="sampleLabel">SAMPLE DATA</span></div>
              <Price icon="🥔" crop="Potato" price="৳ 1,050" change="↗ 4.2%" trend="up"/>
              <Price icon="🍅" crop="Tomato" price="৳ 1,800" change="↗ 2.1%" trend="up"/>
              <Price icon="🌾" crop="Rice" price="৳ 1,420" change="↘ 0.8%" trend="down"/>
              <button className="textBtn" onClick={()=>changePage("market")}>View market board →</button>
            </div>
            <div className="impactPanel"><div className="impactIcon">◎</div><div className="eyebrow">OUR PURPOSE</div><h3>More value for the people who grow our food.</h3><p>AgroLink AI aims to reduce information gaps between farmers and buyers through accessible digital tools.</p><div className="impactFooter"><span>SDG 2</span><span>SDG 8</span><span>SDG 12</span></div></div>
          </div>
        </section>}

        {page==="crop" && <section className="page">
          <PageIntro eyebrow="SMART CROP PLANNER" title="Plan your next harvest" emoji="🌱" subtitle="Explore example crop suggestions using your farm conditions."/>
          <div className="plannerLayout">
            <div className="panel plannerForm"><div className="panelHead"><div><div className="eyebrow">STEP 1</div><h3>Tell us about your farm</h3></div><span className="stepCount">01 / 02</span></div>
              <label>জেলা / অবস্থান (বাংলাদেশ)</label><select value={district} onChange={e=>setDistrict(e.target.value)}><option>Cumilla</option><option>Dhaka</option><option>Bogura</option><option>Rangpur</option><option>Jashore</option><option>Chattogram</option><option>Rajshahi</option><option>Khulna</option><option>Sylhet</option><option>Barishal</option><option>Mymensingh</option><option>Other district in Bangladesh</option></select>
              <label>Planning season</label><select value={season} onChange={e=>setSeason(e.target.value)}><option>Rabi</option><option>Kharif-1</option><option>Kharif-2</option></select>
              <label>Land type</label><select value={land} onChange={e=>setLand(e.target.value)}><option>Loamy soil</option><option>Clay soil</option><option>Sandy loam</option><option>High land</option><option>Low land</option></select>
              <label>Water availability</label><div className="choiceRow">{["Limited","Moderate","Good"].map(v=><button key={v} className={`choice ${water===v?"selected":""}`} onClick={()=>setWater(v)}>{v}</button>)}</div>
              <p className="fieldNote">Suggestions shown here are illustrative demo content, not agronomic advice.</p>
            </div>
            <div className="recommendations"><div className="recommendHead"><div><div className="eyebrow">STEP 2 · EXAMPLE OUTPUT</div><h2>Crop ideas for <span>{district}</span></h2><p className="tinyMuted">{season} season · {land} · {water} water</p></div><span className="sampleLabel">DEMO SUGGESTIONS</span></div>
              <div className="recommendCards">{cropData[season].map(c=><div className="cropResult" key={c.name}><div className="resultTop"><span className="cropBig">{c.icon}</span><span className="match">Example idea</span></div><h3>{c.name}</h3><p>{c.desc}</p><div className="resultMeta"><span>◷ {c.duration}</span><span>💧 {c.water}</span></div><button className="outlineBtn full" onClick={()=>showModal(`${c.name} · example details`,`This static prototype does not calculate farm-specific suitability. The full product can show a locally reviewed crop calendar, source references, planting windows and cultivation guidance for ${district}.`)}>View crop details</button></div>)}</div>
              <div className="infoStrip"><span>✦</span><p><b>Future development:</b> localized crop calendar, weather-aware recommendations and expert-reviewed cultivation guidance using trusted agricultural sources.</p></div>
            </div>
          </div>
        </section>}

        {page==="market" && <section className="page">
          <PageIntro eyebrow="FARMER–BUYER CONNECTION" title="Find a fairer market" emoji="🤝" subtitle="Explore sample buyer requests and compare indicative prices."/>
          <div className="marketToolbar"><div className="searchBox"><span>⌕</span><input value={marketSearch} onChange={e=>setMarketSearch(e.target.value)} placeholder="Search crop, buyer or location..."/></div><select value={marketFilter} onChange={e=>setMarketFilter(e.target.value)}><option>All categories</option><option>Vegetables</option><option>Grains</option><option>Fruits</option></select><span className="sampleLabel">ILLUSTRATIVE LISTINGS</span></div>
          <div className="marketGrid">{filteredBuyers.length ? filteredBuyers.map(b=><div className="buyerCard" key={b.id}><div className="buyerTop"><span className="buyerEmoji">{b.icon}</span><span className="verified">✓ Demo buyer</span></div><span className="buyerType">{b.type}</span><h3>{b.title}</h3><p>{b.buyer} · {b.location}</p><div className="buyerNeed"><div><small>Quantity requested</small><b>{b.qty}</b></div><div><small>প্রস্তাবিত দর (BDT)</small><b>{b.price}</b></div></div><div className="buyerFoot"><span>Pickup: {b.pickup}</span><button className="smallBtn" onClick={()=>setSelectedBuyer(b)}>View request</button></div></div>) : <div className="emptyState">No sample listings match your search.</div>}</div>
          <div className="panel transparencyPanel"><div className="transIcon">◈</div><div><h3>Know where your deal stands</h3><p>Record the agreed quantity, price, buyer, declared intermediary/commission details and delivery milestones—with user consent.</p></div><button className="outlineBtn" onClick={()=>changePage("tracking")}>Explore deal tracker →</button></div>
        </section>}

        {page==="disease" && <section className="page">
          <PageIntro eyebrow="CROP HEALTH ASSISTANT" title="Give your crops a check-up" emoji="🍃" subtitle="A preview of the planned photo-based crop disease screening flow."/>
          <div className="healthLayout">
            <div className="panel uploadPanel"><div className="panelHead"><div><div className="eyebrow">IMAGE INPUT</div><h3>Upload a crop photo</h3></div><span className="futureTag">AI · FUTURE BUILD</span></div>
              <label className="uploadZone" htmlFor="cropImage"><span className="uploadSymbol">↑</span><b>Drop an image here or browse</b><small>JPG, PNG or WEBP · Select a clear leaf photo</small><input id="cropImage" ref={imageRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>handleImage(e.target.files?.[0])}/></label>
              <div className="imagePreview">{imageUrl ? <img src={imageUrl} alt="Selected crop preview"/> : <><span>🌿</span><p>Your selected image preview will appear here.</p></>}</div>
              <button className="primaryBtn full" onClick={()=>imageUrl?showModal("Image selected successfully","Your photo is previewed locally in this browser. Disease classification is not active in this Round 1 mockup. The future model will screen only supported crop and disease classes and recommend expert review when uncertain."):imageRef.current?.click()}> {imageUrl?"Preview health-check flow":"Choose crop image"} <b>→</b></button>
              <p className="fieldNote">No image is uploaded to a server. This prototype does not run disease detection.</p>
            </div>
            <div className="panel healthExplainer"><div className="eyebrow">HOW IT WILL WORK</div><h2>From a photo to useful next steps.</h2><Flow n="01" title="Capture" text="Farmer takes a clear photo of the affected plant part."/><Flow n="02" title="AI-assisted screening" text="A future image-classification model checks a limited set of supported disease classes."/><Flow n="03" title="Guidance" text="Show confidence information, general prevention guidance and expert-review options."/><div className="disclaimer">⚠️ A future result is screening support, not a confirmed diagnosis. Unclear images or unsupported symptoms should be referred to an agriculture officer or qualified expert.</div></div>
          </div>
        </section>}

        {page==="tracking" && <section className="page">
          <PageIntro eyebrow="TRANSPARENT DEAL RECORD" title="Every deal, clearly tracked" emoji="↗" subtitle="Follow sample transaction milestones from agreement to delivery."/>
          <div className="trackingSummary"><Summary title="DEMO DEALS" value="02" detail="Illustrative records"/><Summary title="COMPLETED MILESTONES" value="05" detail="Across both demo deals"/><Summary title="RECORD STATUS" value="Visible" detail="Sample data only"/></div>
          <div className="panel dealsPanel"><div className="panelHead"><div><div className="eyebrow">TRANSACTION HISTORY</div><h3>Recent deals</h3></div><span className="sampleLabel">DEMO RECORDS</span></div>
            <Deal icon="🍅" title="Tomato · Green Bazar Wholesale" id="AG-001" detail="250 kg · Illustrative total: ৳ 9,500" progress="66%" status="In progress" stages={["Agreed","Confirmed","Ready for pickup","Delivered"]} current={2}/>
            <Deal icon="🌾" title="Paddy · Rahman Agro Mill" id="AG-002" detail="400 kg · Illustrative total: ৳ 13,600" progress="100%" status="Completed" stages={["Agreed","Confirmed","Picked up","Delivered"]} current={4}/>
          </div>
          <div className="infoStrip"><span>ⓘ</span><p>In the full product, farmers and buyers can record agreed terms and declared intermediary fees with consent. The platform will not secretly track individuals or label a broker dishonest without evidence.</p></div>
        </section>}

        <footer className="footer"><span>© 2026 AgroLink AI · Team AgroNex</span><span>Built for Aethermind 2026 · Round 1 frontend prototype</span></footer>
      </main>

      {selectedBuyer && <div className="modalBackdrop" onClick={()=>setSelectedBuyer(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modalClose" onClick={()=>setSelectedBuyer(null)}>×</button><div className="modalIcon">{selectedBuyer.icon}</div><div className="eyebrow">SAMPLE BUYER REQUEST</div><h2>{selectedBuyer.title}</h2><p>{selectedBuyer.note}</p><div className="detailList"><span>Buyer</span><b>{selectedBuyer.buyer}</b><span>Location</span><b>{selectedBuyer.location}</b><span>Quantity</span><b>{selectedBuyer.qty}</b><span>প্রস্তাবিত দর (BDT)</span><b>{selectedBuyer.price}</b></div><p className="fieldNote">This is a demonstration listing. No contact or transaction is created.</p><button className="primaryBtn" onClick={()=>setSelectedBuyer(null)}>Close <b>✓</b></button></div></div>}
      {modal && <div className="modalBackdrop" onClick={()=>setModal(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modalClose" onClick={()=>setModal(null)}>×</button><div className="modalIcon">✦</div><div className="eyebrow">PROTOTYPE PREVIEW</div><h2>{modal.title}</h2><p>{modal.body}</p><button className="primaryBtn" onClick={()=>setModal(null)}>Got it <b>✓</b></button></div></div>}
    </div>
  );
}

function Stat({title,value,suffix,detail,icon,tone,width}) { return <article className="statCard"><div className="statTop"><span>{title}</span><span className={`statIcon ${tone}`}>{icon}</span></div><strong>{value} <small>{suffix}</small></strong><p>{detail}</p><div className="miniLine"><span style={{width}}/></div></article>; }
function Feature({tone,art,number,title,text,action,onClick}) { return <article className={`featureCard ${tone}`}><div className="featureArt">{art}</div><span className="featureLabel">{number}</span><h3>{title}</h3><p>{text}</p><button className="textBtn" onClick={onClick}>{action} <b>→</b></button></article>; }
function Price({icon,crop,price,change,trend}) { return <div className="priceRow"><span className="cropEmoji">{icon}</span><div><b>{crop}</b><small>প্রতি মণ · নমুনা দর (BDT)</small></div><strong>{price}</strong><span className={`trend ${trend}`}>{change}</span></div>; }
function PageIntro({eyebrow,title,emoji,subtitle}) { return <div className="pageIntro"><div className="eyebrow">{eyebrow}</div><h1>{title} <span>{emoji}</span></h1><p className="subhead">{subtitle}</p></div>; }
function Flow({n,title,text}) { return <div className="flowStep"><span>{n}</span><div><b>{title}</b><p>{text}</p></div></div>; }
function Summary({title,value,detail}) { return <div className="panel summaryCard"><small>{title}</small><b>{value}</b><span>{detail}</span></div>; }
function Deal({icon,title,id,detail,progress,status,stages,current}) { return <article className="deal"><div className="dealCrop">{icon}</div><div className="dealMain"><h3>{title}</h3><p>Deal ID: {id} · {detail}</p><div className="progress"><span style={{width:progress}}/></div><div className="milestones">{stages.map((s,i)=><span key={s} className={i<current?"done":i===current-1?"current":""}>{i<current?"✓": "○"} {s}</span>)}</div></div><span className={`status ${status==="Completed"?"complete":"pending"}`}>{status}</span></article>; }
