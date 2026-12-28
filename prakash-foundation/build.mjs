// Writes public/index.html (English) and public/hi/index.html (Hindi) from one
// template, so the two languages cannot drift apart. Run: node build.mjs
import { mkdirSync, writeFileSync } from "node:fs";

const SITE = "https://prakashfoundation.gauravraj.tech";

const SOURCES = [
  ["https://people.iitism.ac.in/~inmedia/press%20release/Prakash%20Foundation.pdf", "IIT (ISM) Dhanbad", "press release", "3 June 2024", "3 जून 2024"],
  ["https://www.telegraphindia.com/jharkhand/dhanbad-philanthropist-launches-computer-training-centre/cid/1844277", "The Telegraph", "Philanthropist launches computer training centre", "21 December 2021", "21 दिसंबर 2021"],
  ["https://www.newindianexpress.com/good-news/2021/Dec/27/octogenarian-brings-computer-literacy-to-jharkhandvillages-2400132.html", "The New Indian Express", "Octogenarian brings computer literacy to Jharkhand villages", "27 December 2021", "27 दिसंबर 2021"],
  ["https://web.archive.org/web/20251014193827/https://luniyatimes.com/%E0%A4%B5%E0%A4%A8%E0%A4%B5%E0%A4%BE%E0%A4%B8%E0%A5%80-%E0%A4%95%E0%A4%B2%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%A3-%E0%A4%95%E0%A5%87%E0%A4%82%E0%A4%A6%E0%A5%8D%E0%A4%B0-%E0%A4%95%E0%A5%87-%E0%A4%A6/", "Luniya Times", "वनवासी कल्याण केंद्र के द्वारा टुंडी के ग्रामीण क्षेत्र में निःशुल्क कंप्यूटर परीक्षण", "26 March 2025", "26 मार्च 2025"],
  ["https://www.livehindustan.com/jharkhand/dhanbad/story-scholarships-and-recognition-for-talented-girls-in-tundi-by-dots-and-prakash-foundation-201752450045663.html", "Hindustan", "टुंडी की मेधावी छात्राओं को किया गया सम्मानित", "14 July 2025", "14 जुलाई 2025"],
  ["https://www.prabhatkhabar.com/state/jharkhand/dhanbad/meritorious-students-of-tundi-were-honored", "Prabhat Khabar", "टुंडी के मेधावी छात्रों को किया सम्मानित", "14 July 2025", "14 जुलाई 2025"],
  ["https://linkedin.com/in/rameshwar-prasad-5a386b55", "LinkedIn", "Rameshwar Prasad", "", ""],
];

const c = (...ns) => `<sup>${ns.map((n) => `<a href="#s${n}">[${n}]</a>`).join("")}</sup>`;

const en = {
  lang: "en", path: "/", other: ["/hi/", "hi", "हिन्दी"],
  name: "Prakash Foundation",
  title: "Prakash Foundation, Dhanbad: scholarships for girls in science",
  desc: "Since 2012 the Prakash Foundation has helped girls from low-income families in Dhanbad, Jharkhand study science, with scholarships, smartphones and entrance-exam coaching.",
  h1: "Helping girls in Dhanbad stay in science",
  lead: "The Prakash Foundation supports girls from low-income families in Dhanbad, Jharkhand, who do well in their Class 10 exams and want to study science. For Classes 11 and 12 it gives them a scholarship, a smartphone and coaching for the medical and engineering entrance exams.",
  lampsAlt: "Fourteen lit oil lamps, one for each year from 2012 to 2025",
  lamps: "Prakash means light. One lamp for each year of scholarships.",
  doneH: "What it has done",
  done: [
    ["2012", `The foundation starts and chooses its first six scholars. Five of the six went on to engineering colleges, its founder says.${c(1)}`],
    ["2020", `Free computer centres open in villages in Tundi, a rural block of Dhanbad district. The founder sets them up with Vanvasi Kalyan Kendra, a charity that works mainly in tribal areas.${c(2, 3)}`],
    ["June 2024", `At the 13th annual award, held at IIT (ISM) Dhanbad, 26 girls starting Class 11 each receive ₹3,000 and a smartphone. Another 24 girls in Class 12 receive their second ₹3,000.${c(1)}`],
    ["March 2025", `The computer centres are now in six places, with sewing lessons alongside, and an online computer class has begun.${c(4)}`],
    ["July 2025", `At the 14th annual award, thirty girls from across the district receive ₹3,000, a smartphone and a login for the online coaching service Physics Wallah. The award is held with a local group, Diamonds of Tundi Sangh.${c(5, 6)}`],
  ],
  howH: "How the scholarship works",
  how: [
    ["A student applies after Class 10", `She needs at least 85% in her Class 10 exams, a place in the science stream for Class 11, and a family that would struggle to pay.${c(1)}`],
    ["In Class 11 she gets three things", `₹3,000, a smartphone for online classes, and a place in medical or engineering entrance coaching, paid for by the foundation.${c(1)}`],
    ["In Class 12 the support continues", `She receives another ₹3,000, which can go towards phone data or study material.${c(1)}`],
    ["Some get help with college too", `Students who win a medical or engineering place, but whose parents earn under ₹1.5 lakh a year, can be supported by a separate charity, the <a href="https://ffe.org">Foundation for Excellence</a>. In 2024 that was worth ₹50,000 a year.${c(1)}`],
  ],
  payH: "Who pays for it",
  pay: [`The scholarships are funded by Indian women professionals working abroad, mainly in the United States,${c(1)} and by the founder himself.${c(2)}`,
    `The 2024 and 2025 awards were held at IIT (ISM) Dhanbad. In 2024 the partner was the institute’s Atal Community Innovation Centre.${c(1, 5)}`],
  pcH: "Computer centres in the villages",
  pc: [
    `The foundation’s founder also supports free computer centres in Tundi and Topchanchi, run with Vanvasi Kalyan Kendra and named after his father, Keshaw Prasad.${c(2, 4)}`,
    `He began around 2014 by placing computers in people’s homes so they could teach others. That did not work well, so he moved to shared rooms, using village school buildings that had stood empty since government schools opened nearby.${c(2, 3)}`,
    `In 2021 each centre had at least three computers and a small library that lends books. Local residents run the centres and teach without pay, and nobody is charged to learn. Students also come because they have no proper space to study at home.${c(3)}`,
    `The money for computers, books and furniture comes from donors in India and abroad.${c(3)}`,
  ],
  placesH: "Where they were in March 2025",
  places: ["Saparo", "Kolhahir", "Lodhariya", "Bartand", "Chainpura", "Gangapur"],
  placesNote: `Women in these villages also learn sewing at the centres, and some now earn from it.${c(4)}`,
  whoH: "The founder",
  who: [
    `Rameshwar Prasad is a mechanical engineer. He worked for the cement company ACC for more than 20 years, including at Sindri, then took voluntary retirement and ran a consultancy on heat exchangers and pollution control.${c(1, 7)}`,
    `He has spent his retirement on social work: medical camps, help with self-employment, and education. He is a past president of the Lions Club of Dhanbad and helps students reach the Foundation for Excellence.${c(7)}`,
    `He was 84 when he ran the 2024 scholarship programme.${c(1)} Social service keeps him busy at his age, he told The Telegraph, and gives him the satisfaction of giving back.${c(2)}`,
  ],
  photos: {
    phone: ["A student receives her smartphone from a guest while Rameshwar Prasad looks on", "A student receives her smartphone at the 2024 award. In the middle is the founder, Rameshwar Prasad."],
    group: ["Rows of students on a stage holding envelopes, with guests standing in front", "Scholars and guests at the 14th award, IIT (ISM) Dhanbad, 13 July 2025."],
    cheque: ["A student is handed her scholarship cheque by a row of guests", "A scholarship cheque is handed over, June 2024."],
    lamp: ["A guest lights a brass lamp on stage as others watch", "Lighting the lamp to open the 2024 award."],
    room: ["Rameshwar Prasad in a classroom with computers, benches and shelves of books", "The computer centre and library at Saparo, December 2021."],
    visit: ["Five people talking beside benches, computers and bookshelves", "Rameshwar Prasad, in the brown jacket, visits the Saparo centre with family."],
    founder: ["Portrait of Rameshwar Prasad", "Rameshwar Prasad in 2024."],
  },
  photoNote: "Photos are used with the founder’s permission. They also appeared in The Jharkhand Story, The Telegraph and Prabhat Khabar, and in a post by the Atal Community Innovation Centre, IIT (ISM).",
  srcH: "Sources",
  foot: "This site is kept by the founder’s family and was put together from the published reports above. Last updated December 2026.",
};

const hi = {
  lang: "hi", path: "/hi/", other: ["/", "en", "English"],
  name: "प्रकाश फाउंडेशन",
  title: "प्रकाश फाउंडेशन, धनबाद: विज्ञान पढ़ने वाली छात्राओं के लिए छात्रवृत्ति",
  desc: "प्रकाश फाउंडेशन 2012 से धनबाद, झारखंड के कम आय वाले परिवारों की छात्राओं को विज्ञान की पढ़ाई के लिए छात्रवृत्ति, स्मार्टफोन और कोचिंग दे रहा है।",
  h1: "ताकि धनबाद की बेटियाँ विज्ञान पढ़ती रहें",
  lead: "प्रकाश फाउंडेशन धनबाद, झारखंड के कम आय वाले परिवारों की उन छात्राओं की मदद करता है जिन्होंने दसवीं में अच्छे अंक पाए हैं और जो विज्ञान पढ़ना चाहती हैं। ग्यारहवीं और बारहवीं में उन्हें छात्रवृत्ति, एक स्मार्टफोन और मेडिकल व इंजीनियरिंग प्रवेश परीक्षा की कोचिंग मिलती है।",
  lampsAlt: "चौदह जलते दीये, 2012 से 2025 तक हर साल के लिए एक",
  lamps: "छात्रवृत्ति के हर साल के लिए एक दीया।",
  doneH: "अब तक का काम",
  done: [
    ["2012", `फाउंडेशन की शुरुआत हुई और पहली छह छात्राएँ चुनी गईं। संस्थापक के अनुसार, इनमें से पाँच को इंजीनियरिंग कॉलेजों में दाखिला मिला।${c(1)}`],
    ["2020", `धनबाद ज़िले के ग्रामीण प्रखंड टुंडी के गाँवों में निःशुल्क कंप्यूटर केंद्र खुले। संस्थापक ने इन्हें वनवासी कल्याण केंद्र के साथ मिलकर शुरू किया, जो मुख्य रूप से आदिवासी क्षेत्रों में काम करता है।${c(2, 3)}`],
    ["जून 2024", `आईआईटी (आईएसएम) धनबाद में 13वाँ वार्षिक छात्रवृत्ति कार्यक्रम हुआ। ग्यारहवीं की 26 छात्राओं को ₹3,000 और एक-एक स्मार्टफोन मिला। बारहवीं की 24 छात्राओं को दूसरे साल के ₹3,000 मिले।${c(1)}`],
    ["मार्च 2025", `कंप्यूटर केंद्र छह जगहों तक पहुँचे। वहाँ सिलाई भी सिखाई जाती है, और ऑनलाइन कंप्यूटर कक्षा भी शुरू हुई।${c(4)}`],
    ["जुलाई 2025", `14वें वार्षिक कार्यक्रम में ज़िले की 30 छात्राओं को ₹3,000, स्मार्टफोन और ऑनलाइन कोचिंग के लिए फिजिक्स वाला की आईडी मिली। यह कार्यक्रम स्थानीय संस्था डायमंड्स ऑफ टुंडी संघ के साथ हुआ।${c(5, 6)}`],
  ],
  howH: "छात्रवृत्ति कैसे मिलती है",
  how: [
    ["दसवीं के बाद आवेदन", `छात्रा के दसवीं में कम से कम 85% अंक हों, ग्यारहवीं में विज्ञान में दाखिला हो, और परिवार आर्थिक रूप से कमज़ोर हो।${c(1)}`],
    ["ग्यारहवीं में तीन चीज़ें", `₹3,000, ऑनलाइन कक्षाओं के लिए एक स्मार्टफोन, और मेडिकल या इंजीनियरिंग प्रवेश परीक्षा की कोचिंग, जिसका खर्च फाउंडेशन उठाता है।${c(1)}`],
    ["बारहवीं में भी साथ", `फिर से ₹3,000 मिलते हैं, जिनसे छात्रा मोबाइल रिचार्ज करा सकती है या पढ़ाई की सामग्री ले सकती है।${c(1)}`],
    ["कुछ छात्राओं को कॉलेज के लिए भी मदद", `जिन्हें मेडिकल या इंजीनियरिंग में दाखिला मिल जाता है, पर जिनके माता-पिता की सालाना आय ₹1.5 लाख से कम है, उन्हें एक अलग संस्था, <a href="https://ffe.org">फाउंडेशन फॉर एक्सीलेंस</a>, से मदद मिल सकती है। 2024 में यह राशि ₹50,000 सालाना थी।${c(1)}`],
  ],
  payH: "पैसा कहाँ से आता है",
  pay: [`छात्रवृत्ति का खर्च विदेश में, खासकर अमेरिका में, काम करने वाली भारतीय महिलाएँ उठाती हैं,${c(1)} और स्वयं संस्थापक भी।${c(2)}`,
    `2024 और 2025 के छात्रवृत्ति कार्यक्रम आईआईटी (आईएसएम) धनबाद में हुए। 2024 में संस्थान का अटल कम्युनिटी इनोवेशन सेंटर सहयोगी था।${c(1, 5)}`],
  pcH: "गाँवों में कंप्यूटर केंद्र",
  pc: [
    `फाउंडेशन के संस्थापक टुंडी और तोपचांची में निःशुल्क कंप्यूटर केंद्रों को भी सहयोग देते हैं। ये केंद्र वनवासी कल्याण केंद्र के साथ चलते हैं और उनके पिता केशव प्रसाद के नाम पर हैं।${c(2, 4)}`,
    `शुरुआत लगभग 2014 में हुई, जब उन्होंने लोगों के घरों में कंप्यूटर रखवाए ताकि वे दूसरों को सिखा सकें। यह तरीका ज़्यादा कारगर नहीं रहा। तब उन्होंने गाँव के उन स्कूल भवनों में केंद्र खोले जो सरकारी स्कूल खुलने के बाद से खाली पड़े थे।${c(2, 3)}`,
    `2021 में हर केंद्र पर कम से कम तीन कंप्यूटर और एक छोटा पुस्तकालय था, जहाँ से किताबें घर ले जाई जा सकती हैं। केंद्र गाँव के लोग ही चलाते हैं, सिखाने वाले वेतन नहीं लेते और सीखने वालों से कोई फीस नहीं ली जाती। छात्र इसलिए भी आते हैं कि घर पर पढ़ने की ठीक जगह नहीं होती।${c(3)}`,
    `कंप्यूटर, किताबों और फर्नीचर का खर्च भारत और विदेश के दानदाता उठाते हैं।${c(3)}`,
  ],
  placesH: "मार्च 2025 में केंद्र यहाँ थे",
  places: ["सपारो", "कोल्हाहिर", "लोधरिया", "बारटांड़", "चैनपुरा", "गंगापुर"],
  placesNote: `इन केंद्रों पर गाँव की महिलाएँ सिलाई भी सीखती हैं, और कुछ अब इससे कमाई कर रही हैं।${c(4)}`,
  whoH: "संस्थापक",
  who: [
    `रामेश्वर प्रसाद मैकेनिकल इंजीनियर हैं। उन्होंने सीमेंट कंपनी एसीसी में 20 साल से ज़्यादा काम किया, जिसमें सिंदरी भी शामिल है। फिर स्वैच्छिक सेवानिवृत्ति लेकर हीट एक्सचेंजर और प्रदूषण नियंत्रण पर परामर्श का काम किया।${c(1, 7)}`,
    `सेवानिवृत्ति के बाद का समय उन्होंने समाज सेवा को दिया है: चिकित्सा शिविर, स्वरोज़गार में मदद और शिक्षा। वे लायंस क्लब ऑफ धनबाद के पूर्व अध्यक्ष हैं और छात्रों को फाउंडेशन फॉर एक्सीलेंस तक पहुँचने में मदद करते हैं।${c(7)}`,
    `2024 का छात्रवृत्ति कार्यक्रम उन्होंने 84 साल की उम्र में कराया।${c(1)} उन्होंने द टेलीग्राफ को बताया कि समाज सेवा उन्हें इस उम्र में व्यस्त रखती है और समाज को कुछ लौटाने का संतोष देती है।${c(2)}`,
  ],
  photos: {
    phone: ["एक छात्रा अतिथि से स्मार्टफोन लेती हुई, साथ में रामेश्वर प्रसाद", "2024 के कार्यक्रम में एक छात्रा को स्मार्टफोन दिया गया। बीच में संस्थापक रामेश्वर प्रसाद।"],
    group: ["मंच पर लिफ़ाफ़े लिए खड़ी छात्राएँ और सामने खड़े अतिथि", "14वें कार्यक्रम में छात्राएँ और अतिथि, आईआईटी (आईएसएम) धनबाद, 13 जुलाई 2025।"],
    cheque: ["अतिथि एक छात्रा को छात्रवृत्ति का चेक देते हुए", "छात्रवृत्ति का चेक देते हुए, जून 2024।"],
    lamp: ["मंच पर एक अतिथि दीप जलाती हुई", "2024 के कार्यक्रम की शुरुआत में दीप प्रज्वलन।"],
    room: ["कंप्यूटर, बेंच और किताबों की अलमारियों वाले कमरे में रामेश्वर प्रसाद", "सपारो का कंप्यूटर केंद्र और पुस्तकालय, दिसंबर 2021।"],
    visit: ["कंप्यूटर और किताबों के बीच बातचीत करते पाँच लोग", "परिवार के साथ सपारो केंद्र पर रामेश्वर प्रसाद (भूरी जैकेट में)।"],
    founder: ["रामेश्वर प्रसाद का चित्र", "रामेश्वर प्रसाद, 2024।"],
  },
  photoNote: "तस्वीरें संस्थापक की अनुमति से लगाई गई हैं। ये द झारखंड स्टोरी, द टेलीग्राफ और प्रभात खबर में, और आईआईटी (आईएसएम) के अटल कम्युनिटी इनोवेशन सेंटर की पोस्ट में भी छपी थीं।",
  srcH: "स्रोत",
  foot: "यह वेबसाइट संस्थापक का परिवार चलाता है और ऊपर दी गई प्रकाशित रिपोर्टों के आधार पर बनी है। आखिरी अपडेट: दिसंबर 2026।",
};

const lamp = (i) => `<svg viewBox="0 0 40 40" style="--i:${i}"><path class="flame" d="M20 4c5 6 6 9 6 12a6 6 0 0 1-12 0c0-3 1-6 6-12z"/><path class="bowl" d="M5 24h30c-1 7-7 11-15 11S6 31 5 24z"/></svg>`;
const paras = (ps) => ps.map((p) => `<p>${p}</p>`).join("\n");
const section = (id, h, body, { cls = "", aside = "", wide = "" } = {}) =>
  `<section id="${id}"${cls && ` class="${cls}"`}><div class="wrap"><div class="side"><h2>${h}</h2>${aside}</div><div>\n${body}\n</div>${wide}</div></section>`;

const FILES = {
  phone: ["phone-2024", 1200, 771], group: ["group-2025", 1280, 565], cheque: ["cheque-2024", 415, 381],
  lamp: ["lamp-2024", 415, 380], room: ["saparo-room", 1200, 675], visit: ["saparo-visit", 900, 506],
  founder: ["founder", 365, 430],
};
const photo = (t, key, cls = "") => {
  const [file, w, h] = FILES[key];
  const [alt, caption] = t.photos[key];
  const lazy = key === "phone" ? "" : ' loading="lazy"';
  return `<figure class="photo${cls && ` ${cls}`}"><img src="/photos/${file}.jpg" width="${w}" height="${h}" alt="${alt}"${lazy}><figcaption>${caption}</figcaption></figure>`;
};

const page = (t) => `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.desc}">
<link rel="canonical" href="${SITE}${t.path}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="hi" href="${SITE}/hi/">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.desc}">
<meta property="og:url" content="${SITE}${t.path}">
<meta property="og:image" content="${SITE}/share.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c2a32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Devanagari:wdth,wght@75..125,400..800&display=swap">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="hero"><div class="wrap">
<div class="top"><span class="name">${t.name}</span><a href="${t.other[0]}" hreflang="${t.other[1]}" lang="${t.other[1]}">${t.other[2]}</a></div>
<div class="intro"><div><h1>${t.h1}</h1>
<p class="lead">${t.lead}</p></div>
${photo(t, "phone")}</div>
<figure class="lamps">
<div class="row" role="img" aria-label="${t.lampsAlt}">${Array.from({ length: 14 }, (_, i) => lamp(i)).join("")}</div>
<div class="years" aria-hidden="true"><span>2012</span><span>2025</span></div>
<figcaption>${t.lamps}</figcaption>
</figure>
</div></header>
<main>
${section("work", t.doneH, `<dl class="events">\n${t.done.map(([d, x]) => `<div><dt>${d}</dt><dd>${x}</dd></div>`).join("\n")}\n</dl>`, { wide: photo(t, "group", "wide") })}
${section("scholarship", t.howH, `<ol class="steps">\n${t.how.map(([h, x]) => `<li><h3>${h}</h3>${x}</li>`).join("\n")}\n</ol>`, { aside: photo(t, "cheque") })}
${section("funding", t.payH, paras(t.pay), { aside: photo(t, "lamp") })}
${section("centres", t.pcH, `${photo(t, "room")}\n${paras(t.pc.slice(0, 2))}\n${photo(t, "visit")}\n${paras(t.pc.slice(2))}\n<h3 class="places-title">${t.placesH}</h3>\n<ul class="places">${t.places.map((p) => `<li>${p}</li>`).join("")}</ul>\n<p>${t.placesNote}</p>`)}
${section("founder", t.whoH, paras(t.who), { aside: photo(t, "founder") })}
${section("sources", t.srcH, `<ol>\n${SOURCES.map(([u, pub, ti, de, dh], i) => {
  const date = t.lang === "hi" ? dh : de;
  return `<li id="s${i + 1}">${pub}, <a href="${u}">${ti}</a>${date && `, ${date}`}</li>`;
}).join("\n")}\n</ol>\n<p class="photo-note">${t.photoNote}</p>`, { cls: "sources" })}
</main>
<footer><div class="wrap"><p>${t.foot}</p></div></footer>
</body>
</html>
`;

const out = new URL("./public/", import.meta.url);
mkdirSync(new URL("hi/", out), { recursive: true });
writeFileSync(new URL("index.html", out), page(en));
writeFileSync(new URL("hi/index.html", out), page(hi));
