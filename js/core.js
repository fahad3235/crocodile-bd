"use strict";
/* Crocodile BD — pure data + logic (browser + node). Facts verified 2026-12-17;
   sources labelled per card. No network, no secrets. */
const FACTS = [
 {en:{t:"Three crocodilians, one delta",b:"Bangladesh is home to three crocodilians: the saltwater crocodile (Crocodylus porosus), the mugger or marsh crocodile (Crocodylus palustris) and the gharial (Gavialis gangeticus). All are protected under the Wildlife (Conservation and Security) Act 2012.",s:"IUCN Field Manual for the Study of Crocodiles in Bangladesh (2025)"},
  bn:{t:"তিনটি কুমির, এক বদ্বীপ",b:"বাংলাদেশে তিন প্রজাতির কুমির আছে: লোনাপানির কুমির (Crocodylus porosus), মিঠাপানির বা জলার কুমির (Crocodylus palustris) এবং ঘড়িয়াল (Gavialis gangeticus)। বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন ২০১২ অনুযায়ী সবগুলোই সংরক্ষিত।",s:"IUCN, বাংলাদেশে কুমির অধ্যয়নের ফিল্ড ম্যানুয়াল (২০২৫)"}},
 {en:{t:"About 140 saltwater crocodiles",b:"Surveying ~351 km of Sundarbans rivers in 2014–2015, researchers recorded 42 saltwater crocodiles (0.12 per km) and inferred a population of roughly 140 (95% CI 90–190) in the Bangladesh Sundarbans — the species' last stronghold in the country, where it is listed Endangered.",s:"Aziz & Islam, Bangladesh J. Zool. 46(1), 2018"},
  bn:{t:"প্রায় ১৪০টি লোনাপানির কুমির",b:"২০১৪–২০১৫ সালে সুন্দরবনের প্রায় ৩৫১ কিমি নদী জরিপে গবেষকরা ৪২টি লোনাপানির কুমির দেখেন (প্রতি কিমিতে ০.১২টি) এবং বাংলাদেশের সুন্দরবনে মোট প্রায় ১৪০টি (৯৫% CI ৯০–১৯০) থাকার অনুমান করেন। দেশে এটিই প্রজাতিটির শেষ আশ্রয়, যেখানে এটি বিপন্ন তালিকাভুক্ত।",s:"আজিজ ও ইসলাম, Bangladesh J. Zool. 46(1), ২০১৮"}},
 {en:{t:"The gharial survives in fishing nets",b:"The fish-eating gharial is Critically Endangered, with only 300–900 mature individuals left worldwide. In Bangladesh, 14 were reported caught in fishing nets in 2016–2022 — 7 in the Jamuna, 5 in the Padma — with no known breeding population found.",s:"Herpetological Bulletin 163, 2023 (news-report analysis)"},
  bn:{t:"জালে ধরা পড়েই বেঁচে আছে ঘড়িয়াল",b:"মাছখেকো ঘড়িয়াল মহাবিপন্ন; সারা বিশ্বে প্রাপ্তবয়স্ক আছে মাত্র ৩০০–৯০০টি। বাংলাদেশে ২০১৬–২০২২ সালে জালে ধরা পড়ার খবর মিলেছে ১৪টির — যমুনায় ৭টি, পদ্মায় ৫টি — কিন্তু কোনো প্রজননক্ষম জনগোষ্ঠীর খোঁজ মেলেনি।",s:"Herpetological Bulletin 163, ২০২৩ (সংবাদ বিশ্লেষণ)"}},
 {en:{t:"The mugger is gone from the wild",b:"The mugger was reported extinct in the wild in Bangladesh decades ago; IUCN Bangladesh declared it regionally extinct in 2000. In 2005, 29 muggers from the Madras Crocodile Bank in India were released at Bangabandhu Sheikh Mujib Safari Park.",s:"Animals 14(5):691, 2024; IUCN Bangladesh Red List"},
  bn:{t:"বনে আর নেই মিঠাপানির কুমির",b:"বহু দশক আগেই বাংলাদেশের বন থেকে মিঠাপানির কুমির বিলুপ্ত বলে জানানো হয়; ২০০০ সালে IUCN বাংলাদেশ এটিকে আঞ্চলিকভাবে বিলুপ্ত ঘোষণা করে। ২০০৫ সালে ভারতের মাদ্রাজ ক্রোকোডাইল ব্যাংক থেকে আনা ২৯টি কুমির বঙ্গবন্ধু শেখ মুজিব সাফারি পার্কে ছাড়া হয়।",s:"Animals 14(5):691, ২০২৪; IUCN বাংলাদেশ রেড লিস্ট"}},
 {en:{t:"Karamjal: Romeo, Juliet and Pilpil",b:"The Karamjal Wildlife Breeding Centre in the eastern Sundarbans (est. 2002, 8 acres, Tk 32 lakh) is the country's only government crocodile breeding centre. By 2016 its two females Juliet and Pilpil had laid 621 eggs, hatching 482 babies; 101 young were released to safari parks and Sundarbans rivers.",s:"The Daily Star, 1 Sep 2016; Dhaka Tribune"},
  bn:{t:"করমজল: রোমিও, জুলিয়েট ও পিলপিল",b:"পূর্ব সুন্দরবনের করমজল বন্যপ্রাণী প্রজনন কেন্দ্র (প্রতিষ্ঠা ২০০২, ৮ একর, ৩২ লাখ টাকা) দেশের একমাত্র সরকারি কুমির প্রজনন কেন্দ্র। ২০১৬ সাল পর্যন্ত এর দুই স্ত্রী কুমির জুলিয়েট ও পিলপিল ৬২১টি ডিম পেড়ে ৪৮২টি বাচ্চা ফোটায়; ১০১টি বাচ্চা সাফারি পার্ক ও সুন্দরবনের নদীতে ছাড়া হয়।",s:"দ্য ডেইলি স্টার, ১ সেপ্টেম্বর ২০১৬; ঢাকা ট্রিবিউন"}},
 {en:{t:"A 650-year tradition ends",b:"Crocodiles lived for centuries in the pond by Khan Jahan Ali's shrine in Bagerhat. After a fatal attack on a child, the last crocodile — a female mugger estimated at 45–50 years old — was moved to the Wildlife Rescue and Rehabilitation Centre in Khulna on 3 June 2026.",s:"The Daily Star, 3 & 22 June 2026"},
  bn:{t:"৬৫০ বছরের ঐতিহ্যের অবসান",b:"বাগেরহাটে খান জাহান আলীর মাজারের পুকুরে শত শত বছর ধরে কুমির ছিল। একটি শিশুর মৃত্যুর ঘটনার পর শেষ কুমিরটিকে — আনুমানিক ৪৫–৫০ বছর বয়সী একটি স্ত্রী মিঠাপানির কুমির — ২০২৬ সালের ৩ জুন খুলনার বন্যপ্রাণী উদ্ধার ও পুনর্বাসন কেন্দ্রে নেওয়া হয়।",s:"দ্য ডেইলি স্টার, ৩ ও ২২ জুন ২০২৬"}}
];
const SPECIES = [
 {id:"saltwater",sci:"Crocodylus porosus",status:"endangered",
  en:{name:"Saltwater Crocodile",where:"Sundarbans rivers & channels only",note:"Apex predator of the mangrove; ~140 inferred in the Bangladesh Sundarbans (2014–15 survey). Broad snout, tolerates salt water. Nationally Endangered; globally Least Concern."},
  bn:{name:"লোনাপানির কুমির",where:"শুধু সুন্দরবনের নদী ও খালে",note:"ম্যানগ্রোভের শীর্ষ শিকারি; বাংলাদেশের সুন্দরবনে আনুমানিক ১৪০টি (২০১৪–১৫ জরিপ)। চওড়া মুখ, লোনাপানি সহ্য করতে পারে। দেশে বিপন্ন, বিশ্বে ন্যূনতম উদ্বেগ।"}},
 {id:"gharial",sci:"Gavialis gangeticus",status:"critical",
  en:{name:"Gharial",where:"Padma–Jamuna river system (rare)",note:"Long, narrow fish-catching snout; males grow a bulbous 'ghara' on the nose tip. Critically Endangered; 300–900 mature worldwide. First breeding centre opened at Poba, Rajshahi on 15 April 2025."},
  bn:{name:"ঘড়িয়াল",where:"পদ্মা–যমুনা নদী ব্যবস্থা (দুর্লভ)",note:"লম্বা, সরু মাছ-ধরা মুখ; পুরুষের নাকের ডগায় 'ঘড়া'র মতো ফোলা অংশ থাকে। মহাবিপন্ন; বিশ্বে প্রাপ্তবয়স্ক ৩০০–৯০০টি। ২০২৫ সালের ১৫ এপ্রিল রাজশাহীর পবায় প্রথম প্রজনন কেন্দ্র চালু হয়।"}},
 {id:"mugger",sci:"Crocodylus palustris",status:"extinct-wild",
  en:{name:"Mugger (Marsh) Crocodile",where:"Extinct in the wild in Bangladesh; zoos & safari parks",note:"Freshwater crocodile once common in big rivers. Declared regionally extinct in 2000; survives in captivity. The famous Khan Jahan Ali shrine-pond crocodiles were muggers."},
  bn:{name:"মিঠাপানির (জলার) কুমির",where:"বাংলাদেশের বনে বিলুপ্ত; চিড়িয়াখানা ও সাফারি পার্কে",note:"একসময় বড় নদীতে সাধারণ মিঠাপানির কুমির। ২০০০ সালে আঞ্চলিকভাবে বিলুপ্ত ঘোষিত; এখন বন্দিদশায় টিকে আছে। খান জাহান আলীর মাজারের পুকুরের বিখ্যাত কুমিরগুলো ছিল এই প্রজাতির।"}}
];
const PLACES = [
 {en:{name:"Karamjal Breeding Centre, Sundarbans",note:"Country's only government crocodile breeding centre (est. 2002) on the Pashur River, Chandpai Range. Home of Romeo, Juliet and Pilpil."},
  bn:{name:"করমজল প্রজনন কেন্দ্র, সুন্দরবন",note:"দেশের একমাত্র সরকারি কুমির প্রজনন কেন্দ্র (প্রতিষ্ঠা ২০০২), চাঁদপাই রেঞ্জে পশুর নদীর তীরে। রোমিও, জুলিয়েট ও পিলপিলের বাড়ি।"}},
 {en:{name:"Gharial Breeding Centre, Poba, Rajshahi",note:"Bangladesh's first gharial breeding centre, opened 15 April 2025 with a pair from Gazipur Safari Park; offspring are planned for release into the Padma."},
  bn:{name:"ঘড়িয়াল প্রজনন কেন্দ্র, পবা, রাজশাহী",note:"বাংলাদেশের প্রথম ঘড়িয়াল প্রজনন কেন্দ্র, চালু ১৫ এপ্রিল ২০২৫, গাজীপুর সাফারি পার্ক থেকে আনা একজোড়া দিয়ে; বাচ্চা পদ্মায় ছাড়ার পরিকল্পনা আছে।"}},
 {en:{name:"Khan Jahan Ali Shrine Pond, Bagerhat",note:"Mugger crocodiles lived here for centuries (Kala Pahar & Dhola Pahar). The last one was relocated to Khulna on 3 June 2026 after a fatal attack."},
  bn:{name:"খান জাহান আলী মাজারের পুকুর, বাগেরহাট",note:"শত শত বছর ধরে এখানে মিঠাপানির কুমির ছিল (কালা পাহাড় ও ধলা পাহাড়)। প্রাণঘাতী হামলার পর শেষ কুমিরটি ২০২৬ সালের ৩ জুন খুলনায় নেওয়া হয়।"}},
 {en:{name:"Reptiles Farm Ltd, Bhaluka, Mymensingh",note:"Bangladesh's first commercial crocodile farm (approved 2004, 15 acres). Started with 75 saltwater crocodiles imported from Malaysia; reported 2,500+ animals in 2022."},
  bn:{name:"রেপটাইলস ফার্ম লিমিটেড, ভালুকা, ময়মনসিংহ",note:"বাংলাদেশের প্রথম বাণিজ্যিক কুমির খামার (অনুমোদন ২০০৪, ১৫ একর)। মালয়েশিয়া থেকে আনা ৭৫টি লোনাপানির কুমির দিয়ে শুরু; ২০২২ সালে ২,৫০০-এর বেশি কুমিরের খবর মেলে।"}},
 {en:{name:"Sundarbans (Khulna–Bagerhat–Satkhira)",note:"6,017 sq km of mangrove with ~450 rivers and canals — the last wild home of the saltwater crocodile in Bangladesh. Keep distance from banks; never swim or wade."},
  bn:{name:"সুন্দরবন (খুলনা–বাগেরহাট–সাতক্ষীরা)",note:"৬,০১৭ বর্গকিমি ম্যানগ্রোভ, প্রায় ৪৫০টি নদী ও খাল — বাংলাদেশে লোনাপানির কুমিরের শেষ বন্য আশ্রয়। পাড় থেকে দূরে থাকুন; কখনো সাঁতার বা পানিতে নামবেন না।"}},
 {en:{name:"Padma–Jamuna Junction",note:"Hotspot for gharial net-catches in 2016–2022 (Jamuna 7, Padma 5). If a gharial is caught in a net, release it alive and inform the Forest Department."},
  bn:{name:"পদ্মা–যমুনা সংগম",note:"২০১৬–২০২২ সালে জালে ঘড়িয়াল ধরা পড়ার হটস্পট (যমুনা ৭, পদ্মা ৫)। জালে ঘড়িয়াল ধরা পড়লে জীবিত ছেড়ে দিয়ে বন বিভাগকে জানান।"}}
];
/* Identify: feature weights per species */
const FEATURES = [
 {id:"narrow-snout",w:{gharial:3,saltwater:-2,mugger:-2},
  en:"Very long, thin snout",bn:"খুব লম্বা, সরু মুখ"},
 {id:"broad-snout",w:{saltwater:2,mugger:2,gharial:-3},
  en:"Broad, triangular snout",bn:"চওড়া, ত্রিভুজাকার মুখ"},
 {id:"saltwater-habitat",w:{saltwater:3,mugger:-2,gharial:-2},
  en:"Tidal / salty mangrove water",bn:"জোয়ার-ভাটার লোনাপানি / ম্যানগ্রোভ"},
 {id:"big-river",w:{gharial:2,mugger:1,saltwater:-1},
  en:"Big freshwater river with sandbars",bn:"চরসহ বড় মিঠাপানির নদী"},
 {id:"pond-zoo",w:{mugger:3,gharial:0,saltwater:0},
  en:"Pond, zoo or safari park",bn:"পুকুর, চিড়িয়াখানা বা সাফারি পার্ক"},
 {id:"ghara",w:{gharial:3,saltwater:-3,mugger:-3},
  en:"Bulb-like bump on nose tip",bn:"নাকের ডগায় ফোলা 'ঘড়া'"},
 {id:"huge",w:{saltwater:2,mugger:-1,gharial:0},
  en:"Very large (over ~4 m)",bn:"খুব বড় (প্রায় ৪ মিটারের বেশি)"},
 {id:"fish-only",w:{gharial:2,saltwater:-1,mugger:-1},
  en:"Seen catching only fish",bn:"শুধু মাছ ধরতে দেখা গেছে"}
];
const QUIZ = [
 {a:0,en:{q:"How many crocodilian species live in Bangladesh?",o:["3","5","1","7"],x:"Saltwater crocodile, mugger and gharial — per the IUCN 2025 field manual."},
  bn:{q:"বাংলাদেশে কয় প্রজাতির কুমির আছে?",o:["৩","৫","১","৭"],x:"লোনাপানির কুমির, মিঠাপানির কুমির ও ঘড়িয়াল — IUCN-এর ২০২৫ ফিল্ড ম্যানুয়াল অনুযায়ী।"}},
 {a:1,en:{q:"Where do wild saltwater crocodiles survive in Bangladesh?",o:["Padma River","Sundarbans","Haor wetlands","Saint Martin's Island"],x:"Only in Sundarbans rivers and channels; ~140 inferred in 2014–15."},
  bn:{q:"বাংলাদেশে বন্য লোনাপানির কুমির কোথায় টিকে আছে?",o:["পদ্মা নদী","সুন্দরবন","হাওর","সেন্ট মার্টিন দ্বীপ"],x:"শুধু সুন্দরবনের নদী ও খালে; ২০১৪–১৫ সালে আনুমানিক ১৪০টি।"}},
 {a:2,en:{q:"Which crocodilian is Critically Endangered worldwide?",o:["Mugger","Saltwater crocodile","Gharial","All three"],x:"The gharial: only 300–900 mature individuals remain globally."},
  bn:{q:"বিশ্বজুড়ে মহাবিপন্ন কোনটি?",o:["মিঠাপানির কুমির","লোনাপানির কুমির","ঘড়িয়াল","তিনটিই"],x:"ঘড়িয়াল: বিশ্বে প্রাপ্তবয়স্ক মাত্র ৩০০–৯০০টি।"}},
 {a:0,en:{q:"The mugger's status in wild Bangladesh is…",o:["Regionally extinct","Common","Increasing","Never present"],x:"IUCN Bangladesh declared it regionally extinct in 2000."},
  bn:{q:"বাংলাদেশের বনে মিঠাপানির কুমিরের অবস্থা…",o:["আঞ্চলিকভাবে বিলুপ্ত","সাধারণ","বাড়ছে","কখনোই ছিল না"],x:"২০০০ সালে IUCN বাংলাদেশ এটিকে আঞ্চলিকভাবে বিলুপ্ত ঘোষণা করে।"}},
 {a:3,en:{q:"Karamjal breeding centre is famous for which trio?",o:["Kala, Dhola, Pilpil","Romeo, Pilpil, Padma","Juliet, Padma, Romeo","Romeo, Juliet, Pilpil"],x:"One male (Romeo) and two females (Juliet, Pilpil) bred hundreds of babies."},
  bn:{q:"করমজল প্রজনন কেন্দ্র কোন তিন কুমিরের জন্য বিখ্যাত?",o:["কালা, ধলা, পিলপিল","রোমিও, পিলপিল, পদ্মা","জুলিয়েট, পদ্মা, রোমিও","রোমিও, জুলিয়েট, পিলপিল"],x:"এক পুরুষ (রোমিও) ও দুই স্ত্রী (জুলিয়েট, পিলপিল) শত শত বাচ্চা জন্ম দিয়েছে।"}},
 {a:1,en:{q:"Bangladesh's first gharial breeding centre opened in…",o:["Khulna, 2020","Rajshahi, 2025","Bagerhat, 2026","Gazipur, 2015"],x:"At Poba, Rajshahi on 15 April 2025, with a pair from Gazipur Safari Park."},
  bn:{q:"বাংলাদেশের প্রথম ঘড়িয়াল প্রজনন কেন্দ্র চালু হয়…",o:["খুলনা, ২০২০","রাজশাহী, ২০২৫","বাগেরহাট, ২০২৬","গাজীপুর, ২০১৫"],x:"রাজশাহীর পবায়, ১৫ এপ্রিল ২০২৫, গাজীপুর সাফারি পার্কের একজোড়া দিয়ে।"}},
 {a:2,en:{q:"In 2016–2022, most reported gharial net-catches were in the…",o:["Meghna","Brahmaputra","Jamuna","Karnaphuli"],x:"7 of 14 in the Jamuna, 5 in the Padma (Herpetological Bulletin 2023)."},
  bn:{q:"২০১৬–২০২২ সালে জালে সবচেয়ে বেশি ঘড়িয়াল ধরা পড়ে…",o:["মেঘনায়","ব্রহ্মপুত্রে","যমুনায়","কর্ণফুলীতে"],x:"১৪টির মধ্যে যমুনায় ৭টি, পদ্মায় ৫টি (Herpetological Bulletin ২০২৩)।"}},
 {a:0,en:{q:"If a gharial is caught in your fishing net, you should…",o:["Release it alive & inform Forest Dept","Keep it as a pet","Sell it","Kill it for safety"],x:"Gharials are protected under the Wildlife Act 2012 and CITES Appendix I."},
  bn:{q:"জালে ঘড়িয়াল ধরা পড়লে কী করা উচিত?",o:["জীবিত ছেড়ে বন বিভাগকে জানানো","পোষা প্রাণী হিসেবে রাখা","বিক্রি করা","নিরাপত্তার জন্য মেরে ফেলা"],x:"ঘড়িয়াল বন্যপ্রাণী আইন ২০১২ ও CITES Appendix I অনুযায়ী সংরক্ষিত।"}}
];
const STR = {
 en:{tabs:["Guide","Species","Identify","Places","Sighting Log","Quiz"],tag:"Offline field guide to the crocodiles of Bangladesh",
  search:"Search name or scientific name…",all:"All",endangered:"Endangered (BD)",critical:"Critically Endangered","extinct-wild":"Extinct in wild (BD)",
  noResults:"No species match your search.",identifyIntro:"Tick what you observed — matches are graded, never certain. Keep your distance; never approach a crocodile.",
  weak:"Weak match",possible:"Possible",strong:"Strong match",noMatch:"No clear match — tick at least one feature.",
  place:"Place (general area only)",date:"Date",count:"How many",species:"Species",add:"Add sighting",export:"Export JSON",import:"Import JSON",erase:"Erase all",
  errPlace:"Enter a place.",errDate:"Enter a valid date, not in the future.",errCount:"Count must be 1–999.",errImport:"Import failed: invalid file.",
  emptyLog:"No sightings logged yet.",total:"sightings",check:"Check answers",score:"Score",best:"Best",
  unknown:"Not sure",safety:"Stay safe: never swim or wade in Sundarbans channels, keep away from banks at dawn/dusk, and report net-caught crocodiles to the Forest Department."},
 bn:{tabs:["গাইড","প্রজাতি","শনাক্তকরণ","স্থান","দেখার লগ","কুইজ"],tag:"বাংলাদেশের কুমিরের অফলাইন ফিল্ড গাইড",
  search:"নাম বা বৈজ্ঞানিক নাম খুঁজুন…",all:"সব",endangered:"বিপন্ন (বাংলাদেশ)",critical:"মহাবিপন্ন","extinct-wild":"বনে বিলুপ্ত (বাংলাদেশ)",
  noResults:"আপনার খোঁজের সঙ্গে কোনো প্রজাতি মেলেনি।",identifyIntro:"যা দেখেছেন টিক দিন — মিল ধাপে ধাপে দেখানো হয়, কখনোই নিশ্চিত নয়। দূরত্ব রাখুন; কুমিরের কাছে যাবেন না।",
  weak:"দুর্বল মিল",possible:"সম্ভাব্য",strong:"শক্তিশালী মিল",noMatch:"স্পষ্ট মিল নেই — অন্তত একটি বৈশিষ্ট্য টিক দিন।",
  place:"স্থান (শুধু সাধারণ এলাকা)",date:"তারিখ",count:"কয়টি",species:"প্রজাতি",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",
  errPlace:"স্থান লিখুন।",errDate:"সঠিক তারিখ দিন, ভবিষ্যতের নয়।",errCount:"সংখ্যা ১–৯৯৯ হতে হবে।",errImport:"আমদানি ব্যর্থ: ফাইলটি সঠিক নয়।",
  emptyLog:"এখনো কোনো দেখার রেকর্ড নেই।",total:"টি রেকর্ড",check:"উত্তর যাচাই",score:"স্কোর",best:"সেরা",
  unknown:"নিশ্চিত নই",safety:"নিরাপদ থাকুন: সুন্দরবনের খালে কখনো সাঁতার বা পানিতে নামবেন না, ভোর/সন্ধ্যায় পাড় থেকে দূরে থাকুন, জালে কুমির ধরা পড়লে বন বিভাগকে জানান।"}
};
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function searchSpecies(q,status,lang){
  q=(q||"").trim().toLowerCase();
  return SPECIES.filter(sp=>{
    if(status&&status!=="all"&&sp.status!==status)return false;
    if(!q)return true;
    const hay=(sp.en.name+" "+sp.bn.name+" "+sp.sci+" "+sp.id).toLowerCase();
    return hay.includes(q);
  });
}
function identify(selected){
  const scores={saltwater:0,gharial:0,mugger:0};
  for(const id of selected){const f=FEATURES.find(x=>x.id===id);if(!f)continue;
    for(const k in scores)scores[k]+=f.w[k]||0;}
  return Object.keys(scores).map(id=>({id,score:scores[id],
    grade:scores[id]>=5?"strong":scores[id]>=3?"possible":scores[id]>=1?"weak":"none"}))
    .sort((a,b)=>b.score-a.score);
}
function validateSighting(v,today){
  if(!v||!String(v.place||"").trim())return "errPlace";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v.date||"")||v.date>today)return "errDate";
  const d=new Date(v.date+"T00:00:00Z");
  if(isNaN(d)||d.toISOString().slice(0,10)!==v.date)return "errDate";
  const n=Number(v.count);
  if(!Number.isInteger(n)||n<1||n>999)return "errCount";
  if(!["saltwater","gharial","mugger","unknown"].includes(v.species))return "errPlace";
  return null;
}
function parseImport(text){
  const data=JSON.parse(text);
  if(!Array.isArray(data))throw new Error("not array");
  const today=new Date().toISOString().slice(0,10);
  return data.map(v=>{
    const clean={place:String(v.place||"").slice(0,80),date:v.date,count:Number(v.count),species:v.species};
    if(validateSighting(clean,today))throw new Error("invalid entry");
    return clean;
  });
}
function quizScore(answers){let s=0;answers.forEach((a,i)=>{if(a===QUIZ[i].a)s++;});return s;}
const CORE={FACTS,SPECIES,PLACES,FEATURES,QUIZ,STR,bnDigits,searchSpecies,identify,validateSighting,parseImport,quizScore};
if(typeof module!=="undefined"&&module.exports)module.exports=CORE;
if(typeof window!=="undefined")window.CORE=CORE;
