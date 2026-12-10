/* ===== VERİ ===== */

// Kapı tanımı: etiket, etkiler, sonuç metni, opsiyonel etiket/gecikme/pişmanlık/kazanım
const D = (label, fx, result, o = {}) => Object.assign({ label, fx: fx || {}, result }, o);
// Doğum sorusu kapısı: sadece doğum özelliklerini değiştirir
const O = (label, birth, result) => D(label, { birth }, result);

const STAT_KEYS = ["health", "happiness", "confidence", "intelligence", "discipline", "courage", "empathy", "social", "stress"];
const STAT_LABELS = { health: "Sağlık", happiness: "Mutluluk", confidence: "Özgüven", intelligence: "Zekâ", discipline: "Disiplin", courage: "Cesaret", empathy: "Empati", social: "Sosyal beceri", stress: "Stres" };
const STAGES = [[0, 5, "Doğum"], [6, 12, "Çocukluk"], [13, 17, "Ergenlik"], [18, 25, "Gençlik"], [26, 40, "Yetişkinlik"], [41, 55, "Olgunluk"], [56, 79, "Yaşlılık"], [80, 999, "Son Kapı"]];
const ROLE_LABEL = { parent: "Ebeveyn", sibling: "Kardeş", friend: "Arkadaş", teacher: "Öğretmen", partner: "Sevgili", spouse: "Eş", child: "Çocuk" };
const STATUS_TR = { active: "yanında", left: "ayrıldı", dead: "vefat etti", retired: "emekli", }; 
const GOALS = {
  parent: ["Çocuğunun güvende olmasını istiyor", "Ailenin geçimini sağlamak istiyor", "Sana başarılı olmanı istiyor"],
  sibling: ["Kendi yolunu bulmak istiyor", "Ailede kabul görmek istiyor"],
  friend: ["Birlikte bir şey başarmak istiyor", "Sadık bir dost olmak istiyor", "Kendi hayatında yükselmek istiyor"],
  teacher: ["Öğrencilerinin potansiyelini açığa çıkarmak istiyor"],
  partner: ["İlişkinin ciddi bir yere gelmesini istiyor", "Özgür kalmak istiyor"],
  spouse: ["Ortak bir ev ve düzen kurmak istiyor"],
  child: ["Sevilmek ve anlaşılmak istiyor"]
};
const EDU = ["İlkokul", "Ortaokul", "Lise", "Üniversite", "Yüksek lisans / Doktora"];
const STYLES = ["soru", "hikaye", "kader"];
const INTRO = {
  soru: "Henüz doğmadın. Henüz hiçbir şey yaşamadın. Ama birazdan vereceğin kararlar, yaşayacağın bütün hayatı değiştirecek.\n\nBu dünyada nerede doğmak isterdin?",
  hikaye: "Bir kapı aralanıyor. İçeride henüz kimse yok, yalnızca ne olacağını bilmeyen bir sessizlik.\n\nBu sessizliğin ardında hangi ülke seni bekliyor?",
  kader: "Yaşamın ilk anı, hiçbir hatıranın olmadığı bir yerden başlıyor.\n\nHangi topraklarda ilk nefesini almak istersin?"
};

/* ----- Ülkeler: econ, edu, cost, stab = 1-10 (ayarlanabilir) ----- */
const COUNTRIES = [
  { name: "Japonya", econ: 8, edu: 8, cost: 8, stab: 9, cult: "asian" },
  { name: "Norveç", econ: 9, edu: 8, cost: 9, stab: 9, cult: "nordic" },
  { name: "Brezilya", econ: 5, edu: 5, cost: 5, stab: 4, cult: "latin" },
  { name: "Almanya", econ: 8, edu: 8, cost: 7, stab: 8, cult: "western" },
  { name: "Kanada", econ: 8, edu: 7, cost: 7, stab: 8, cult: "western" },
  { name: "Hindistan", econ: 5, edu: 6, cost: 3, stab: 5, cult: "asian" },
  { name: "Mısır", econ: 4, edu: 5, cost: 3, stab: 4, cult: "mena" },
  { name: "Nijerya", econ: 4, edu: 4, cost: 3, stab: 3, cult: "african" },
  { name: "Arjantin", econ: 5, edu: 6, cost: 5, stab: 3, cult: "latin" },
  { name: "Güney Kore", econ: 8, edu: 9, cost: 7, stab: 8, cult: "asian" },
  { name: "İsveç", econ: 8, edu: 8, cost: 8, stab: 9, cult: "nordic" },
  { name: "Meksika", econ: 5, edu: 5, cost: 4, stab: 4, cult: "latin" },
  { name: "Kenya", econ: 4, edu: 5, cost: 3, stab: 4, cult: "african" },
  { name: "Vietnam", econ: 5, edu: 6, cost: 3, stab: 6, cult: "asian" },
  { name: "Fransa", econ: 8, edu: 8, cost: 7, stab: 7, cult: "western" },
  { name: "İtalya", econ: 7, edu: 7, cost: 6, stab: 6, cult: "western" },
  { name: "İspanya", econ: 7, edu: 7, cost: 6, stab: 6, cult: "western" },
  { name: "Portekiz", econ: 6, edu: 7, cost: 6, stab: 7, cult: "western" },
  { name: "Polonya", econ: 6, edu: 7, cost: 4, stab: 6, cult: "western" },
  { name: "Yeni Zelanda", econ: 7, edu: 7, cost: 7, stab: 8, cult: "western" },
  { name: "Avustralya", econ: 8, edu: 7, cost: 8, stab: 8, cult: "western" },
  { name: "Endonezya", econ: 5, edu: 5, cost: 3, stab: 5, cult: "asian" },
  { name: "Peru", econ: 4, edu: 5, cost: 4, stab: 3, cult: "latin" },
  { name: "Şili", econ: 6, edu: 7, cost: 6, stab: 6, cult: "latin" },
  { name: "Finlandiya", econ: 8, edu: 9, cost: 8, stab: 9, cult: "nordic" },
  { name: "Güney Afrika", econ: 5, edu: 5, cost: 4, stab: 4, cult: "african" },
  { name: "Filipinler", econ: 4, edu: 5, cost: 3, stab: 4, cult: "asian" },
  { name: "Tayland", econ: 5, edu: 5, cost: 3, stab: 5, cult: "asian" },
  { name: "İran", econ: 4, edu: 6, cost: 3, stab: 3, cult: "mena" },
  { name: "Türkiye", econ: 6, edu: 6, cost: 4, stab: 4, cult: "tr" },
  { name: "Etiyopya", econ: 3, edu: 3, cost: 2, stab: 3, cult: "african" },
  { name: "Macaristan", econ: 6, edu: 7, cost: 4, stab: 5, cult: "western" },
  { name: "Romanya", econ: 5, edu: 6, cost: 4, stab: 5, cult: "western" },
  { name: "Kolombiya", econ: 5, edu: 5, cost: 4, stab: 4, cult: "latin" },
  { name: "Danimarka", econ: 9, edu: 8, cost: 9, stab: 9, cult: "nordic" }
];

/* ----- Ülkeye özel isimler: k = kadın, e = erkek, last = soyadı ----- */
const NAMES_BY_COUNTRY = {
  "Japonya": { k: ["Yuki", "Haruka", "Sakura", "Mio", "Aoi", "Hana"], e: ["Kenji", "Ren", "Haruto", "Daiki", "Sota", "Hiroshi"], last: ["Sato", "Tanaka", "Suzuki", "Watanabe", "Takahashi", "Kobayashi"] },
  "Norveç": { k: ["Ingrid", "Solveig", "Kari", "Astrid", "Maren", "Liv"], e: ["Erik", "Magnus", "Lars", "Henrik", "Eirik", "Olav"], last: ["Hansen", "Johansen", "Berg", "Nilsen", "Lie", "Haugen"] },
  "Brezilya": { k: ["Mariana", "Beatriz", "Larissa", "Juliana", "Camila", "Fernanda"], e: ["Lucas", "Gabriel", "Rafael", "Mateus", "Felipe", "Bruno"], last: ["Silva", "Souza", "Oliveira", "Santos", "Pereira", "Almeida"] },
  "Almanya": { k: ["Anna", "Lena", "Hannah", "Sophie", "Mia", "Lea"], e: ["Lukas", "Jonas", "Felix", "Paul", "Leon", "Tim"], last: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Becker"] },
  "Kanada": { k: ["Emma", "Olivia", "Chloe", "Madison", "Sarah", "Zoe"], e: ["Liam", "Ethan", "Noah", "Mason", "Logan", "Jacob"], last: ["Tremblay", "Roy", "Gagnon", "Smith", "Wilson", "MacDonald"] },
  "Hindistan": { k: ["Priya", "Ananya", "Kavya", "Meera", "Diya", "Ishita"], e: ["Arjun", "Rohan", "Aditya", "Vikram", "Rahul", "Karan"], last: ["Sharma", "Patel", "Singh", "Gupta", "Iyer", "Reddy"] },
  "Mısır": { k: ["Nour", "Salma", "Yasmin", "Hoda", "Mariam", "Dina"], e: ["Omar", "Youssef", "Karim", "Hassan", "Mostafa", "Ahmed"], last: ["Mahmoud", "Ibrahim", "Abdelaziz", "Fouad", "Saad", "Kamel"] },
  "Nijerya": { k: ["Chioma", "Ngozi", "Adaeze", "Amina", "Funke", "Ifeoma"], e: ["Chinedu", "Emeka", "Tunde", "Ibrahim", "Obinna", "Segun"], last: ["Okafor", "Adeyemi", "Eze", "Balogun", "Nwosu", "Okonkwo"] },
  "Arjantin": { k: ["Valentina", "Lucía", "Julieta", "Agustina", "Martina", "Sofía"], e: ["Santiago", "Mateo", "Tomás", "Joaquín", "Nicolás", "Facundo"], last: ["González", "Rodríguez", "Fernández", "López", "Martínez", "Díaz"] },
  "Güney Kore": { k: ["Ji-woo", "Seo-yeon", "Min-ji", "Ha-eun", "Su-bin", "Yuna"], e: ["Min-jun", "Seo-jun", "Ji-hoon", "Hyun-woo", "Dong-hyun", "Tae-yang"], last: ["Kim", "Lee", "Park", "Choi", "Jung", "Kang"] },
  "İsveç": { k: ["Elsa", "Freja", "Maja", "Ebba", "Alice", "Wilma"], e: ["Oscar", "Hugo", "Lukas", "William", "Axel", "Viktor"], last: ["Andersson", "Johansson", "Karlsson", "Nilsson", "Lindberg", "Eriksson"] },
  "Meksika": { k: ["Valeria", "Regina", "Ximena", "Daniela", "Renata", "Fernanda"], e: ["Santiago", "Emiliano", "Leonardo", "Diego", "Andrés", "Sebastián"], last: ["Hernández", "García", "Ramírez", "Morales", "Reyes", "Cruz"] },
  "Kenya": { k: ["Wanjiru", "Njeri", "Akinyi", "Achieng", "Wambui", "Nyambura"], e: ["Kamau", "Otieno", "Kipchoge", "Mutua", "Omondi", "Kiptoo"], last: ["Mwangi", "Kiplagat", "Odhiambo", "Wekesa", "Cheruiyot", "Njoroge"] },
  "Vietnam": { k: ["Linh", "Mai", "Thu", "Hương", "Lan", "Ngọc"], e: ["Minh", "Tuấn", "Hùng", "Đức", "Anh", "Nam"], last: ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Vũ"] },
  "Fransa": { k: ["Camille", "Léa", "Chloé", "Manon", "Inès", "Jade"], e: ["Louis", "Gabriel", "Arthur", "Hugo", "Raphaël", "Léo"], last: ["Martin", "Bernard", "Dubois", "Moreau", "Laurent", "Lefèvre"] },
  "İtalya": { k: ["Giulia", "Sofia", "Aurora", "Chiara", "Martina", "Alice"], e: ["Francesco", "Alessandro", "Leonardo", "Lorenzo", "Matteo", "Andrea"], last: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano"] },
  "İspanya": { k: ["Lucía", "Carmen", "Paula", "Irene", "Marta", "Elena"], e: ["Hugo", "Pablo", "Álvaro", "Daniel", "Adrián", "Javier"], last: ["García", "Fernández", "Martínez", "Sánchez", "López", "Gómez"] },
  "Portekiz": { k: ["Beatriz", "Inês", "Leonor", "Mariana", "Carolina", "Matilde"], e: ["João", "Tomás", "Duarte", "Miguel", "Rodrigo", "Gonçalo"], last: ["Silva", "Santos", "Ferreira", "Pereira", "Costa", "Rodrigues"] },
  "Polonya": { k: ["Zofia", "Maja", "Julia", "Hanna", "Oliwia", "Amelia"], e: ["Jan", "Antoni", "Franciszek", "Jakub", "Mikołaj", "Piotr"], last: ["Nowak", "Kowalski", "Wiśniewski", "Wójcik", "Kamiński", "Lewandowski"] },
  "Yeni Zelanda": { k: ["Charlotte", "Ruby", "Mia", "Olivia", "Aria", "Ivy"], e: ["Oliver", "Jack", "Hunter", "Cooper", "Logan", "Lucas"], last: ["Smith", "Williams", "Wilson", "Taylor", "Brown", "Walker"] },
  "Avustralya": { k: ["Charlotte", "Chloe", "Sienna", "Grace", "Ruby", "Mia"], e: ["Oliver", "Noah", "Jack", "William", "Ethan", "Lachlan"], last: ["Smith", "Jones", "Williams", "Brown", "Taylor", "Wilson"] },
  "Endonezya": { k: ["Siti", "Dewi", "Ayu", "Putri", "Sari", "Rina"], e: ["Budi", "Agus", "Rizky", "Andi", "Fajar", "Wayan"], last: ["Pratama", "Wijaya", "Saputra", "Hidayat", "Kusuma", "Santoso"] },
  "Peru": { k: ["Lucía", "Valeria", "Camila", "Rosa", "Ana", "Sofía"], e: ["Mateo", "Diego", "Sebastián", "Luis", "José", "Carlos"], last: ["Quispe", "Huamán", "Flores", "Rojas", "Vargas", "Mamani"] },
  "Şili": { k: ["Antonia", "Javiera", "Constanza", "Florencia", "Catalina", "Isidora"], e: ["Benjamín", "Matías", "Vicente", "Joaquín", "Agustín", "Martín"], last: ["Muñoz", "Soto", "Contreras", "Araya", "Espinoza", "Silva"] },
  "Finlandiya": { k: ["Aino", "Elina", "Sofia", "Venla", "Iida", "Minttu"], e: ["Eino", "Onni", "Aleksi", "Matias", "Leo", "Joonas"], last: ["Virtanen", "Korhonen", "Mäkinen", "Nieminen", "Lehtonen", "Laine"] },
  "Güney Afrika": { k: ["Thandiwe", "Naledi", "Lerato", "Zanele", "Anele", "Kagiso"], e: ["Sipho", "Themba", "Thabo", "Lwazi", "Mandla", "Sizwe"], last: ["Dlamini", "Nkosi", "Mokoena", "Naidoo", "Botha", "Mahlangu"] },
  "Filipinler": { k: ["Maria", "Angel", "Kristine", "Jasmine", "Bea", "Patricia"], e: ["Juan", "Miguel", "Jose", "Carlo", "Paolo", "Luis"], last: ["Santos", "Reyes", "Cruz", "Bautista", "Dela Cruz", "Garcia"] },
  "Tayland": { k: ["Nok", "Ploy", "Fah", "Mali", "Pim", "Noon"], e: ["Somchai", "Arthit", "Nattapong", "Kritsada", "Tanawat", "Phum"], last: ["Srisuk", "Chaiyasit", "Phongsakdi", "Thongchai", "Wongsa", "Boonmee"] },
  "İran": { k: ["Leyla", "Parisa", "Sara", "Nazanin", "Mahsa", "Yasmin"], e: ["Reza", "Ali", "Amir", "Arash", "Mohammad", "Sina"], last: ["Karimi", "Rahimi", "Mohammadi", "Hosseini", "Ahmadi", "Moradi"] },
  "Türkiye": { k: ["Elif", "Ayşe", "Zeynep", "Defne", "Ece", "Merve"], e: ["Emre", "Mert", "Ahmet", "Kaan", "Yiğit", "Arda"], last: ["Yılmaz", "Kaya", "Demir", "Şahin", "Çelik", "Aydın"] },
  "Etiyopya": { k: ["Almaz", "Tigist", "Hiwot", "Selam", "Meron", "Bethlehem"], e: ["Abel", "Dawit", "Yonas", "Biniyam", "Henok", "Samuel"], last: ["Tadesse", "Bekele", "Girma", "Alemu", "Haile", "Kebede"] },
  "Macaristan": { k: ["Lilla", "Zsófia", "Hanna", "Luca", "Emma", "Eszter"], e: ["Máté", "Bence", "Levente", "Dániel", "Ádám", "Péter"], last: ["Nagy", "Kovács", "Tóth", "Szabó", "Horváth", "Varga"] },
  "Romanya": { k: ["Maria", "Ioana", "Elena", "Ana", "Andreea", "Cristina"], e: ["Andrei", "Alexandru", "Mihai", "Radu", "Stefan", "Vlad"], last: ["Popescu", "Ionescu", "Popa", "Dumitru", "Stan", "Gheorghe"] },
  "Kolombiya": { k: ["Valentina", "Mariana", "Sara", "Daniela", "Laura", "Juliana"], e: ["Santiago", "Sebastián", "Samuel", "Mateo", "Felipe", "Andrés"], last: ["Gómez", "Rodríguez", "Martínez", "Ruiz", "Herrera", "Castro"] },
  "Danimarka": { k: ["Ida", "Freja", "Astrid", "Emma", "Alberte", "Clara"], e: ["Noah", "Lucas", "William", "Oscar", "Mikkel", "Christian"], last: ["Jensen", "Nielsen", "Hansen", "Pedersen", "Andersen", "Christensen"] }
};

/* ----- Şehir tipleri: 0 küçük yer, 1 orta şehir, 2 büyük şehir ----- */
const PLACES = {
  0: ["Küçük bir kasaba", "Sahil köyü", "Dağ köyü"],
  1: ["Orta ölçekli bir şehir", "Sanayi kenti", "Sahil kenti"],
  2: ["Büyük bir şehir", "Metropol merkezi"]
};

/* ----- Meslekler: edu = gereken eğitim (0-4), base = yıllık temel maaş ----- */
const JOBS = [
  { title: "Çiftçi", base: 600, edu: 0 }, { title: "Tezgâhtar", base: 700, edu: 0 },
  { title: "Şoför", base: 850, edu: 1 }, { title: "Aşçı", base: 800, edu: 1 }, { title: "Usta", base: 900, edu: 1 },
  { title: "Kuaför", base: 900, edu: 1 }, { title: "Sporcu", base: 1000, edu: 1 },
  { title: "Sekreter", base: 1000, edu: 2 }, { title: "Satış temsilcisi", base: 1100, edu: 2 },
  { title: "Müzisyen", base: 900, edu: 2 }, { title: "Oyuncu", base: 1000, edu: 2 }, { title: "Fotoğrafçı", base: 900, edu: 2 },
  { title: "Polis", base: 1200, edu: 2 },
  { title: "Öğretmen", base: 1200, edu: 3 }, { title: "Hemşire", base: 1400, edu: 3 }, { title: "Yazılımcı", base: 2000, edu: 3 },
  { title: "Mühendis", base: 1800, edu: 3 }, { title: "Mimar", base: 1700, edu: 3 }, { title: "Gazeteci", base: 1300, edu: 3 },
  { title: "Tasarımcı", base: 1500, edu: 3 }, { title: "Muhasebeci", base: 1300, edu: 3 }, { title: "Kütüphaneci", base: 1000, edu: 3 },
  { title: "Pilot", base: 3000, edu: 4 }, { title: "Doktor", base: 2800, edu: 4 }, { title: "Avukat", base: 2500, edu: 4 }, { title: "Eczacı", base: 2200, edu: 4 }
];
const jobsFor = edu => JOBS.filter(j => j.edu <= edu + 1);
const pickJob = (L, r) => { const j = pick(r, jobsFor(L.edu)); return { title: j.title, base: j.base }; };

/* ----- Dünya: takvim yılına göre olaylar ----- */
const WORLD = [
  { y: 1999, text: "Dünya genelinde ekonomik dalgalanmalar baş gösterdi.", econ: 0.95 },
  { y: 2001, text: "Küresel bir kriz piyasaları sarstı.", econ: 0.9 },
  { y: 2008, text: "Büyük bir finans krizi dünyayı etkiledi.", econ: 0.85 },
  { y: 2010, text: "Akıllı telefonlar ve internet hayatın her alanına girdi.", tech: 1.05 },
  { y: 2020, text: "Küresel bir salgın hayatları ve işleri değiştirdi.", econ: 0.88, happy: -3 },
  { y: 2024, text: "Yapay zekâ işlerin çalışma biçimini değiştirmeye başladı.", tech: 1.08 },
  { y: 2030, text: "Yeni enerji ve dijital ekonomi büyümeye başladı.", econ: 1.05 }
];

/* ===== DOĞUM SORULARI: yaşa göre ayrılmış. Oyunda her soru için 3 seçenek seçilir ===== */
const SETUP_VARIANTS = {
  econ: [
    { age: [0, 2],
      q: { soru: "Bebekken evde eşyaların nasıl alınırdı?", hikaye: "İlk bebek arabanı kim, nasıl almıştı?", kader: "Hayatın ilk eşyaları hangi kapıdan geldi?" },
      pool: [
        O("Her şey yeni alınırdı", { econ: 2 }, "Bebekliğinde ihtiyacın olan her şey zamanında geldi."),
        O("Kardeşinden ya da komşudan kalanlar kullanılırdı", { econ: 1 }, "Eşyalar el değiştirerek ailede dolaştı."),
        O("Her şey pazardan ya da ikinci elden alınırdı", { econ: 0 }, "Ailen her harcamayı dikkatle düşünürdü."),
        O("Eşyaları büyükanne ve büyükbaban hediye ederdi", { econ: 1 }, "Hediyelerle büyüdün, her biri bir hikâye taşıyordu.")
      ] },
    { age: [3, 5],
      q: { soru: "Oyuncakların nasıl gelirdi?", hikaye: "En sevdiğin oyuncağı nasıl elde ettin?", kader: "Bir oyuncak sana neyi öğretti?" },
      pool: [
        O("Sık sık yeni oyuncak alınırdı", { econ: 2 }, "Oyuncakların çoktu; hangisiyle oynayacağını seçmek zordu."),
        O("Bayramda ya da doğum gününde alınırdı", { econ: 1 }, "Her özel gün bir oyuncakla hatırlanırdı."),
        O("Oyuncakların çoğu başkasından kalmaydı", { econ: 0 }, "Eski bir oyuncağı bile çok severdin."),
        O("Oyuncaklarını kendin yapardın", { econ: 1 }, "Elinle yaptığın şeyler sana güven verirdi.")
      ] },
    { age: [6, 9],
      q: { soru: "Okul harçlığın nasıl verilirdi?", hikaye: "Cebinde ilk parayı nasıl hissettin?", kader: "Küçük paranın değeri sana ne anlattı?" },
      pool: [
        O("Her hafta düzenli harçlığın olurdu", { econ: 2 }, "Harçlığını nasıl harcayacağını kendin seçerdin."),
        O("Bazen harçlık alırdın, bazen istemek zorunda kalırdın", { econ: 1 }, "Beklemeyi ve istemeyi erken öğrendin."),
        O("Harçlık yoktu; ihtiyacın olanı ailen alırdı", { econ: 0 }, "Her istediğin şey için bir sebep gerekiyordu."),
        O("Kumbaran vardı ve her şeyi biriktirirdin", { econ: 2 }, "Biriktirmeyi küçük yaşta öğrendin.")
      ] }
  ],

  pedu: [
    { age: [0, 2],
      q: { soru: "Evde seninle en çok kim konuşurdu?", hikaye: "Bebekken evde sesler nasıl gelirdi?", kader: "Evin dili sana ne öğretti?" },
      pool: [
        O("Annen ya da baban sürekli seninle konuşurdu", { pedu: 3 }, "Her gün yeni kelimeler duydun."),
        O("Evde sohbet vardı ama bazen yorgunluk önce gelirdi", { pedu: 2 }, "Konuşmalar bazen kısa ama sıcaktı."),
        O("Evde en çok televizyon sesi vardı", { pedu: 0 }, "Sessiz anların çoğunu kendi başına geçirdin."),
        O("Büyükannen sürekli sana şarkı söylerdi", { pedu: 1 }, "Şarkılarla büyüdün.")
      ] },
    { age: [3, 5],
      q: { soru: "Akşamları sana masal okuyan kimdi?", hikaye: "Yatmadan önce evde hangi sesler olurdu?", kader: "Uykudan önce hangi hikâyeyi dinlerdin?" },
      pool: [
        O("Her akşam kitap okunurdu", { pedu: 3 }, "Akşamlar hikâyelerle geçerdi."),
        O("Ara sıra, çoğu zaman yorgun ailem okurdu", { pedu: 2 }, "Bazen masal, bazen sadece sessizlik vardı."),
        O("Kitap pek yoktu ama sohbet vardı", { pedu: 1 }, "Sohbetler sıcaktı; kitaplar biraz azdı."),
        O("Büyükannen masallar anlatırdı", { pedu: 1 }, "Masalları kendi kafanda yeniden kurardın."),
        O("Televizyon her akşam masal yerine geçerdi", { pedu: 0 }, "Hikâyeleri ekranda dinledin.")
      ] },
    { age: [6, 9],
      q: { soru: "Ödevini yaparken yardım isteyebileceğin biri var mıydı?", hikaye: "Zorlandığında kime giderdin?", kader: "Bir soru takıldığında hangi kapıya giderdin?" },
      pool: [
        O("Annen ya da baban her soruda yanındaydı", { pedu: 3 }, "Ödevler evde birlikte yapılan bir işti."),
        O("Ağabeyin ya da ablan yardım ederdi", { pedu: 2 }, "Büyük kardeşin sana yol gösterdi."),
        O("Kendin çözmeye çalışır, sonra sorardın", { pedu: 1 }, "Önce kendin denemeyi öğrendin."),
        O("Kimse yardım edemezdi; kendi başının çaresine bakardın", { pedu: 0 }, "Erken yaşta kendi kendine çözmeyi öğrendin.")
      ] }
  ],

  place: [
    { age: [0, 3],
      q: { soru: "Evin penceresinden en çok ne görürdün?", hikaye: "Bebekken en çok neye bakardın?", kader: "İlk gördüğün manzara neydi?" },
      pool: [
        O("Işıklı şehir ve yoğun trafik", { place: 2 }, "Pencereden gelen sesler hayatının arka planı oldu."),
        O("Apartmanlar ve yeşil bir park", { place: 1 }, "Parkın yeşili her mevsim değişirdi."),
        O("Bahçe, ağaçlar ve tarla", { place: 0 }, "Doğa her yönde etrafındaydı."),
        O("Deniz ve sahil", { place: 1 }, "Dalgaların sesiyle uyudun."),
        O("Dağlar ve geniş bir ova", { place: 0 }, "Ufuk çizgisi uzun süre seni etkiledi.")
      ] },
    { age: [4, 9],
      q: { soru: "Oyun oynamak için en sevdiğin yer neresiydi?", hikaye: "Hafta sonu nereye götürülmek isterdin?", kader: "Hangi yerde kendini en çok oyunda hissederdin?" },
      pool: [
        O("Şehrin kalabalık parkı", { place: 2 }, "Kalabalık parkta koşmayı ve insan izlemeyi sevdin."),
        O("Mahallenin küçük bahçesi", { place: 1 }, "Bahçede komşu çocuklarla oynardın."),
        O("Köy meydanı ya da tarla", { place: 0 }, "Meydanda herkes birbirini tanırdı."),
        O("Sahilde kum havuzu", { place: 1 }, "Kumdan kaleler yapmak en sevdiğin şeydi.")
      ] }
  ],

  sib: [
    { age: [0, 3],
      q: { soru: "Evde senden başka çocuk var mıydı?", hikaye: "Evin kapısı çalındığında kim koşardı?", kader: "Evde seninle oynayan kimdi?" },
      pool: [
        O("Yok, evde tek çocuktun", { sib: 0 }, "Ev sadece sana ait gibiydi."),
        O("Bir ağabey ya da abla vardı", { sib: 1 }, "Büyük bir kardeşin seni yönlendirdi."),
        O("İki büyük kardeşin vardı", { sib: 2 }, "Kalabalık ve gürültülü bir evde büyüdün."),
        O("Küçük bir kardeşin dünyaya geldi", { sib: 1 }, "Küçük bir kardeşin seni sorumlu biri yaptı.")
      ] },
    { age: [4, 9],
      q: { soru: "Kardeşinle oda paylaşıyor muydunuz?", hikaye: "Kardeşinle en çok ne zaman oynardın?", kader: "Gece korkunca kime sarılırdın?" },
      pool: [
        O("Ayrı bir odam vardı", { sib: 0 }, "Kendi köşen sana huzur verdi."),
        O("Bir kardeşle aynı odadaydık", { sib: 1 }, "Paylaşmak sana erken yaşta sabır öğretti."),
        O("İki kardeşle aynı odadaydık", { sib: 2 }, "Evde hep bir sesin ve hareketin içindeydin."),
        O("Kardeşim gece korkularımda yanımda uyurdu", { sib: 1 }, "Güven duygusunu kardeşinden aldın."),
        O("Kardeşlerimle sürekli kavga ederdik", { sib: 2 }, "Kavgalar bile birlikte olmayı öğretti.")
      ] }
  ],

  temper: [
    { age: [3, 9],
      q: { soru: "Oyunlarda genelde nasıl birisindin?", hikaye: "Bir oyun başladığında ne yapardın?", kader: "Oyun sırasında hangi duygun öne çıkardı?" },
      pool: [
        D("Cesurdun, her şeyi denerdin", { courage: 8 }, "Cesaretin çevrendekileri şaşırtıyordu."),
        D("Meraklıydın, sorular bitmezdi", { intelligence: 6 }, "Merakın seni öğrenmeye sürükledi."),
        D("Yardımseverdin, arkadaşını kollardın", { empathy: 6, stress: 2 }, "Başkalarının duygularını önemsemek hem güzel hem yorucuydu."),
        D("Sakin ve dikkatliydin", { discipline: 5 }, "Dikkatli olmak seni erken yaşta olgunlaştırdı."),
        D("Neşeliydin, herkesi güldürürdün", { social: 6, happiness: 3 }, "Neşen oyun gruplarında hep bir yer açtı."),
        D("Utangaçtın, yeni oyunlara girmekte zorlanırdın", { confidence: -4, empathy: 3 }, "Gözlemlemek sana bir süre güven verdi.")
      ] },
    { age: [3, 6],
      q: { soru: "Oyun parkında ne yapardın?", hikaye: "Kum havuzunda en çok ne yapmayı severdin?", kader: "Kalabalığın içinde nerede durmayı severdin?" },
      pool: [
        D("Herkesin ortasında oyun kurardın", { social: 6 }, "Arkadaş bulmak sana kolay gelirdi."),
        D("Köşede tek başına inşa ederdin", { intelligence: 4, social: -2 }, "Sessiz oyunlar sana düşünme alanı açtı."),
        D("Bir arkadaşınla sessizce oynardın", { empathy: 4 }, "Az ama derin bir arkadaşlığın oldu."),
        D("Salıncakta hep yüksekte olmak isterdin", { courage: 4 }, "Yüksekliği sevmek cesaretini büyüttü."),
        D("Oyuncakları düzenli dizerdin", { discipline: 3 }, "Düzen kurmayı erken öğrendin.")
      ] },
    { age: [6, 9],
      q: { soru: "Bir oyunda kaybedince ne yapardın?", hikaye: "Bir yarıştan sonra hangi tepkiyi verirdin?", kader: "Yenilgi seni nasıl sarsardı?" },
      pool: [
        D("Hemen tekrar denerdin", { discipline: 5 }, "Her yenilgi seni daha kararlı yaptı."),
        D("Üzülür, bir süre kendini çekerdin", { stress: 5, happiness: -3 }, "Yenilgi uzun süre seni etkiledi."),
        D("Gülüp geçerdin", { happiness: 4 }, "Oyunu eğlence olarak görmeyi öğrendin."),
        D("Kuralları değiştirmeye çalışırdın", { courage: 3, social: -2 }, "Adil olmak senin için her zaman önemliydi."),
        D("Kazananı tebrik ederdin", { empathy: 4, social: 2 }, "Rekabeti sevmeyi değil, saygıyı öğrendin.")
      ] }
  ],

  hobby: [
    { age: [0, 3],
      q: { soru: "Bebekken en çok neye bakmayı severdin?", hikaye: "Hangi sesler seni sakinleştirirdi?", kader: "İlk dikkatini neye verdin?" },
      pool: [
        D("Müzik ve ritim seni sakinleştirirdi", { flag: "music", intelligence: 2 }, "Ritim küçük yaşta hayatının parçası oldu."),
        D("Hareketli şeyleri izlemeyi severdin", { health: 4 }, "Bedenin hareketi erken öğrendi."),
        D("Renkli şekiller dikkatini çekerdi", { flag: "art", empathy: 2 }, "Renkler sana ilk kez bir dünya gösterdi."),
        D("Kutuları açıp içine bakmak seni meşgul ederdi", { intelligence: 3 }, "Merak erken yaşta başladı."),
        D("Yanına gelen insanlara gülümserdin", { empathy: 3, social: 2 }, "İnsanlarla ilk bağın gülümsemeyle kuruldu.")
      ] },
    { age: [4, 9],
      q: { soru: "Okul öncesinde ya da ilkokulda en çok neyi severdin?", hikaye: "Elinle yaptığın ilk şey neydi?", kader: "Kendini ilk kez nerede özgür hissettin?" },
      pool: [
        D("Müzik: ritim ve şarkılar", { flag: "music", intelligence: 2 }, "Ritim hayatının içine girdi."),
        D("Spor: koşmak ve zıplamak", { health: 6, courage: 3 }, "Bedenin hareket etmeyi sevdi."),
        D("Resim: renkler ve çizgiler", { flag: "art", empathy: 2 }, "Renkler ve çizgiler kendini anlatmanın yolu oldu."),
        D("Dans: ritmi bedeninle hissetmek", { flag: "music", social: 3 }, "Dans, hem bedenini hem arkadaşlarını yakınlaştırdı."),
        D("Yapboz ve bilmece", { intelligence: 5 }, "Parçaları bir araya getirmek sana zevk verdi."),
        D("Hayvanlara bakmak", { empathy: 4, flag: "pet" }, "Bir canlıya bakmayı erken öğrendin.")
      ] },
    { age: [4, 9],
      q: { soru: "Boş zamanlarında ne yapardın?", hikaye: "Pazar öğleden sonrası nasıl geçerdi?", kader: "Hayal kurmak için nereye giderdin?" },
      pool: [
        D("Masal kitaplarına bakardım", { intelligence: 4 }, "Sayfaların arasında kendine bir dünya kurdun."),
        D("Dışarıda koşmak ve oynamak", { health: 4 }, "Hareket ve açık hava seni besledi."),
        D("Hayal kurar, çizerdim", { flag: "art" }, "Hayal gücün sanatla buluştu."),
        D("Bloklarla bir şeyler inşa ederdim", { intelligence: 3, discipline: 2 }, "Plan yapıp uygulamak erken yaşta gelişti."),
        D("Televizyondaki çizgi filmleri izlerdim", { happiness: 3 }, "Çizgi filmler seni hep güldürdü."),
        D("Mutfakta anneme yardım ederdim", { discipline: 3, empathy: 3 }, "Ellerinle bir şey yapmayı sevdin.")
      ] }
  ],

  health: [
    { age: [0, 9],
      q: { soru: "Çocukluğun sağlık açısından nasıl geçti?", hikaye: "Ailen seni doktora ne sıklıkla götürürdü?", kader: "Bedenin sana hangi erken uyarıları verdi?" },
      pool: [
        D("Neredeyse hiç hastalanmadın", { health: 8 }, "Sağlıklı bir çocukluk yaşadın."),
        D("Sık sık hastalanırdın", { health: -6, stress: 3 }, "Hastalıklar çocukluğunu gölgeledi."),
        D("Astım gibi bir sorunun vardı", { health: -4, discipline: 2 }, "Düzenli ilaç ve kontrol hayatının parçası oldu."),
        D("Alerjin vardı, dikkatle beslenirdin", { health: -2, discipline: 3 }, "Dikkat etmeyi erken öğrendin."),
        D("Hiçbir sorun yaşamadın, çok hareketliydin", { health: 6, happiness: 2 }, "Bedenin seni hep ileri taşıdı.")
      ] }
  ],

  pet: [
    { age: [1, 9],
      q: { soru: "Evde bir hayvanın var mıydı?", hikaye: "Eve geldiğinde seni kim karşılardı?", kader: "Hangi canlı seni sessizce sakinleştirirdi?" },
      pool: [
        D("Evet, bir köpek", { happiness: 5, empathy: 3, flag: "pet" }, "Köpeğin her gün seni karşıladı."),
        D("Evde hayvan yoktu", { stress: 1 }, "Sessiz bir evde büyüdün."),
        D("Bir kedi vardı", { happiness: 4, empathy: 2, flag: "pet" }, "Kedinin yanında kendini güvende hissettin."),
        D("Balık ve kuşlar vardı", { empathy: 2, intelligence: 1 }, "Küçük canlılarla büyümek seni sabırlı yaptı.")
      ] },
    { age: [4, 9],
      q: { soru: "Sokakta bir hayvana rastladığında ne yapardın?", hikaye: "Yaralı bir kuşu görsen ne yapardın?", kader: "Bir canlıya yardım etme isteği nereden gelirdi?" },
      pool: [
        D("Yanına gider, ilgilenirdim", { empathy: 5 }, "Merhametin erken yaşta belirdi."),
        D("Uzak dururdum", { stress: 1 }, "Mesafeni korumayı tercih ettin.")
      ] }
  ],

  grand: [
    { age: [0, 9],
      q: { soru: "Büyükannen ya da büyükbaban seni nasıl büyüttü?", hikaye: "Onların evinde hangi kokuyu hatırlarsın?", kader: "Hangi bilgelik sana onlardan kaldı?" },
      pool: [
        D("Sıcak ve sevgiyle", { empathy: 5, stress: -4 }, "Onların sevgisi seni hep sakinleştirdi."),
        D("Uzakta yaşıyorlardı", { confidence: -2 }, "Uzaklık seni bağımsız ama biraz yalnız büyüttü."),
        D("Masallarıyla büyüdün", { intelligence: 3, happiness: 2 }, "Onların anlatımı hayal gücünü besledi."),
        D("Sert ama adil bir büyükbaban vardı", { discipline: 4 }, "Kurallarla büyüdün, ama adaletin değerini öğrendin.")
      ] },
    { age: [3, 9],
      q: { soru: "Büyükannenle ya da büyükbabanla hafta sonları ne yapardınız?", hikaye: "Onlarla en çok hangi oyunu oynardın?", kader: "Onlarla geçen zamanda hangi anı hep aklında kaldı?" },
      pool: [
        D("Birlikte yemek yapardık", { discipline: 3, empathy: 3 }, "Mutfakta yanlarında çok şey öğrendin."),
        D("Parka ya da bahçeye giderdik", { health: 4, happiness: 2 }, "Dışarıda birlikte geçirdiğiniz saatler hep güzeldi."),
        D("Eski fotoğraflara bakardık", { intelligence: 3 }, "Geçmişi dinlemek seni meraklandırdı."),
        D("Evde sessizce kitap okurduk", { intelligence: 3, stress: -3 }, "Sakin saatler sana huzur verdi.")
      ] }
  ]
};
/* ===== OLAYLAR ===== */
// min/max: yaş aralığı. w: ağırlık. once: hayatta bir kez. from: kaynak etiketi (kelebek etkisi). cond: koşul
const EVENTS = [
  { id: "yeni_kardes", min: 3, max: 8, once: true,
    build(L, r) {
      const s = person(L, r, "sibling", r() < 0.5 ? "k" : "e");
      return { text: "Ailene yeni bir bebek geliyor. Evde herkes bu haberi konuşuyor.", doors: [
        D(`${s.name} adında bir kardeşin oldu`, { npc: { ...s, age: 0, bond: 70, trust: 60, tag: "kardes" }, happiness: 5 }, "Yeni kardeşinle ilk tanışman unutulmaz bir andı.", { tag: "kardes_sevinc" }),
        D("Kıskançlık hissettin", { npc: { ...s, age: 0, bond: 30, trust: 35, tag: "kardes" }, stress: 6 }, "İlgi artık ona kayıyormuş gibiydi. Bu his uzun süre kaldı.",
          { tag: "kiskanc", delay: { after: 6, text: "Kıskançlık dönemi geride kaldı ama kardeşinle aranızda bir mesafe oluştu.", fx: { rel: { role: "sibling", bond: -5 } }, tag: "kardes_mesafe" } }),
        D("Ailenin ilgisini paylaştın", { npc: { ...s, age: 0, bond: 55, trust: 55, tag: "kardes" }, empathy: 5, stress: 2 }, "Bebeğe bakmak için ailenin yanında yer aldın.", { tag: "paylasti" })
      ] };
    } },

  { id: "aile_butce", min: 6, max: 12, w: 1.2,
    build(L, r) {
      const city = `${pick(r, PLACES[rint(r, 0, 2)])}, ${L.country}`;
      return { text: "Ailenin maddi durumu bir süredir sarsılıyor. Evde konuşulan bir plan var.", doors: [
        D("Tasarruf modu", { stress: 4, money: 300, discipline: 2 }, "Evde herkes harcamalarını kıstı. Bu dönem sana sabır öğretti.",
          { tag: "tasarruf", delay: { after: 5, text: "Tasarruf alışkanlığı bu dönemde kazandığın bir disiplin oldu.", fx: { discipline: 3 }, tag: "tasarruf_kazanim" } }),
        D("Taşınma kararı", { city, stress: 6, social: -3 }, "Yeni şehirde her şey yeniden başladı.",
          { tag: "tasinma", delay: { after: 8, text: "Yeni mahallende kurduğun bir dostluk hayatının ileri yıllarında önemli oldu.", fx: { social: 4 }, tag: "tasinma_dost" } }),
        D("Borç alındı", { money: 1000, stress: 8 }, "Ailen borç aldı. Rahatlama kısa sürdü.",
          { tag: "borc", delay: { after: 4, text: "Borç taksitleri ailenin bütçesini hâlâ sıkıştırıyor.", fx: { stress: 5 }, tag: "borc_etkisi" } })
      ] };
    } },

  { id: "ogretmen", min: 6, max: 12, w: 1.2,
    build(L, r) {
      const t = { ...person(L, r, "teacher"), age: rint(r, 25, 50) };
      return { text: `${t.name} adında bir öğretmen senin sınıfta sıra dışı bir ilgi gösterdiğini fark etti.`, doors: [
        D("Öğretmeninle ilgilen", { npc: { ...t, bond: 60, trust: 60, tag: "ogretmen" }, intelligence: 4 }, "Öğretmenin seni dikkatle izlemeye başladı.",
          { tag: "ogretmen_ilgi", delay: { after: 4, text: `${t.name} sana bir yarışma duyurusu getirdi.`, fx: { flag: "competition" }, tag: "yarisma_duyuru" } }),
        D("Derse hiç ilgi göstermedim", { intelligence: -3, discipline: -4 }, "Derslere ilgin azaldı.",
          { tag: "ilgisiz", delay: { after: 4, text: "Okul notların düştü; bu ileride seçeneklerini daraltacak.", fx: { stress: 6 }, tag: "not_dustu" } }),
        D("Sanat dersine yöneldin", { flag: "art", courage: 2, empathy: 2 }, "Sanat dersi seni rahatlattı ve kendini ifade etmeni kolaylaştırdı.", { tag: "sanat" })
      ] };
    } },

  { id: "okul_arkadasi", min: 6, max: 12, w: 2,
    build(L, r) {
      const f = person(L, r, "friend");
      return { text: `Okulda ${f.name} seninle konuşmaya başladı. Sınıfta farklı gruplar var ve hangi tarafta duracağın önemli görünüyor.`, doors: [
        D(`${f.name} ile yakınlaş`, { npc: { ...f, age: L.age, bond: 65, trust: 60, tag: "arkadas" }, social: 5, empathy: 3 }, `${f.name} ile okul yıllarının keyfini çıkardın.`,
          { tag: "cocukluk_arkadasi", delay: { after: 12, text: `Yıllar sonra ${f.name} seni hatırladı ve bir fırsattan söz etti.`, fx: { social: 3 }, tag: "kelebek" } }),
        D("Gruplardan uzak dur", { discipline: 3, stress: -2 }, "Kendi düzenini kurdun. Yalnız değildin ama dışarıdan izlemeyi tercih ettin.", { tag: "yalniz" }),
        D("Kulübe katıl", { social: 4, intelligence: 2 }, "Kulüpte yeni insanlar ve yeni ilgi alanları buldun.", { tag: "kulup" })
      ] };
    } },

  { id: "grup", min: 13, max: 17, w: 2,
    build(L, r) {
      const f = person(L, r, "friend");
      return { text: `Okulun popüler öğrencilerinden ${f.name} seni arkadaş grubuna davet etti. Ama bu grup derslerine pek önem vermiyor.`, doors: [
        D("Gruba katıl", { npc: { ...f, age: L.age, bond: 70, trust: 55, tag: "grup" }, social: 6, discipline: -6, stress: 4 }, "Grubun enerjisi hoşuna gitti, ama derslerin biraz geride kaldı.",
          { tag: "grup_uye", delay: { after: 6, text: "Grupla yaptığınız bir hata yüzünden okulda sorun yaşadın.", fx: { stress: 8, discipline: -3 }, tag: "grup_sorun" } }),
        D("Mesafeni koru", { discipline: 4, health: 2 }, "Kendi yolunu seçtin. Bazı kapılar kapandı, başka kapılar açıldı.", { tag: "mesafe" }),
        D("Başka arkadaşlar edin", { empathy: 3, social: 3, npc: { ...person(L, r, "friend"), age: L.age, bond: 60, trust: 60, tag: "arkadas" } }, "Çevren çeşitlendi. Gerçek dostlukların bir kısmı bu dönemde doğdu.", { tag: "yeni_arkadas" })
      ] };
    } },

  { id: "soz", min: 10, max: 16, w: 1.2,
    build() {
      return { text: "Annen senden bir söz istiyor: \"Bu yıl sınıfını geçeceğine söz ver.\"", doors: [
        D("Söz ver ve tut", { discipline: 4, happiness: 2 }, "Sözünü tutmak için çalıştın.",
          { tag: "soz_tutuldu", delay: { after: 3, text: "Verdiğin sözü tuttuğun için ailen sana daha fazla güveniyor.", fx: { happiness: 4 }, tag: "guven" } }),
        D("Söz verme", { stress: 2 }, "Söz vermedin. Ailede kısa bir sessizlik oldu.", { tag: "soz_verilmedi" }),
        D("Söz ver ama bozmayı göze al", { happiness: 2 }, "Söz verdin ama tutmak için yeterince çaba göstermedin.",
          { tag: "soz_bozuldu", regret: true, delay: { after: 2, text: "Verdiğin sözü tutmadın; aileyle aranızda gerginlik başladı.", fx: { stress: 6, rel: { role: "parent", bond: -8, trust: -12 } }, tag: "soz_kirilma" } })
      ] };
    } },

  { id: "ilk_ask", min: 14, max: 19, w: 1.5,
    build(L, r) {
      const p = { ...person(L, r, "partner"), age: Math.max(14, L.age + rint(r, -2, 2)) };
      return { text: `Sınıftan ${p.name} sana dikkat etmeye başladı. Kalbin hızlanıyor.`, doors: [
        D("Cesaretini topla ve konuş", { npc: { ...p, bond: 62, trust: 55, tag: "ilk_ask" }, courage: 6, happiness: 6 }, `${p.name} ile ilk gerçek konuşmanı yaptın.`, { tag: "ilk_ask_basladi" }),
        D("Biraz bekle", { discipline: 2, stress: -2 }, "Bekledin. Zamanlama bazen fırsatı da götürür.",
          { tag: "bekledi", regret: true, delay: { after: 4, text: "Beklediğin kişi başka biriyle görüşmeye başladı.", fx: { stress: 4 }, tag: "kacan_ask" } }),
        D("Sadece arkadaş kal", { empathy: 3, social: 2, npc: { ...p, role: "friend", bond: 60, trust: 60, tag: "arkadas" } }, "Arkadaşlığınız sağlam kaldı.", { tag: "arkadas_kaldi" })
      ] };
    } },

  { id: "universite", min: 18, max: 19, once: true, major: true,
    build() {
      return { text: "Üniversite sınavı sonuçları açıklandı. Beklediğinden farklı bir sonuç aldın.", doors: [
        D("Kazandığın üniversiteye git", { edu: 3, money: -800, stress: 4, flag: "university" }, "Yeni şehir, yeni insanlar ve yeni bir eğitim dönemi.", { tag: "uni_gitti" }),
        D("Yeniden hazırlan", { discipline: 6, stress: 3 }, "Bir yıl daha çalıştın. Zorlu bir dönem oldu ama kararlılığın arttı.", { tag: "uni_hazirlik" }),
        D("Hemen çalışmaya başla", { edu: 2, money: 600, confidence: 3 }, "Erken çalışmaya başladın. Eğitimini tamamlamak aklında kaldı.",
          { tag: "erken_is", regret: true, delay: { after: 8, text: "Eğitimini tamamlamadığın için bazı kapılar kapalı kaldı.", fx: { stress: 4 }, tag: "egitim_eksik" } })
      ] };
    } },

  { id: "ilk_is", min: 18, max: 25, w: 1, major: true,
    build(L, r) {
      const job = pickJob(L, r);
      return { text: `Bir işveren sana "${job.title}" pozisyonu için teklif yaptı.`, doors: [
        D("Teklifi kabul et", { job, money: 300, confidence: 4 }, `${job.title} olarak işe başladın.`, { tag: "is_basladi", win: true }),
        D("Daha iyi bir fırsat için bekle", { discipline: 2, stress: 4 }, "Bekledin. Sonunda başka bir kapı açıldı, ama süreç seni yordu.",
          { tag: "is_bekle", regret: true, delay: { after: 3, text: "Beklediğin fırsat başka birine gitti.", fx: { stress: 3 }, tag: "is_kacti" } }),
        D("Kendi küçük işini dene", { flag: "business", courage: 5, stress: 6, money: -500 }, "Küçük bir girişim başlattın. Riskliydi ama deneyim kazandın.", { tag: "girisim", win: true })
      ] };
    } },

  { id: "yurtdisi", min: 20, max: 35, w: 1, major: true,
    build(L, r) {
      const other = pick(r, COUNTRIES.filter(c => c.name !== L.country)).name;
      return { text: `Bir şirket seni ${other} ülkesinde çalışmaya davet ediyor.`, doors: [
        D("Teklifi kabul et", { country: other, flag: "abroad", courage: 4, stress: 6, money: 1500 }, `${other} ülkesine taşındın. İlk aylar zordu, ama hayatın farklı bir yöne döndü.`, { tag: "yurtdisi_gitti", win: true }),
        D("Bulunduğun ülkede kal", { stress: -2, social: 3 }, "Tanıdık çevrende kalmayı seçtin.",
          { tag: "yurtdisi_kalindi", regret: true, delay: { after: 8, text: "Yıllar önceki yurt dışı teklifini hâlâ düşünüyorsun.", fx: { happiness: -3 }, tag: "yurtdisi_pismanlik" } }),
        D("Kendi işini kurmayı dene", { flag: "business", stress: 8, courage: 3 }, "Yurt dışı teklifi yerine kendi yolunu seçtin.", { tag: "girisim", win: true })
      ] };
    } },

  { id: "eski_dost_teklif", from: "cocukluk_arkadasi", min: 22, max: 40, once: true, major: true,
    cond: L => !!lastMem(L, "cocukluk_arkadasi"),
    build(L, r) {
      const m = lastMem(L, "cocukluk_arkadasi");
      const f = L.npcs.find(n => n.id === m.npc) || { name: "Çocukluk arkadaşın" };
      const job = pickJob(L, r);
      return { text: `Çocukluk arkadaşın ${f.name} yıllar sonra sana bir iş teklifiyle geri döndü: "${job.title}" pozisyonu.`, doors: [
        D("Teklifi kabul et", { job, money: 500 }, `${f.name} ile yeniden iş birliğine başladınız.`, { tag: "eski_dost_is", win: true }),
        D("Nazikçe reddet", { stress: 1 }, "Teklifi reddettin. Dostluk aranızda bir mesafe kaldı.", { tag: "eski_dost_red", regret: true }),
        D("Önce bir görüşme iste", { confidence: 2, social: 2 }, "Görüşmede ikinizin de hedeflerini konuştunuz.", { tag: "eski_dost_gorusme" })
      ] };
    } },

  { id: "evlilik", min: 24, max: 38, w: 1.2, major: true,
    cond: L => !L.spouse && activeOf(L, "partner").some(p => p.trust >= 50),
    build(L) {
      const p = activeOf(L, "partner")[0];
      return { text: `${p.name} sana evlilikten söz etmeye başladı.`, doors: [
        D("Teklifi kabul et", { marry: true, happiness: 8, stress: 3 }, `${p.name} ile evlendin.`, { tag: "evlendi", win: true }),
        D("Biraz zaman iste", { stress: 3 }, "Bu konuyu biraz daha düşünmek istediğini söyledin.", { tag: "evlilik_ertele", regret: true }),
        D("İlişkiyi bitir", { split: "partner", happiness: -8, stress: 4 }, `${p.name} ile yollarınız ayrıldı.`,
          { tag: "ayrilik", delay: { after: 5, text: `${p.name} ortak bir arkadaşınız aracılığıyla seni hâlâ soruyor.`, fx: { happiness: 2 }, tag: "eski_sevgili" } })
      ] };
    } },

  { id: "cocuk", min: 24, max: 42, w: 1, major: true,
    cond: L => !!L.spouse && activeOf(L, "child").length < 3,
    build(L, r) {
      const c = { ...person(L, r, "child"), age: 0 };
      return { text: "Hayatında yeni bir çocuk için zaman gelmiş gibi görünüyor. Bu büyük bir karar.", doors: [
        D("Çocuk sahibi olmaya karar ver", { npc: { ...c, bond: 70, trust: 70, tag: "cocuk" }, happiness: 6, stress: 6, money: -400 }, `${c.name} dünyaya geldi.`, { tag: "cocuk_dogdu", win: true }),
        D("Henüz hazır değilsin", { stress: -2 }, "Bu konuyu bir süre daha erteledin.", { tag: "cocuk_ertele", regret: true }),
        D("Evlat edinmeyi araştır", { npc: { ...c, bond: 60, trust: 60, tag: "evlat" }, empathy: 5, money: -800, happiness: 4 }, `${c.name} ailenin yeni üyesi oldu.`, { tag: "evlat_edindi" })
      ] };
    } },

  { id: "ev_alma", min: 26, max: 45, w: 0.9, major: true,
    cond: L => L.money >= 2500 && !L.flags.house,
    build() {
      return { text: "Uzun süredir biriktirdiğin paraya bakıp bir ev düşünüyorsun.", doors: [
        D("Ev satın al", { money: -2000, flag: "house", happiness: 4, stress: 5 }, "Evin anahtarını aldın. Borç ve aidat yeni bir sorumluluk oldu.", { tag: "ev_satin", win: true }),
        D("Kirada kalmaya devam et", { stress: 2 }, "Kiracı olarak kalmayı seçtin. Esneklik sende kaldı.", { tag: "kiracilik" }),
        D("Biraz daha bekle", { discipline: 2 }, "Fiyatlar düşene kadar beklemeyi seçtin.", { tag: "ev_bekle" })
      ] };
    } },

  { id: "isten_cikarma", min: 25, max: 55, w: 1,
    cond: L => !!L.job,
    build() {
      return { text: "İşyerinde küçülme yaşanıyor. Listede senin adın da var.", doors: [
        D("İtiraz et ve görüşme iste", { courage: 4, confidence: 3, stress: 5 }, "Görüşmede ikna edici oldun. Bu sefer kalabildin, ama yorgunluk ağır bastı.", { tag: "is_savunma", win: true }),
        D("Sessizce kabul et", { job: "none", stress: 6, confidence: -4 }, "İşinden ayrıldın. Yeni bir başlangıç için zaman lazım.",
          { tag: "is_kaybetti", delay: { after: 4, text: "İşsiz geçen dönem birikimlerini eritti.", fx: { money: -1200 }, tag: "is_birikim" } }),
        D("Hemen yeni iş ara", { discipline: 3, stress: 4 }, "Yeni başvurular yaptın. Süreç seni hem yordu hem güçlendirdi.", { tag: "yeni_is_ara" })
      ] };
    } },

  { id: "ekonomik_kriz", min: 25, max: 70, w: 0.6, major: true,
    build(L, r) {
      const win = r() < 0.5;
      return { text: "Ekonomik bir kriz ülkeyi sarsıyor. Birikimlerin erimeye başladı.", doors: [
        D("Harcamalarını kıs ve bekle", { stress: 4, discipline: 4 }, "Sıkı bir dönem geçirdin, ama birikimlerinin büyük kısmı korundu.", { tag: "kriz_bekle" }),
        D("Riskli bir yatırıma gir", { money: win ? 3000 : -2500, stress: win ? -3 : 10 },
          win ? "Yatırım kazandırdı. Cesaretin karşılığını aldı." : "Yatırım ters gitti. Birikimlerinin bir kısmını kaybettin.", { tag: "kriz_yatirim", win }),
        D("Aileye danış", { social: 3, empathy: 3, stress: 2 }, "Aileden destek aldın. Birlikte zor dönemi atlattınız.", { tag: "kriz_aile" })
      ] };
    } },

  { id: "saglik_bulgu", min: 40, max: 80, w: 0.8,
    build() {
      return { text: "Yapılan kontrolde ciddi olmayan ama dikkat gerektiren bir bulgu çıktı.", doors: [
        D("Hemen tedaviye başla", { health: 5, money: -600, stress: -2 }, "Tedavi süreci başladı. Vücudun karşılık veriyor.", { tag: "tedavi" }),
        D("Ertele", { health: -6, stress: -2 }, "Bir süre erteledin. Bu sana pahalıya mal olabilir.",
          { tag: "erteledi", regret: true, delay: { after: 5, text: "Erteleme yüzünden bulgu ilerledi.", fx: { health: -5, stress: 4 }, tag: "saglik_kotu" } }),
        D("Yaşam tarzını değiştir", { health: 5, discipline: 4 }, "Beslenme ve uyku düzenini değiştirdin.", { tag: "yasam_degisti" })
      ] };
    } },

  { id: "eski_dost", min: 40, max: 79, w: 0.8,
    cond: L => activeOf(L, "friend").length > 0,
    build(L) {
      const f = activeOf(L, "friend")[0];
      return { text: `Yıllar önce tanıdığın ${f.name} yeniden karşına çıktı.`, doors: [
        D("Eski dostlukla yeniden başla", { rel: { role: "friend", bond: 15, trust: 10 } }, `${f.name} ile eski günleri konuştunuz.`, { tag: "dost_barisma" }),
        D("Eski anlaşmazlığı hatırlat", { rel: { role: "friend", bond: -10, trust: -15 }, stress: 6 }, "Konuşma gerginleşti ve aranız soğudu.", { tag: "dost_kirgin" }),
        D("Yeni bir iş fikri konuş", { money: 1200, confidence: 3, rel: { role: "friend", bond: 5 } }, `${f.name} ile ortak bir fikir üzerine konuştunuz.`, { tag: "dost_is" })
      ] };
    } },

  { id: "yeniden_karsilasma", min: 41, max: 70, w: 0.9,
    cond: L => L.npcs.some(n => n.role === "friend" && n.status === "left"),
    build(L) {
      const f = L.npcs.find(n => n.role === "friend" && n.status === "left");
      return { text: `Bir zamanlar ayrıldığın ${f.name} yeniden seninle iletişime geçti. Eski dostluğunu yeniden kurmak ister misin?`, doors: [
        D("Yeniden bir araya gel", { revive: { id: f.id } }, `${f.name} ile yeniden dost olduğunuzu hissettin.`, { tag: "yeniden_dost", win: true }),
        D("Geçmişi geride bırak", { happiness: 2 }, "Geçmişi bırakmak sana hafiflik getirdi.", { tag: "gecmis_birakti" }),
        D("Sadece bir mesaj at", { empathy: 3, social: 2 }, "Kısa bir mesajla kapıyı aralık bıraktın.", { tag: "mesaj" })
      ] };
    } },

  { id: "ebeveyn_bakim", min: 50, max: 75, w: 0.9,
    cond: L => activeOf(L, "parent").length > 0,
    build(L) {
      const p = activeOf(L, "parent")[0];
      return { text: `${p.name} ciddi bir sağlık sorunu yaşıyor. Ona nasıl destek olacağına sen karar vereceksin.`, doors: [
        D("Yanında kal", { rel: { role: "parent", bond: 10, trust: 6 }, stress: 8 }, "Yanında kaldın. Yorucu ama anlamlı bir dönemdi.", { tag: "bakim" }),
        D("Uzaktan destek ol", { money: -500, rel: { role: "parent", bond: -2 } }, "Maddi destek verdin ama zamanın kısıtlıydı.", { tag: "uzaktan" }),
        D("Bakım merkezi seç", { money: -1200, stress: -2 }, "Bakım merkezi bir çözüm oldu, ama aile tartışması sürdü.",
          { tag: "bakim_merkezi", delay: { after: 3, text: "Bakım süreci ailede tartışmalara neden oluyor.", fx: { stress: 4 }, tag: "bakim_tartisma" } })
      ] };
    } },

  { id: "torun", min: 56, max: 79, w: 1,
    cond: L => activeOf(L, "child").length > 0,
    build(L, r) {
      const c = pick(r, activeOf(L, "child"));
      return { text: `${c.name} bir bebek sahibi olmuş. Yeni bir torun hayatına yeni bir anlam katıyor.`, doors: [
        D("Torununla vakit geçir", { happiness: 6, stress: -4 }, "Torunun gülüşü yorgunluğunu unutturdu.", { tag: "torun_ziyaret" }),
        D("Biraz mesafe koy", { happiness: -3, rel: { role: "child", bond: -6 } }, "Mesafe koymak bazı şeyleri zorlaştırdı.", { tag: "torun_mesafe" }),
        D("Ailenin yanında ol", { social: 3, empathy: 4, rel: { role: "child", bond: 5 } }, "Aileye destek olmak yeni bir denge kazandırdı.", { tag: "torun_destek" })
      ] };
    } },

  { id: "emeklilik", min: 60, max: 70, once: true,
    build() {
      return { text: "Emeklilik hayatına girdin. Bu dönemi nasıl değerlendireceksin?", doors: [
        D("Uzun bir seyahate çık", { money: -1000, happiness: 6 }, "Yıllardır hayalini kurduğun yolculuğa çıktın.", { tag: "seyahat" }),
        D("Gençlere mentor ol", { social: 5, confidence: 3 }, "Deneyimlerini gençlerle paylaştın.", { tag: "mentor" }),
        D("Sakin bir ritim seç", { health: 4, stress: -4 }, "Sabah yürüyüşleri ve kitaplarla sakin bir düzen kurdun.", { tag: "dinlenme" })
      ] };
    } }
];

// Hiçbir olay uymazsa çıkan dolgu
const FALLBACK = {
  id: "gunluk",
  build(L) {
    if (L.age <= 6) return { text: "Sıradan bir gün. Oyun oynamak için bol zamanın var.", doors: [
      D("Parkta oyun oyna", { health: 2, happiness: 3 }, "Parkta koşup oynadın.", { tag: "park" }),
      D("Resim çiz", { empathy: 2, happiness: 2 }, "Renklerle uğraştın, ailen resmini duvara astı.", { tag: "resim" }),
      D("Erken uyu", { health: 2, stress: -2 }, "İyi bir uyku seni dinlendirdi.", { tag: "uyku" })
    ] };
    return { text: "Sıradan bir gün. Hayatının akışında kısa bir sessizlik.", doors: [
      D("Bir kitap oku", { intelligence: 2, stress: -3 }, "Sayfalar arasında kendine bir yer açtın.", { tag: "kitap" }),
      D("Arkadaşlarınla buluş", { social: 3, happiness: 3 }, "Güzel bir akşam geçirdin.", { tag: "bulusma" }),
      D("Erken yat ve kendine bak", { health: 2, discipline: 2 }, "Yorgunluğun biraz azaldı.", { tag: "dinlenme" })
    ] };
  }
};

/* ===== NADİR OLAYLAR: yalnızca koşullar sağlanırsa çıkar ===== */
const RARE = [
  { id: "kayip_firsat", title: "Yıllar önce kaçırdığın bir fırsat yeniden önünde", min: 25, max: 60,
    cond: L => L.mem.some(m => m.regret),
    build(L) {
      const m = L.mem.find(x => x.regret);
      return { text: `Yıllar önce "${m.text}" dediğin o fırsat yeniden önüne çıktı. Bu kez farklı bir kapı açılıyor.`, doors: [
        D("Fırsatı değerlendir", { money: 2000, confidence: 5, stress: 4 }, "Bu kez kendinden emin adım attın.", { tag: "ikinci_sans", win: true }),
        D("Geçmişi geride bırak", { happiness: 3 }, "Geçmişi bırakmak sana hafiflik getirdi.", { tag: "gecmis_birakti" })
      ] };
    } },
  { id: "yarisma", title: "Bölgesel bir yarışmada derece", min: 8, max: 16,
    cond: L => L.stats.intelligence >= 55 || !!L.flags.music || !!L.flags.competition,
    build() {
      return { text: "Bölgesel bir yarışma için kayıt yaptırman isteniyor.", doors: [
        D("Yarışmaya katıl", { courage: 5, confidence: 6 }, "Yarışmada derece aldın. Bu başarı seni gururlandırdı.", { tag: "yarisma_derece", win: true }),
        D("Kayıt yaptırma", { stress: -2 }, "Yarışmaya girmedin. Bu kararın nedeni sana ait.", { tag: "yarisma_atla" })
      ] };
    } },
  { id: "sanatci", title: "Sokakta tanınmış bir sanatçıyla tesadüfi karşılaşma", min: 18, max: 35,
    cond: L => !!L.flags.music || !!L.flags.art,
    build(L, r) {
      const m = { ...person(L, r, "friend"), age: L.age + rint(r, 10, 20) };
      return { text: `Bir akşam, şehirde tanınan bir sanatçı ${m.name} seninle sohbet etmeye başladı ve bir atölyeye davet etti.`, doors: [
        D("Atölyeye katıl", { npc: { ...m, bond: 55, trust: 55, tag: "sanatci" }, confidence: 6, courage: 4 }, "Atölyede yeni bir çevre ve yeni fırsatlar buldun.", { tag: "atolye", win: true }),
        D("Teklifi nazikçe reddet", { stress: 1 }, "Teklifi reddettin. Bu kapı kapandı.", { tag: "atolye_red", regret: true })
      ] };
    } },
  { id: "kahramanlik", title: "Yangından birini kurtarma fırsatı", min: 18, max: 60,
    cond: L => L.stats.courage >= 70,
    build() {
      return { text: "Komşu binada yangın çıktı ve içeride biri mahsur kaldı.", doors: [
        D("Hemen müdahale et", { courage: 8, health: -4, confidence: 8 }, "İnsanı kurtardın. Haberlerde adın geçti.", { tag: "kahraman", win: true }),
        D("İtfaiyeyi bekle", { stress: 4 }, "İtfaiye geldi. Sonunda herkes sağ kurtuldu.", { tag: "itfaiye" })
      ] };
    } },
  { id: "miras", title: "Yurt dışından beklenmedik bir miras", min: 30, max: 75,
    cond: L => L.country !== "Türkiye",
    build(L, r) {
      const amt = rint(r, 3000, 15000);
      return { text: "Hiç tanımadığın bir akraban yurt dışından bir miras bırakmış.", doors: [
        D("Mirası kabul et", { money: amt }, `${fmt(amt)} birimlik miras hesabına geçti.`, { tag: "miras_kabul", win: true }),
        D("Mirası paylaş", { money: Math.round(amt / 2), empathy: 6 }, "Yarısını aileyle paylaştın. Huzurun arttı.", { tag: "miras_paylas" })
      ] };
    } },
  { id: "eski_ogretmen", title: "Eski bir öğretmenin iş önerisi", min: 25, max: 55,
    cond: L => L.mem.some(m => m.tag === "ogretmen_ilgi"),
    build(L) {
      const t = L.npcs.find(n => n.role === "teacher");
      const name = t ? t.name : "Eski öğretmenin";
      return { text: `${name} seni hatırladı ve yeni bir iş önerisi getirdi.`, doors: [
        D("Öneriyi kabul et", { money: 900, confidence: 5, rel: { role: "teacher", bond: 10 } }, "Öğretmeninle yeniden bir araya geldin.", { tag: "ogretmen_is", win: true }),
        D("Düşüneceğini söyle", { stress: 2 }, "Düşünmek için zaman istedin.", { tag: "ogretmen_dusun" })
      ] };
    } }
];

/* ===== BAŞARIMLAR ===== */
const ACHIEVEMENTS = [
  { id: "first", t: "İlk hayatını tamamladın", test: L => !L.alive },
  { id: "reach80", t: "80 yaşına ulaştın", test: L => L.age >= 80 },
  { id: "long", t: "100 yaşını gördün", test: L => L.age >= 100 },
  { id: "short", t: "Hayatını 30 yaşın altında tamamladın", test: L => !L.alive && L.age < 30 },
  { id: "countries3", t: "Üç farklı ülkede yaşadın", test: L => L.countriesLived.length >= 3 },
  { id: "business", t: "Kendi işini kurdun", test: L => !!L.flags.business },
  { id: "rich", t: "Büyük servet elde ettin", test: L => L.money >= 50000 },
  { id: "family", t: "Ailenle güçlü bir bağ kurdun", test: L => activeOf(L, "parent").some(n => n.trust >= 85) },
  { id: "solo", t: "Hiç evlenmeden hayatını tamamladın", test: L => !L.alive && !L.spouse },
  { id: "rare", t: "Nadir bir olayla karşılaştın", test: L => L.rareSeen.length > 0 },
  { id: "ten", t: "On hayat yaşadın", test: () => DB.lives.length >= 10 },
  { id: "hard", t: "Zor koşullardan başarıya ulaştın", secret: true, test: L => L.birth.econ === 0 && L.money >= 20000 },
  { id: "loyal", t: "Üç yakın dost edindin", secret: true, test: L => activeOf(L, "friend").filter(n => n.trust >= 80).length >= 3 },
  { id: "hero", t: "Bir kahramanlık yaptın", secret: true, test: L => L.mem.some(m => m.tag === "kahraman") },
  { id: "alt", t: "Alternatif bir kader yarattın", secret: true, test: L => !!L.alt }
];
