/* =====================================================================
   [Business Name] — Car rental, Oman
   Plain JavaScript, no libraries.

   WHERE TO EDIT
   1. CONFIG      contact details, WhatsApp number, logo, hero photo, map
   2. CARS        the fleet: names, photos, specs and prices (OMR)
   3. EXTRAS      optional add-ons and their price per day
   4. LOCATIONS   pickup and drop-off places
   5. translations every word on the site, in 5 languages
   ===================================================================== */
{
'use strict';

/* ---------- 1. CONFIG: EDIT contact details ---------- */
const CONFIG = {
  businessName: 'Choice Rent A Car',
  logo: 'images/logo.svg',        // logo on light backgrounds. Empty = text wordmark
  logoLight: 'images/logo-white.svg', // logo on dark backgrounds (over the hero photo, footer)
  whatsapp: '96890630989',         // international format, digits only (968 + number)
  whatsappDisplay: '+968 9063 0989',
  phone: '+968 9063 0989',         // call number (same as WhatsApp)
  mobiles: [],                     // extra numbers, if any
  email: 'choiceho@omantel.net.om',
  address: 'Next to Oman House, Muttrah',
  address2: 'P.O. Box 951, P.C. 133, Humriya, Sultanate of Oman',
  mapQuery: '23.5954422,58.5450591',  // exact office pin (lat,lng) shown on the embedded map
  mapLink: 'https://www.google.com/maps/place/CHOICE+Rent+A+Car,+Tours+And+Travels/@23.5954422,58.5450591,19z/data=!4m6!3m5!1s0x3e91f94209ab83f5:0xee4430f808e145c6!8m2!3d23.5954422!4d58.5450591', // Google business listing
  heroImage: 'images/hero.webp',       // large screens
  heroImageSmall: 'images/hero-sm.webp', // small landscape screens. Empty heroImage = drawn placeholder
  heroImagePortrait: 'images/hero-portrait.webp' // phones held upright: car centred in the frame
};

/* ---------- 2. CARS ----------
   EDIT CARS & PRICES HERE
   category: 'economy' | 'sedan' | 'suv' | '4x4'   (filter labels are translated)
   transmission: 'auto' | 'manual'      fuel: 'petrol' | 'diesel' | 'hybrid'
   year: '' or e.g. '2026' (shows a small "2026 Model" tag only when filled in)
   image: 'images/cars/<name>.webp' (WebP, 1200x750, car on the shared studio backdrop).
          Empty = drawn demo placeholder until a real photo is added;
          `shape` and `tone` only style that placeholder.
   daily: OMR per day.  weekly / monthly: null = hidden until those prices are available.
   cdw: full insurance, OMR per day (null = price on request).
   Car names stay in English in every language. The list is sorted by daily price automatically. */
const T = { sand:['#EDE6DC','#B89B72'], grey:['#E9E7E3','#5E6670'], dark:['#ECE4D8','#3A3835'], white:['#E7E2DA','#F4F1EC'], black:['#E4E1DC','#1A1A1A'], red:['#EFE4E1','#9E1B24'] };
const CARS = [
  { name:'Honda City',          year:'',     category:'economy', image:'images/cars/honda-city.webp?v=plates1',         seats:5, transmission:'auto', fuel:'petrol', daily:12, weekly:null, monthly:null, cdw:2,    shape:'sedan',   tone:T.grey },
  { name:'Toyota Yaris',        year:'2026', category:'economy', image:'images/cars/toyota-yaris.webp?v=plates1',                     seats:5, transmission:'auto', fuel:'petrol', daily:13, weekly:null, monthly:null, cdw:null, shape:'hatch',   tone:T.white },
  { name:'Toyota Corolla',      year:'2026', category:'sedan',   image:'images/cars/toyota-corolla.webp?v=plates1',     seats:5, transmission:'auto', fuel:'petrol', daily:14, weekly:null, monthly:null, cdw:null, shape:'sedan',   tone:T.white },
  { name:'Honda HR-V',          year:'',     category:'suv',     image:'images/cars/honda-hrv.webp?v=plates1',          seats:5, transmission:'auto', fuel:'petrol', daily:17, weekly:null, monthly:null, cdw:null, shape:'suv',     tone:T.red },
  { name:'Honda Accord',        year:'',     category:'sedan',   image:'images/cars/honda-accord.webp?v=plates1',       seats:5, transmission:'auto', fuel:'petrol', daily:20, weekly:null, monthly:null, cdw:2,    shape:'luxury',  tone:T.black },
  { name:'Bestune SUV',         year:'',     category:'suv',     image:'images/cars/bestune.webp?v=plates1',                     seats:5, transmission:'auto', fuel:'petrol', daily:25, weekly:null, monthly:null, cdw:null, shape:'suv',     tone:T.dark },
  { name:'Mitsubishi Montero',  year:'2024', category:'4x4',     image:'images/cars/mitsubishi-montero.webp?v=plates1', seats:7, transmission:'auto', fuel:'petrol', daily:35, weekly:null, monthly:null, cdw:null, shape:'offroad', tone:T.grey },
  { name:'Toyota Land Cruiser', year:'2026', category:'4x4',     image:'images/cars/toyota-land-cruiser.webp?v=plates1',                     seats:7, transmission:'auto', fuel:'petrol', daily:45, weekly:null, monthly:null, cdw:4,    shape:'offroad', tone:T.sand }
].sort((a, b) => a.daily - b.daily);
const carLabel = c => c.name + (c.year ? ' ' + c.year : '');

/* ---------- 3. EXTRAS: EDIT add-ons ----------
   perDay: OMR per day. null = price on request (not added to the estimate).
   'insurance' uses each car's own `cdw` rate. */
const EXTRAS = [
  { id:'child',     perDay:null },
  { id:'gps',       perDay:null },
  { id:'driver',    perDay:null },
  { id:'insurance', perDay:'cdw' }
];

/* ---------- 4. LOCATIONS: EDIT pickup / drop-off options ----------
   fee: OMR charged for delivery (pickup) or collection (drop-off). 0 shows "Free".
   address: true asks the customer for an address (hotel, building or street). */
const LOCATIONS = [
  { id:'city',    fee:0, address:true  },   // within 20 km of the city centre: free
  { id:'airport', fee:6, address:false },
  { id:'outside', fee:6, address:true  }    // beyond 20 km
];

/* ---------- 5. GROUP TRIPS: EDIT tours & prices (OMR per person) ----------
   id: links to the tour name in translations (tour_<id>), so it shows in every language.
   image: a landscape photo, e.g. 'images/tours/wadi-shab.webp' (WebP, about 1600x1000).
          Empty = drawn demo landscape; `scene` picks it: city | wadi | desert | mountain | green */
const TOURS = [
  { id:'muscat', price:20, image:'images/tours/muscat-city.webp', scene:'city' },
  { id:'shab',   price:35, image:'images/tours/wadi-shab.webp', scene:'wadi' },
  { id:'khalid', price:40, image:'images/tours/wadi-bani-khalid.webp', scene:'desert' },
  { id:'shams',  price:35, image:'', scene:'mountain' },
  { id:'akhdar', price:35, image:'images/tours/jabal-akhdar.webp', scene:'green' }
];

const CATEGORIES = ['all','economy','sedan','suv','4x4'];

/* ---------- Fleet showcase: EDIT to tune ---------- */
const SCROLL_SPEED  = 0.4;   // page scroll per px of car movement (lower = faster, e.g. 0.3)
const LERP          = 0.18;  // smoothing, 0.15-0.2 (higher = snappier)
const SHOWCASE_MAX  = 8;     // cars in the pinned showcase; a "View all cars" card appears only if there are more
const PIN_ON_MOBILE = false; // false = swipe carousel on phones (under 768px); true = pinned scroll
const AUTO_SLIDE    = true;  // swipe carousel moves to the next car by itself; swiping or tapping pauses it
const AUTO_SLIDE_SECONDS = 4; // seconds per car
const LANGS = [['en','EN'],['ar','AR'],['fr','FR'],['es','ES'],['zh','中文']];

/* ---------- 5. TRANSLATIONS: EDIT any text ---------- */
const translations = {
  en:{
    skip:'Skip to content', nav_fleet:'Fleet', nav_why:'Why us', nav_how:'How it works', nav_contact:'Contact', menu:'Menu', close:'Close',
    hero_title:'Drive Oman Your Way', hero_sub:'Hand-picked cars, delivered to your door, from Muscat to Salalah.', 
    fleet_title:'The fleet', fleet_sub:'From city cars to full-size 4x4s, each kept immaculate. Choose one and we handle the rest.', prev:'Previous car', next:'Next car',
    cat_all:'All', cat_economy:'Economy', cat_suv:'SUV', cat_luxury:'Luxury', cat_4x4:'4x4',
    seats:'{n} seats', auto:'Automatic', manual:'Manual', petrol:'Petrol', diesel:'Diesel', hybrid:'Hybrid',
    per_day:'/ day', weekly:'Weekly', monthly:'Monthly', more_prices:'Week & month', book_wa:'Book on WhatsApp', sample_note:'Prices in Omani rial. 200 km a day included; extra km charged per car.', empty:'No cars in this category yet.',
    why_title:'Why drive with us', why1_t:'Free delivery', why2_t:'24/7 support', why2_d:'A real person, any hour, any road.', why3_t:'Fully insured', why3_d:'Comprehensive cover on every car.', why4_t:'No hidden charges', why4_d:'The price you see is the price you pay.',
    how_title:'Three steps to the road', step1_t:'Choose', step1_d:'Pick the car that suits your trip.', step2_t:'Book', step2_d:'Send your dates on WhatsApp. We confirm within minutes.', step3_t:'Drive', step3_d:'We deliver the keys. Oman is yours.',
    contact_title:'Ready when you are', contact_sub:'Message us any time. We usually reply within minutes.', c_whatsapp:'WhatsApp', c_phone:'Phone', c_email:'Email', c_address:'Address', map_load:'Show map', rights:'All rights reserved.',
    chat:'Chat on WhatsApp', chat_short:'Chat', float_msg:"Hi, I'd like to know more about your rental cars.",
    f_name:'Full name', f_phone:'Phone number', f_car:'Car', f_pickup:'Pickup', f_return:'Return', f_date:'Date', f_time:'Time', f_loc:'Location', f_extras:'Extras', f_notes:'Notes', optional:'(optional)',
    duration:'Duration', est_total:'Estimated total', submit:'Send on WhatsApp', open_wa:'WhatsApp did not open? Tap here', days:'{n} days', day:'1 day',
    err_required:'Please fill in your name and phone number.', err_dates:'Please choose pickup and return dates.', err_return:'Return must be after pickup.',
    loc_muscat:'Muscat City', loc_salalah:'Salalah', loc_sohar:'Sohar', loc_nizwa:'Nizwa', loc_other:'Other',
    ex_child:'Child seat', ex_gps:'GPS', ex_driver:'Additional driver', ex_insurance:'Full insurance (CDW)',
    m_name:'Name', m_phone:'Phone', m_car:'Car', m_pickup:'Pickup', m_return:'Return', m_duration:'Duration', m_extras:'Extras', m_total:'Estimated Total', m_notes:'Notes', m_none:'None', m_confirm:'Please confirm availability.',
    cat_sedan:'Sedan',
    km_day:'{n} km / day',
    on_request:'On request',
    extra_km:'Extra km',
    c_mobile:'Mobile',
    loc_muttrah:'Our office, Muttrah',
    price_req:'price on request',
    view_all:'View all cars',
    view_all_sub:'{n} cars, from city runabouts to full-size 4x4s, with prices.',
    skip_fleet:'Skip',
    all_title:'All cars',
    nav_trips:'Trips', trips_title:'Explore Oman With Us', trips_sub:'Guided group trips to Oman\'s most beautiful places.', price_pp:'{n} OMR / person', book_trip:'Book Trip on WhatsApp', f_tour:'Tour', f_trip_date:'Trip date', f_people:'Number of people', people_l:'People', fewer:'Fewer people', more_people:'More people', f_pickup_place:'Pickup location', pickup_ph:'Hotel or area', t_total:'Total', err_trip_required:'Please fill in your name, phone, trip date and pickup location.', err_past:'Please choose today or a later date.', mt_title:'New Trip Booking', mt_trip:'Trip', mt_date:'Date', mt_people:'People', mt_pickup:'Pickup', mt_total:'Total', year_tag:'{n} Model', tour_muscat:'Muscat City Tour (Half Day)', tour_shab:'Wadi Shab', tour_khalid:'Wadi Bani Khalid & Desert Safari', tour_shams:'Nizwa & Jabal Shams', tour_akhdar:'Nizwa & Jabal Akhdar (Green Mountain)',
    book:'Reserve', reserve:'Reserve', view_details:'View details', reserve_trip:'Reserve Trip', hero_cta:'Reserve Your Car', sheet_title:'Reserve your car', tsheet_title:'Reserve your trip', confirm_res:'Confirm Reservation', m_title:'New Reservation Request', st_dates:'Dates', st_details:'Details', st_review:'Review', st_date_people:'Date & people', back:'Back', next_step:'Continue', f_pdate:'Pickup date', f_rdate:'Return date', loc_pick:'Pickup location', loc_drop:'Drop-off location', free:'Free', f_address:'Delivery address', f_address_r:'Collection address', address_ph:'Hotel, building or street', err_address:'Please add the address.', rental:'Rental', delivery:'Delivery', collection:'Collection', fine:'You\'ll be connected with our team on WhatsApp to confirm your reservation.', sent_t:'Reservation prepared — connecting you to our team…', thanks:'Thank you. Our team will confirm shortly.', open_again:'Didn\'t open? Continue here', incl:'What\'s included', inc_ins:'Insurance', inc_support:'24/7 Support', inc_delivery:'Free City Delivery (within 20 km)', reserve_car:'Reserve This Car', sp_seats:'Seats', sp_trans:'Transmission', sp_fuel:'Fuel', sp_cat:'Category', concierge:'Concierge', need_help:'Need help?', ch_chat:'Chat with us', ch_call:'Call us', ch_email:'Email',
    map_open:'Open in Google Maps', map_dir:'Directions',
    loc_city:'City (within 20 km)', loc_airport:'Airport', loc_outside:'Beyond 20 km', why1_d:'Free within 20 km of the city. Beyond 20 km or the airport: 6 OMR.', del_title:'Delivery & collection', del_city:'Within 20 km of the city centre', del_far:'Beyond 20 km', del_airport:'Airport pickup or drop-off', del_each:'6 OMR each way'
  },
  ar:{
    skip:'انتقل إلى المحتوى', nav_fleet:'السيارات', nav_why:'لماذا نحن', nav_how:'كيف نعمل', nav_contact:'تواصل', menu:'القائمة', close:'إغلاق',
    hero_title:'استكشف عُمان على طريقتك', hero_sub:'سيارات مختارة بعناية، نوصلها إلى بابك، من مسقط إلى صلالة.', 
    fleet_title:'أسطولنا', fleet_sub:'من سيارات المدينة إلى سيارات الدفع الرباعي الكبيرة، كلها بحالة ممتازة. اختر سيارتك ونتولى الباقي.', prev:'السيارة السابقة', next:'السيارة التالية',
    cat_all:'الكل', cat_economy:'اقتصادية', cat_suv:'SUV', cat_luxury:'فاخرة', cat_4x4:'دفع رباعي',
    seats:'{n} مقاعد', auto:'أوتوماتيك', manual:'يدوي', petrol:'بنزين', diesel:'ديزل', hybrid:'هجين',
    per_day:'/ يوم', weekly:'أسبوعي', monthly:'شهري', more_prices:'أسبوع وشهر', book_wa:'احجز عبر واتساب', sample_note:'الأسعار بالريال العماني. تشمل 200 كم يومياً، ويحتسب الكيلومتر الإضافي حسب السيارة.', empty:'لا توجد سيارات في هذه الفئة حالياً.',
    why_title:'لماذا تقود معنا', why1_t:'توصيل مجاني', why2_t:'دعم على مدار الساعة', why2_d:'شخص حقيقي، في أي وقت وعلى أي طريق.', why3_t:'تأمين شامل', why3_d:'تغطية شاملة لكل سيارة.', why4_t:'بدون رسوم خفية', why4_d:'السعر الذي تراه هو ما تدفعه.',
    how_title:'ثلاث خطوات إلى الطريق', step1_t:'اختر', step1_d:'اختر السيارة المناسبة لرحلتك.', step2_t:'احجز', step2_d:'أرسل مواعيدك عبر واتساب ونؤكد خلال دقائق.', step3_t:'انطلق', step3_d:'نسلمك المفاتيح، وعُمان بين يديك.',
    contact_title:'نحن جاهزون متى شئت', contact_sub:'راسلنا في أي وقت، نرد عادة خلال دقائق.', c_whatsapp:'واتساب', c_phone:'الهاتف', c_email:'البريد الإلكتروني', c_address:'العنوان', map_load:'عرض الخريطة', rights:'جميع الحقوق محفوظة.',
    chat:'تحدث معنا عبر واتساب', chat_short:'تواصل', float_msg:'مرحباً، أود معرفة المزيد عن سيارات الإيجار لديكم.',
    f_name:'الاسم الكامل', f_phone:'رقم الهاتف', f_car:'السيارة', f_pickup:'الاستلام', f_return:'الإرجاع', f_date:'التاريخ', f_time:'الوقت', f_loc:'الموقع', f_extras:'إضافات', f_notes:'ملاحظات', optional:'(اختياري)',
    duration:'المدة', est_total:'الإجمالي التقديري', submit:'أرسل عبر واتساب', open_wa:'لم يفتح واتساب؟ اضغط هنا', days:'{n} أيام', day:'يوم واحد',
    err_required:'يرجى إدخال الاسم ورقم الهاتف.', err_dates:'يرجى اختيار تاريخي الاستلام والإرجاع.', err_return:'يجب أن يكون الإرجاع بعد الاستلام.',
    loc_muscat:'مدينة مسقط', loc_salalah:'صلالة', loc_sohar:'صحار', loc_nizwa:'نزوى', loc_other:'أخرى',
    ex_child:'مقعد أطفال', ex_gps:'نظام ملاحة', ex_driver:'سائق إضافي', ex_insurance:'تأمين شامل (CDW)',
    m_name:'الاسم', m_phone:'الهاتف', m_car:'السيارة', m_pickup:'الاستلام', m_return:'الإرجاع', m_duration:'المدة', m_extras:'الإضافات', m_total:'الإجمالي التقديري', m_notes:'ملاحظات', m_none:'لا يوجد', m_confirm:'يرجى تأكيد التوفر.',
    cat_sedan:'سيدان',
    km_day:'{n} كم / يوم',
    on_request:'عند الطلب',
    extra_km:'كم إضافي',
    c_mobile:'الجوال',
    loc_muttrah:'مكتبنا، مطرح',
    price_req:'السعر عند الطلب',
    view_all:'عرض كل السيارات',
    view_all_sub:'{n} سيارة، من سيارات المدينة إلى الدفع الرباعي الكبيرة، مع الأسعار.',
    skip_fleet:'تخطَّ',
    all_title:'كل السيارات',
    nav_trips:'الرحلات', trips_title:'اكتشف عُمان معنا', trips_sub:'رحلات جماعية بصحبة مرشد إلى أجمل أماكن عُمان.', price_pp:'{n} ر.ع / للشخص', book_trip:'احجز الرحلة عبر واتساب', f_tour:'الرحلة', f_trip_date:'تاريخ الرحلة', f_people:'عدد الأشخاص', people_l:'الأشخاص', fewer:'أشخاص أقل', more_people:'أشخاص أكثر', f_pickup_place:'مكان الاستلام', pickup_ph:'الفندق أو المنطقة', t_total:'الإجمالي', err_trip_required:'يرجى إدخال الاسم والهاتف وتاريخ الرحلة ومكان الاستلام.', err_past:'يرجى اختيار تاريخ اليوم أو تاريخ لاحق.', mt_title:'حجز رحلة جديد', mt_trip:'الرحلة', mt_date:'التاريخ', mt_people:'الأشخاص', mt_pickup:'الاستلام', mt_total:'الإجمالي', year_tag:'موديل {n}', tour_muscat:'جولة في مدينة مسقط (نصف يوم)', tour_shab:'وادي شاب', tour_khalid:'وادي بني خالد ورحلة سفاري صحراوية', tour_shams:'نزوى وجبل شمس', tour_akhdar:'نزوى والجبل الأخضر',
    book:'احجز', reserve:'احجز', view_details:'عرض التفاصيل', reserve_trip:'احجز الرحلة', hero_cta:'احجز سيارتك', sheet_title:'احجز سيارتك', tsheet_title:'احجز رحلتك', confirm_res:'تأكيد الحجز', m_title:'طلب حجز جديد', st_dates:'المواعيد', st_details:'البيانات', st_review:'المراجعة', st_date_people:'التاريخ والأشخاص', back:'رجوع', next_step:'متابعة', f_pdate:'تاريخ الاستلام', f_rdate:'تاريخ الإرجاع', loc_pick:'مكان الاستلام', loc_drop:'مكان الإرجاع', free:'مجاناً', f_address:'عنوان التوصيل', f_address_r:'عنوان الاستلام منك', address_ph:'الفندق أو المبنى أو الشارع', err_address:'يرجى إدخال العنوان.', rental:'الإيجار', delivery:'التوصيل', collection:'الاستلام', fine:'سيتم توصيلك بفريقنا عبر واتساب لتأكيد حجزك.', sent_t:'تم تجهيز الحجز — جارٍ توصيلك بفريقنا…', thanks:'شكراً لك. سيؤكد فريقنا حجزك قريباً.', open_again:'لم يُفتح؟ تابع من هنا', incl:'ما يشمله السعر', inc_ins:'التأمين', inc_support:'دعم على مدار الساعة', inc_delivery:'توصيل مجاني داخل المدينة (حتى 20 كم)', reserve_car:'احجز هذه السيارة', sp_seats:'المقاعد', sp_trans:'ناقل الحركة', sp_fuel:'الوقود', sp_cat:'الفئة', concierge:'خدمة العملاء', need_help:'تحتاج مساعدة؟', ch_chat:'تحدث معنا', ch_call:'اتصل بنا', ch_email:'البريد الإلكتروني',
    map_open:'افتح في خرائط Google', map_dir:'الاتجاهات',
    loc_city:'داخل المدينة (حتى 20 كم)', loc_airport:'المطار', loc_outside:'أبعد من 20 كم', why1_d:'مجاناً حتى 20 كم داخل المدينة. أبعد من 20 كم أو المطار: 6 ر.ع.', del_title:'التوصيل والاستلام', del_city:'حتى 20 كم من وسط المدينة', del_far:'أبعد من 20 كم', del_airport:'الاستلام أو الإرجاع في المطار', del_each:'6 ر.ع لكل اتجاه'
  },
  fr:{
    skip:'Aller au contenu', nav_fleet:'Flotte', nav_why:'Pourquoi nous', nav_how:'Comment ça marche', nav_contact:'Contact', menu:'Menu', close:'Fermer',
    hero_title:'Le Sultanat d’Oman, à votre rythme', hero_sub:'Des voitures choisies avec soin, livrées à votre porte, de Mascate à Salalah.', 
    fleet_title:'La flotte', fleet_sub:'De la citadine au grand 4x4, toutes impeccables. Choisissez, nous nous occupons du reste.', prev:'Voiture précédente', next:'Voiture suivante',
    cat_all:'Toutes', cat_economy:'Économique', cat_suv:'SUV', cat_luxury:'Luxe', cat_4x4:'4x4',
    seats:'{n} places', auto:'Automatique', manual:'Manuelle', petrol:'Essence', diesel:'Diesel', hybrid:'Hybride',
    per_day:'/ jour', weekly:'Semaine', monthly:'Mois', more_prices:'Semaine et mois', book_wa:'Réserver sur WhatsApp', sample_note:'Prix en rials omanais. 200 km par jour inclus ; km supplémentaires facturés selon la voiture.', empty:'Aucune voiture dans cette catégorie pour le moment.',
    why_title:'Pourquoi rouler avec nous', why1_t:'Livraison offerte', why2_t:'Assistance 24h/24', why2_d:'Une vraie personne, à toute heure, sur toute route.', why3_t:'Entièrement assuré', why3_d:'Une couverture complète sur chaque voiture.', why4_t:'Aucun frais caché', why4_d:'Le prix affiché est le prix payé.',
    how_title:'Trois étapes avant la route', step1_t:'Choisir', step1_d:'Sélectionnez la voiture adaptée à votre voyage.', step2_t:'Réserver', step2_d:'Envoyez vos dates sur WhatsApp. Confirmation en quelques minutes.', step3_t:'Conduire', step3_d:'Nous livrons les clés. Oman est à vous.',
    contact_title:'Prêts quand vous l’êtes', contact_sub:'Écrivez-nous à tout moment. Nous répondons en général en quelques minutes.', c_whatsapp:'WhatsApp', c_phone:'Téléphone', c_email:'E-mail', c_address:'Adresse', map_load:'Afficher la carte', rights:'Tous droits réservés.',
    chat:'Discuter sur WhatsApp', chat_short:'Discuter', float_msg:'Bonjour, j’aimerais en savoir plus sur vos voitures de location.',
    f_name:'Nom complet', f_phone:'Téléphone', f_car:'Voiture', f_pickup:'Prise en charge', f_return:'Retour', f_date:'Date', f_time:'Heure', f_loc:'Lieu', f_extras:'Options', f_notes:'Remarques', optional:'(facultatif)',
    duration:'Durée', est_total:'Total estimé', submit:'Envoyer sur WhatsApp', open_wa:'WhatsApp ne s’est pas ouvert ? Touchez ici', days:'{n} jours', day:'1 jour',
    err_required:'Veuillez indiquer votre nom et votre téléphone.', err_dates:'Veuillez choisir les dates de prise en charge et de retour.', err_return:'Le retour doit suivre la prise en charge.',
    loc_muscat:'Mascate centre', loc_salalah:'Salalah', loc_sohar:'Sohar', loc_nizwa:'Nizwa', loc_other:'Autre',
    ex_child:'Siège enfant', ex_gps:'GPS', ex_driver:'Conducteur supplémentaire', ex_insurance:'Assurance complète (CDW)',
    m_name:'Nom', m_phone:'Téléphone', m_car:'Voiture', m_pickup:'Prise en charge', m_return:'Retour', m_duration:'Durée', m_extras:'Options', m_total:'Total estimé', m_notes:'Remarques', m_none:'Aucune', m_confirm:'Merci de confirmer la disponibilité.',
    cat_sedan:'Berline',
    km_day:'{n} km / jour',
    on_request:'Sur demande',
    extra_km:'Km supplémentaire',
    c_mobile:'Mobile',
    loc_muttrah:'Notre agence, Muttrah',
    price_req:'prix sur demande',
    view_all:'Voir toutes les voitures',
    view_all_sub:'{n} voitures, de la citadine au grand 4x4, avec leurs prix.',
    skip_fleet:'Passer',
    all_title:'Toutes les voitures',
    nav_trips:'Excursions', trips_title:'Découvrez Oman avec nous', trips_sub:'Excursions guidées en groupe vers les plus beaux sites d\'Oman.', price_pp:'{n} OMR / personne', book_trip:'Réserver l\'excursion sur WhatsApp', f_tour:'Excursion', f_trip_date:'Date de l\'excursion', f_people:'Nombre de personnes', people_l:'Personnes', fewer:'Moins de personnes', more_people:'Plus de personnes', f_pickup_place:'Lieu de prise en charge', pickup_ph:'Hôtel ou quartier', t_total:'Total', err_trip_required:'Merci d’indiquer votre nom, téléphone, date et lieu de prise en charge.', err_past:'Choisissez aujourd\'hui ou une date ultérieure.', mt_title:'Nouvelle réservation d\'excursion', mt_trip:'Excursion', mt_date:'Date', mt_people:'Personnes', mt_pickup:'Prise en charge', mt_total:'Total', year_tag:'Modèle {n}', tour_muscat:'Visite de Muscat (demi-journée)', tour_shab:'Wadi Shab', tour_khalid:'Wadi Bani Khalid & safari dans le désert', tour_shams:'Nizwa & Jabal Shams', tour_akhdar:'Nizwa & Jabal Akhdar (Montagne verte)',
    book:'Réserver', reserve:'Réserver', view_details:'Voir les détails', reserve_trip:'Réserver l\'excursion', hero_cta:'Réservez votre voiture', sheet_title:'Réservez votre voiture', tsheet_title:'Réservez votre excursion', confirm_res:'Confirmer la réservation', m_title:'Nouvelle demande de réservation', st_dates:'Dates', st_details:'Coordonnées', st_review:'Récapitulatif', st_date_people:'Date et personnes', back:'Retour', next_step:'Continuer', f_pdate:'Date de prise en charge', f_rdate:'Date de retour', loc_pick:'Lieu de prise en charge', loc_drop:'Lieu de restitution', free:'Gratuit', f_address:'Adresse de livraison', f_address_r:'Adresse de reprise', address_ph:'Hôtel, immeuble ou rue', err_address:'Merci d\'indiquer l\'adresse.', rental:'Location', delivery:'Livraison', collection:'Reprise', fine:'Vous serez mis en relation avec notre équipe sur WhatsApp pour confirmer votre réservation.', sent_t:'Réservation prête — mise en relation avec notre équipe…', thanks:'Merci. Notre équipe vous confirmera très vite.', open_again:'Rien ne s\'est ouvert ? Continuez ici', incl:'Inclus', inc_ins:'Assurance', inc_support:'Assistance 24h/24, 7j/7', inc_delivery:'Livraison gratuite en ville (20 km)', reserve_car:'Réserver cette voiture', sp_seats:'Places', sp_trans:'Boîte', sp_fuel:'Carburant', sp_cat:'Catégorie', concierge:'Conciergerie', need_help:'Besoin d\'aide ?', ch_chat:'Discuter avec nous', ch_call:'Nous appeler', ch_email:'E-mail',
    map_open:'Ouvrir dans Google Maps', map_dir:'Itinéraire',
    loc_city:'En ville (20 km max.)', loc_airport:'Aéroport', loc_outside:'Au-delà de 20 km', why1_d:'Gratuite dans un rayon de 20 km. Au-delà ou à l’aéroport : 6 OMR.', del_title:'Livraison et reprise', del_city:'À moins de 20 km du centre-ville', del_far:'Au-delà de 20 km', del_airport:'Prise en charge ou retour à l’aéroport', del_each:'6 OMR par trajet'
  },
  es:{
    skip:'Ir al contenido', nav_fleet:'Flota', nav_why:'Por qué nosotros', nav_how:'Cómo funciona', nav_contact:'Contacto', menu:'Menú', close:'Cerrar',
    hero_title:'Recorre Omán a tu manera', hero_sub:'Coches seleccionados, entregados en tu puerta, de Mascate a Salalah.', 
    fleet_title:'La flota', fleet_sub:'Desde coches urbanos hasta grandes 4x4, todos impecables. Elige uno y nosotros nos ocupamos del resto.', prev:'Coche anterior', next:'Coche siguiente',
    cat_all:'Todos', cat_economy:'Económico', cat_suv:'SUV', cat_luxury:'Lujo', cat_4x4:'4x4',
    seats:'{n} plazas', auto:'Automático', manual:'Manual', petrol:'Gasolina', diesel:'Diésel', hybrid:'Híbrido',
    per_day:'/ día', weekly:'Semanal', monthly:'Mensual', more_prices:'Semana y mes', book_wa:'Reservar por WhatsApp', sample_note:'Precios en riales omaníes. 200 km diarios incluidos; los km extra se cobran según el coche.', empty:'Aún no hay coches en esta categoría.',
    why_title:'Por qué conducir con nosotros', why1_t:'Entrega gratuita', why2_t:'Asistencia 24/7', why2_d:'Una persona real, a cualquier hora, en cualquier carretera.', why3_t:'Seguro completo', why3_d:'Cobertura total en cada coche.', why4_t:'Sin cargos ocultos', why4_d:'El precio que ves es el que pagas.',
    how_title:'Tres pasos hasta la carretera', step1_t:'Elige', step1_d:'Escoge el coche ideal para tu viaje.', step2_t:'Reserva', step2_d:'Envía tus fechas por WhatsApp. Confirmamos en minutos.', step3_t:'Conduce', step3_d:'Te entregamos las llaves. Omán es tuyo.',
    contact_title:'Listos cuando tú lo estés', contact_sub:'Escríbenos cuando quieras. Solemos responder en minutos.', c_whatsapp:'WhatsApp', c_phone:'Teléfono', c_email:'Correo', c_address:'Dirección', map_load:'Ver mapa', rights:'Todos los derechos reservados.',
    chat:'Chatear por WhatsApp', chat_short:'Chat', float_msg:'Hola, me gustaría saber más sobre sus coches de alquiler.',
    f_name:'Nombre completo', f_phone:'Teléfono', f_car:'Coche', f_pickup:'Recogida', f_return:'Devolución', f_date:'Fecha', f_time:'Hora', f_loc:'Lugar', f_extras:'Extras', f_notes:'Notas', optional:'(opcional)',
    duration:'Duración', est_total:'Total estimado', submit:'Enviar por WhatsApp', open_wa:'¿No se abrió WhatsApp? Toca aquí', days:'{n} días', day:'1 día',
    err_required:'Indica tu nombre y tu teléfono.', err_dates:'Elige las fechas de recogida y devolución.', err_return:'La devolución debe ser posterior a la recogida.',
    loc_muscat:'Mascate ciudad', loc_salalah:'Salalah', loc_sohar:'Sohar', loc_nizwa:'Nizwa', loc_other:'Otro',
    ex_child:'Silla infantil', ex_gps:'GPS', ex_driver:'Conductor adicional', ex_insurance:'Seguro completo (CDW)',
    m_name:'Nombre', m_phone:'Teléfono', m_car:'Coche', m_pickup:'Recogida', m_return:'Devolución', m_duration:'Duración', m_extras:'Extras', m_total:'Total estimado', m_notes:'Notas', m_none:'Ninguno', m_confirm:'Por favor, confirmen la disponibilidad.',
    cat_sedan:'Sedán',
    km_day:'{n} km / día',
    on_request:'Bajo petición',
    extra_km:'Km extra',
    c_mobile:'Móvil',
    loc_muttrah:'Nuestra oficina, Muttrah',
    price_req:'precio bajo petición',
    view_all:'Ver todos los coches',
    view_all_sub:'{n} coches, desde urbanos hasta grandes 4x4, con precios.',
    skip_fleet:'Saltar',
    all_title:'Todos los coches',
    nav_trips:'Excursiones', trips_title:'Descubre Omán con nosotros', trips_sub:'Excursiones guiadas en grupo a los lugares más bonitos de Omán.', price_pp:'{n} OMR / persona', book_trip:'Reservar excursión por WhatsApp', f_tour:'Excursión', f_trip_date:'Fecha de la excursión', f_people:'Número de personas', people_l:'Personas', fewer:'Menos personas', more_people:'Más personas', f_pickup_place:'Lugar de recogida', pickup_ph:'Hotel o zona', t_total:'Total', err_trip_required:'Indica tu nombre, teléfono, fecha y lugar de recogida.', err_past:'Elige hoy o una fecha posterior.', mt_title:'Nueva reserva de excursión', mt_trip:'Excursión', mt_date:'Fecha', mt_people:'Personas', mt_pickup:'Recogida', mt_total:'Total', year_tag:'Modelo {n}', tour_muscat:'Tour por Mascate (medio día)', tour_shab:'Wadi Shab', tour_khalid:'Wadi Bani Khalid y safari por el desierto', tour_shams:'Nizwa y Jabal Shams', tour_akhdar:'Nizwa y Jabal Akhdar (Montaña Verde)',
    book:'Reservar', reserve:'Reservar', view_details:'Ver detalles', reserve_trip:'Reservar excursión', hero_cta:'Reserva tu coche', sheet_title:'Reserva tu coche', tsheet_title:'Reserva tu excursión', confirm_res:'Confirmar reserva', m_title:'Nueva solicitud de reserva', st_dates:'Fechas', st_details:'Datos', st_review:'Resumen', st_date_people:'Fecha y personas', back:'Atrás', next_step:'Continuar', f_pdate:'Fecha de recogida', f_rdate:'Fecha de devolución', loc_pick:'Lugar de recogida', loc_drop:'Lugar de devolución', free:'Gratis', f_address:'Dirección de entrega', f_address_r:'Dirección de recogida del coche', address_ph:'Hotel, edificio o calle', err_address:'Indica la dirección.', rental:'Alquiler', delivery:'Entrega', collection:'Recogida', fine:'Te pondremos en contacto con nuestro equipo por WhatsApp para confirmar tu reserva.', sent_t:'Reserva preparada — conectándote con nuestro equipo…', thanks:'Gracias. Nuestro equipo la confirmará en breve.', open_again:'¿No se abrió? Continúa aquí', incl:'Incluye', inc_ins:'Seguro', inc_support:'Asistencia 24/7', inc_delivery:'Entrega gratis en la ciudad (hasta 20 km)', reserve_car:'Reservar este coche', sp_seats:'Plazas', sp_trans:'Cambio', sp_fuel:'Combustible', sp_cat:'Categoría', concierge:'Conserjería', need_help:'¿Necesitas ayuda?', ch_chat:'Chatea con nosotros', ch_call:'Llámanos', ch_email:'Correo',
    map_open:'Abrir en Google Maps', map_dir:'Cómo llegar',
    loc_city:'Ciudad (hasta 20 km)', loc_airport:'Aeropuerto', loc_outside:'A más de 20 km', why1_d:'Gratis hasta 20 km de la ciudad. Más lejos o aeropuerto: 6 OMR.', del_title:'Entrega y recogida', del_city:'Hasta 20 km del centro', del_far:'A más de 20 km', del_airport:'Recogida o devolución en el aeropuerto', del_each:'6 OMR por trayecto'
  },
  zh:{
    skip:'跳到内容', nav_fleet:'车型', nav_why:'我们的优势', nav_how:'租车流程', nav_contact:'联系我们', menu:'菜单', close:'关闭',
    hero_title:'随心驾驭阿曼', hero_sub:'精选车辆，送车上门，从马斯喀特到塞拉莱。', 
    fleet_title:'精选车型', fleet_sub:'从城市代步车到大型四驱越野车，车况一流。您只需挑选，其余交给我们。', prev:'上一辆', next:'下一辆',
    cat_all:'全部', cat_economy:'经济型', cat_suv:'SUV', cat_luxury:'豪华型', cat_4x4:'四驱越野',
    seats:'{n} 座', auto:'自动挡', manual:'手动挡', petrol:'汽油', diesel:'柴油', hybrid:'混动',
    per_day:'/ 天', weekly:'周租', monthly:'月租', more_prices:'周租与月租', book_wa:'WhatsApp 预订', sample_note:'价格以阿曼里亚尔计。每天含 200 公里，超出里程按车型计费。', empty:'该类别暂无车辆。',
    why_title:'为什么选择我们', why1_t:'免费送车', why2_t:'全天候服务', why2_d:'真人客服，随时随地。', why3_t:'全面保险', why3_d:'每辆车均享全面保障。', why4_t:'无隐藏费用', why4_d:'所见即所付。',
    how_title:'三步即可出发', step1_t:'选车', step1_d:'挑选适合您行程的车辆。', step2_t:'预订', step2_d:'通过 WhatsApp 发送日期，几分钟内确认。', step3_t:'出发', step3_d:'我们送上钥匙，阿曼任您畅游。',
    contact_title:'随时为您服务', contact_sub:'欢迎随时联系，我们通常几分钟内回复。', c_whatsapp:'WhatsApp', c_phone:'电话', c_email:'邮箱', c_address:'地址', map_load:'显示地图', rights:'版权所有。',
    chat:'通过 WhatsApp 咨询', chat_short:'咨询', float_msg:'您好，我想了解更多关于租车的信息。',
    f_name:'姓名', f_phone:'电话号码', f_car:'车型', f_pickup:'取车', f_return:'还车', f_date:'日期', f_time:'时间', f_loc:'地点', f_extras:'附加服务', f_notes:'备注', optional:'（选填）',
    duration:'租期', est_total:'预计总价', submit:'通过 WhatsApp 发送', open_wa:'WhatsApp 未打开？点击这里', days:'{n} 天', day:'1 天',
    err_required:'请填写姓名和电话号码。', err_dates:'请选择取车和还车日期。', err_return:'还车时间必须晚于取车时间。',
    loc_muscat:'马斯喀特市区', loc_salalah:'塞拉莱', loc_sohar:'苏哈尔', loc_nizwa:'尼兹瓦', loc_other:'其他',
    ex_child:'儿童座椅', ex_gps:'GPS 导航', ex_driver:'额外驾驶员', ex_insurance:'全险（CDW）',
    m_name:'姓名', m_phone:'电话', m_car:'车型', m_pickup:'取车', m_return:'还车', m_duration:'租期', m_extras:'附加服务', m_total:'预计总价', m_notes:'备注', m_none:'无', m_confirm:'请确认车辆是否可用。',
    cat_sedan:'轿车',
    km_day:'每天 {n} 公里',
    on_request:'价格面议',
    extra_km:'超出里程',
    c_mobile:'手机',
    loc_muttrah:'马特拉门店',
    price_req:'价格面议',
    view_all:'查看全部车型',
    view_all_sub:'共 {n} 款车型，从城市代步车到大型四驱越野车，附价格。',
    skip_fleet:'跳过',
    all_title:'全部车型',
    nav_trips:'旅游', trips_title:'与我们一起探索阿曼', trips_sub:'带导游的团体游，前往阿曼最美的地方。', price_pp:'{n} OMR / 人', book_trip:'通过 WhatsApp 预订行程', f_tour:'行程', f_trip_date:'出行日期', f_people:'人数', people_l:'人数', fewer:'减少人数', more_people:'增加人数', f_pickup_place:'接送地点', pickup_ph:'酒店或区域', t_total:'总价', err_trip_required:'请填写姓名、电话、出行日期和接送地点。', err_past:'请选择今天或之后的日期。', mt_title:'新的行程预订', mt_trip:'行程', mt_date:'日期', mt_people:'人数', mt_pickup:'接送', mt_total:'总价', year_tag:'{n} 款', tour_muscat:'马斯喀特城市游（半天）', tour_shab:'Wadi Shab 峡谷', tour_khalid:'Wadi Bani Khalid 峡谷与沙漠探险', tour_shams:'Nizwa 与 Jabal Shams', tour_akhdar:'Nizwa 与 Jabal Akhdar（绿山）',
    book:'预订', reserve:'预订', view_details:'查看详情', reserve_trip:'预订行程', hero_cta:'预订您的座驾', sheet_title:'预订您的座驾', tsheet_title:'预订您的行程', confirm_res:'确认预订', m_title:'新的预订请求', st_dates:'日期', st_details:'信息', st_review:'确认', st_date_people:'日期与人数', back:'返回', next_step:'继续', f_pdate:'取车日期', f_rdate:'还车日期', loc_pick:'取车地点', loc_drop:'还车地点', free:'免费', f_address:'送车地址', f_address_r:'收车地址', address_ph:'酒店、楼宇或街道', err_address:'请填写地址。', rental:'租金', delivery:'送车', collection:'收车', fine:'我们将通过 WhatsApp 为您接通团队，确认您的预订。', sent_t:'预订已准备好，正在为您接通我们的团队…', thanks:'谢谢。我们的团队会尽快确认。', open_again:'没有打开？请点此继续', incl:'费用包含', inc_ins:'保险', inc_support:'全天候支持', inc_delivery:'市区免费送车（20 公里内）', reserve_car:'预订这辆车', sp_seats:'座位', sp_trans:'变速箱', sp_fuel:'燃油', sp_cat:'类别', concierge:'礼宾服务', need_help:'需要帮助？', ch_chat:'在线咨询', ch_call:'致电我们', ch_email:'电子邮件',
    map_open:'在 Google 地图中打开', map_dir:'路线',
    loc_city:'市区（20 公里内）', loc_airport:'机场', loc_outside:'20 公里以外', why1_d:'市区 20 公里内免费。20 公里以外或机场：6 OMR。', del_title:'送车与收车', del_city:'距市中心 20 公里内', del_far:'20 公里以外', del_airport:'机场取车或还车', del_each:'每程 6 OMR'
  }
};

/* =====================================================================
   Below this line: site behaviour. No editing needed.
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k, v){ try { localStorage.setItem(k, v); } catch(e){} }
};

let lang = store.get('lang');
if (!translations[lang]) lang = 'en';
let filter = 'all';
const t = (k, n) => {
  const s = (translations[lang][k] ?? translations.en[k] ?? k);
  return n == null ? s : s.replace('{n}', n);
};
const fmt = n => (Math.round(n * 1000) / 1000).toLocaleString('en-US', { maximumFractionDigits: 3 });
const waBase = () => 'https://wa.me/' + String(CONFIG.whatsapp).replace(/\D/g, '');
const waUrl = text => waBase() + '?text=' + encodeURIComponent(text);

/* ---------- Placeholder art (used only when no photo is set) ---------- */
const BODIES = {
  hatch:  { d:'M70 198 L72 176 Q74 164 90 161 L128 156 L162 128 Q170 122 184 122 L246 122 Q260 122 268 132 L294 160 L320 166 Q332 170 332 184 L332 198 Z', w:['M150 156 L172 134 Q176 130 184 130 L210 130 L210 156 Z','M218 130 L244 130 Q254 130 260 138 L276 156 L218 156 Z'], wh:[116,286], r:22 },
  sedan:  { d:'M58 198 L62 178 Q66 166 82 163 L132 156 L170 130 Q180 124 196 124 L262 124 Q276 124 288 134 L316 157 L344 163 Q358 166 360 180 L362 198 Z', w:['M146 156 L176 134 Q182 130 192 130 L222 130 L222 156 Z','M230 130 L260 130 Q270 130 278 137 L298 156 L230 156 Z'], wh:[118,302], r:22 },
  suv:    { d:'M56 198 L58 168 Q60 156 74 154 L116 150 L146 116 Q152 108 166 108 L282 108 Q296 108 304 118 L330 150 L346 154 Q360 158 360 172 L362 198 Z', w:['M128 150 L154 120 Q158 116 166 116 L216 116 L216 150 Z','M224 116 L280 116 Q290 116 296 124 L316 150 L224 150 Z'], wh:[118,302], r:25 },
  luxury: { d:'M48 200 L52 182 Q56 170 74 167 L140 160 L184 132 Q194 126 212 126 L272 126 Q288 126 302 138 L330 160 L354 166 Q366 170 368 184 L370 200 Z', w:['M156 160 L188 136 Q194 132 206 132 L238 132 L238 160 Z','M246 132 L270 132 Q282 132 292 140 L314 160 L246 160 Z'], wh:[120,312], r:23 },
  offroad:{ d:'M54 198 L54 160 Q54 150 66 148 L110 146 L132 106 Q136 98 148 98 L300 98 Q312 98 316 108 L330 146 L348 150 Q362 154 362 168 L362 198 Z', w:['M122 146 L142 108 L212 108 L212 146 Z','M220 108 L298 108 Q306 108 308 116 L318 146 L220 146 Z'], wh:[120,306], r:27 }
};
function carArt(car){
  const b = BODIES[car.shape] || BODIES.sedan, [bg, body] = car.tone || ['#EEE9E2','#1A1A1A'];
  const light = body === '#F4F1EC';
  const id = 'g' + Math.random().toString(36).slice(2, 8);
  return `<svg viewBox="-110 -70 620 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(car.name)}">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1EEEA"/><stop offset="1" stop-color="${bg}"/></linearGradient></defs>
    <rect x="-110" y="-70" width="620" height="440" fill="url(#${id})"/>
    <ellipse cx="205" cy="120" rx="250" ry="150" fill="#fff" opacity=".45"/>
    <rect x="-110" y="214" width="620" height="160" fill="#000" opacity=".035"/>
    <ellipse cx="210" cy="221" rx="175" ry="9" fill="#000" opacity=".14"/>
    <g transform="translate(0,22)">
      <path d="${b.d}" fill="${body}" ${light ? 'stroke="#BDB3A5" stroke-width="1.2"' : ''}/>
      ${b.w.map(w => `<path d="${w}" fill="${light ? '#5A5853' : '#EDE8E0'}" opacity="${light ? '.85' : '.55'}"/>`).join('')}
      ${b.wh.map(x => `<circle cx="${x}" cy="198" r="${b.r}" fill="#1E1D1B"/><circle cx="${x}" cy="198" r="${b.r * .42}" fill="#9A958D"/>`).join('')}
    </g></svg>`;
}
function heroArt(){
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3631"/><stop offset=".45" stop-color="#9A7E5E"/><stop offset=".68" stop-color="#DDBF92"/></linearGradient>
      <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3F36"/><stop offset="1" stop-color="#191614"/></linearGradient>
    </defs>
    <rect width="1600" height="1000" fill="url(#hs)"/>
    <circle cx="1080" cy="610" r="70" fill="#F5E3C3" opacity=".9"/>
    <path d="M0 640 L140 560 L260 600 L420 500 L560 580 L700 520 L860 600 L1010 540 L1160 610 L1320 520 L1460 580 L1600 540 L1600 1000 L0 1000Z" fill="#8A6E53" opacity=".75"/>
    <path d="M0 700 L180 610 L330 660 L520 580 L690 680 L880 620 L1060 690 L1250 600 L1420 660 L1600 620 L1600 1000 L0 1000Z" fill="#5E4A3B"/>
    <path d="M0 780 Q400 720 800 740 T1600 760 L1600 1000 L0 1000Z" fill="#2E2621"/>
    <path d="M770 742 Q800 740 830 742 L1240 1000 L360 1000Z" fill="url(#hr)"/>
    <path d="M800 750 L800 770 M800 800 L800 830 M800 870 L800 915 M800 960 L800 1000" stroke="#C9A97A" stroke-width="3" opacity=".7"/>
    <g transform="translate(756 772)"><rect x="0" y="0" width="88" height="30" rx="6" fill="#141210"/><rect x="10" y="-16" width="68" height="20" rx="6" fill="#141210"/><rect x="4" y="10" width="12" height="5" rx="2" fill="#D44C3A"/><rect x="72" y="10" width="12" height="5" rx="2" fill="#D44C3A"/></g>
  </svg>`;
}

/* ---------- Static content that depends on CONFIG ---------- */
function setBrand(){
  $$('[data-brand]').forEach(el => { el.textContent = CONFIG.businessName; });
  // Title is set in index.html for search engines; keep it.
  const logo = $('.logo');
  logo.setAttribute('aria-label', CONFIG.businessName);
  const [first, ...rest] = CONFIG.businessName.split(' ');
  const img = (src, cls) => `<img class="${cls}" src="${esc(src)}" alt="${esc(CONFIG.businessName)}" width="254" height="40" decoding="async">`;
  logo.innerHTML = CONFIG.logo
    ? img(CONFIG.logo, 'logo-dark') + img(CONFIG.logoLight || CONFIG.logo, 'logo-light')
    : `<span class="logo-mark" dir="ltr">${esc(first)}${rest.length ? `<small>${esc(rest.join(' '))}</small>` : ''}</span>`;
  if (CONFIG.logo) $('.ftr .logo-mark').innerHTML = img(CONFIG.logoLight || CONFIG.logo, 'logo-ftr');
  // Hero is above the fold, so it is not lazy-loaded. Phones get the smaller file.
  $('#heroMedia').innerHTML = CONFIG.heroImage
    ? `<picture>${CONFIG.heroImagePortrait ? `<source media="(max-width: 800px) and (orientation: portrait)" srcset="${esc(CONFIG.heroImagePortrait)}">` : ''}${CONFIG.heroImageSmall ? `<source media="(max-width: 800px)" srcset="${esc(CONFIG.heroImageSmall)}">` : ''}<img src="${esc(CONFIG.heroImage)}" alt="Rental SUVs on the desert dunes of Oman" fetchpriority="high" decoding="async"></picture>`
    : heroArt();
  $('#year').textContent = new Date().getFullYear();
}

/* ---------- Language ---------- */
function applyLang(){
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (lang === 'ar' && !$('#arFont')) {
    const l = document.createElement('link');
    l.id = 'arFont'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500&display=swap';
    document.head.appendChild(l);
  }
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  $$('[data-langs]').forEach(g => {
    g.innerHTML = LANGS.map(([c, l]) => `<button type="button" lang="${c}" aria-pressed="${c === lang}" data-lang="${c}">${l}</button>`).join('');
  });
  $$('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
  renderFilters(); renderCars(); renderContact(); renderFormOptions(); renderTrips();
  renderConcierge();
  if (!detail.hidden) renderDetail();
  updateSum();
}
function setLang(c){
  if (c === lang || !translations[c]) return;
  store.set('lang', c);
  if (reduced) { lang = c; applyLang(); return; }
  document.body.classList.add('fading');
  setTimeout(() => {
    lang = c; applyLang();
    requestAnimationFrame(() => document.body.classList.remove('fading'));
  }, 280);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if (b) setLang(b.dataset.lang);
});

/* ---------- Fleet ---------- */
function renderFilters(){
  $('#filters').innerHTML = CATEGORIES.filter(c => c === 'all' || CARS.some(x => x.category === c)).map(c =>
    `<button type="button" role="tab" aria-selected="${c === filter}" data-cat="${c}">${esc(t('cat_' + c))}</button>`).join('');
}
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]');
  if (!b || b.dataset.cat === filter) return;
  filter = b.dataset.cat;
  renderFilters();
  track.classList.add('swap');
  setTimeout(() => {
    renderCars();
    if (PIN) { if (fleet.getBoundingClientRect().top < 0) scrollTo({ top: fleetTop(), behavior: 'auto' }); }
    else track.scrollTo({ left: 0, behavior: 'auto' });
    track.classList.remove('swap');
  }, reduced ? 0 : 280);
});

function renderCars(){
  const inCat = CARS.map((c, i) => ({ ...c, i })).filter(c => filter === 'all' || c.category === filter);
  const ordered = filter === 'all' ? [...inCat.filter(c => c.featured), ...inCat.filter(c => !c.featured)] : inCat;
  const list = ordered.slice(0, SHOWCASE_MAX);
  $('#track').innerHTML = list.length ? list.map(c => `
    <article class="card" aria-label="${esc(carLabel(c))}">
      <div class="card-img">${c.image
        ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" decoding="async" width="1200" height="750">`
        : carArt(c)}${c.year ? `<span class="ytag">${esc(t('year_tag', c.year))}</span>` : ''}</div>
      <div class="card-body">
        <span class="cat">${esc(t('cat_' + c.category))}</span>
        <h3>${esc(c.name)}</h3>
        <ul class="specs">
          <li><svg class="ic"><use href="#i-seat"/></svg>${esc(t('seats', c.seats))}</li>
          <li><svg class="ic"><use href="#i-gear"/></svg>${esc(t(c.transmission))}</li>
          <li><svg class="ic"><use href="#i-fuel"/></svg>${esc(t(c.fuel))}</li>
          ${c.km ? `<li><svg class="ic"><use href="#i-road"/></svg>${esc(t('km_day', c.km))}</li>` : ''}
        </ul>
        ${!c.weekly && !c.monthly ? `<div class="price">
          <p class="price-main"><b>${fmt(c.daily)} OMR<small>${esc(t('per_day'))}</small></b></p>
        </div>` : `<div class="price">
          <button class="price-main" type="button" aria-expanded="false" data-more>
            <b>${fmt(c.daily)} OMR<small>${esc(t('per_day'))}</small></b>
            <span class="more-t">${esc(t('more_prices'))}</span>
          </button>
          <div class="more">
            <div><span>${esc(t('weekly'))}</span><strong>${c.weekly ? fmt(c.weekly) + ' OMR' : esc(t('on_request'))}</strong></div>
            <div><span>${esc(t('monthly'))}</span><strong>${c.monthly ? fmt(c.monthly) + ' OMR' : esc(t('on_request'))}</strong></div>
            ${c.excessKm ? `<p class="more-n">${esc(t('extra_km'))}: ${fmt(c.excessKm)} OMR / km</p>` : ''}
          </div>
        </div>`}
        <div class="card-act">
          <button class="btn btn-primary" type="button" data-book="${c.i}">${esc(t('reserve'))}</button>
          <button class="link" type="button" data-detail="${c.i}">${esc(t('view_details'))}</button>
        </div>
      </div>
    </article>`).join('') + (CARS.length > list.length ? `
    <article class="card card-all">
      <button class="all-btn" type="button" data-all>
        <span class="all-n">${CARS.length}</span>
        <span class="all-t">${esc(t('view_all'))}</span>
        <span class="all-s">${esc(t('view_all_sub', CARS.length))}</span>
        <span class="all-go"><svg class="ic flip"><use href="#i-arrow"/></svg></span>
      </button>
    </article>` : '') : `<p class="empty">${esc(t('empty'))}</p>`;
  renderAll();
  layoutFleet();
}
$('#track').addEventListener('click', e => {
  const m = e.target.closest('[data-more]');
  if (!m) return;
  const card = m.closest('.card');
  const open = card.classList.toggle('open');
  m.setAttribute('aria-expanded', open);
});

/* ---------- Fleet: pinned horizontal scroll ----------
   The Fleet section is given extra height = (track travel) x SCROLL_SPEED.
   While its inner .pin is stuck to the screen (position: sticky), the vertical scroll
   progress inside the section sets a target X; the track eases toward it (LERP) with
   translate3d. After the "View all cars" card the section unpins and the page carries on.
   Not pinned (reduced motion, or phones when PIN_ON_MOBILE = false): a swipe carousel. */
const track = $('#track'), fleet = $('#fleet'), pin = $('#pin');
const mqMobile = matchMedia('(max-width: 767px)');
let PIN = false, dist = 0, scrollDist = 0, stepW = 1, cur = -1, cx = 0, tx = 0, raf = 0;
const isRTL = () => document.documentElement.dir === 'rtl';
const fleetTop = () => fleet.getBoundingClientRect().top + scrollY;
const shouldPin = () => !reduced && (PIN_ON_MOBILE || !mqMobile.matches);

function step(){
  const card = $('.card', track);
  return card ? card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth || 1;
}
function layoutFleet(){
  PIN = shouldPin();
  fleet.classList.toggle('pinned', PIN);
  if (!PIN) { track.style.transform = ''; fleet.style.height = ''; }
  stepW = step();
  const padEnd = parseFloat(getComputedStyle(track).paddingInlineEnd) || 0;  // keep the end margin
  dist = PIN ? Math.max(0, track.scrollWidth + padEnd - track.clientWidth) : 0;  // how far the track travels
  scrollDist = dist * SCROLL_SPEED;                                      // how far the page scrolls for it
  if (PIN) fleet.style.height = (pin.offsetHeight + scrollDist) + 'px';
  cx = tx = targetX(); cur = -1;
  renderFleet();
}
function targetX(){
  if (!PIN) return Math.abs(track.scrollLeft);
  if (!scrollDist) return 0;
  const s = Math.min(scrollDist, Math.max(0, -fleet.getBoundingClientRect().top));
  return s / scrollDist * dist;
}
function renderFleet(){
  if (PIN) track.style.transform = `translate3d(${(isRTL() ? cx : -cx).toFixed(1)}px,0,0)`;
  const max = PIN ? dist : track.scrollWidth - track.clientWidth;
  $('#bar').style.width = (max > 0 ? Math.min(1, cx / max) * 100 : 100) + '%';
  $('#prev').disabled = cx <= 4;
  $('#next').disabled = cx >= max - 4;
  const n = $$('.card:not(.card-all)', track).length;
  const i = !n ? 0 : cx >= max - 4 ? n - 1 : Math.min(n - 1, Math.round(cx / stepW));
  if (i === cur) return;
  cur = i;
  const two = v => String(v).padStart(2, '0');
  $('#countNow').textContent = two(n ? i + 1 : 0);
  $('#countAll').textContent = two(n);
}
function tick(){
  raf = 0;
  cx += (tx - cx) * LERP;
  if (Math.abs(tx - cx) < 0.5) cx = tx;
  renderFleet();
  if (cx !== tx) raf = requestAnimationFrame(tick);
}
function updateFleet(){
  tx = targetX();
  if (!PIN) { cx = tx; renderFleet(); return; }
  if (!raf) raf = requestAnimationFrame(tick);
}
function goTo(i){
  i = Math.max(0, Math.min(track.children.length - 1, i));
  if (PIN) {
    const x = Math.min(dist, i * stepW);
    scrollTo({ top: fleetTop() + (dist ? x / dist * scrollDist : 0), behavior: 'smooth' });
  } else track.scrollTo({ left: (isRTL() ? -1 : 1) * i * stepW, behavior: reduced ? 'auto' : 'smooth' });
}
const curIndex = () => Math.round(cx / stepW);
$('#prev').addEventListener('click', () => goTo(curIndex() - 1));
$('#next').addEventListener('click', () => goTo(curIndex() + 1));
track.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  e.preventDefault();
  goTo(curIndex() + (((e.key === 'ArrowRight') !== isRTL()) ? 1 : -1));
});
track.addEventListener('scroll', () => { if (!PIN) requestAnimationFrame(updateFleet); }, { passive: true });
// Auto-slide (swipe carousel only): next car every AUTO_SLIDE_SECONDS, back to the first after the last.
// Pauses while the visitor touches, hovers or uses the arrows, when the fleet is off screen or the tab is hidden.
(() => {
  if (!AUTO_SLIDE || reduced) return;
  let visible = false, pausedUntil = 0;
  const pause = () => { pausedUntil = Date.now() + 8000; };
  ['pointerdown', 'touchstart', 'wheel', 'focusin', 'mouseenter'].forEach(ev => track.addEventListener(ev, pause, { passive: true }));
  ['#prev', '#next', '#filters'].forEach(sel => $(sel)?.addEventListener('click', pause));
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(track);
  setInterval(() => {
    if (PIN || !visible || document.hidden || Date.now() < pausedUntil || track.matches(':hover')) return;
    if (openLayerEl() || !allDlg.hidden) return;
    const n = $$('.card', track).length; if (n < 2) return;
    const max = track.scrollWidth - track.clientWidth;
    goTo(Math.abs(track.scrollLeft) >= max - 4 ? 0 : curIndex() + 1);
  }, AUTO_SLIDE_SECONDS * 1000);
})();
// "Skip" jumps straight to the next section
$('#skipFleet').addEventListener('click', e => { e.preventDefault(); $('#why').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });
addEventListener('resize', layoutFleet);
mqMobile.addEventListener?.('change', layoutFleet);
addEventListener('load', layoutFleet);
if (document.fonts) document.fonts.ready.then(layoutFleet);

/* ---------- "View all cars": full list ---------- */
const allDlg = $('#all');
function renderAll(){
  const cars = CARS.map((c, i) => ({ ...c, i }));
  $('#allList').innerHTML = CATEGORIES.filter(c => c !== 'all').map(cat => {
    const list = cars.filter(c => c.category === cat);
    return list.length ? `<section class="all-grp"><h3>${esc(t('cat_' + cat))}</h3><ul>${list.map(c => `
      <li class="all-row">
        <span class="all-name">${esc(carLabel(c))}<small>${esc(t('seats', c.seats))} · ${esc(t(c.transmission))} · ${esc(t(c.fuel))}</small></span>
        <span class="all-p"><b>${fmt(c.daily)} OMR</b><small>${esc(t('per_day'))}</small></span>
        <button class="btn btn-sm" type="button" data-book="${c.i}">${esc(t('book'))}</button>
      </li>`).join('')}</ul></section>` : '';
  }).join('');
}
let allFocus = null;
function openAll(){
  allFocus = document.activeElement;
  allDlg.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => allDlg.classList.add('show'));
  $('#allClose').focus({ preventScroll: true });
}
function closeAll(){
  allDlg.classList.remove('show');
  document.body.style.overflow = '';
  setTimeout(() => { if (!allDlg.classList.contains('show')) allDlg.hidden = true; }, reduced ? 0 : 400);
  allFocus?.focus?.({ preventScroll: true });
}
document.addEventListener('click', e => { if (e.target.closest('[data-all]')) openAll(); });
$('#allClose').addEventListener('click', closeAll);

/* ---------- Contact ---------- */
function renderContact(){
  const rows = [
    ['i-wa',    'c_whatsapp', CONFIG.whatsappDisplay || CONFIG.whatsapp, waUrl(t('float_msg'))],
    ['i-phone', 'c_phone',    CONFIG.phone,    'tel:' + String(CONFIG.phone).replace(/[^\d+]/g, '')],
    ...(CONFIG.mobiles || []).map(m => ['i-mobile', 'c_mobile', m, 'tel:' + m.replace(/[^\d+]/g, '')]),
    ['i-mail',  'c_email',    CONFIG.email,    'mailto:' + CONFIG.email],
    ['i-pin',   'c_address',  CONFIG.address,  CONFIG.mapLink || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.mapQuery)]
  ];
  $('#clist').innerHTML = rows.map(([ic, k, v, href]) =>
    `<li class="rv in"><a href="${esc(href)}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>
      <svg class="ic"><use href="#${ic}"/></svg><span><small>${esc(t(k))}</small><span class="v" dir="auto">${esc(v)}</span>${k === 'c_address' && CONFIG.address2 ? `<small dir="auto">${esc(CONFIG.address2)}</small>` : ''}</span></a></li>`).join('');
}

/* Map: drawn card with the pin, plus the live Google map when the site runs on its own domain
   (preview pages block Google's map frame, so there the card stays). */
const mapPoint = CONFIG.mapQuery;
$('#mapOpen').href = CONFIG.mapLink || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapPoint);
$('#mapDir').href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapPoint);
$('#mapAddr').textContent = [CONFIG.address, CONFIG.address2].filter(Boolean).join(' · ');
if (window.self === window.top && 'IntersectionObserver' in window) {
  const mo = new IntersectionObserver(es => {
    if (!es.some(e => e.isIntersecting)) return;
    mo.disconnect();
    const f = document.createElement('iframe');
    f.title = 'Map'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = `https://www.google.com/maps?q=${encodeURIComponent(mapPoint)}&z=16&output=embed`;
    $('#map').appendChild(f);
  }, { rootMargin: '300px' });
  mo.observe($('#map'));
}

/* ---------- Header, menu ---------- */
const hdr = $('#hdr'), fab = $('#cc');
function onScroll(){
  const y = scrollY;
  hdr.classList.toggle('solid', y > innerHeight * 0.75 - 72);
  fab.classList.toggle('hide', y < 200);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = $('#burger'), menu = $('#menu');
function toggleMenu(open){
  burger.setAttribute('aria-expanded', open);
  document.body.classList.toggle('menu-open', open);
  if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('show')); document.body.style.overflow = 'hidden'; }
  else { menu.classList.remove('show'); document.body.style.overflow = ''; setTimeout(() => { if (!menu.classList.contains('show')) menu.hidden = true; }, 400); }
}
burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });

/* ---------- Reveal on scroll ---------- */
const io = 'IntersectionObserver' in window && !reduced
  ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' })
  : null;
$$('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* ---------- Scroll: light parallax on the hero image only + fleet pinning ---------- */
let ticking = false;
function parallax(){
  const y = scrollY;
  if (y < innerHeight) $('#heroMedia').style.transform = `translate3d(0,${y * 0.22}px,0)`;
}
function onFrame(){
  ticking = false;
  if (!reduced) parallax();
  if (PIN) {
    updateFleet();
    // hide the floating contact button while the fleet is pinned, so it never covers "Skip"
    const r = fleet.getBoundingClientRect();
    if (r.top <= 0 && r.bottom >= innerHeight) fab.classList.add('hide');
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } }, { passive: true });

/* ---------- Reservation flow (cars and trips) ----------
   WhatsApp stays the channel behind the scenes: "Confirm Reservation" prepares the
   message, shows a short confirmation, then opens WhatsApp. */
const bg = $('#sheetBg');
const sheet = $('#sheet'), form = $('#form');
const tsheet = $('#tsheet'), tform = $('#tform');
const todayStr = () => localDate(new Date());
let lastFocus = null;

// Generic 3-step controller for a sheet: indicator, sliding stage, Back / Continue
function stepper(root, validate, onEnter){
  const steps = $$('.step', root), dots = $$('.stepbar li', root), track = $('.stage-track', root), stage = $('.stage', root);
  const back = $('[data-back]', root), next = $('[data-next]', root), done = $('[data-done]', root), fine = $('.fine', root);
  let i = 0;
  function fit(){ stage.style.height = steps[i].offsetHeight + 'px'; }
  function go(n, focus){
    i = Math.max(0, Math.min(steps.length - 1, n));
    const rtl = document.documentElement.dir === 'rtl';
    track.style.transform = `translate3d(${(rtl ? 1 : -1) * i * 100}%,0,0)`;
    steps.forEach((s, k) => { s.inert = k !== i; s.setAttribute('aria-hidden', k !== i); });
    dots.forEach((d, k) => { d.classList.toggle('on', k <= i); d.toggleAttribute('aria-current', k === i); });
    root.style.setProperty('--prog', (i + 1) / steps.length);
    back.hidden = i === 0;
    next.hidden = i === steps.length - 1;
    done.hidden = fine.hidden = i !== steps.length - 1;
    onEnter?.(i);
    fit();
    if (focus) { const f = $('input,select,textarea,button', steps[i]); f?.focus({ preventScroll: true }); }
    root.scrollTo?.({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
  next.addEventListener('click', () => { if (validate(i)) go(i + 1, true); });
  back.addEventListener('click', () => go(i - 1, true));
  addEventListener('resize', fit);
  root.addEventListener('input', () => requestAnimationFrame(fit));
  return { go, fit, get i(){ return i; } };
}

// Open / close any bottom sheet or full-screen view
function openLayer(el, focusSel){
  lastFocus = document.activeElement;
  if (burger.getAttribute('aria-expanded') === 'true') toggleMenu(false);
  closeConcierge();
  el.hidden = bg.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { el.classList.add('show'); bg.classList.add('show'); });
  setTimeout(() => $(focusSel, el)?.focus({ preventScroll: true }), reduced ? 0 : 420);
}
function closeLayer(el, keepBg){
  el.classList.remove('show'); el.style.transform = '';
  if (!keepBg) bg.classList.remove('show');
  document.body.style.overflow = keepBg || !allDlg.hidden ? 'hidden' : '';
  setTimeout(() => {
    if (!el.classList.contains('show')) el.hidden = true;
    if (!bg.classList.contains('show')) bg.hidden = true;
  }, reduced ? 0 : 500);
  if (!keepBg) lastFocus?.focus?.({ preventScroll: true });
}
const openLayerEl = () => [detail, sheet, tsheet].find(x => !x.hidden && x.classList.contains('show'));

/* ----- Car reservation ----- */
function renderFormOptions(){
  const car = $('#fCar').value;
  $('#fCar').innerHTML = CARS.map((c, i) => `<option value="${i}">${esc(carLabel(c))} · ${fmt(c.daily)} OMR ${esc(t('per_day'))}</option>`).join('');
  if (car) $('#fCar').value = car;
  $$('[data-locs]').forEach(s => {
    const v = s.value;
    s.innerHTML = LOCATIONS.map(l => `<option value="${l.id}">${esc(t('loc_' + l.id))} – ${l.fee ? fmt(l.fee) + ' OMR' : esc(t('free'))}</option>`).join('');
    if (v) s.value = v;
  });
  const checked = $$('#extras input:checked').map(i => i.value);
  $('#extras').innerHTML = EXTRAS.map(x => `<label class="chip"><input type="checkbox" value="${x.id}" ${checked.includes(x.id) ? 'checked' : ''}>
    <span>${esc(t('ex_' + x.id))}</span><small data-extra-price="${x.id}"></small></label>`).join('');
}

const pad = n => String(n).padStart(2, '0');
const localDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function setDefaultDates(){
  if ($('#pDate').value) return;
  const a = new Date(); a.setDate(a.getDate() + 1);
  const b = new Date(a); b.setDate(b.getDate() + 3);
  $('#pDate').value = localDate(a); $('#rDate').value = localDate(b);
  $('#pTime').value = '10:00'; $('#rTime').value = '10:00';
  $('#pDate').min = $('#rDate').min = todayStr();
}
const when = (d, tm) => d ? new Date(`${d}T${tm || '00:00'}`) : null;
const locFee = id => (LOCATIONS.find(l => l.id === id) || {}).fee || 0;
const needsAddr = id => (LOCATIONS.find(l => l.id === id) || {}).address;

function calc(){
  const car = CARS[+$('#fCar').value] || CARS[0];
  const a = when($('#pDate').value, $('#pTime').value), b = when($('#rDate').value, $('#rTime').value);
  if (!a || !b || isNaN(a) || isNaN(b)) return { car, err: 'err_dates' };
  if (a < new Date(todayStr() + 'T00:00')) return { car, err: 'err_past' };
  if (b <= a) return { car, err: 'err_return' };
  const days = Math.max(1, Math.ceil((b - a) / 864e5));
  // Best rate: monthly price for 30+ days, weekly for 7+ days, else daily
  const rate = days >= 30 && car.monthly ? car.monthly / 30 : days >= 7 && car.weekly ? car.weekly / 7 : car.daily;
  const extras = EXTRAS.filter(x => $(`#extras input[value="${x.id}"]`)?.checked);
  const rental = rate * days;
  const extrasTotal = extras.reduce((s, x) => s + extraRate(x, car) * days, 0);
  const delivery = locFee($('#pLoc').value), collection = locFee($('#rLoc').value);
  return { car, days, extras, rental, extrasTotal, delivery, collection, total: rental + extrasTotal + delivery + collection };
}
function extraRate(x, car){ return x.perDay === 'cdw' ? (car.cdw || 0) : (x.perDay || 0); }
function updateSum(){
  const r = calc();
  $$('[data-extra-price]').forEach(el => {
    const x = EXTRAS.find(e => e.id === el.dataset.extraPrice), p = extraRate(x, r.car);
    el.textContent = p ? `+${fmt(p)} OMR ${t('per_day')}` : t('price_req');
  });
  ['p', 'r'].forEach(k => { $(`#${k}AddrWrap`).hidden = !needsAddr($(`#${k}Loc`).value); });
  const msg = r.err && r.err !== 'err_dates' ? t(r.err) : '';
  $('#dateErr').textContent = msg;
  $('#rDate').classList.toggle('bad', r.err === 'err_return'); $('#rTime').classList.toggle('bad', r.err === 'err_return');
  $('#pDate').classList.toggle('bad', r.err === 'err_past');
  $('#sumDays').textContent = r.days ? (r.days === 1 ? t('day') : t('days', r.days)) : '-';
  $('#sumTotal').textContent = r.days ? fmt(r.total) + ' OMR' : '-';
}
form.addEventListener('input', updateSum);
form.addEventListener('change', updateSum);

const carThumb = c => c.image ? `<img src="${esc(c.image)}" alt="" width="1200" height="750">` : carArt(c);
const placeTxt = k => t('loc_' + $(`#${k}Loc`).value) + (needsAddr($(`#${k}Loc`).value) && $(`#${k}Addr`).value.trim() ? ', ' + $(`#${k}Addr`).value.trim() : '');
const row = (l, v, cls = '') => `<div class="rv-row ${cls}"><span>${esc(l)}</span><strong>${esc(v)}</strong></div>`;
function renderReview(){
  const r = calc(); if (r.err) return;
  const dur = r.days === 1 ? t('day') : t('days', r.days);
  $('#review').innerHTML = `
    <div class="rv-car"><div class="rv-thumb">${carThumb(r.car)}</div>
      <div><span class="cat">${esc(t('cat_' + r.car.category))}</span><h3>${esc(carLabel(r.car))}</h3><p>${esc(dur)}</p></div></div>
    <div class="rv-block">
      ${row(t('f_pickup'), `${$('#pDate').value}, ${$('#pTime').value}`)}
      ${row(t('f_return'), `${$('#rDate').value}, ${$('#rTime').value}`)}
      ${row(t('loc_pick'), placeTxt('p'))}
      ${row(t('loc_drop'), placeTxt('r'))}
      ${row(t('f_extras'), r.extras.length ? r.extras.map(x => t('ex_' + x.id)).join(', ') : t('m_none'))}
    </div>
    <div class="rv-block">
      ${row(t('rental') + ' · ' + dur, fmt(r.rental) + ' OMR')}
      ${r.extrasTotal ? row(t('f_extras'), fmt(r.extrasTotal) + ' OMR') : ''}
      ${row(t('delivery'), r.delivery ? fmt(r.delivery) + ' OMR' : t('free'))}
      ${row(t('collection'), r.collection ? fmt(r.collection) + ' OMR' : t('free'))}
      ${row(t('est_total'), fmt(r.total) + ' OMR', 'rv-total')}
    </div>`;
}
function req(ids){
  const miss = ids.filter(id => { const v = $(id).value.trim(); $(id).classList.toggle('bad', !v); return !v; });
  if (miss.length) $(miss[0]).focus();
  return !miss.length;
}
const carSteps = stepper(sheet, i => {
  const err = $('#formErr'); err.textContent = '';
  if (i === 0) {
    const r = calc();
    if (r.err) { err.textContent = t(r.err); $('#pDate').focus(); return false; }
    const ids = ['p', 'r'].filter(k => needsAddr($(`#${k}Loc`).value)).map(k => `#${k}Addr`);
    if (!req(ids)) { err.textContent = t('err_address'); return false; }
  }
  if (i === 1 && !req(['#fName', '#fPhone'])) { err.textContent = t('err_required'); return false; }
  return true;
}, i => { if (i === 2) renderReview(); });

function openSheet(carIndex){
  setDefaultDates();
  if (carIndex != null && CARS[carIndex]) $('#fCar').value = carIndex;
  $('#formErr').textContent = '';
  resetSent(sheet);
  updateSum();
  if (!detail.hidden) closeLayer(detail, true);
  carSteps.go(0);
  openLayer(sheet, '#fCar');
  requestAnimationFrame(carSteps.fit);
}
const closeSheet = () => closeLayer(sheet);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-book]');
  if (b) { e.preventDefault(); openSheet(b.dataset.book === '' ? null : +b.dataset.book); }
});
$('#sheetClose').addEventListener('click', closeSheet);

form.addEventListener('submit', e => {
  e.preventDefault();
  const r = calc(); if (r.err) { carSteps.go(0, true); return; }
  const notes = $('#fNotes').value.trim();
  const msg = [
    `🚗 *${t('m_title')}*`, '',
    `*${t('m_name')}:* ${$('#fName').value.trim()}`,
    `*${t('m_phone')}:* ${$('#fPhone').value.trim()}`,
    `*${t('m_car')}:* ${carLabel(r.car)}`,
    `*${t('m_pickup')}:* ${$('#pDate').value}, ${$('#pTime').value} – ${placeTxt('p')}`,
    `*${t('m_return')}:* ${$('#rDate').value}, ${$('#rTime').value} – ${placeTxt('r')}`,
    `*${t('m_duration')}:* ${r.days === 1 ? t('day') : t('days', r.days)}`,
    `*${t('m_extras')}:* ${r.extras.length ? r.extras.map(x => t('ex_' + x.id)).join(', ') : t('m_none')}`,
    `*${t('delivery')}:* ${r.delivery ? fmt(r.delivery) + ' OMR' : t('free')}`,
    `*${t('collection')}:* ${r.collection ? fmt(r.collection) + ' OMR' : t('free')}`,
    `*${t('m_total')}:* ${fmt(r.total)} OMR`,
    `*${t('m_notes')}:* ${notes || t('m_none')}`, '',
    t('m_confirm')
  ].join('\n');
  sendReservation(sheet, msg);
});

/* ----- After "Confirm Reservation": short confirmation, then WhatsApp ----- */
function resetSent(root){ root.classList.remove('is-sent', 'is-done'); }
function sendReservation(root, msg){
  const url = waUrl(msg);
  $('.again', root).href = url;
  // open the tab now (inside the tap) so browsers don't block it, then point it at WhatsApp
  const win = window.open('', '_blank');
  root.classList.add('is-sent');
  setTimeout(() => {
    if (win && !win.closed) { try { win.opener = null; win.location.href = url; } catch (_) { location.href = url; } }
    else location.href = url;
    root.classList.add('is-done');
    store.set('resv_pending', '1');
  }, reduced ? 300 : 1000);
}
// When the visitor comes back from WhatsApp
function thankYou(){
  if (store.get('resv_pending') !== '1' || document.visibilityState !== 'visible') return;
  store.set('resv_pending', '');
  const el = openLayerEl(); if (el && el !== detail) closeLayer(el);
  const toast = $('#toast');
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(thankYou.tm);
  thankYou.tm = setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.hidden = true, 500); }, 6000);
}
document.addEventListener('visibilitychange', () => setTimeout(thankYou, 300));
addEventListener('pageshow', () => setTimeout(thankYou, 300));
$('#toastClose').addEventListener('click', () => { $('#toast').classList.remove('show'); setTimeout(() => $('#toast').hidden = true, 500); });
$$('[data-close-sheet]').forEach(b => b.addEventListener('click', () => closeLayer(b.closest('.sheet'))));

/* ----- Car detail view ----- */
const detail = $('#detail');
let detailCar = 0;
function renderDetail(){
  const c = CARS[detailCar]; if (!c) return;
  $('#detailBody').innerHTML = `
    <div class="dt-img">${carThumb(c)}${c.year ? `<span class="ytag">${esc(t('year_tag', c.year))}</span>` : ''}</div>
    <div class="dt-info">
      <span class="cat">${esc(t('cat_' + c.category))}</span>
      <h2 id="detail-t">${esc(c.name)}</h2>
      <ul class="dt-specs">
        <li><svg class="ic"><use href="#i-seat"/></svg><span><small>${esc(t('sp_seats'))}</small>${esc(c.seats)}</span></li>
        <li><svg class="ic"><use href="#i-gear"/></svg><span><small>${esc(t('sp_trans'))}</small>${esc(t(c.transmission))}</span></li>
        <li><svg class="ic"><use href="#i-fuel"/></svg><span><small>${esc(t('sp_fuel'))}</small>${esc(t(c.fuel))}</span></li>
        <li><svg class="ic"><use href="#i-tag"/></svg><span><small>${esc(t('sp_cat'))}</small>${esc(t('cat_' + c.category))}</span></li>
      </ul>
      <p class="dt-price"><b>${fmt(c.daily)} OMR</b> <small>${esc(t('per_day'))}</small></p>
      <h3 class="dt-h">${esc(t('incl'))}</h3>
      <ul class="dt-incl">
        <li><svg class="ic"><use href="#i-shield"/></svg>${esc(t('inc_ins'))}</li>
        <li><svg class="ic"><use href="#i-clock"/></svg>${esc(t('inc_support'))}</li>
        <li><svg class="ic"><use href="#i-truck"/></svg>${esc(t('inc_delivery'))}</li>
      </ul>
      <button class="btn btn-primary btn-block" type="button" data-book="${detailCar}">${esc(t('reserve_car'))}</button>
    </div>`;
}
function openDetail(i){ detailCar = i; renderDetail(); detail.scrollTop = 0; openLayer(detail, '#detailClose'); }
const closeDetail = () => closeLayer(detail);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-detail]');
  if (b) openDetail(+b.dataset.detail);
});
$('#detailClose').addEventListener('click', closeDetail);
// swipe down to close (when scrolled to the top)
(() => {
  let y0 = null, dy = 0;
  detail.addEventListener('touchstart', e => { y0 = detail.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  detail.addEventListener('touchmove', e => {
    if (y0 == null) return;
    dy = Math.max(0, e.touches[0].clientY - y0);
    if (dy > 0) { detail.style.transition = 'none'; detail.style.transform = `translate3d(0,${dy}px,0)`; }
  }, { passive: true });
  detail.addEventListener('touchend', () => {
    if (y0 == null) return;
    detail.style.transition = '';
    if (dy > 110) closeDetail(); else detail.style.transform = '';
    y0 = null;
  });
})();

/* ----- Group trips ----- */
// Demo landscapes, drawn in SVG until real photos are added (TOURS[].image)
function tourArt(scene){
  const S = {
    city: `<defs><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E4560"/><stop offset=".62" stop-color="#C98E5B"/><stop offset="1" stop-color="#EBC08A"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#tc)"/><circle cx="1240" cy="560" r="64" fill="#F6DDB0"/>
      <path d="M0 640 L170 480 L320 570 L520 410 L700 550 L880 440 L1080 570 L1270 460 L1450 560 L1600 480 V1000 H0Z" fill="#6B4E3D"/>
      <path d="M0 720 L240 620 L420 690 L640 600 L860 700 L1600 640 V1000 H0Z" fill="#4E3A2E"/>
      <rect y="760" width="1600" height="240" fill="#2C4A62"/><path d="M80 820 H380 M520 870 H900 M1060 830 H1420 M200 930 H640" stroke="#7FA6C0" stroke-width="4" opacity=".5"/>
      <path d="M860 760 Q930 600 1120 590 Q1260 600 1330 760Z" fill="#3F2F25"/>
      <rect x="980" y="500" width="160" height="110" fill="#D9BC92"/><rect x="940" y="450" width="64" height="160" fill="#E3C9A2"/><rect x="1120" y="440" width="72" height="170" fill="#E3C9A2"/>
      <path d="M940 450 h12 v-16 h12 v16 h16 v-16 h12 v16 h12 M1120 440 h14 v-16 h14 v16 h16 v-16 h14 v16 h14" stroke="#E3C9A2" stroke-width="10" fill="none"/>
      <rect x="280" y="640" width="200" height="120" fill="#EAD7B4"/><ellipse cx="380" cy="640" rx="78" ry="70" fill="#F1E2C4"/><rect x="520" y="470" width="26" height="290" fill="#F1E2C4"/><path d="M516 470 L533 420 L550 470Z" fill="#F1E2C4"/>
      <path d="M620 840 h220 l-30 34 h-160Z" fill="#3B2A20"/><path d="M700 836 V720 L790 836Z" fill="#F4E6CC"/>`,
    wadi: `<defs><linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC3DE"/><stop offset="1" stop-color="#F2E6CF"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#tw)"/>
      <path d="M0 0 H440 Q540 300 480 560 Q450 760 580 1000 H0Z" fill="#B3835A"/><path d="M0 0 H260 Q330 320 300 600 Q280 800 380 1000 H0Z" fill="#94653F"/>
      <path d="M1600 0 H1140 Q1050 330 1110 600 Q1150 780 1030 1000 H1600Z" fill="#A87650"/><path d="M1600 0 H1330 Q1270 360 1320 640 Q1350 820 1260 1000 H1600Z" fill="#8A5C38"/>
      <path d="M470 790 Q800 700 1140 790 L1100 1000 H520Z" fill="#26A9A6"/><path d="M560 840 Q800 790 1060 840 M600 900 Q800 870 1020 900" stroke="#8FE0D8" stroke-width="6" fill="none" opacity=".7"/>
      <path d="M560 790 C556 700 560 640 572 590" stroke="#5B4330" stroke-width="12" fill="none"/><path d="M572 590 q-70 -10 -110 30 M572 590 q60 -30 110 0 M572 590 q-20 -60 -70 -70 M572 590 q30 -60 80 -60" stroke="#4E7A3A" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M1080 800 C1084 720 1078 660 1066 610" stroke="#5B4330" stroke-width="12" fill="none"/><path d="M1066 610 q-70 -10 -110 30 M1066 610 q60 -30 110 0 M1066 610 q-20 -60 -70 -70 M1066 610 q30 -60 80 -60" stroke="#4E7A3A" stroke-width="16" fill="none" stroke-linecap="round"/>`,
    desert: `<defs><linearGradient id="td" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DDAE"/><stop offset="1" stop-color="#EAA463"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#td)"/><circle cx="1120" cy="360" r="96" fill="#FFF2D6"/>
      <path d="M0 560 Q300 470 640 560 T1300 520 T1600 560 V1000 H0Z" fill="#DB8A43"/>
      <path d="M0 700 Q420 560 900 690 T1600 640 V1000 H0Z" fill="#C6702F"/>
      <path d="M0 860 Q500 720 1000 840 T1600 800 V1000 H0Z" fill="#A95820"/>
      <path d="M0 700 Q420 560 900 690" stroke="#F0B477" stroke-width="5" fill="none" opacity=".7"/>
      <g transform="translate(640 618)"><rect x="0" y="10" width="90" height="26" rx="6" fill="#2A211B"/><rect x="14" y="-6" width="56" height="20" rx="5" fill="#2A211B"/><circle cx="20" cy="38" r="9" fill="#1A1410"/><circle cx="72" cy="38" r="9" fill="#1A1410"/></g>`,
    mountain: `<defs><linearGradient id="tm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8C1D6"/><stop offset="1" stop-color="#ECE6DA"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#tm)"/>
      <path d="M0 520 L200 380 L360 470 L560 300 L760 450 L980 280 L1180 430 L1400 330 L1600 450 V1000 H0Z" fill="#8597A8"/>
      <path d="M0 640 L240 480 L420 600 L640 440 L820 580 L1040 420 L1260 590 L1460 470 L1600 560 V1000 H0Z" fill="#69798B"/>
      <path d="M0 760 L300 600 L560 720 L700 640 L760 1000 H0Z" fill="#4D5C6C"/><path d="M1600 740 L1300 620 L1060 720 L900 660 L840 1000 H1600Z" fill="#46525F"/>
      <path d="M700 640 L800 1000 L840 1000 L900 660Z" fill="#2E3742"/>
      <path d="M240 260 q60 -40 120 0 q40 -30 90 0 M1140 220 q50 -30 100 0 q40 -24 80 0" stroke="#fff" stroke-width="18" stroke-linecap="round" fill="none" opacity=".75"/>`,
    green: `<defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BBD5E2"/><stop offset="1" stop-color="#EEF0E4"/></linearGradient></defs>
      <rect width="1600" height="1000" fill="url(#tg)"/>
      <path d="M0 520 L260 360 L480 460 L720 320 L960 450 L1200 330 L1420 440 L1600 380 V1000 H0Z" fill="#8C9884"/>
      <path d="M0 640 L300 500 L560 600 L820 480 L1100 600 L1360 500 L1600 590 V1000 H0Z" fill="#6E7D64"/>
      <path d="M0 700 Q400 620 800 690 T1600 670 V1000 H0Z" fill="#7FA35A"/><path d="M0 780 Q420 700 820 770 T1600 750 V1000 H0Z" fill="#6A9049"/>
      <path d="M0 860 Q440 790 860 850 T1600 840 V1000 H0Z" fill="#577A39"/><path d="M0 940 Q460 880 900 930 T1600 920 V1000 H0Z" fill="#46672D"/>
      <path d="M0 700 Q400 620 800 690 T1600 670 M0 780 Q420 700 820 770 T1600 750 M0 860 Q440 790 860 850 T1600 840" stroke="#C9DDA6" stroke-width="4" fill="none" opacity=".7"/>
      <g fill="#E2D2B2"><rect x="1040" y="610" width="60" height="44"/><rect x="1110" y="596" width="48" height="58"/><rect x="1168" y="620" width="54" height="36"/><rect x="980" y="628" width="44" height="30"/></g>`
  };
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${S[scene] || S.desert}</svg>`;
}

function renderTrips(){
  $('#tripsGrid').innerHTML = TOURS.map((tr, i) => `
    <article class="trip">
      <div class="trip-img">${tourImg(tr)}</div>
      <div class="trip-body">
        <h3>${esc(t('tour_' + tr.id))}</h3>
        <p class="trip-price"><b>${esc(t('price_pp', fmt(tr.price)))}</b></p>
        <button class="btn btn-primary" type="button" data-trip="${i}">${esc(t('reserve_trip'))}</button>
      </div>
    </article>`).join('');
  const v = $('#tTour').value;
  $('#tTour').innerHTML = TOURS.map((tr, i) => `<option value="${i}">${esc(t('tour_' + tr.id))} · ${esc(t('price_pp', fmt(tr.price)))}</option>`).join('');
  if (v) $('#tTour').value = v;
  updateTrip();
}
const tourImg = tr => tr.image
  ? `<img src="${esc(tr.image)}" alt="${esc(t('tour_' + tr.id))}" loading="lazy" decoding="async" width="1600" height="1000">`
  : tourArt(tr.scene);

let people = 1;
const curTour = () => TOURS[+$('#tTour').value] || TOURS[0];
function updateTrip(){
  const tr = curTour();
  $('#tPeople').textContent = people;
  $('#tSumPeople').textContent = people;
  $('#tMinus').disabled = people <= 1;
  $('#tSumTotal').textContent = fmt(tr.price * people) + ' OMR';   // live total = price x people
  const d = $('#tDate').value, past = !!d && d < todayStr();
  $('#tDate').classList.toggle('bad', past);
  $('#tDateErr').textContent = past ? t('err_past') : '';
}
$('#tMinus').addEventListener('click', () => { people = Math.max(1, people - 1); updateTrip(); });
$('#tPlus').addEventListener('click', () => { people = Math.min(99, people + 1); updateTrip(); });
tform.addEventListener('input', updateTrip);
tform.addEventListener('change', updateTrip);

function renderTripReview(){
  const tr = curTour();
  $('#treview').innerHTML = `
    <div class="rv-car"><div class="rv-thumb">${tourImg(tr)}</div>
      <div><h3>${esc(t('tour_' + tr.id))}</h3><p>${esc(t('price_pp', fmt(tr.price)))}</p></div></div>
    <div class="rv-block">
      ${row(t('mt_date'), $('#tDate').value)}
      ${row(t('mt_people'), people)}
      ${row(t('mt_pickup'), $('#tPickup').value.trim())}
      ${row(t('m_name'), $('#tName').value.trim())}
    </div>
    <div class="rv-block">
      ${row(`${fmt(tr.price)} OMR × ${people}`, fmt(tr.price * people) + ' OMR')}
      ${row(t('t_total'), fmt(tr.price * people) + ' OMR', 'rv-total')}
    </div>`;
}
const tripSteps = stepper(tsheet, i => {
  const err = $('#tErr'); err.textContent = '';
  if (i === 0) {
    const d = $('#tDate').value;
    if (!d) { $('#tDate').classList.add('bad'); err.textContent = t('err_trip_required'); $('#tDate').focus(); return false; }
    if (d < todayStr()) { err.textContent = t('err_past'); $('#tDate').focus(); return false; }
  }
  if (i === 1 && !req(['#tName', '#tPhone', '#tPickup'])) { err.textContent = t('err_trip_required'); return false; }
  return true;
}, i => { if (i === 2) renderTripReview(); });

function openTrip(i){
  if (TOURS[i]) $('#tTour').value = i;
  const d = $('#tDate');
  d.min = todayStr();
  if (!d.value) { const n = new Date(); n.setDate(n.getDate() + 1); d.value = localDate(n); }
  $('#tErr').textContent = '';
  resetSent(tsheet);
  updateTrip();
  tripSteps.go(0);
  openLayer(tsheet, '#tTour');
  requestAnimationFrame(tripSteps.fit);
}
const closeTrip = () => closeLayer(tsheet);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-trip]');
  if (b) openTrip(+b.dataset.trip);
});
$('#tsheetClose').addEventListener('click', closeTrip);

tform.addEventListener('submit', e => {
  e.preventDefault();
  const tr = curTour();
  const notes = $('#tNotes').value.trim();
  const msg = [
    `🏜 *${t('mt_title')}*`, '',
    `*${t('m_name')}:* ${$('#tName').value.trim()}`,
    `*${t('m_phone')}:* ${$('#tPhone').value.trim()}`,
    `*${t('mt_trip')}:* ${t('tour_' + tr.id)}`,
    `*${t('mt_date')}:* ${$('#tDate').value}`,
    `*${t('mt_people')}:* ${people}`,
    `*${t('mt_pickup')}:* ${$('#tPickup').value.trim()}`,
    `*${t('mt_total')}:* ${fmt(tr.price * people)} OMR`,
    `*${t('m_notes')}:* ${notes || t('m_none')}`, '',
    t('m_confirm')
  ].join('\n');
  sendReservation(tsheet, msg);
});

/* ----- Shared: backdrop, Escape, focus trap ----- */
bg.addEventListener('click', () => { const el = openLayerEl(); if (el) closeLayer(el); });
document.addEventListener('keydown', e => {
  const open = openLayerEl();
  if (e.key === 'Escape') {
    if (cc.classList.contains('open')) { closeConcierge(); $('#ccBtn').focus(); }
    else if (open) closeLayer(open);
    else if (!allDlg.hidden) closeAll();
    else if (!menu.hidden) toggleMenu(false);
  }
  if (e.key === 'Tab' && open) { // keep focus inside the open sheet
    const f = $$('button,input,select,textarea,a[href]', open).filter(x => !x.disabled && x.offsetParent && !x.closest('[inert],[hidden]'));
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

/* ----- Concierge (floating contact button) ----- */
const cc = $('#cc');
function closeConcierge(){ cc.classList.remove('open'); $('#ccBtn').setAttribute('aria-expanded', 'false'); }
$('#ccBtn').addEventListener('click', () => {
  const open = !cc.classList.contains('open');
  cc.classList.toggle('open', open);
  $('#ccBtn').setAttribute('aria-expanded', open);
  if (open) $('#ccMenu a')?.focus({ preventScroll: true });
});
document.addEventListener('click', e => { if (!e.target.closest('#cc')) closeConcierge(); });
function renderConcierge(){
  $('#ccChat').href = waUrl(t('float_msg'));
  $('#ccCall').href = 'tel:' + String(CONFIG.phone).replace(/[^\d+]/g, '');
  $('#ccMail').href = 'mailto:' + CONFIG.email;
}

/* ---------- Start ---------- */
// Always open at the top (header + hero): the browser should not restore an old scroll position
// or jump to a section from the link.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
scrollTo(0, 0);
addEventListener('pageshow', e => { if (e.persisted) scrollTo(0, 0); });
setBrand();
applyLang();
onFrame();
}
