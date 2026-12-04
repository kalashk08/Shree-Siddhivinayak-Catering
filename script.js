/* ===== EDIT THESE ===== */
const PHONE_DISPLAY = "+91 8010351879";   // shown on the site
const WHATSAPP_NUMBER = "918010351879";    // digits only, with country code (91)
const PHONE_TEL = "+917796597355";         // for tap-to-call

/* Image slots -> files in the /images folder. Replace files, keep names (or edit here). */
const IMAGES = {
  hero:"images/hero/hero.jpg", about:"images/about/about.jpg",
  wedding:"images/events/wedding.jpg", birthday:"images/events/birthday.jpg",
  engagement:"images/events/engagement.jpg", corporate:"images/events/corporate.jpg",
  g1:"images/gallery/gallery1.jpg", g2:"images/gallery/gallery2.jpg", g3:"images/gallery/gallery3.jpg",
  g4:"images/gallery/gallery4.jpg", g5:"images/gallery/gallery5.jpg", g6:"images/gallery/gallery6.jpg"
};
/* Logo: tries logo.png first, then logo.jpg */
const LOGOS = ["images/logo/logo.png", "images/logo/logo.jpg"];

/* ===== Translations ===== */
const T = {
en:{n_home:"Home",n_about:"About",n_services:"Services",n_events:"Events",n_gallery:"Gallery",n_spec:"Specialities",n_contact:"Contact Us",n_quote:"Get a Quote",
tagline:"Making Every Celebration Special",
h_about:"About Us",t_about:"Shree Siddhivinayak Caters is a family catering business based in Kelzar, Wardha. We serve wedding and all types of catering with care, clean presentation and warm hospitality.",
h_services:"Our Services",s1:"Wedding Catering",s1t:"Complete catering for wedding and marriage functions.",s2:"Celebrations",s2t:"Birthday, engagement and special family functions.",s3:"Corporate Events",s3t:"Catering for business events and professional gatherings.",
e1:"Wedding Catering",e1t:"Wedding and marriage functions served with care, from the first guest to the last.",
e2:"Birthday Catering",e2t:"Birthday parties and celebrations, planned around your guests and your occasion.",
e3:"Engagement Catering",e3t:"Engagement and special functions with an elegant menu and presentation.",
e4:"Corporate Catering",e4t:"Business events and professional gatherings catered with punctual, tidy service.",
h_gallery:"Food Gallery",h_spec:"Our Specialities",p1:"Vegetarian Thalis",p2:"Buffet Arrangements",p3:"Sweets & Desserts",p4:"Live Counters",
h_why:"Why Choose Us",w1:"Professional Service",w1t:"A dedicated team that handles your event with care.",w2:"Food Presentation",w2t:"Every dish and buffet is arranged to look as good as it tastes.",w3:"Warm Hospitality",w3t:"We treat your guests like our own family.",
addr:"Kelzar, Wardha, Maharashtra, India",
f_name:"Your name",f_phone:"Mobile number (10 digits)",f_event:"Event type",f_choose:"Select event",f_other:"Other",f_date:"Event date",f_guests:"Number of guests",f_msg:"Message",f_send:"Send enquiry on WhatsApp",
err_name:"Enter your name.",err_phone:"Enter a valid 10-digit mobile number.",err_event:"Select an event type.",ok:"Opening WhatsApp with your enquiry…"},
mr:{n_home:"मुख्यपृष्ठ",n_about:"आमच्याबद्दल",n_services:"सेवा",n_events:"कार्यक्रम",n_gallery:"गॅलरी",n_spec:"वैशिष्ट्ये",n_contact:"संपर्क",n_quote:"कोटेशन मिळवा",
tagline:"प्रत्येक सोहळा खास बनवतो",
h_about:"आमच्याबद्दल",t_about:"श्री सिद्धिविनायक कॅटर्स हा केळझर, वर्धा येथील कौटुंबिक केटरिंग व्यवसाय आहे. लग्नासह सर्व प्रकारच्या केटरिंग सेवा आम्ही काळजीपूर्वक, स्वच्छ मांडणीसह आणि आपुलकीने देतो.",
h_services:"आमच्या सेवा",s1:"लग्न केटरिंग",s1t:"लग्न व विवाह सोहळ्यांसाठी संपूर्ण केटरिंग.",s2:"समारंभ",s2t:"वाढदिवस, साखरपुडा व विशेष कौटुंबिक कार्यक्रम.",s3:"कॉर्पोरेट कार्यक्रम",s3t:"व्यावसायिक कार्यक्रम व बैठकांसाठी केटरिंग.",
e1:"लग्न केटरिंग",e1t:"लग्न व विवाह सोहळे पहिल्या पाहुण्यापासून शेवटच्या पाहुण्यापर्यंत काळजीपूर्वक.",
e2:"वाढदिवस केटरिंग",e2t:"वाढदिवस पार्टी व समारंभ, तुमच्या पाहुण्यांनुसार व प्रसंगानुसार.",
e3:"साखरपुडा केटरिंग",e3t:"साखरपुडा व विशेष कार्यक्रमांसाठी सुंदर मेन्यू व मांडणी.",
e4:"कॉर्पोरेट केटरिंग",e4t:"व्यावसायिक कार्यक्रम व बैठकांसाठी वेळेवर व नीटनेटकी सेवा.",
h_gallery:"फूड गॅलरी",h_spec:"आमची वैशिष्ट्ये",p1:"शाकाहारी थाळी",p2:"बुफे मांडणी",p3:"मिठाई व डेझर्ट",p4:"लाइव्ह काउंटर",
h_why:"आम्हाला का निवडावे",w1:"व्यावसायिक सेवा",w1t:"तुमचा कार्यक्रम काळजीपूर्वक सांभाळणारी समर्पित टीम.",w2:"खाद्यपदार्थ सादरीकरण",w2t:"प्रत्येक पदार्थ व बुफे चवीइतकाच सुंदर मांडला जातो.",w3:"आपुलकीचे आतिथ्य",w3t:"तुमच्या पाहुण्यांना आम्ही कुटुंबासारखे वागवतो.",
addr:"केळझर, वर्धा, महाराष्ट्र, भारत",
f_name:"तुमचे नाव",f_phone:"मोबाईल नंबर (१० अंकी)",f_event:"कार्यक्रमाचा प्रकार",f_choose:"कार्यक्रम निवडा",f_other:"इतर",f_date:"कार्यक्रमाची तारीख",f_guests:"पाहुण्यांची संख्या",f_msg:"संदेश",f_send:"व्हॉट्सअ‍ॅपवर चौकशी पाठवा",
err_name:"तुमचे नाव लिहा.",err_phone:"१० अंकी योग्य मोबाईल नंबर लिहा.",err_event:"कार्यक्रमाचा प्रकार निवडा.",ok:"तुमच्या चौकशीसह व्हॉट्सअ‍ॅप उघडत आहे…"},
hi:{n_home:"होम",n_about:"हमारे बारे में",n_services:"सेवाएँ",n_events:"आयोजन",n_gallery:"गैलरी",n_spec:"विशेषताएँ",n_contact:"संपर्क करें",n_quote:"कोटेशन पाएँ",
tagline:"हर उत्सव को ख़ास बनाते हैं",
h_about:"हमारे बारे में",t_about:"श्री सिद्धिविनायक कैटर्स केलझर, वर्धा का पारिवारिक कैटरिंग व्यवसाय है। हम शादी सहित हर प्रकार की कैटरिंग सेवा देखभाल, स्वच्छ प्रस्तुति और आत्मीयता के साथ देते हैं।",
h_services:"हमारी सेवाएँ",s1:"वेडिंग कैटरिंग",s1t:"शादी और विवाह समारोहों के लिए संपूर्ण कैटरिंग।",s2:"समारोह",s2t:"जन्मदिन, सगाई और विशेष पारिवारिक आयोजन।",s3:"कॉर्पोरेट आयोजन",s3t:"व्यावसायिक आयोजनों और बैठकों के लिए कैटरिंग।",
e1:"वेडिंग कैटरिंग",e1t:"शादी और विवाह समारोह, पहले मेहमान से अंतिम मेहमान तक पूरी देखभाल के साथ।",
e2:"जन्मदिन कैटरिंग",e2t:"जन्मदिन पार्टी और समारोह, आपके मेहमानों और अवसर के अनुसार।",
e3:"सगाई कैटरिंग",e3t:"सगाई और विशेष आयोजनों के लिए सुरुचिपूर्ण मेनू और प्रस्तुति।",
e4:"कॉर्पोरेट कैटरिंग",e4t:"व्यावसायिक आयोजनों और बैठकों के लिए समय पर और सुव्यवस्थित सेवा।",
h_gallery:"फ़ूड गैलरी",h_spec:"हमारी विशेषताएँ",p1:"शाकाहारी थाली",p2:"बुफे व्यवस्था",p3:"मिठाई और डेज़र्ट",p4:"लाइव काउंटर",
h_why:"हमें क्यों चुनें",w1:"पेशेवर सेवा",w1t:"आपके आयोजन को ध्यान से संभालने वाली समर्पित टीम।",w2:"भोजन की प्रस्तुति",w2t:"हर व्यंजन और बुफे स्वाद जितना ही सुंदर सजाया जाता है।",w3:"आत्मीय आतिथ्य",w3t:"हम आपके मेहमानों को अपने परिवार जैसा मानते हैं।",
addr:"केलझर, वर्धा, महाराष्ट्र, भारत",
f_name:"आपका नाम",f_phone:"मोबाइल नंबर (10 अंक)",f_event:"आयोजन का प्रकार",f_choose:"आयोजन चुनें",f_other:"अन्य",f_date:"आयोजन की तारीख",f_guests:"मेहमानों की संख्या",f_msg:"संदेश",f_send:"व्हाट्सएप पर पूछताछ भेजें",
err_name:"अपना नाम लिखें।",err_phone:"सही 10 अंकों का मोबाइल नंबर लिखें।",err_event:"आयोजन का प्रकार चुनें।",ok:"आपकी पूछताछ के साथ व्हाट्सएप खुल रहा है…"}
};

const $ = (s, r = document) => r.querySelector(s);
let lang = "en";
const t = k => (T[lang] && T[lang][k]) || T.en[k] || "";

/* Language: apply text to every [data-i18n], remember choice */
function setLang(l) {
  lang = T[l] ? l : "en";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $("#lang").value = lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

/* Logo loader: show nav + hero logo only once a file really loads */
(function () {
  let i = 0; const probe = new Image();
  probe.onload = () => {
    document.querySelectorAll("[data-logo]").forEach(el => { el.src = LOGOS[i]; el.hidden = false; });
    $("#home").classList.add("has-logo");
  };
  probe.onerror = () => { if (++i < LOGOS.length) probe.src = LOGOS[i]; };
  probe.src = LOGOS[0];
})();

/* Contact placeholders */
$("#phoneLink").textContent = PHONE_DISPLAY;
$("#phoneLink").href = "tel:" + PHONE_TEL;
$("#wa").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Shree Siddhivinayak Caters, I would like to enquire about catering.")}`;

/* Images: gradient fallback stays if a file is missing */
document.querySelectorAll("[data-img]").forEach(el => {
  const src = IMAGES[el.dataset.img];
  if (!src) return;
  const img = new Image();
  img.onload = () => el.style.setProperty("--img", `url("${src}")`);
  img.src = src;
});

/* Navigation */
const menu = $("#menu"), btn = $("#menuBtn");
btn.onclick = () => btn.setAttribute("aria-expanded", menu.classList.toggle("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
$("#lang").onchange = e => setLang(e.target.value);

/* Quote form: validate, then send the enquiry through WhatsApp (no server needed) */
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = $("#formMsg");
  const name = f.name.value.trim(), phone = f.phone.value.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
  [f.name, f.phone, f.event].forEach(i => i.classList.remove("bad"));
  let err = "";
  if (name.length < 2) { f.name.classList.add("bad"); err = err || t("err_name"); }
  if (!/^[6-9]\d{9}$/.test(phone)) { f.phone.classList.add("bad"); err = err || t("err_phone"); }
  if (!f.event.value) { f.event.classList.add("bad"); err = err || t("err_event"); }
  msg.style.color = err ? "#b00020" : "#2e7d32";
  msg.textContent = err || t("ok");
  if (err) return;
  const text = `Enquiry – Shree Siddhivinayak Caters\nName: ${name}\nPhone: ${phone}\nEvent: ${f.event.value}\nDate: ${f.date.value || "-"}\nGuests: ${f.guests.value || "-"}\nMessage: ${f.msg.value.trim() || "-"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

/* Init */
let saved = "en"; try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
setLang(saved);
window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 600));
