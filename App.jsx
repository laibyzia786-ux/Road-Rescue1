import { useState } from "react";
import "./App.css";

const EMERGENCY_CONTACT = "03001234567";

const PARTS = [
  {name:"Brake Pad - Toyota Corolla", price:"Rs. 4,500", info:"Original - Warranty 6 months - Saddar Market"},
  {name:"Headlight - Suzuki Mehran", price:"Rs. 3,200", info:"New - Warranty 3 months - 6th Road"},
  {name:"Car Battery - 12V Dry", price:"Rs. 18,500", info:"AGS - Warranty 1 Year - Free Fitting"},
  {name:"Tyre - 185/65 R15", price:"Rs. 22,000", info:"Bridgestone - New - Free Fitting"},
  {name:"Engine Oil - 4L", price:"Rs. 6,800", info:"Shell Helix - Original - Free Oil Change"},
  {name:"Air Filter - Honda City", price:"Rs. 1,200", info:"Original - 1 Year Warranty"},
  {name:"Spark Plug - Set of 4", price:"Rs. 2,400", info:"NGK - Original - Japanese"},
  {name:"Wiper Blades - Pair", price:"Rs. 1,500", info:"Bosch - 6 Months Warranty"},
];

const SERVICES = {
  Car: [
    {icon:"🛞", name:"Puncture", price:"Rs. 400+"},
    {icon:"🔋", name:"Battery Dead", price:"Rs. 600+"},
    {icon:"⛽", name:"Out Of Fuel", price:"Rs. 800+"},
    {icon:"🔧", name:"Engine Issue", price:"Rs. 1000+"},
    {icon:"🛢️", name:"Oil Change", price:"Rs. 1500+"},
    {icon:"🛑", name:"Brake Problem", price:"Rs. 800+"},
    {icon:"❄️", name:"AC Not Working", price:"Rs. 1200+"},
    {icon:"🔑", name:"Key Locked Inside", price:"Rs. 700+"},
    {icon:"🪟", name:"Glass Broken", price:"Rs. 2500+"},
    {icon:"💡", name:"Light / Headlight", price:"Rs. 500+"},
    {icon:"🚛", name:"Towing Needed", price:"Rs. 2500+"},
    {icon:"❓", name:"Other Problem", price:"Custom"},
  ],
  Bike: [
    {icon:"🛞", name:"Puncture", price:"Rs. 150+"},
    {icon:"🔋", name:"Battery Dead", price:"Rs. 300+"},
    {icon:"⛽", name:"Out Of Fuel", price:"Rs. 400+"},
    {icon:"🔧", name:"Engine Issue", price:"Rs. 500+"},
    {icon:"⛓️", name:"Chain Problem", price:"Rs. 300+"},
    {icon:"🛢️", name:"Oil Change", price:"Rs. 600+"},
    {icon:"🛑", name:"Brake Problem", price:"Rs. 300+"},
    {icon:"💡", name:"Light / Indicator", price:"Rs. 250+"},
    {icon:"🔑", name:"Key Lost / Lock", price:"Rs. 400+"},
    {icon:"🪞", name:"Mirror Broken", price:"Rs. 500+"},
    {icon:"🛵", name:"Towing / Pickup", price:"Rs. 800+"},
    {icon:"❓", name:"Other Problem", price:"Custom"},
  ],
  Bus: [
    {icon:"🛞", name:"Tyre Burst", price:"Rs. 1500+"},
    {icon:"🔋", name:"Battery Dead", price:"Rs. 2000+"},
    {icon:"⛽", name:"Out Of Diesel", price:"Rs. 2000+"},
    {icon:"🔧", name:"Engine Issue", price:"Rs. 3000+"},
    {icon:"🛢️", name:"Oil Change", price:"Rs. 4000+"},
    {icon:"🛑", name:"Brake / Air Brake", price:"Rs. 2500+"},
    {icon:"❄️", name:"AC Not Working", price:"Rs. 3000+"},
    {icon:"⚙️", name:"Clutch Problem", price:"Rs. 3500+"},
    {icon:"🪟", name:"Glass Broken", price:"Rs. 5000+"},
    {icon:"💡", name:"Light / Headlight", price:"Rs. 800+"},
    {icon:"🚛", name:"Heavy Towing", price:"Rs. 8000+"},
    {icon:"❓", name:"Other Problem", price:"Custom"},
  ]
};

function getPopupTitle(popup){
  if(popup==="request") return "Request Assistance - Multi Select";
  if(popup==="appointment") return "Schedule Appointment";
  if(popup==="compare") return "Compare Quotations";
  if(popup==="price") return "Fixed Pricing Policy";
  if(popup==="ai") return "AI Assistant";
  if(popup==="voice") return "Voice Command";
  if(popup==="photo") return "Photo Diagnosis";
  if(popup==="parts") return "Spare Parts - 8 Items";
  if(popup==="sos") return "Emergency SOS";
  return "Become a Service Provider";
}

export default function App(){
  const [page,setPage]=useState("splash");
  const [popup,setPopup]=useState(null);
  const [selectedQuote,setSelectedQuote]=useState(0);
  const [vehicle,setVehicle]=useState("Car");
  const [selectedServices,setSelectedServices]=useState([]);
  const [alert,setAlert]=useState("");
  const [faq,setFaq]=useState(-1);
  const [chat,setChat]=useState([{from:"bot",text:"Hi! I am Road Rescue AI. How can I assist you today? Please describe your vehicle issue."}]);
  const [chatInput,setChatInput]=useState("");
  const [searchPart,setSearchPart]=useState("");
  const [apptDate,setApptDate]=useState("");
  const [apptTime,setApptTime]=useState("10:00 AM");
  const [isListening,setIsListening]=useState(false);
  const [voiceText,setVoiceText]=useState("");
  const [voiceResult,setVoiceResult]=useState("");
  const [role,setRole]=useState("Client");

  const toggleService=(name)=>{
    if(selectedServices.includes(name)){
      setSelectedServices(selectedServices.filter(function(s){ return s!==name; }));
    } else {
      setSelectedServices(selectedServices.concat([name]));
    }
  };

  const handleWomenSafety=()=>{
    setAlert("Women Safety Activated! Your live location has been shared with Police 15. Calling your Emergency Contact now...");
    setTimeout(function(){ window.location.href = "tel:" + EMERGENCY_CONTACT; }, 800);
  };

  const detectService=(text)=>{
    const t=text.toLowerCase();
    if(t.indexOf("sheesha")>=0||t.indexOf("shisha")>=0||t.indexOf("aaina")>=0||t.indexOf("mirror")>=0||t.indexOf("glass")>=0||t.indexOf("toot")>=0||t.indexOf("tut")>=0) return "Glass Broken";
    if(t.indexOf("tyre")>=0||t.indexOf("tyer")>=0||t.indexOf("tire")>=0||t.indexOf("puncture")>=0||t.indexOf("panchar")>=0||t.indexOf("phat")>=0||t.indexOf("flat")>=0) return "Puncture";
    if(t.indexOf("battery")>=0||t.indexOf("batry")>=0||t.indexOf("not starting")>=0||t.indexOf("start nahi")>=0||t.indexOf("down")>=0) return "Battery Dead";
    if(t.indexOf("fuel")>=0||t.indexOf("petrol")>=0||t.indexOf("diesel")>=0||t.indexOf("patrol")>=0||t.indexOf("khatam")>=0||t.indexOf("khatm")>=0) return "Out Of Fuel";
    if(t.indexOf("engine")>=0||t.indexOf("injan")>=0||t.indexOf("awaz")>=0||t.indexOf("kharab")>=0) return "Engine Issue";
    if(t.indexOf("chain")>=0||t.indexOf("cheen")>=0||t.indexOf("utar")>=0) return "Chain Problem";
    if(t.indexOf("oil")>=0||t.indexOf("mobil")>=0) return "Oil Change";
    if(t.indexOf("brake")>=0||t.indexOf("break")>=0||t.indexOf("nahi lag")>=0) return "Brake Problem";
    if(t.indexOf("ac")>=0||t.indexOf("thanda")>=0||t.indexOf("cooling")>=0) return "AC Not Working";
    if(t.indexOf("key")>=0||t.indexOf("lock")>=0||t.indexOf("chabi")>=0||t.indexOf("andar reh")>=0||t.indexOf("kho gayi")>=0||t.indexOf("kho gaya")>=0) return "Key Locked Inside";
    if(t.indexOf("tow")>=0||t.indexOf("accident")>=0||t.indexOf("hadsa")>=0||t.indexOf("takkar")>=0) return "Towing Needed";
    if(t.indexOf("light")>=0||t.indexOf("headlight")>=0||t.indexOf("batti")>=0) return "Light / Headlight";
    return "Other Problem";
  };

  const startVoice=async()=>{
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!Speech){ setVoiceResult("Voice is not supported in this browser. Please use Google Chrome."); return; }
    try{
      const stream = await navigator.mediaDevices.getUserMedia({audio:true});
      stream.getTracks().forEach(function(track){ track.stop(); });
    }catch(e){
      setVoiceResult("Please allow microphone access from the address bar and try again.");
      return;
    }
    const rec = new Speech();
    rec.lang="en-US";
    rec.interimResults=false;
    rec.continuous=false;
    rec.maxAlternatives=1;
    setIsListening(true);
    setVoiceResult("Listening... Speak in English or Roman Urdu. Example: Sheesha toot gaya");
    rec.onresult=function(e){
      const text=e.results[0][0].transcript;
      setVoiceText(text);
      setIsListening(false);
      const found=[];
      const low=text.toLowerCase();
      if(low.indexOf("sheesha")>=0||low.indexOf("shisha")>=0||low.indexOf("mirror")>=0||low.indexOf("glass")>=0||low.indexOf("toot")>=0) found.push("Glass Broken");
      if(low.indexOf("puncture")>=0||low.indexOf("tyre")>=0||low.indexOf("panchar")>=0||low.indexOf("phat")>=0) found.push("Puncture");
      if(low.indexOf("fuel")>=0||low.indexOf("petrol")>=0||low.indexOf("khatam")>=0) found.push("Out Of Fuel");
      if(low.indexOf("battery")>=0||low.indexOf("not starting")>=0||low.indexOf("start nahi")>=0) found.push("Battery Dead");
      if(low.indexOf("engine")>=0||low.indexOf("awaz")>=0) found.push("Engine Issue");
      if(low.indexOf("brake")>=0) found.push("Brake Problem");
      if(low.indexOf("chabi")>=0||low.indexOf("key")>=0||low.indexOf("lock")>=0) found.push("Key Locked Inside");
      if(found.length===0) found.push(detectService(text));
      setSelectedServices(found);
      setVoiceResult("Recognized: " + text + ". Detected Service: " + found.join(" + ") + ". Please tap Book to proceed directly to Compare Quotations.");
      setChat(chat.concat([{from:"user",text:"Voice: "+text},{from:"bot",text:"Detected: "+found.join(" + ")}]));
    };
    rec.onerror=function(ev){
      setIsListening(false);
      if(ev.error==="not-allowed") setVoiceResult("Mic is blocked. Please allow mic from the lock icon.");
      else if(ev.error==="no-speech") setVoiceResult("No voice detected. Please speak loudly near the mic and try again.");
      else setVoiceResult("Unable to capture audio. Please open in Chrome and allow mic. Error: "+ev.error);
    };
    rec.onend=function(){ setIsListening(false); };
    try{ rec.start(); }catch(e){ setIsListening(false); setVoiceResult("Please tap the mic button again."); }
  };

  const bookFromVoice=()=>{
    if(!voiceText){ setVoiceResult("Please tap the microphone and speak first. Example: Say My tyre is punctured"); return; }
    setPopup("compare");
  };

  const sendChat=()=>{
    if(!chatInput.trim()) return;
    const q=chatInput.toLowerCase();
    let reply="Thank you for sharing. Could you please provide more details? Is the issue related to engine, tyre, battery, or fuel?";
    if(q.indexOf("tyre")>=0||q.indexOf("puncture")>=0||q.indexOf("phat")>=0) reply="This appears to be a puncture / tyre issue. Please avoid driving on a flat tyre. A verified mechanic is available 1.2 km away for Rs. 400. Would you like to book?";
    else if(q.indexOf("battery")>=0||q.indexOf("not starting")>=0||q.indexOf("start nahi")>=0) reply="This appears to be a battery issue. A jump-start service is available within 12 minutes for Rs. 600. Would you like to book?";
    else if(q.indexOf("engine")>=0||q.indexOf("awaz")>=0) reply="An engine-related issue can be serious. Please stop the vehicle in a safe location. Shall I book a mechanic immediately?";
    else if(q.indexOf("fuel")>=0||q.indexOf("petrol")>=0||q.indexOf("khatam")>=0) reply="Fuel delivery is available. We can deliver 5 litres of fuel to your current location for Rs. 800.";
    else if(q.indexOf("sheesha")>=0||q.indexOf("shisha")>=0||q.indexOf("mirror")>=0||q.indexOf("glass")>=0||q.indexOf("toot")>=0) reply="This appears to be a glass / mirror issue. A mechanic can replace it. Price starts from Rs. 2500. Would you like to book?";
    else if(q.indexOf("chain")>=0) reply="A chain-related issue has been detected. A bike mechanic is available for Rs. 300. Would you like to proceed?";
    else if(q.indexOf("accident")>=0) reply="Please confirm your safety. If anyone is injured, please press SOS immediately. Your location will be shared with Rescue 1122 and your emergency contact.";
    setChat(chat.concat([{from:"user",text:chatInput},{from:"bot",text:reply}]));
    setChatInput("");
  };

  const filteredParts = PARTS.filter(function(p){ return p.name.toLowerCase().indexOf(searchPart.toLowerCase())>=0; });
  const currentServices = SERVICES[vehicle];

  if(page==="splash"){
    return (
      <div className="phone" style={{padding:0}}>
        <div className="splash">
          <div className="rs-logo"><span>R<i>S</i></span></div>
          <div className="logo-text" style={{marginTop:18,marginBottom:8}}>ROAD <span>RESCUE</span></div>
          <p className="trust-line">#1 Trusted Across Pakistan<br/>Your Vehicle. Your Safety.<br/>Trusted by 10,000+ Drivers Across Pakistan.<br/>Professional Assistance in 15 Minutes - Anytime, Anywhere.</p>
          <div style={{background:"rgba(255,255,255,.15)",padding:"10px 18px",borderRadius:20,fontSize:14,marginTop:10}}>⭐ 4.9 Rated • Verified Professionals • 24/7 Support</div>
          <div style={{width:"100%",marginTop:18}}>
            <p style={{fontSize:14,marginBottom:8,opacity:.9}}><b>Who Are You? Please Select:</b></p>
            <div style={{display:"flex",gap:10}}>
              <div onClick={function(){ setRole("Client"); setPage("login"); }} style={{flex:1,background:role==="Client"?"#FF6B00":"white",color:role==="Client"?"white":"#0A2540",padding:16,borderRadius:16,cursor:"pointer",textAlign:"center"}}>
                <div style={{fontSize:32}}>🚗</div><b>Client / User</b><br/><span style={{fontSize:12}}>Need Help</span>
              </div>
              <div onClick={function(){ setRole("Mechanic"); setPage("login"); }} style={{flex:1,background:role==="Mechanic"?"#FF6B00":"white",color:role==="Mechanic"?"white":"#0A2540",padding:16,borderRadius:16,cursor:"pointer",textAlign:"center"}}>
                <div style={{fontSize:32}}>🔧</div><b>Mechanic</b><br/><span style={{fontSize:12}}>Get Work</span>
              </div>
            </div>
            <button className="btn-orange" onClick={function(){ setPage("login"); }} style={{marginTop:14}}>Continue As {role} →</button>
            <p style={{fontSize:12,opacity:.7}}>Mechanic • Towing • Emergency • Spare Parts</p>
          </div>
        </div>
      </div>
    );
  }

  if(page==="login"){
    return (
      <div className="phone">
        <div className="center" style={{marginTop:20}}>
          <div className="rs-logo" style={{width:90,height:90,margin:"0 auto"}}><span style={{fontSize:38}}>R<i>S</i></span></div>
          <h2 style={{marginTop:12}}>{role==="Mechanic" ? "Mechanic Login" : "Welcome Back"}</h2>
          <p className="small">{role==="Mechanic" ? "Login as Mechanic to receive daily jobs" : "Login as Client to get roadside assistance"}</p>
          <div style={{background:"#FFF1E6",color:"#FF6B00",padding:"8px 18px",borderRadius:20,fontSize:13,fontWeight:800,display:"inline-block",marginTop:10}}>
            {role==="Mechanic" ? "I AM MECHANIC" : "I AM CLIENT"}
          </div>
          <p className="small" style={{marginTop:6}}><span onClick={function(){ setPage("splash"); }} style={{cursor:"pointer",color:"#1565C0",textDecoration:"underline"}}>← Back to Change Role</span></p>
        </div>
        <p><b>Mobile Number</b></p>
        <input placeholder="03XX - XXXXXXX" />
        <p><b>Password</b></p>
        <input type="password" placeholder="Enter Password" />
        {role==="Mechanic" && (<input placeholder="Workshop Name / CNIC" />)}
        <button className="btn-orange" onClick={function(){ setPage("home"); }}>LOGIN AS {role.toUpperCase()}</button>
        <button className="btn-white" onClick={function(){ setPage("signup"); }}>Create New Account</button>
        <p className="center small">Secure • Verified Professionals Only</p>
      </div>
    );
  }

  if(page==="signup"){
    return (
      <div className="phone">
        <div className="center">
          <div className="rs-logo" style={{width:90,height:90,margin:"0 auto"}}><span style={{fontSize:38}}>R<i>S</i></span></div>
          <h2 style={{marginTop:12}}>Create Account - {role}</h2>
          <p className="small">{role==="Mechanic" ? "Join as Mechanic - Get daily jobs" : "Create your account in less than 2 minutes"}</p>
          <div style={{background:"#FFF1E6",color:"#FF6B00",padding:"8px 18px",borderRadius:20,fontSize:13,fontWeight:800,display:"inline-block",marginTop:10}}>
            {role==="Mechanic" ? "I AM MECHANIC" : "I AM CLIENT"}
          </div>
        </div>
        <input placeholder="Full Name" />
        <input placeholder="Mobile Number 03XX-XXXXXXX" />
        {role==="Mechanic" ? (<input placeholder="Workshop Name & Location" />) : (<input placeholder="Vehicle Number e.g. LEA-1234" />)}
        <input placeholder="Emergency Contact - Family Number" />
        <input type="password" placeholder="Create Password" />
        <button className="btn-orange" onClick={function(){ setPage("home"); }}>SIGN UP AS {role.toUpperCase()}</button>
        <button className="btn-white" onClick={function(){ setPage("login"); }}>Already have an account? Login</button>
      </div>
    );
  }

  return (
    <div className="phone">
      <div className="topbar">
        <div className="topbar-top">
          <b><span className="moving-car-small">🚕</span> ROAD<span> RESCUE</span></b>
          <span className="location-pill">📍 Rawalpindi <span className="live-dot"></span> Live</span>
        </div>
        <div className="topbar-bottom">
          <span className="top-pill top-pill-emergency" onClick={function(){ setPage("emergency"); }}>🚨 EMERGENCY</span>
          <span className="top-pill" onClick={function(){ setPopup("ai"); }}><span className="ai-icon">🤖</span> AI CHATBOT</span>
        </div>
      </div>

      {page==="home" && (
        <div>
          <div className="hero" style={{textAlign:"center"}}>
            <span className="badge" style={{background:"white",display:"inline-block",margin:"0 auto"}}>#1 TRUSTED ACROSS PAKISTAN</span>
            <h1>Vehicle Breakdown?<br/>Assistance in 15 Minutes.</h1>
            <p>Flat tyre? Dead battery? Out of fuel?<br/>A verified professional is on the way to your location.</p>
            <div className="hero-btns">
              <button className="pill" onClick={function(){ setPopup("request"); }}>Book a Mechanic</button>
              <button className="pill" onClick={function(){ setPopup("ai"); }}>AI Diagnosis</button>
            </div>
            <div className="hero-btns">
              <button className="pill" onClick={function(){ setPopup("parts"); }}>Spare Parts</button>
              <button className="pill" onClick={function(){ setPopup("appointment"); }}>Schedule Service</button>
            </div>
            <div className="hero-stats">
              <span>⭐ 4.9 Rated</span><span>•</span><span>⚡ 15 Min Arrival</span><span>•</span><span>🛡️ Verified</span>
            </div>
          </div>

          <div className="sos-big" onClick={function(){ setPopup("sos"); }}>
            <div style={{fontSize:34}}>🚨</div>
            <b style={{fontSize:20}}>EMERGENCY SOS</b><br/>
            <span>Tap to share your live location with Police / Rescue 1122 / Family</span>
          </div>

          {alert && (<div className="list" style={{border:"2px solid #2E7D32",background:"#E8F5E9"}}><b className="green">{alert}</b></div>)}

          <div className="section" style={{textAlign:"center"}}>
            <span className="badge">WHY ROAD RESCUE?</span>
            <h2>Fast, Transparent &amp; Verified</h2>
            <p style={{maxWidth:340,margin:"0 auto"}}>How to call a mechanic? Simply tap Book a Mechanic, select your vehicle and issue, compare fixed prices, and confirm. Your verified mechanic will reach you in 15 minutes. No hidden charges, no waiting, no unknown mechanic.</p>
          </div>

          <div className="section"><span className="badge">OUR SERVICES</span><h2>Everything Your Vehicle Needs, In One App</h2><p>From emergency breakdown to planned maintenance - we cover it all.</p></div>
          <div className="services-list">
            <div className="rr-card rr-anim-1" onClick={function(){ setPopup("request"); }}>
              <div className="rr-icon-top">🧭</div>
              <div className="rr-text"><b>Book a Mechanic</b><p>Pick your vehicle, choose your issue, add a photo and pin your location. It takes less than 30 seconds.</p><span className="rr-link">Book Now →</span></div>
            </div>
            <div className="rr-card rr-anim-2" onClick={function(){ setPopup("compare"); }}>
              <div className="rr-icon-top icon-dollar">💲</div>
              <div className="rr-text"><b>Compare Quotations</b><p>Nearby verified mechanics share their own price and estimated arrival time with you. Pick the one that suits you best.</p><span className="rr-link">Compare Now →</span></div>
            </div>
            <div className="rr-card rr-anim-3" onClick={function(){ setPage("track"); }}>
              <div className="rr-icon-top icon-track">🛰️</div>
              <div className="rr-text"><b>Live Tracking</b><p>See your mechanic coming towards you on the map, and message them directly inside the app.</p><span className="rr-link">Track Live →</span></div>
            </div>
            <div className="rr-card rr-anim-4" onClick={function(){ setPopup("price"); }}>
              <div className="rr-icon-top">🛡️</div>
              <div className="rr-text"><b>Fixed Pricing - No Surprises</b><p>Approve any extra work before it starts. Pay only after the job is done, then rate your mechanic.</p><span className="rr-link">View Pricing →</span></div>
            </div>
            <div className="rr-card rr-anim-5" onClick={function(){ setPopup("parts"); }}>
              <div className="rr-icon-top">⚙️</div>
              <div className="rr-text"><b>Genuine Spare Parts</b><p>Find the exact part you need, compare price, brand and warranty, and ask for a better offer.</p><span className="rr-link">Explore Parts →</span></div>
            </div>
            <div className="rr-card rr-anim-6" onClick={function(){ setPopup("voice"); }}>
              <div className="rr-icon-top">🎙️</div>
              <div className="rr-text"><b>Voice + AI Help</b><p>Hands busy? Just speak in English or Roman Urdu. Our AI understands and finds the right help for you.</p><span className="rr-link">Try Voice →</span></div>
            </div>
          </div>

          <div className="section"><span className="badge">ROADSIDE HELP</span><h2>Stuck Somewhere? We Are There.</h2><p>Pin your location and nearby verified providers will respond with their offers.</p></div>
          <div className="grid2" style={{padding:"0 18px"}}>
            <div className="mini-card rr-anim-1" onClick={function(){ setPopup("request"); }}>🔋<br/><b>Battery Jump-Start</b><p>Testing &amp; replacement at your spot</p></div>
            <div className="mini-card rr-anim-2" onClick={function(){ setPopup("request"); }}>🛞<br/><b>Puncture &amp; Tyres</b><p>Repair or replacement on the spot</p></div>
            <div className="mini-card rr-anim-3" onClick={function(){ setPopup("request"); }}>⛽<br/><b>Fuel Delivery</b><p>Fuel brought to your location</p></div>
            <div className="mini-card rr-anim-4" onClick={function(){ setPopup("request"); }}>🚛<br/><b>Car Towing</b><p>When it cannot be fixed on the spot</p></div>
          </div>

          <div className="section"><span className="badge">HOW IT WORKS</span><h2>Help In 3 Simple Steps</h2></div>
          <div style={{padding:"0 18px"}}>
            <div className="list rr-anim-1"><b>Step 1 - Request Help</b><br/><span className="small">Select your vehicle and issue, or simply speak your problem. It takes less than 30 seconds.</span></div>
            <div className="list rr-anim-2"><b>Step 2 - Compare &amp; Confirm</b><br/><span className="small">View fixed prices from nearby verified mechanics. Choose the best option and confirm.</span></div>
            <div className="list rr-anim-3"><b>Step 3 - Track &amp; Pay After Work</b><br/><span className="small">Track your mechanic live. Pay only after the work is completed.</span></div>
          </div>

          <div className="section"><span className="badge">TRUST &amp; SAFETY - OUR FIRST PRIORITY</span><h2>Payments, Trust and Safety</h2><p>Your safety is our first priority. Every professional is verified, every price is fixed, and every payment is secure.</p></div>
          <div style={{padding:"0 18px"}}><div className="list" style={{textAlign:"center"}}>✅ <b>CNIC Verified Professionals</b><br/>🛡️ <b>Fixed Price - No Extra Charges</b><br/>⚡ <b>Average Arrival: 15 Minutes</b><br/>💳 <b>JazzCash / EasyPaisa / Bank Transfer / Cash</b><br/>🌐 <b>English Support • Rated After Every Job</b></div></div>

          <div className="section"><h2>Frequently Asked Questions</h2></div>
          <div style={{padding:"0 18px"}}>
            <div className="faq" onClick={function(){ setFaq(faq===0?-1:0); }}><b>What is Road Rescue? <span style={{float:"right"}}>+</span></b>{faq===0 && (<p className="small" style={{marginTop:8}}>Road Rescue is Pakistan&apos;s most comprehensive roadside safety platform - Mechanic, Towing, Spare Parts, Police 15, and Rescue 1122 in one application.</p>)}</div>
            <div className="faq" onClick={function(){ setFaq(faq===1?-1:1); }}><b>Can I select multiple issues? <span style={{float:"right"}}>+</span></b>{faq===1 && (<p className="small" style={{marginTop:8}}>Yes. You may select multiple issues in a single request - for example, Puncture and Out of Fuel together.</p>)}</div>
            <div className="faq" onClick={function(){ setFaq(faq===2?-1:2); }}><b>Do you support bikes and buses? <span style={{float:"right"}}>+</span></b>{faq===2 && (<p className="small" style={{marginTop:8}}>Yes. We support cars, bikes, buses, trucks, and Hiace vehicles.</p>)}</div>
            <div className="faq" onClick={function(){ setFaq(faq===3?-1:3); }}><b>Can I use voice commands? <span style={{float:"right"}}>+</span></b>{faq===3 && (<p className="small" style={{marginTop:8}}>Yes. Tap the microphone and speak in English or Roman Urdu. The system will detect your request automatically.</p>)}</div>
          </div>
          <div style={{padding:"0 18px 20px"}}>
            <div className="end-box">
              <b>One App. Complete Roadside Safety.</b>
              <p>Professional assistance for customers, consistent work for mechanics.</p>
            </div>
          </div>
        </div>
      )}

      {page==="emergency" && (
        <div>
          <div className="center"><h2 style={{color:"#D32F2F",fontSize:30}}>EMERGENCY ASSISTANCE</h2><p className="small">Accident, conflict, or any emergency - Tap once for immediate support</p></div>
          <a href="tel:15" style={{textDecoration:"none"}}><div className="sos-big" style={{background:"linear-gradient(135deg,#0A2540,#1565C0)"}}>🚓<br/><b>POLICE - 15</b><br/><span>Conflict, Theft, Harassment</span></div></a>
          <a href="tel:1122" style={{textDecoration:"none"}}><div className="sos-big">🚑<br/><b>RESCUE 1122</b><br/><span>Accident, Fire, Ambulance</span></div></a>
          <div className="grid2" style={{padding:"0 18px"}}>
            <a href="tel:130" style={{textDecoration:"none"}}><div className="mini-card">🛣️<br/><b>Motorway 130</b></div></a>
            <a href="tel:16" style={{textDecoration:"none"}}><div className="mini-card">🚒<br/><b>Fire 16</b></div></a>
            <a href="tel:1122" style={{textDecoration:"none"}}><div className="mini-card">🏥<br/><b>Nearest Hospital</b><p>Via 1122</p></div></a>
            <div className="mini-card" onClick={handleWomenSafety}>👩<br/><b>Women Safety</b><p>Call + Location</p></div>
          </div>
          <div style={{padding:"0 18px"}}>
            <div className="list"><b>Accident Reported?</b><p className="small">1. Move your vehicle to a safe location 2. Press SOS 3. Capture photographic evidence</p><button className="btn-red" onClick={function(){ setAlert("Accident report submitted. Your location has been shared with Rescue 1122 and your family."); }}>REPORT ACCIDENT</button></div>
            <div className="list"><b>Conflict in Progress?</b><p className="small">Please avoid direct confrontation. Notify the authorities immediately.</p><button className="btn-orange" onClick={function(){ setAlert("Your live location has been shared with Police."); }}>SHARE LOCATION WITH POLICE</button></div>
          </div>
          {alert && (<div className="list" style={{border:"2px solid #2E7D32",background:"#E8F5E9"}}><b className="green">{alert}</b></div>)}
        </div>
      )}

      {page==="track" && (
        <div className="center">
          <h2>Live Tracking</h2>
          <div className="map">🗺️<br/>Your mechanic is on the way...<br/><b>Ahmed - 1.2 km away</b></div>
          <div className="progress"><div className="bar"></div></div>
          <p>Estimated arrival: 12 minutes</p>
          <div className="list" style={{textAlign:"left"}}><b>Ahmed Auto - Saddar</b><br/><span className="small">⭐ 4.9 • White Corolla • LEA-456<br/>📞 0300-1234567 • Services: {selectedServices.join(" + ")||"Your Vehicle"} • {vehicle}<br/>Estimated arrival: 12 minutes</span><br/><button className="btn-orange" onClick={function(){ setAlert("Connecting your call to Ahmed..."); }}>Contact Mechanic</button><button className="btn-white" onClick={function(){ setPage("home"); }}>Return To Home</button></div>
        </div>
      )}

      {page==="profile" && (
        <div className="center"><div className="avatar">A</div><h2>{role==="Mechanic" ? "Ahmed - Mechanic" : "Ahmed Khan"}</h2><p className="small">{role==="Mechanic" ? "Saddar Workshop • 4.9 Rated" : "Rawalpindi • Toyota Corolla 2020"}</p><button className="btn-orange" onClick={function(){ setPage("splash"); }}>Logout</button></div>
      )}

      {popup && (
        <div className="popup" onClick={function(){ setPopup(null); }}>
          <div className="popup-box" onClick={function(e){ e.stopPropagation(); }}>
            <div style={{display:"flex",justifyContent:"space-between"}}><h2 style={{margin:0}}>{getPopupTitle(popup)}</h2><b onClick={function(){ setPopup(null); }} style={{fontSize:22,cursor:"pointer"}}>X</b></div>

            {popup==="request" && (
              <div>
                <p><b>Step 1: Select Your Vehicle Type</b></p>
                <div style={{display:"flex",gap:8}}>
                  <button className="btn-white" style={{width:"auto",flex:1,background:vehicle==="Car"?"#FF6B00":"white",color:vehicle==="Car"?"white":"#0A2540"}} onClick={function(){ setVehicle("Car"); setSelectedServices([]); }}>Car</button>
                  <button className="btn-white" style={{width:"auto",flex:1,background:vehicle==="Bike"?"#FF6B00":"white",color:vehicle==="Bike"?"white":"#0A2540"}} onClick={function(){ setVehicle("Bike"); setSelectedServices([]); }}>Bike</button>
                  <button className="btn-white" style={{width:"auto",flex:1,background:vehicle==="Bus"?"#FF6B00":"white",color:vehicle==="Bus"?"white":"#0A2540"}} onClick={function(){ setVehicle("Bus"); setSelectedServices([]); }}>Bus / Truck</button>
                </div>
                <p><b>Step 2: Select Issue(s) - Multiple Selection Available</b></p>
                <p className="small">You may select more than one issue in a single request. Tap again to deselect.</p>
                <div className="grid2" style={{maxHeight:280,overflow:"auto"}}>
                  {currentServices.map(function(s){
                    return (
                      <div key={s.name} className="mini-card" style={{border:selectedServices.indexOf(s.name)>=0?"3px solid #FF6B00":"1px solid #f0f0f0",background:selectedServices.indexOf(s.name)>=0?"#FFF4EC":"white"}} onClick={function(){ toggleService(s.name); }}>
                        {s.icon}<br/><b style={{fontSize:13}}>{s.name}</b><p>{s.price}</p>
                        {selectedServices.indexOf(s.name)>=0 && (<div style={{color:"#2E7D32",fontWeight:"bold",fontSize:14}}>Selected</div>)}
                      </div>
                    );
                  })}
                </div>
                {selectedServices.length>0 && (<div className="list" style={{background:"#E8F5E9",textAlign:"center"}}><b className="green">Selected ({selectedServices.length}): {selectedServices.join(" + ")}</b><br/><span className="small">Vehicle: {vehicle} • The professional will arrive equipped for all selected issues.</span></div>)}
                {selectedServices.indexOf("Other Problem")>=0 && (<input placeholder="Please describe your issue - e.g. Mirror damaged, seat adjustment required" />)}
                <input placeholder="Additional details - e.g. Vehicle is not starting" />
                <input placeholder="Your current location - e.g. 6th Road, Rawalpindi" />
                <button className="btn-orange" onClick={function(){ if(selectedServices.length===0){ setAlert("Please select at least one issue to proceed."); } else { setPopup("compare"); } }}>Find Professionals Now</button>
              </div>
            )}

            {popup==="appointment" && (
              <div>
                <p className="small" style={{color:"#0A2540",fontWeight:"bold"}}>SCHEDULED SERVICE - Select your preferred date and time</p>
                <p><b>Select Date</b></p>
                <input type="date" value={apptDate} onChange={function(e){ setApptDate(e.target.value); }} />
                <p><b>Select Time</b></p>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button className="btn-white" style={{width:"auto",padding:"10px 14px",background:apptTime==="09:00 AM"?"#FF6B00":"white",color:apptTime==="09:00 AM"?"white":"#0A2540"}} onClick={function(){ setApptTime("09:00 AM"); }}>09:00 AM</button>
                  <button className="btn-white" style={{width:"auto",padding:"10px 14px",background:apptTime==="10:00 AM"?"#FF6B00":"white",color:apptTime==="10:00 AM"?"white":"#0A2540"}} onClick={function(){ setApptTime("10:00 AM"); }}>10:00 AM</button>
                  <button className="btn-white" style={{width:"auto",padding:"10px 14px",background:apptTime==="12:00 PM"?"#FF6B00":"white",color:apptTime==="12:00 PM"?"white":"#0A2540"}} onClick={function(){ setApptTime("12:00 PM"); }}>12:00 PM</button>
                  <button className="btn-white" style={{width:"auto",padding:"10px 14px",background:apptTime==="03:00 PM"?"#FF6B00":"white",color:apptTime==="03:00 PM"?"white":"#0A2540"}} onClick={function(){ setApptTime("03:00 PM"); }}>03:00 PM</button>
                  <button className="btn-white" style={{width:"auto",padding:"10px 14px",background:apptTime==="05:00 PM"?"#FF6B00":"white",color:apptTime==="05:00 PM"?"white":"#0A2540"}} onClick={function(){ setApptTime("05:00 PM"); }}>05:00 PM</button>
                </div>
                <input placeholder="Preferred workshop or home location" />
                <button className="btn-orange" onClick={function(){ setPopup(null); setAlert("Appointment confirmed. A professional will arrive on " + (apptDate||"the selected date") + " at " + apptTime + ". A reminder will be sent prior to the appointment."); }}>Confirm Appointment</button>
                <p className="small" style={{textAlign:"center"}}>Booking available up to 30 days in advance • Complimentary cancellation</p>
              </div>
            )}

            {popup==="compare" && (
              <div>
                <p className="small">Vehicle: <b>{vehicle}</b> • Issues: <b>{selectedServices.join(" + ")||"Your Request"}</b></p>
                <p className="small" style={{background:"#FFF1E6",padding:8,borderRadius:10}}>Nearby verified mechanics share their own price and estimated arrival time with you. Pick the one that suits you best. No limit - all nearby mechanics can respond.</p>
                <div className={selectedQuote===0?"quote active":"quote"} onClick={function(){ setSelectedQuote(0); }}><b>Ahmed Auto - ⭐ 4.9</b><span style={{float:"right"}}><b>Rs. 500</b></span><br/><span className="small">CNIC Verified • 1.2 km • 12 min • Equipped for all issues</span></div>
                <div className={selectedQuote===1?"quote active":"quote"} onClick={function(){ setSelectedQuote(1); }}><b>Ali Motors - ⭐ 4.8</b><span style={{float:"right"}}><b>Rs. 450</b></span><br/><span className="small">Verified • 2.0 km • 18 min</span></div>
                <div className={selectedQuote===2?"quote active":"quote"} onClick={function(){ setSelectedQuote(2); }}><b>City Workshop - ⭐ 4.7</b><span style={{float:"right"}}><b>Rs. 600</b></span><br/><span className="small">Verified • 3.1 km • 22 min</span></div>
                <div className={selectedQuote===3?"quote active":"quote"} onClick={function(){ setSelectedQuote(3); }}><b>Fast Fix Garage - ⭐ 4.9</b><span style={{float:"right"}}><b>Rs. 480</b></span><br/><span className="small">CNIC Verified • 1.8 km • 15 min</span></div>
                <div className={selectedQuote===4?"quote active":"quote"} onClick={function(){ setSelectedQuote(4); }}><b>Highway Auto Care - ⭐ 4.6</b><span style={{float:"right"}}><b>Rs. 550</b></span><br/><span className="small">Verified • 2.5 km • 20 min</span></div>
                <button className="btn-orange" onClick={function(){ setPopup(null); setAlert("Booking confirmed. " + selectedServices.join(" + ") + " for " + vehicle + " - Your professional is on the way."); setPage("track"); }}>Confirm Booking</button>
              </div>
            )}

            {popup==="price" && (
              <div>
                <div className="list">1. <b>Approve the price in advance</b><br/><span className="small">Example: Rs. 500. The quotation is presented before work begins.</span></div>
                <div className="list">2. <b>Price is locked after approval</b><br/><span className="small">No additional charges will apply after approval.</span></div>
                <div className="list">3. <b>Pay after completion</b><br/><span className="small">Payment via JazzCash, EasyPaisa, Bank Transfer, or Cash.</span></div>
                <div className="list" style={{background:"#E8F5E9"}}><b>Protection Policy:</b> If an additional charge is requested, please report it in the app. A refund will be processed.</div>
                <button className="btn-orange" onClick={function(){ setPopup("request"); }}>Book With Fixed Pricing</button>
              </div>
            )}

            {popup==="ai" && (
              <div>
                <div style={{height:280,overflow:"auto",background:"#F8F9FB",padding:10,borderRadius:14}}>
                  {chat.map(function(m,i){
                    return (<div key={i} style={{background:m.from==="bot"?"white":"#FF6B00",color:m.from==="bot"?"#111":"white",padding:"10px 12px",borderRadius:14,margin:"6px 0",maxWidth:"90%",marginLeft:m.from==="bot"?"0":"auto"}}>{m.from==="bot"?"AI: ":""}{m.text}</div>);
                  })}
                </div>
                <div style={{display:"flex",gap:6,marginTop:10}}>
                  <input value={chatInput} onChange={function(e){ setChatInput(e.target.value); }} placeholder="Describe your issue - e.g. Vehicle is not starting" onKeyDown={function(e){ if(e.key==="Enter") sendChat(); }} />
                  <button className="btn-orange" style={{width:90,margin:0}} onClick={sendChat}>Send</button>
                </div>
                <button className="btn-white" onClick={function(){ setPopup("voice"); }}>Continue With Voice</button>
              </div>
            )}

            {popup==="voice" && (
              <div style={{textAlign:"center"}}>
                <p className="small">No typing required. Tap the microphone and describe your issue.</p>
                <div onClick={startVoice} style={{width:120,height:120,background:isListening?"#D32F2F":"linear-gradient(135deg,#FF6B00,#FFB300)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:56,margin:"10px auto",cursor:"pointer"}}>🎙️</div>
                <b>{isListening?"Listening... Please Speak Now":"Tap Microphone To Speak"}</b>
                <p className="small">Example: Sheesha toot gaya, petrol khatam hai</p>
                {voiceText && (<div className="list" style={{textAlign:"left"}}><b>Voice Input:</b><br/>{voiceText}<br/><b style={{color:"#2E7D32"}}>Detected: {selectedServices.join(" + ")}</b></div>)}
                {voiceResult && (<div className="list" style={{textAlign:"left",background:"#E8F5E9"}}><b>Assistant:</b><br/>{voiceResult}</div>)}
                <button className="btn-orange" onClick={bookFromVoice}>Book Professional From Voice - Direct To Compare</button>
                <p className="small">This will proceed directly to Compare Quotations. No reselection required.</p>
              </div>
            )}

            {popup==="photo" && (
              <div>
                <p className="small">Upload a photograph of the issue for AI assessment.</p>
                <div style={{border:"2px dashed #FF6B00",borderRadius:16,padding:24,textAlign:"center",background:"#FFF4EC"}}>📸<br/><b>Tap To Upload Photograph</b></div>
                <p><b>Select Warning Indicator:</b></p>
                <div className="grid2">
                  <div className="mini-card" onClick={function(){ setAlert("AI Assessment: Engine indicator active - Serious. Please stop the vehicle safely. Professional assistance required."); }}>⚠️<br/><b style={{fontSize:13}}>Engine Indicator</b></div>
                  <div className="mini-card" onClick={function(){ setAlert("AI Assessment: Battery indicator active - Battery is weak. Jump-start service required."); }}>🔋<br/><b style={{fontSize:13}}>Battery Indicator</b></div>
                  <div className="mini-card" onClick={function(){ setAlert("AI Assessment: Tyre pressure is low - Please refill air at the earliest opportunity."); }}>🛞<br/><b style={{fontSize:13}}>Tyre Pressure</b></div>
                  <div className="mini-card" onClick={function(){ setAlert("AI Assessment: Oil indicator active - Please stop the vehicle immediately. Engine may sustain damage."); }}>🛢️<br/><b style={{fontSize:13}}>Oil Indicator</b></div>
                </div>
                <button className="btn-orange" onClick={function(){ setAlert("AI Assessment Complete: Professional assistance is recommended. Proceeding to booking."); }}>Analyse With AI</button>
              </div>
            )}

            {popup==="parts" && (
              <div>
                <input placeholder="Search parts - e.g. Battery, Tyre, Oil" value={searchPart} onChange={function(e){ setSearchPart(e.target.value); }} />
                <p className="small">Displaying {filteredParts.length} genuine parts</p>
                <div style={{maxHeight:320,overflow:"auto"}}>
                  {filteredParts.map(function(p){
                    return (<div key={p.name} className="list"><b>{p.name}</b><span style={{float:"right",color:"#FF6B00"}}><b>{p.price}</b></span><br/><span className="small">{p.info}</span><br/><button className="mini" onClick={function(){ setAlert("Quotation requested for " + p.name); }}>Get Quotation</button><br/></div>);
                  })}
                </div>
                <button className="btn-orange" onClick={function(){ setPopup(null); setAlert("Parts request submitted. Authorised dealers will share quotations."); }}>Request Part</button>
              </div>
            )}

            {popup==="sos" && (
              <div>
                <p>Please select the nature of the emergency:</p>
                <button className="btn-red" onClick={function(){ setPopup(null); setAlert("SOS activated. Your location has been shared with your family, Rescue 1122, and Police."); }}>Accident - Notify Rescue 1122</button>
                <button className="btn-orange" onClick={function(){ setAlert("Your live location has been shared with Police."); }}>Conflict - Notify Police</button>
                <button className="btn-white" onClick={function(){ setAlert("Your live location has been shared with your family."); }}>Share Location With Family</button>
              </div>
            )}

            {popup==="provider" && (
              <div>
                <p className="small">Are you a professional mechanic? Join our network and receive daily service requests.</p>
                <input placeholder="Full Name" />
                <input placeholder="Mobile Number" />
                <input placeholder="Workshop Location" />
                <button className="btn-orange" onClick={function(){ setPopup(null); setAlert("Provider application submitted. Our verification team will contact you shortly."); }}>Join As Mechanic</button>
              </div>
            )}

          </div>
        </div>
      )}

      <div className="bottom" style={{fontSize:11}}>
        <div onClick={function(){ setPage("home"); }}>🏠<br/>Home</div>
        <div onClick={function(){ setPage("emergency"); }}>🚨<br/><span style={{color:"red",fontWeight:"bold"}}>Emergency</span></div>
        <div className="sos-btn" onClick={function(){ setPopup("sos"); }}>🚨</div>
        <div onClick={function(){ setPage("track"); }}>📍<br/>Track</div>
        <div onClick={function(){ setPopup("ai"); }}>🤖<br/>AI Chat</div>
        <div onClick={function(){ setPage("profile"); }}>👤<br/>Profile</div>
      </div>
    </div>
  );
}