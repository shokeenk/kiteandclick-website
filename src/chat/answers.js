// The chatbot's built-in answers. Quick replies use them, and so does anything
// typed when the AI can't be reached. Keep them in step with
// server/knowledge.md: no prices, no people's names, no promises.
// Each one is in English, Hinglish and Hindi.
const answers = {
  hello: {
    en: 'Hi! We build websites, WhatsApp bots and business software, and help you get found on Google. What would you like to improve in your business?',
    hinglish:
      'Namaste! Hum websites, WhatsApp bots aur business software banate hain, aur Google par aapka business dikhane mein madad karte hain. Aap apne business mein kya improve karna chahte hain?',
    hi: 'नमस्ते! हम वेबसाइट, WhatsApp बॉट और बिज़नेस सॉफ़्टवेयर बनाते हैं, और Google पर आपका बिज़नेस दिखाने में मदद करते हैं। आप अपने बिज़नेस में क्या सुधारना चाहते हैं?',
  },
  what: {
    en: 'We do five things: websites, AI and WhatsApp automation, SEO, business management systems, and ads. In short, we help customers find you, answer them quickly and keep your daily work in order. Which one do you need most right now?',
    hinglish:
      'Hum paanch kaam karte hain: websites, AI aur WhatsApp automation, SEO, business management systems aur ads. Matlab customers aapko dhoondh paayein, unhe jaldi jawab mile aur roz ka kaam sambhla rahe. Abhi aapko sabse zyada kis cheez ki zaroorat hai?',
    hi: 'हम पाँच काम करते हैं: वेबसाइट, AI और WhatsApp ऑटोमेशन, SEO, बिज़नेस मैनेजमेंट सिस्टम और विज्ञापन। यानी ग्राहक आपको ढूँढ पाएँ, उन्हें जल्दी जवाब मिले और रोज़ का काम संभला रहे। अभी आपको सबसे ज़्यादा किसकी ज़रूरत है?',
  },
  price: {
    en: 'It depends on what you need, so our prices are in the catalogue and not on the website. Share a few details and we will get it to you, along with a free demo.',
    hinglish:
      'Price aapki zaroorat par depend karta hai, isliye rates website par nahi, hamare catalogue mein hain. Thodi si details share kijiye, hum aapko catalogue aur free demo denge.',
    hi: 'कीमत आपकी ज़रूरत पर निर्भर करती है, इसलिए रेट वेबसाइट पर नहीं, हमारे कैटलॉग में हैं। थोड़ी जानकारी दीजिए, हम आपको कैटलॉग और फ़्री डेमो देंगे।',
  },
  website: {
    en: 'We build business websites, online stores and sites that take UPI and card payments. They are made for phones first, with a WhatsApp button. We make a free working demo of your homepage before you pay, and a typical website takes about a week.',
    hinglish:
      'Hum business websites, online stores aur UPI/card payment wali sites banate hain, jo phone par achhi chalti hain aur WhatsApp button ke saath aati hain. Pehle aapke homepage ka free demo banate hain, payment baad mein. Ek normal website mein lagbhag ek hafta lagta hai.',
    hi: 'हम बिज़नेस वेबसाइट, ऑनलाइन स्टोर और UPI/कार्ड पेमेंट वाली साइट बनाते हैं, जो फ़ोन पर अच्छी चलती हैं और WhatsApp बटन के साथ आती हैं। पहले आपके होमपेज का फ़्री डेमो बनाते हैं, पेमेंट बाद में। आम तौर पर एक वेबसाइट में लगभग एक हफ़्ता लगता है।',
  },
  automation: {
    en: 'We can set up WhatsApp to answer common questions, take orders and bookings, and follow up by itself. We also add chatbots like this one to websites. You can step into any chat and reply yourself.',
    hinglish:
      'Hum WhatsApp ko aise set karte hain ki woh common sawaalon ke jawab de, orders aur bookings le, aur khud follow-up kare. Website par aisa chatbot bhi lagate hain. Aap kisi bhi chat mein khud bhi reply kar sakte hain.',
    hi: 'हम WhatsApp को ऐसे सेट करते हैं कि वह आम सवालों के जवाब दे, ऑर्डर और बुकिंग ले, और खुद फ़ॉलो-अप करे। वेबसाइट पर ऐसा चैटबॉट भी लगाते हैं। आप किसी भी चैट में खुद जवाब दे सकते हैं।',
  },
  seo: {
    en: 'This is where our SEO work helps. We improve your website and your Google Business Profile, so people nearby can find you on Search and Maps. It builds over weeks and months, and we show you the progress every month. We can start with a free check.',
    hinglish:
      'Isme hamari SEO service kaam aati hai. Hum aapki website aur Google Business Profile ko behtar karte hain, taaki aas-paas ke log aapko Google Search aur Maps par dhoondh sakein. Isme kuch hafte ya mahine lagte hain, aur hum har mahine progress dikhate hain. Shuruaat free check se kar sakte hain.',
    hi: 'इसमें हमारी SEO सर्विस काम आती है। हम आपकी वेबसाइट और Google Business Profile को बेहतर करते हैं, ताकि आस-पास के लोग आपको Google Search और Maps पर ढूँढ सकें। इसमें कुछ हफ़्ते या महीने लगते हैं, और हम हर महीने प्रोग्रेस दिखाते हैं। शुरुआत फ़्री चेक से कर सकते हैं।',
  },
  management: {
    en: 'This is where our management systems help. It is software made for your business that keeps fees, billing, stock, bookings and staff in one dashboard, on your phone and laptop. It can also send reminders on WhatsApp.',
    hinglish:
      'Isme hamara management system kaam aata hai. Yeh aapke business ke liye bana software hota hai, jisme fees, billing, stock, bookings aur staff sab ek dashboard mein rehta hai, phone aur laptop dono par. Yeh WhatsApp par reminder bhi bhej sakta hai.',
    hi: 'इसमें हमारा मैनेजमेंट सिस्टम काम आता है। यह आपके बिज़नेस के लिए बना सॉफ़्टवेयर होता है, जिसमें फ़ीस, बिलिंग, स्टॉक, बुकिंग और स्टाफ़ सब एक डैशबोर्ड में रहता है, फ़ोन और लैपटॉप दोनों पर। यह WhatsApp पर रिमाइंडर भी भेज सकता है।',
  },
  ads: {
    en: 'We run Google and Meta ads that bring enquiries, and we can set up your Instagram profile too. Ads work well for an offer, admissions or a new branch. What do you want to promote?',
    hinglish:
      'Hum Google aur Meta (Facebook, Instagram) ads chalate hain jo enquiries laate hain, aur Instagram profile bhi set karte hain. Offer, admission ya nayi branch ke liye ads achhe rehte hain. Aap kya promote karna chahte hain?',
    hi: 'हम Google और Meta (Facebook, Instagram) विज्ञापन चलाते हैं जो पूछताछ लाते हैं, और Instagram प्रोफ़ाइल भी सेट करते हैं। ऑफ़र, एडमिशन या नई ब्रांच के लिए विज्ञापन अच्छे रहते हैं। आप क्या प्रमोट करना चाहते हैं?',
  },
  reminders: {
    en: 'Yes. A management system can send a fee reminder on WhatsApp before the due date, and again if it is still pending. You can see who has paid and who has not.',
    hinglish:
      'Haan. Management system due date se pehle WhatsApp par fee reminder bhej sakta hai, aur fees pending ho to dobara bhi. Kisne fees di aur kisne nahi, sab aapko dikhta hai.',
    hi: 'हाँ। मैनेजमेंट सिस्टम ड्यू डेट से पहले WhatsApp पर फ़ीस रिमाइंडर भेज सकता है, और फ़ीस बाकी हो तो दोबारा भी। किसने फ़ीस दी और किसने नहीं, सब आपको दिखता है।',
  },
  systemOnPhone: {
    en: 'Yes. It opens in the browser on your phone or laptop, and your records are the same on both.',
    hinglish:
      'Haan. System phone aur laptop dono ke browser mein khulta hai, aur dono par same record dikhta hai.',
    hi: 'हाँ। सिस्टम फ़ोन और लैपटॉप दोनों के ब्राउज़र में खुलता है, और दोनों पर एक ही रिकॉर्ड दिखता है।',
  },
  seoWithoutWebsite: {
    en: 'Not to start. A Google Business Profile can bring calls and visits by itself. A website gives Google more to show, so it helps to have both.',
    hinglish:
      'Shuru karne ke liye website zaroori nahi hai. Google Business Profile se bhi calls aur customers aa sakte hain. Website ho to Google ke paas dikhane ko zyada hota hai, isliye dono hona achha hai.',
    hi: 'शुरू करने के लिए वेबसाइट ज़रूरी नहीं है। Google Business Profile से भी कॉल और ग्राहक आ सकते हैं। वेबसाइट हो तो Google के पास दिखाने को ज़्यादा होता है, इसलिए दोनों होना अच्छा है।',
  },
  hosting: {
    en: 'Yes. We can take care of hosting, updates, backups and small changes every month. You can also change photos and offers yourself from a simple admin panel.',
    hinglish:
      'Haan. Hosting, updates, backup aur chhote-mote changes hum har mahine sambhal sakte hain. Photos aur offers aap khud bhi admin panel se badal sakte hain.',
    hi: 'हाँ। होस्टिंग, अपडेट, बैकअप और छोटे बदलाव हम हर महीने संभाल सकते हैं। फ़ोटो और ऑफ़र आप खुद भी एडमिन पैनल से बदल सकते हैं।',
  },
  time: {
    en: 'A typical website takes about a week, depending on pages and features, and you see a free demo first. For a custom system, we tell you the time after a short call. SEO builds over weeks and months.',
    hinglish:
      'Ek normal website mein lagbhag ek hafta lagta hai, pages aur features ke hisaab se, aur free demo pehle milta hai. Custom system ka time ek chhoti call ke baad batate hain. SEO mein kuch hafte ya mahine lagte hain.',
    hi: 'एक आम वेबसाइट में लगभग एक हफ़्ता लगता है, पेज और फ़ीचर के हिसाब से, और फ़्री डेमो पहले मिलता है। कस्टम सिस्टम का समय एक छोटी कॉल के बाद बताते हैं। SEO में कुछ हफ़्ते या महीने लगते हैं।',
  },
  demo: {
    en: 'The demo is free. We build it for your business, you check it on your own phone, and you only pay if you want to go ahead.',
    hinglish:
      'Demo bilkul free hai. Hum aapke business ke liye banate hain, aap apne phone par dekhte hain, aur pasand aaye tabhi payment ki baat hoti hai.',
    hi: 'डेमो बिल्कुल फ़्री है। हम आपके बिज़नेस के लिए बनाते हैं, आप अपने फ़ोन पर देखते हैं, और पसंद आए तभी पेमेंट की बात होती है।',
  },
  work: {
    en: 'One example is mbasafar.com, a course platform we built with online payments and a dashboard for every student. You can see more under Work on our homepage.',
    hinglish:
      'Ek example hai mbasafar.com. Yeh course platform humne banaya hai, online payment aur har student ke dashboard ke saath. Aur kaam aap homepage ke Work section mein dekh sakte hain.',
    hi: 'एक उदाहरण है mbasafar.com। यह कोर्स प्लेटफ़ॉर्म हमने बनाया है, ऑनलाइन पेमेंट और हर स्टूडेंट के डैशबोर्ड के साथ। और काम आप होमपेज के Work सेक्शन में देख सकते हैं।',
  },
  contact: {
    en: 'You can message our team on WhatsApp at +91 70114 67765. We are there Monday to Saturday, 10 am to 7 pm.',
    hinglish:
      'Aap hamari team ko WhatsApp par +91 70114 67765 par message kar sakte hain. Hum Monday se Saturday, subah 10 se shaam 7 baje tak available hain.',
    hi: 'आप हमारी टीम को WhatsApp पर +91 70114 67765 पर मैसेज कर सकते हैं। हम सोमवार से शनिवार, सुबह 10 से शाम 7 बजे तक उपलब्ध हैं।',
  },
  location: {
    en: 'We are in Delhi, and we work with businesses across India and abroad over WhatsApp and video calls.',
    hinglish:
      'Hum Delhi mein hain, aur WhatsApp aur video call par poore India aur bahar ke businesses ke saath kaam karte hain.',
    hi: 'हम दिल्ली में हैं, और WhatsApp और वीडियो कॉल पर पूरे भारत और बाहर के बिज़नेस के साथ काम करते हैं।',
  },
  bot: {
    en: "I'm an AI assistant for Kite & Click. I can tell you what we do, or you can talk to our team on WhatsApp.",
    hinglish:
      'Main Kite & Click ka AI assistant hoon. Main hamari services ke baare mein bata sakta hoon, ya aap WhatsApp par hamari team se baat kar sakte hain.',
    hi: 'मैं Kite & Click का AI असिस्टेंट हूँ। मैं हमारी सेवाओं के बारे में बता सकता हूँ, या आप WhatsApp पर हमारी टीम से बात कर सकते हैं।',
  },
  thanks: {
    en: "You're welcome! If you'd like to see it for your own business, we can make a free demo.",
    hinglish:
      'Shukriya! Agar aap apne business ke liye dekhna chahein, to hum free demo bana sakte hain.',
    hi: 'शुक्रिया! अगर आप अपने बिज़नेस के लिए देखना चाहें, तो हम फ़्री डेमो बना सकते हैं।',
  },
  yes: {
    en: "Great, let's get your free demo started.",
    hinglish: 'Badhiya, aapka free demo shuru karte hain.',
    hi: 'बढ़िया, आपका फ़्री डेमो शुरू करते हैं।',
  },
  unknown: {
    en: "Sorry, I can't help with that one. I can help with websites, WhatsApp automation, SEO, management systems and ads for your business. What would you like to know?",
    hinglish:
      'Maaf kijiye, isme main madad nahi kar sakta. Main websites, WhatsApp automation, SEO, management systems aur ads ke baare mein bata sakta hoon. Aap kya jaanna chahenge?',
    hi: 'माफ़ कीजिए, इसमें मैं मदद नहीं कर सकता। मैं वेबसाइट, WhatsApp ऑटोमेशन, SEO, मैनेजमेंट सिस्टम और विज्ञापन के बारे में बता सकता हूँ। आप क्या जानना चाहेंगे?',
  },

  // What the chatbot says above each step of the details form.
  askNeed: {
    en: 'What do you need help with?',
    hinglish: 'Aapko kis cheez mein help chahiye?',
    hi: 'आपको किस चीज़ में मदद चाहिए?',
  },
  askLink: {
    en: 'Share your website or Google listing link, and we will check it. No link? Just skip this.',
    hinglish:
      'Apni website ya Google listing ka link bhejiye, hum check karenge. Link nahi hai to skip kar dijiye.',
    hi: 'अपनी वेबसाइट या Google लिस्टिंग का लिंक भेजिए, हम चेक करेंगे। लिंक नहीं है तो छोड़ दीजिए।',
  },
  askManages: {
    en: 'What do you manage today, and how: in a register, in Excel or nothing yet? You can skip this.',
    hinglish:
      'Aaj aap kya manage karte hain, aur kaise: register, Excel ya kuch nahi? Chahein to skip kar sakte hain.',
    hi: 'आज आप क्या मैनेज करते हैं, और कैसे: रजिस्टर, Excel या कुछ नहीं? चाहें तो छोड़ सकते हैं।',
  },
  askContact: {
    en: 'What is your name and WhatsApp number? We will reply to you there.',
    hinglish: 'Aapka naam aur WhatsApp number? Hum wahin reply karenge.',
    hi: 'आपका नाम और WhatsApp नंबर? हम वहीं जवाब देंगे।',
  },
  askBusiness: {
    en: 'Last one. What is your business, and which city are you in?',
    hinglish: 'Bas aakhri sawaal. Aapka business kya hai, aur kis city mein?',
    hi: 'बस आख़िरी सवाल। आपका बिज़नेस क्या है, और किस शहर में?',
  },
  done: {
    en: 'Thank you! Tap "Continue on WhatsApp" and press send. We will reply with the catalogue and start on your free demo.',
    hinglish:
      'Shukriya! "Continue on WhatsApp" par tap karke send dabaiye. Hum catalogue bhejenge aur aapka free demo shuru karenge.',
    hi: 'शुक्रिया! "Continue on WhatsApp" पर टैप करके send दबाइए। हम कैटलॉग भेजेंगे और आपका फ़्री डेमो शुरू करेंगे।',
  },
  doneWithCatalogue: {
    en: 'Thank you! You can download the catalogue here. For your free demo, tap "Continue on WhatsApp" and press send.',
    hinglish:
      'Shukriya! Catalogue yahan se download kijiye. Free demo ke liye "Continue on WhatsApp" par tap karke send dabaiye.',
    hi: 'शुक्रिया! कैटलॉग यहाँ से डाउनलोड कीजिए। फ़्री डेमो के लिए "Continue on WhatsApp" पर टैप करके send दबाइए।',
  },
  received: {
    en: 'Our team has your details too, so we can message you first if you prefer.',
    hinglish:
      'Aapki details hamari team ko mil gayi hain. Aap chahein to hum pehle message karenge.',
    hi: 'आपकी जानकारी हमारी टीम को मिल गई है। आप चाहें तो हम पहले मैसेज करेंगे।',
  },
  noProblem: {
    en: 'No problem. Ask me anything about our services, or message us on WhatsApp whenever you like.',
    hinglish:
      'Koi baat nahi. Hamari services ke baare mein kuch bhi poochhiye, ya jab chahein WhatsApp par message kijiye.',
    hi: 'कोई बात नहीं। हमारी सेवाओं के बारे में कुछ भी पूछिए, या जब चाहें WhatsApp पर मैसेज कीजिए।',
  },
}

export const answer = (id, language) => answers[id][language]

const HINGLISH =
  /\b(hai|hain|hoon|kya|kyu|kyun|kaise|kitn[aei]|kab|kahan|kaun|mera|mere|meri|mujhe|hum|humko|hamara|hamari|hamare|aap|aapka|aapki|aapke|tum|nahi|nahin|nhi|chahiye|karna|karte|karta|karo|karke|kar|banana|banao|banwana|batao|bataiye|mein|ka|ki|ke|ko|se|pe|par|aur|bhi|accha|achha|theek|haan|ji|namaste|bhai|dikhta|rakhte|milta|chahte|sakte|wala|wali)\b/gi

// "hi", "hinglish" or "en". Short replies such as "ok" keep the last language.
export function detectLanguage(text, previous = 'en') {
  if (/[\u0900-\u097F]/.test(text)) return 'hi'
  const words = text.match(/[a-z']+/gi) ?? []
  const hindiWords = text.match(HINGLISH) ?? []
  if (hindiWords.length >= 2 || (hindiWords.length === 1 && words.length <= 3)) return 'hinglish'
  return words.length >= 3 ? 'en' : previous
}

// The first rule that matches wins, so exact questions come before broad
// topics. `topic` is the service it is about. `form` opens the details form.
const rules = [
  { id: 'bot', test: /\b(are|r) (you|u) (a |an )?(real|human|robot|bot|ai|person)|\b(aap|tum) (bot|robot|insaan|human)/ },
  { id: 'reminders', topic: 'management', test: /reminder|yaad dila|रिमाइंडर|याद दिला/ },
  {
    id: 'systemOnPhone',
    topic: 'management',
    test: /(system|software|dashboard).*(phone|mobile)|(phone|mobile).*(system|software|dashboard)|सिस्टम.*(फोन|फ़ोन|मोबाइल)/,
  },
  {
    id: 'seoWithoutWebsite',
    topic: 'seo',
    test: /(need|without|bina|zaroori|zaruri|jaruri|must).*(web ?site).*(seo|google)|(seo|google).*(need|without|bina|zaroori|zaruri|jaruri|web ?site chahiye)|(web ?site ke bina).*(seo|google)/,
  },
  { id: 'hosting', topic: 'website', test: /\bhost|maintain|maintenance|back ?up|होस्टिंग/ },
  { id: 'time', test: /how (long|many days|soon|fast)|kitn[ae] (din|time|samay)|kab tak|time lag|timeline|कितने दिन|कितना (समय|टाइम)|कब तक/ },
  {
    id: 'price',
    form: true,
    test: /pric|\bcost|charge|\brates?\b|how much|quot(e|ation)|budget|catalog|brochure|packages?|kitn[aei]|\bpais[ae]|kharch|\bdaam|कीमत|क़ीमत|दाम|कितन|खर्च|रेट|प्राइस|कैटलॉग/,
  },
  { id: 'contact', test: /(talk|speak|chat|baat|connect).*(team|person|human|someone|somebody|kisi|aap|you)|\bcall me\b|(your|aapka|whats ?app|phone|contact) (number|no\b)|\bcontact\b|बात कर|नंबर/ },
  { id: 'ads', topic: 'ads', test: /\bads?\b|advert|marketing|facebook|insta|\bmeta\b|promot|vigyapan|विज्ञापन|प्रचार|इंस्टा/ },
  {
    id: 'seo',
    topic: 'seo',
    test: /\bseo\b|google|\brank|near me|\bmaps?\b|search|(can'?t|cannot|can not|not|don'?t|nahi|nahin|nhi).*(find|found|dikh|show)|(log|customer|people).*(nahi|nahin|nhi) mil|गूगल|सर्च|रैंक|नहीं दिख/,
  },
  {
    id: 'management',
    topic: 'management',
    test: /register|excel|hisaa?b|khata|\bstock|inventory|billing|invoice|attendance|\bfees?\b|\bcrm\b|\berp\b|software|management|dashboard|\bmanage|\bstaff|रजिस्टर|हिसाब|स्टॉक|फीस|फ़ीस|बिलिंग|सॉफ्टवेयर|सॉफ़्टवेयर|मैनेज/,
  },
  {
    id: 'automation',
    topic: 'automation',
    test: /automat|chat ?bot|\bbots?\b|whats ?app|\bai\b|auto.?repl|follow.?up|\bmessages?\b|\bmsgs?\b|\brepl(y|ies)\b|व्हाट्स|वॉट्स|ऑटोमे|चैटबॉट|मैसेज/,
  },
  { id: 'website', topic: 'website', test: /web ?site|web ?page|\bsite\b|online (store|shop)|e-?commerce|landing page|वेबसाइट|ऑनलाइन स्टोर/ },
  { id: 'demo', form: true, test: /\bdemo\b|\btrial\b|डेमो/ },
  { id: 'work', test: /portfolio|(your|previous|past|recent) (work|clients?|projects?)|\bexamples?\b|\bclients?\b|kaam dikha/ },
  { id: 'location', test: /where (are|is|r) (you|u|your)|your (location|address|office)|\boffice\b|(aap|tum|office).*kahan?|कहाँ|कहां/ },
  { id: 'contact', test: /timings?|working hours|\bopen\b|kab khul/ },
  {
    id: 'what',
    test: /what.*(do|offer|provide|help)|services?\b|kya (kya )?(kart|kaam|service|banat)|who are you|about (you|kite)|help me|grow|more (customers|sales|business|enquir)|badhan|क्या (क्या )?करते|सर्विस|सेवा/,
  },
  { id: 'hello', test: /^how are you|^(hi+|hello+|hey+|hlo|namaste|namaskar|good (morning|afternoon|evening)|नमस्ते|नमस्कार|हेलो|हैलो)\b|^(नमस्ते|नमस्कार|हेलो|हैलो)/ },
  { id: 'thanks', test: /thank|shukriya|dhanyavaa?d|धन्यवाद|शुक्रिया/ },
  { id: 'yes', form: true, test: /^(yes|yeah|yep|haa?n|ji|ok|okay|sure|theek|thik|हाँ|हां|जी|ठीक)/ },
]

const WANTS_IT =
  /\b(need|want|looking for|interested|require|make|build|create|chahiye|chahie|banwan[ai]|banan[ai]|banao|bana do|karwan[ai]|karao|lagwan[ai])\b|चाहिए|बनवान|बनाना|करवान/

// What a typed message is about: { id, topic, form }.
export function understand(text) {
  const message = text.toLowerCase().replace(/[’`]/g, "'")
  const rule = rules.find(({ test }) => test.test(message)) ?? { id: 'unknown' }
  const form = Boolean(rule.form || (rule.id === rule.topic && WANTS_IT.test(message)))
  return { id: rule.id, topic: rule.topic ?? null, form }
}
