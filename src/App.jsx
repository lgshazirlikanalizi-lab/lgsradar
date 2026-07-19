import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  Shield, Target, Zap, Users, User, Printer, Trash2, 
  RefreshCcw, CheckCircle, Save, Info, Activity,
  ChevronRight, BarChart3, ListChecks, Sparkles, Copy, Mail, Check
} from "lucide-react";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer 
} from "recharts";

const DIMENSIONS = [
  { key: "bilissel", name: "Bilişsel Hazırbulunuşluk", items: [1,2,3,4,5,6] },
  { key: "calisma", name: "Çalışma ve Özdüzenleme", items: [7,8,9,10,11,12] },
  { key: "hedef", name: "Hedef ve İçsel Motivasyon", items: [13,14,15,16,17] },
  { key: "psikolojik", name: "Psikolojik Sağlamlık", items: [18,19,20,21,22] },
  { key: "zaman", name: "Zaman ve Dikkat Yönetimi", items: [23,24,25,26,27] },
  { key: "destek", name: "Destekleyici Ortam ve Kaynaklar", items: [28,29,30,31,32] },
];

const ITEMS = [
  { no:1, dim:"Bilişsel Hazırbulunuşluk", text:"7. sınıf matematiğin temel konularında büyük bir boşluğum olmadığını düşünüyorum." },
  { no:2, dim:"Bilişsel Hazırbulunuşluk", text:"Türkçe'de paragraf sorularında ana düşünce ile yardımcı düşünceyi ayırt edebiliyorum." },
  { no:3, dim:"Bilişsel Hazırbulunuşluk", text:"Fen'de grafik okuma ve deney yorumlama sorularının ne istediğini anlıyorum." },
  { no:4, dim:"Bilişsel Hazırbulunuşluk", text:"Yeni nesil bir soruda önce soru kökünü ve benden isteneni doğru bulurum." },
  { no:5, dim:"Bilişsel Hazırbulunuşluk", text:"Bir denemeden sonra hangi konuda eksik olduğumu net olarak söyleyebilirim." },
  { no:6, dim:"Bilişsel Hazırbulunuşluk", text:"Gördüğüm sınav derslerini düşündüğümde eksiğim olmadığını söyleyebilirim." },
  { no:7, dim:"Çalışma ve Özdüzenleme", text:"Her gün ders çalışmak için belirli bir planım var." },
  { no:8, dim:"Çalışma ve Özdüzenleme", text:"Bir gün önce yarın ne çalışacağımı kısa bir listeye yazarım." },
  { no:9, dim:"Çalışma ve Özdüzenleme", text:"Çalışırken önemli yerleri kendi cümlelerimle not alırım." },
  { no:10, dim:"Çalışma ve Özdüzenleme", text:"Haftada en az bir günü sadece tekrar ve yanlış defterine ayırırım." },
  { no:11, dim:"Çalışma ve Özdüzenleme", text:"Çözemediğim sorunun çözümünü öğrenip benzerini tekrar çözerim." },
  { no:12, dim:"Çalışma ve Özdüzenleme", text:"Çalışma bitince bugün ne öğrendiğimi 2-3 cümle ile özetleyebilirim." },
  { no:13, dim:"Hedef ve İçsel Motivasyon", text:"Hangi lise türünü istediğimi ve bunun için yaklaşık kaç net gerektiğini biliyorum." },
  { no:14, dim:"Hedef ve İçsel Motivasyon", text:"Bu yılın yorucu olacağını biliyorum ve buna isteyerek hazırım." },
  { no:15, dim:"Hedef ve İçsel Motivasyon", text:"Zor bir soru karşıma çıkınca merakım artar, hemen vazgeçmem." },
  { no:16, dim:"Hedef ve İçsel Motivasyon", text:"Bir haftam kötü geçse bile ertesi hafta planıma geri dönebilirim." },
  { no:17, dim:"Hedef ve İçsel Motivasyon", text:"Sınav sonucu ne olursa olsun hayatımın devam edeceğini ve yeni yollar bulabileceğimi biliyorum." },
  { no:18, dim:"Psikolojik Sağlamlık", text:"Deneme öncesi heyecanımı yönetebilirim, donup kalmam." },
  { no:19, dim:"Psikolojik Sağlamlık", text:"Dikkatim dağıldığında 1-2 dakika içinde derse geri dönebilirim." },
  { no:20, dim:"Psikolojik Sağlamlık", text:"Kötü bir deneme sonucunu kişiliğime değil çalışma yöntemime yorarım." },
  { no:21, dim:"Psikolojik Sağlamlık", text:"Başkalarının netleri ile kendimi sürekli kıyaslamam." },
  { no:22, dim:"Psikolojik Sağlamlık", text:"Çalıştıkça ilerlediğimi görüyorum ve emeğimin karşılığını alacağıma inanıyorum." },
  { no:23, dim:"Zaman ve Dikkat Yönetimi", text:"Çalışırken telefonumu sessize alıp gözümün önünden kaldırırım." },
  { no:24, dim:"Zaman ve Dikkat Yönetimi", text:"40-50 dakika odaklanıp kısa mola vererek çalışabilirim." },
  { no:25, dim:"Zaman ve Dikkat Yönetimi", text:"Günlük planıma ortalama %70 oranında uyabilirim." },
  { no:26, dim:"Zaman ve Dikkat Yönetimi", text:"Ders çalışma zamanım geldiğinde kısa süre içinde masaya otururum." },
  { no:27, dim:"Zaman ve Dikkat Yönetimi", text:"Uyku saatim düzenlidir." },
  { no:28, dim:"Destekleyici Ortam ve Kaynaklar", text:"Evde sessiz, masası ve ışığı uygun sabit bir çalışma yerim var." },
  { no:29, dim:"Destekleyici Ortam ve Kaynaklar", text:"Anlamadığımda öğretmenimden veya bir arkadaşımdan yardım istemekten çekinmem." },
  { no:30, dim:"Destekleyici Ortam ve Kaynaklar", text:"Ailem çalışma saatlerime saygı gösterir ve ev düzenini buna göre ayarlar." },
  { no:31, dim:"Destekleyici Ortam ve Kaynaklar", text:"Düzenli deneme ve yeterli kaynağa ulaşabiliyorum." },
  { no:32, dim:"Destekleyici Ortam ve Kaynaklar", text:"Haftada en az bir gün dinlenmek ve sevdiğim bir şey yapmak için zamanım var." },
];

const SUGGESTIONS = {
  "Bilişsel Hazırbulunuşluk": {
    "Düşük Seviye": { s: "Temel konularda eksiklerin var. Yeni nesil sorulardan önce temel kazanım testlerine ağırlık vermelisin.", p: "Öğrencinin geçmiş yıl eksiklerini kapatması için temel seviye kaynaklarla desteklenmesi önemlidir.", c: "Öncelikle 7. sınıf eksik analizi yapılmalı. Kazanım kavrama testleri ile temel atılmadan zorlayıcı yayınlara geçilmemeli." },
    "Orta Seviye": { s: "Temelin fena değil ancak okuduğunu anlama ve grafik yorumlamada pratiğe ihtiyacın var.", p: "Yeni nesil soru çözümlerine yavaş yavaş geçmeli, çözemediği sorularda moral motivasyonu sağlanmalı.", c: "Paragraf ve mantık muhakeme rutini oluşturulmalı. Soru kökü okuma teknikleri üzerine çalışılmalı." },
    "Yüksek Seviye": { s: "Bilişsel olarak LGS'ye oldukça hazırsın. Bol bol ileri seviye yeni nesil soru çözebilirsin.", p: "Öğrencinin potansiyeli yüksek, zorlayıcı denemelerle süreç desteklenmeli.", c: "İleri seviye kaynaklar önerilmeli, net dalgalanmalarına karşı deneme analizi becerisi pekiştirilmeli." }
  },
  "Çalışma ve Özdüzenleme": {
    "Düşük Seviye": { s: "Henüz bir çalışma rutini oluşturamamışsın. Haftalık basit bir planla başlamalı ve çalışma masanı düzenlemelisin.", p: "Çocuğun günlük ders çalışma rutini kazanması için günlük 40 dk - 1 saatlik sabit çalışma saatleri belirlenmeli.", c: "Günlük/Haftalık plan hazırlama becerisi kazandırılmalı. Pomodoro tekniği öğretilerek masaya oturma süresi uzatılmalı." },
    "Orta Seviye": { s: "Belli bir düzenin var ama bazen planlarına uyamıyorsun. Özellikle yanlış sorularına geri dönmeyi alışkanlık edinmelisin.", p: "Çalışıyor ancak verimi dalgalanabiliyor. Çözemediği soruları biriktirip sorması konusunda teşvik edin.", c: 'Yanlış defteri uygulaması başlatılmalı. "Çalışıyorum ama netlerim artmıyor" hissini önlemek için verimli ders çalışma teknikleri hatırlatılmalı.' },
    "Yüksek Seviye": { s: "Harika! Hem planlı çalışıyor hem de yanlışlarından öğreniyorsun. Bu disiplini yıl boyu korumalısın.", p: "Öğrencinin harika bir öz disiplini var. Sadece aşırı yorulmaması için dinlenme zamanlarına dikkat edin.", c: "Mevcut sistemini koruması desteklenmeli. Süreç odaklı geri bildirimlerle içsel motivasyonu canlı tutulmalı." }
  },
  "Hedef ve İçsel Motivasyon": {
    "Düşük Seviye": { s: "Neden LGS'ye çalıştığın konusunda kafan karışık olabilir. Önce lise türlerini araştırmalı ve kendine bir hedef lise seçmelisin.", p: "Sınavın amacı ve lise hedefleri hakkında sohbet edilmeli ancak baskı kurulmamalı.", c: "Lise tanıtımları, meslek envanterleri veya hedef belirleme etkinlikleri yapılmalı. Dışsal motivasyon unsurları ile başlangıç yapılabilir." },
    "Orta Seviye": { s: "Hedeflerin var ancak zorlandığında çabuk pes edebiliyorsun. Hedefini masana asmak iyi bir başlangıç olabilir.", p: "Çabası takdir edilmeli, sadece sonuca değil sürece odaklanılmalı.", c: "Kısa vadeli (haftalık/aylık) mini hedefler belirlenerek başarma hissi tattırılmalı." },
    "Yüksek Seviye": { s: "Ne istediğini çok iyi biliyorsun ve zorluklar karşısında pes etmiyorsun. Bu gücün seni başarıya götürecek.", p: "Motivasyonu çok güçlü, stres yönetimi konusunda destek olmak yeterli.", c: "Hedefinin ulaşılabilirliği kontrol edilip, gerçekçi beklentilerle süreci yönetmesi sağlanmalı." }
  },
  "Psikolojik Sağlamlık": {
    "Düşük Seviye": { s: "Deneme sınavları seni çok kaygılandırıyor ve başkalarıyla kendini sık kıyaslıyorsun. Kendi gelişimine odaklanmalısın.", p: "Evde kıyaslama içeren cümlelerden kesinlikle kaçınılmalı, koşulsuz sevgi vurgulanmalı.", c: "Sınav kaygısı ve bilişsel çarpıtmalar üzerine bireysel görüşmeler planlanmalı." },
    "Orta Seviye": { s: "Genelde iyisin ama kötü bir deneme sonrası toparlanman zaman alıyor. Kötü sonuçların eksik görme fırsatı olduğunu unutma.", p: "Deneme sonuçları düşük geldiğinde eleştirmek yerine 'Neleri düzeltmeliyiz?' yaklaşımı benimsenmeli.", c: "Sınavın bir kişilik testi olmadığı, akademik bir ölçüm olduğu farkındalığı kazandırılmalı." },
    "Yüksek Seviye": { s: "Psikolojik olarak çok güçlüsün. Hatalarından ders alıp yoluna devam edebiliyorsun.", p: "Duygusal dayanıklılığı yüksek, sağlıklı iletişiminiz devam etmeli.", c: "Akranlarına olumlu rol model olması sağlanabilir, zorluklarla başa çıkma stratejileri pekiştirilebilir." }
  },
  "Zaman ve Dikkat Yönetimi": {
    "Düşük Seviye": { s: "Çalışırken çok çabuk dikkatin dağılıyor. Uyku düzenini kurmalı ve telefon/tablet gibi ekranları çalışma alanından uzaklaştırmalısın.", p: "Ekran süresi kısıtlanmalı, uyku düzeni sağlanmalı. Çalışma odasında dikkat dağıtıcılar azaltılmalı.", c: "Dikkat toplama egzersizleri ve uyku/beslenme hijyeni konularında psiko-eğitim verilmeli." },
    "Orta Seviye": { s: "Zaman zaman odaklanabiliyorsun ama telefon vb. faktörler seni bölüyor. Kısa periyotlar (örn. 30 dk çalış, 10 dk mola) halinde çalışmayı dene.", p: "Mola zamanlarında teknoloji kullanımına süre sınırı getirilebilir.", c: "Zaman hırsızları etkinliği yapılarak farkındalık sağlanmalı, Pomodoro tekniği öğretilmeli." },
    "Yüksek Seviye": { s: "Zamanını ve dikkatini çok iyi yönetiyorsun. Sınav anı süre yönetimi taktikleriyle bu becerini taçlandır.", p: "Zaman yönetimi becerisi gelişmiş, mevcut düzeni desteklenmeli.", c: "Sınavda branşlar arası süre dağılımı ve turlama tekniği çalışılabilir." }
  },
  "Destekleyici Ortam ve Kaynaklar": {
    "Düşük Seviye": { s: "Çalışma ortamın veya materyallerin yeterli değil. Neye ihtiyacın olduğunu ailene ve öğretmenlerine net bir şekilde söylemelisin.", p: "Öğrenciye evde sabit, sessiz bir çalışma alanı yaratılmalı. Aile içi ses seviyesine dikkat edilmeli.", c: "Öğrencinin kaynak veya fiziki imkansızlıkları varsa okul yönetimi ve aile ile işbirliği yapılarak çözülmeli." },
    "Orta Seviye": { s: "Ortamın fena değil ama bazen çevrenden yeterince destek istemiyorsun. Sorularını öğretmenlerine sormaktan çekinme.", p: "Öğrencinin sosyal ve hobi zamanlarına da saygı duyularak dengeli bir ev ortamı sağlanmalı.", c: "Soru sorma ve yardım isteme becerisi (öz savunuculuk) geliştirilmeli." },
    "Yüksek Seviye": { s: "Hem çalışma ortamın iyi hem de gerektiğinde doğru kişilerden yardım alabiliyorsun. Bu imkanları verimli kullanmaya devam et.", p: "Sağladığınız destekleyici iklim sürece büyük katkı sağlıyor, devam ettirin.", c: "Ailenin olumlu desteği takdir edilmeli, okul-aile işbirliği aktif tutulmalı." }
  }
};

function getLevel(avg) {
  if(avg < 2.34) return "Düşük Seviye";
  if(avg < 3.67) return "Orta Seviye";
  return "Yüksek Seviye";
}

function getDimLevel(avg, hasLowItems) {
  // Seviye düşürme (ceza) kuralı iptal edildi. 
  // Artık sadece matematiksel ortalamaya göre seviye gösterilecek.
  // Uyarı maddeleri (1 ve 2 puanlar) yine de listelenecek.
  return getLevel(avg);
}

export default function App() {
  const [answers, setAnswers] = useState({});
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [studentGoal, setStudentGoal] = useState("");
  const [tab, setTab] = useState("form");
  const [subTab, setSubTab] = useState("counselor");
  const [printMode, setPrintMode] = useState(null);
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLinkModal, setAdminLinkModal] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  
  const [toast, setToast] = useState({ show: false, msg: "", isError: false });

  const [classList, setClassList] = useState(()=> {
    try{ return JSON.parse(localStorage.getItem("sa_class")||"[]")}catch{return []}
  });

  const showToast = (msg, isError = false) => {
    setToast({ show: true, msg, isError });
    setTimeout(() => setToast({ show: false, msg: "", isError: false }), 3000);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get("data");
    const adminParam = params.get("admin");

    if (adminParam === "1") {
      setIsAdmin(true);
    }

    if (dataParam) {
      try {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(dataParam))));
        if (decoded.answers && decoded.studentName) {
          setAnswers(decoded.answers);
          setStudentName(decoded.studentName);
          setStudentClass(decoded.studentClass || "");
          setStudentGoal(decoded.studentGoal || "");
          setTab("results");
          setIsAdmin(true); 
          setSubTab("counselor");
          showToast("Öğrenci verileri başarıyla yüklendi.");
        }
      } catch (e) {
        console.error("Veri çözme hatası:", e);
        showToast("Linkteki veriler okunamadı.", true);
      }
    }
  }, []);

  useEffect(()=>{ localStorage.setItem("sa_class", JSON.stringify(classList)) }, [classList]);

  const scores = useMemo(()=>{
    const dimScores = {};
    DIMENSIONS.forEach(d=>{
      const vals = d.items.map(no=> answers[no]).filter(v=> v!=null);
      dimScores[d.name] = vals.length? vals.reduce((a,b)=>a+b,0)/vals.length : 0;
    });
    const allVals = Object.values(answers);
    const general = allVals.length? allVals.reduce((a,b)=>a+b,0)/allVals.length : 0;
    return { dimScores, general };
  }, [answers]);

  const lowItems = useMemo(() => ITEMS.filter(it=> answers[it.no] && answers[it.no] <=2), [answers]);

  const radarData = useMemo(() => {
    return DIMENSIONS.map(d => ({
      subject: d.name,
      A: scores.dimScores[d.name] || 0,
      fullMark: 5,
    }));
  }, [scores]);

  useEffect(()=>{
    if(printMode){
      const t = setTimeout(()=> window.print(), 500);
      const after = ()=> setPrintMode(null);
      window.addEventListener("afterprint", after, {once:true});
      return ()=> { clearTimeout(t); window.removeEventListener("afterprint", after); }
    }
  }, [printMode]);

  const copyToClipboard = (text) => {
    // Eski usül güvenilir kopyalama (iframe ve sandbox sorunlarını aşar)
    const textArea = document.createElement("textarea");
    textArea.value = text;
    // Ekranda görünmemesi için
    textArea.style.position = "fixed";
    textArea.style.top = "-9999px";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      const successful = document.execCommand('copy');
      if(successful) {
        setIsCopied(true);
        showToast("Link başarıyla panoya kopyalandı!");
        setTimeout(() => setIsCopied(false), 2000);
      } else {
        throw new Error('Kopyalama başarısız');
      }
    } catch (err) {
      console.error('Fallback kopyalama hatası:', err);
      showToast("Link kopyalanamadı, lütfen manuel kopyalayın.", true);
    }
    document.body.removeChild(textArea);
  };

  const handleStudentSubmit = () => {
    if(!studentName || Object.keys(answers).length < 32) {
      showToast("Lütfen adınızı girin ve tüm soruları yanıtlayın.", true);
      return;
    }
    
    const payload = {
      studentName,
      studentClass,
      studentGoal,
      answers
    };
    
    try {
      const encodedData = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      const currentUrl = window.location.origin + window.location.pathname;
      const shareLink = `${currentUrl}?data=${encodedData}&admin=1`;
      
      setAdminLinkModal(shareLink);
      setTab("results");

      /* --- GOOGLE SCRIPT ENTEGRASYONU --- */
      // 2. Aşamada alacağınız Web App URL'sini aşağıdaki tırnakların içine yapıştırın.
      const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxrQeqEDbKnWwcXlAoAwdHYQXJsRU3zzR34LqpLWpkq9f9m210_VBDcFlsB_0uTrfA-Mg/exec"; 
      
      if (GOOGLE_SCRIPT_URL) {
        setIsSendingEmail(true);
        showToast("Sonuçlarınız kaydedildi. Öğretmeninize iletiliyor...");
        
        // CORS takılmalarını aşmak için text/plain kullanıyoruz
        fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({
            studentName,
            studentClass,
            studentGoal,
            adminLink: shareLink
          })
        }).then(() => {
          setIsSendingEmail(false);
          showToast("Rapor başarıyla öğretmeninize e-posta ile iletildi!");
        }).catch(err => {
          setIsSendingEmail(false);
          showToast("E-posta arka planda iletilemedi. Lütfen linki kopyalayarak gönderin.", true);
        });
      } else {
        showToast("Sonuçlarınız başarıyla kaydedildi!");
      }
      
    } catch (e) {
      showToast("Veriler şifrelenirken bir hata oluştu.", true);
    }
  };

  const fillRandomly = () => {
    const randomAnswers = {};
    for (let i = 1; i <= 32; i++) {
      randomAnswers[i] = Math.floor(Math.random() * 5) + 1;
    }
    setAnswers(randomAnswers);
    if (!studentName) setStudentName("Ahmet Yılmaz");
    if (!studentClass) setStudentClass("8/A");
    if (!studentGoal) setStudentGoal("Fen Lisesi");
    showToast("Test rastgele verilerle dolduruldu!");
  };

  const addToClass = () => {
    if(!studentName || Object.keys(answers).length < 32) {
      showToast("Sınıfa eklemeden önce 32 maddeyi ve öğrenci adını doldurun.", true);
      return;
    }
    setClassList([...classList, { 
      name: studentName, 
      classInfo: studentClass,
      date: new Date().toLocaleDateString("tr-TR"), 
      scores: scores.dimScores, 
      general: scores.general, 
      answers 
    }].slice(-30));
    setTab("class");
    showToast(`${studentName} sınıf listesine eklendi.`);
  };

  const generateAIAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const apiKey = ""; // Canvas ortamında API key enjekte edilir
      if (!apiKey) {
        // Fallback simülasyonu API key yoksa
        setTimeout(() => {
          setAiAnalysis("Gemini AI API bağlantısı kurulu değil. Lütfen geçerli bir API anahtarı ekleyin. \n\n**Örnek Sentez:** Öğrencinin bilişsel hazırbulunuşluğu yüksek olsa da zaman yönetimi boyutunda ciddi riskleri bulunmaktadır. Özellikle ekran süresi kısıtlaması odaklanmayı artıracaktır.");
          setIsAnalyzing(false);
        }, 1500);
        return;
      }
      
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const scoresText = DIMENSIONS.map(d => `${d.name}: ${scores.dimScores[d.name].toFixed(2)}/5.00`).join(", ");
      const lowItemsText = lowItems.length > 0 ? lowItems.map(it => `"${it.text}"`).join(", ") : "Önemli bir eksik tespit edilmedi.";

      const systemPrompt = "Sen uzman bir okul psikolojik danışmanı ve eğitim koçusun. Sana öğrencinin LGS hazırlık test sonuçları verilecek. Verileri pedagojik olarak sentezleyerek rehber öğretmene kısa, profesyonel bir 'Öğrenci Sentezi ve İlk Müdahale Önerisi' sun. Yanıtını maksimum 2-3 paragraf tut, akademik bir dil kullan ve maddeleme/vurgu işaretleri ile kolay okunabilir hale getir.";
      const userQuery = `Öğrenci: ${studentName || "Belirtilmedi"}. Hedef: ${studentGoal || "Belirtilmedi"}. 
Genel Skor: ${scores.general.toFixed(2)}/5.00.
Boyut Skorları: ${scoresText}.
Öğrencinin en çok zorlandığı (1 veya 2 puan verdiği) spesifik maddeler: ${lowItemsText}.
Lütfen bu verileri analiz et.`;

      const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      const candidate = result.candidates?.[0];
      
      if (candidate && candidate.content?.parts?.[0]?.text) {
        setAiAnalysis(candidate.content.parts[0].text);
      } else {
        showToast("AI yanıtı alınamadı.", true);
      }
    } catch (err) {
      console.error(err);
      showToast("AI ile bağlantı kurulamadı.", true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / 32) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 pb-20">
      
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-xl text-sm font-medium transition-all duration-300 ${toast.isError ? "bg-red-600 text-white" : "bg-green-600 text-white"}`}>
          {toast.isError ? <Activity size={18} /> : <CheckCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Print CSS */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #print-area, #print-area * { visibility: visible !important; }
          #print-area { position: absolute !important; left:0; top:0; width:100%; padding:0; margin:0; background:white; }
          .no-break { page-break-inside: avoid; }
          .print-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
          @page { margin: 15mm; }
        }
      `}</style>

      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-[#1F4E79] to-blue-900 text-white shadow-lg print:hidden">
        <div className="max-w-5xl mx-auto p-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            {/* Animated Radar Logo */}
            <div className="relative w-14 h-14 bg-blue-950 rounded-full flex items-center justify-center border-2 border-blue-400/30 overflow-hidden shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <div className="absolute inset-0 rounded-full border border-blue-400/20 m-1"></div>
              <div className="absolute inset-0 rounded-full border border-blue-400/10 m-3"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-blue-400/20"></div>
              <div className="absolute left-1/2 top-0 w-[1px] h-full bg-blue-400/20"></div>
              <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_70%,rgba(59,130,246,0.8)_100%)] animate-[spin_3s_linear_infinite] origin-center rounded-full"></div>
              <span className="relative z-10 text-xl font-black tracking-tighter text-blue-100 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">SA</span>
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                SA LGS Radar Sistemi
              </h1>
              <p className="text-sm text-blue-200 font-medium opacity-90 flex items-center gap-2 mt-1">
                <Target size={14}/> 6 Boyut 32 Madde <span className="opacity-50">|</span> Dr. Serkan ALTUNTAŞ Psikolojik Danışman
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
               <div className="text-xs text-blue-200 font-medium">Tamamlanma Oranı</div>
               <div className="text-lg font-bold">{progressPercent}%</div>
             </div>
             <div className="w-12 h-12 rounded-full border-4 border-blue-800 flex items-center justify-center bg-blue-900/50 relative overflow-hidden">
                <div className="absolute bottom-0 w-full bg-blue-400 transition-all duration-500 ease-out" style={{height: `${progressPercent}%`}}></div>
                <span className="relative z-10 text-xs font-bold text-white mix-blend-difference">{answeredCount}/32</span>
             </div>
          </div>
        </div>
      </header>

      {/* Tabs (Only visible for Admin/Teacher) */}
      {!printMode && isAdmin && (
        <nav className="max-w-5xl mx-auto mt-6 px-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {[
            {id:"form", label:"Bireysel Form", icon: <User size={18}/>},
            {id:"results", label:"Analiz ve Sonuçlar", icon: <BarChart3 size={18}/>},
            {id:"class", label:"Sınıf Paneli", icon: <Users size={18}/>},
          ].map(t=>(
            <button 
              key={t.id} 
              onClick={()=> setTab(t.id)} 
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold whitespace-nowrap transition-all shadow-sm
                ${tab===t.id 
                  ? "bg-[#1F4E79] text-white shadow-md shadow-blue-900/20 scale-100" 
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200 scale-95 hover:scale-100"}`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </nav>
      )}

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto p-4 mt-2">
        
        {/* Form View */}
        {tab==="form" && (
          <div className="space-y-6">
            
            {/* Student Info Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4 text-[#1F4E79]">
                <Shield size={24} className="text-blue-500" />
                <h2 className="text-xl font-black">Öğrenci Bilgileri</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Adı Soyadı</label>
                  <input 
                    value={studentName} 
                    onChange={e=> setStudentName(e.target.value)} 
                    placeholder="Örn: Ayşe Yılmaz" 
                    className="w-full border-2 border-slate-200 focus:border-[#1F4E79] rounded-xl p-3.5 outline-none transition-colors bg-slate-50 focus:bg-white font-medium" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Sınıfı / Şubesi</label>
                  <input 
                    value={studentClass} 
                    onChange={e=> setStudentClass(e.target.value)} 
                    placeholder="Örn: 8/A" 
                    className="w-full border-2 border-slate-200 focus:border-[#1F4E79] rounded-xl p-3.5 outline-none transition-colors bg-slate-50 focus:bg-white font-medium" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">Hedef Lisesi</label>
                  <input 
                    value={studentGoal} 
                    onChange={e=> setStudentGoal(e.target.value)} 
                    placeholder="Örn: Fen Lisesi / puanımf" 
                    className="w-full border-2 border-slate-200 focus:border-[#1F4E79] rounded-xl p-3.5 outline-none transition-colors bg-slate-50 focus:bg-white font-medium" 
                  />
                </div>
              </div>
            </div>

            {/* Yeni Eklenen Açıklama Bölümü */}
            <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-5 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Info size={22} className="text-blue-600" />
                <h3 className="text-lg font-black text-blue-900">Açıklama</h3>
              </div>
              <p className="text-slate-700 font-medium text-[15px] mb-5 leading-relaxed">
                Değerli öğrenciler; her bir maddeyi olmak istediğiniz duruma göre değil, <strong className="text-blue-800">şu an olduğunuz duruma göre</strong> doldurunuz. En iyi sonuçlar dürüst cevaplardan gelir.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold text-slate-600">
                <span className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg border-2 border-green-200 flex items-center justify-center text-xs text-green-600 bg-white">1</div> Hiç Katılmıyorum</span>
                <span className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg border-2 border-green-200 flex items-center justify-center text-xs text-green-600 bg-white">2</div> Katılmıyorum</span>
                <span className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg border-2 border-green-200 flex items-center justify-center text-xs text-green-600 bg-white">3</div> Kararsızım</span>
                <span className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg border-2 border-green-200 flex items-center justify-center text-xs text-green-600 bg-white">4</div> Katılıyorum</span>
                <span className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg border-2 border-green-200 flex items-center justify-center text-xs text-green-600 bg-white">5</div> Tamamen Katılıyorum</span>
              </div>
            </div>

            {/* Questions by Dimension */}
            {DIMENSIONS.map((dim, dimIndex) => (
              <div key={dim.key} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                  <h3 className="font-black text-lg text-slate-800 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-sm">{dimIndex+1}</span>
                    {dim.name.split(" ").filter(w => w.toLowerCase() !== "ve").map(w => w[0].toLocaleUpperCase('tr-TR') + ".").join("")} Boyutu
                  </h3>
                  <div className="text-xs font-bold text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
                    {dim.items.filter(no => answers[no]).length} / {dim.items.length} Yanıt
                  </div>
                </div>
                
                <div className="p-2 sm:p-6 divide-y divide-slate-100">
                  {dim.items.map(no => {
                    const item = ITEMS.find(i => i.no === no);
                    const isSelected = answers[no] !== undefined;
                    return (
                      <div key={no} className={`flex flex-col xl:flex-row xl:items-center justify-between p-4 rounded-xl transition-colors ${isSelected ? 'bg-blue-50/30' : 'hover:bg-slate-50'}`}>
                        <span className="flex-1 pr-6 text-slate-700 font-medium leading-relaxed mb-4 xl:mb-0 text-[15px]">
                          <b className="text-blue-900/50 mr-2">{no}.</b> {item.text}
                        </span>
                        
                        <div className="flex gap-2 sm:gap-3 md:gap-4 justify-between sm:justify-end w-full xl:w-auto px-1 sm:px-0 flex-shrink-0">
                          {[
                            { v: 1, label: "Hiç Katılmıyorum", color: "hover:border-green-400 hover:bg-green-50", active: "bg-green-500 border-green-500 text-white shadow-md shadow-green-200" },
                            { v: 2, label: "Katılmıyorum", color: "hover:border-green-400 hover:bg-green-50", active: "bg-green-500 border-green-500 text-white shadow-md shadow-green-200" },
                            { v: 3, label: "Kararsızım", color: "hover:border-green-400 hover:bg-green-50", active: "bg-green-500 border-green-500 text-white shadow-md shadow-green-200" },
                            { v: 4, label: "Katılıyorum", color: "hover:border-green-400 hover:bg-green-50", active: "bg-green-500 border-green-500 text-white shadow-md shadow-green-200" },
                            { v: 5, label: "Tamamen Katılıyorum", color: "hover:border-green-400 hover:bg-green-50", active: "bg-green-500 border-green-500 text-white shadow-md shadow-green-200" }
                          ].map(opt => (
                            <label 
                              key={opt.v} 
                              title={opt.label}
                              className={`
                                relative flex items-center justify-center cursor-pointer transition-all duration-200 select-none
                                w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border-2 font-bold text-lg
                                ${answers[no] === opt.v ? opt.active + " scale-110 z-10" : "bg-white border-slate-200 text-slate-400 " + opt.color}
                              `}
                            >
                              <input 
                                type="radio" 
                                className="hidden" 
                                checked={answers[no] === opt.v} 
                                onChange={() => setAnswers({...answers, [no]: opt.v})} 
                              />
                              {opt.v}
                            </label>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            <div className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] z-40 print:hidden">
              <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => { if(window.confirm("Tüm cevapları silmek istediğinize emin misiniz?")) setAnswers({}) }} 
                    className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    title="Formu Temizle"
                  >
                    <Trash2 size={20} />
                  </button>
                  
                  
                   
                    
                   
                   
                 
                  
                 
                </div>

                {isAdmin ? (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setTab("results")} 
                      disabled={answeredCount < 32}
                      className="bg-[#1F4E79] hover:bg-blue-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-blue-900/20"
                    >
                      Sonuçları Gör <ChevronRight size={18} />
                    </button>
                    <button 
                      onClick={addToClass} 
                      className="bg-white hover:bg-slate-50 border-2 border-[#1F4E79] text-[#1F4E79] px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors"
                    >
                      <Save size={18}/> Sınıfa Kaydet
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={handleStudentSubmit} 
                    disabled={answeredCount < 32 || !studentName}
                    className="w-full sm:w-auto bg-green-600 hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-8 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-600/30"
                  >
                    <Save size={20} /> Formu Kaydet ve Gönder
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results View */}
        {tab==="results" && (
          <div className="space-y-6">
            
            {/* Student Generation Success Modal / Notice */}
            {!isAdmin && adminLinkModal && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {isSendingEmail ? <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div> : <CheckCircle size={32} />}
                </div>
                <h3 className="text-xl font-black text-green-800 mb-2">
                  {isSendingEmail ? "Psikolojik Danışmanınıza İletiliyor..." : "Harika, test tamamlandı!"}
                </h3>
                <p className="text-green-700 max-w-lg mx-auto font-medium">
                  {isSendingEmail 
                    ? "Sonuçların okul psikolojik danışmanına otomatik olarak gönderiliyor, lütfen bekleyin." 
                    : "Sonuçların ve gelişim raporun oluşturuldu. Okul psikolojik danışmanından bilgi alabilirsin."}
                </p>
              </div>
            )}

            {/* Sub Tabs (Admin Only) */}
            {isAdmin && (
              <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-sm border border-slate-200 overflow-x-auto">
                {[
                  {id:"counselor", label:"Rehberlik Servisi", icon:<Shield size={16}/>},
                  {id:"student", label:"Öğrenci Raporu", icon:<User size={16}/>},
                  {id:"parent", label:"Veli Raporu", icon:<Users size={16}/>},
                ].map(t=>(
                  <button 
                    key={t.id} 
                    onClick={()=> setSubTab(t.id)} 
                    className={`flex-1 flex justify-center items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap
                      ${subTab===t.id?"bg-[#1F4E79] text-white shadow-md":"bg-transparent text-slate-500 hover:bg-slate-100"}`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Report Header */}
              <div className="bg-slate-50 border-b border-slate-200 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-black text-[#1F4E79]">{studentName}</h2>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    {studentClass && <span className="bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">{studentClass}</span>}
                    {studentGoal && <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold"><Target size={12} className="inline mr-1"/>{studentGoal}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="text-center bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm w-full md:w-auto">
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Genel Radar Skoru</div>
                    <div className="text-3xl font-black text-[#1F4E79] mt-1">{scores.general.toFixed(2)} <span className="text-sm font-medium text-slate-400">/ 5.00</span></div>
                  </div>
                  {isAdmin && (
                    <button 
                      onClick={()=> setPrintMode(subTab)} 
                      className="hidden md:flex bg-slate-800 hover:bg-slate-900 text-white p-4 rounded-2xl shadow-lg transition-colors"
                      title="Raporu Yazdır / PDF Kaydet"
                    >
                      <Printer size={24} />
                    </button>
                  )}
                </div>
              </div>

              <div className="p-0 sm:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left Col: Chart & AI Analysis */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Radar Chart */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative h-[350px]">
                    <h3 className="text-sm font-bold text-center text-slate-500 uppercase tracking-wider mb-2">Gelişim Profili Radarı</h3>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="subject" tick={{fill: '#64748b', fontSize: 10, fontWeight: 'bold'}} />
                        <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{fill: '#94a3b8', fontSize: 10}} />
                        <Radar name="Skor" dataKey="A" stroke="#3b82f6" strokeWidth={3} fill="#60a5fa" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Gemini AI Synthesis (Counselor Only) */}
                  {isAdmin && subTab === "counselor" && (
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden">
                      <div className="absolute -top-4 -right-4 p-4 opacity-10 pointer-events-none">
                        <Sparkles size={120} />
                      </div>
                      <div className="relative z-10">
                        <h4 className="text-base font-black text-indigo-900 mb-2 flex items-center gap-2">
                          <Sparkles size={18} className="text-indigo-600" />
                          Gemini AI Asistan
                        </h4>
                        <p className="text-indigo-700/80 text-xs font-medium mb-4 leading-relaxed">
                          Yapay zeka, öğrencinin puanlarını sentezleyerek pedagojik bir ilk müdahale önerisi hazırlar.
                        </p>
                        
                        {!aiAnalysis && !isAnalyzing && (
                          <button 
                            onClick={generateAIAnalysis}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md shadow-indigo-600/20 transition-colors flex items-center justify-center gap-2 text-sm"
                          >
                            <Sparkles size={16} />
                            Akıllı Analiz Oluştur
                          </button>
                        )}

                        {isAnalyzing && (
                          <div className="flex items-center justify-center gap-3 text-indigo-600 font-bold bg-white/60 p-4 rounded-xl text-sm">
                            <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                            Gemini analiz ediyor...
                          </div>
                        )}

                        {aiAnalysis && !isAnalyzing && (
                          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-indigo-100 text-slate-700 text-xs leading-relaxed shadow-inner">
                            <div className="prose prose-indigo prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: aiAnalysis.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/- /g, '• ') }} />
                            <button 
                              onClick={generateAIAnalysis}
                              className="mt-3 text-indigo-600 hover:text-indigo-800 text-[11px] font-bold flex items-center gap-1 transition-colors"
                            >
                              <RefreshCcw size={12} /> Yeniden Oluştur
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Col: Dimensions Data */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {DIMENSIONS.map((d, i) => {
                    const avg = scores.dimScores[d.name] || 0;
                    const dimLowItems = d.items.map(no => ({ no, text: ITEMS.find(it=>it.no===no).text, val: answers[no] })).filter(item => item.val <= 2);
                    const finalLevel = getDimLevel(avg, dimLowItems.length > 0);
                    
                    const levelColors = {
                      "Düşük Seviye": "bg-red-50 border-red-200 text-red-800",
                      "Orta Seviye": "bg-amber-50 border-amber-200 text-amber-800",
                      "Yüksek Seviye": "bg-emerald-50 border-emerald-200 text-emerald-800"
                    };
                    const barColors = {
                      "Düşük Seviye": "bg-red-500",
                      "Orta Seviye": "bg-amber-500",
                      "Yüksek Seviye": "bg-emerald-500"
                    };

                    let suggestionText = "";
                    if (isAdmin) {
                      if (subTab === "student") suggestionText = SUGGESTIONS[d.name][finalLevel].s;
                      if (subTab === "parent") suggestionText = SUGGESTIONS[d.name][finalLevel].p;
                      if (subTab === "counselor") suggestionText = SUGGESTIONS[d.name][finalLevel].c;
                    }

                    return (
                      <div key={d.key} className={`border rounded-2xl p-5 ${levelColors[finalLevel]} shadow-sm flex flex-col justify-between`}>
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-sm flex-1 pr-2">{i+1}. {d.name}</h3>
                            <span className="font-black text-lg">{avg.toFixed(2)}</span>
                          </div>
                          
                          <div className="w-full bg-white/50 rounded-full h-2 mb-3 overflow-hidden border border-black/5">
                            <div className={`h-2 rounded-full ${barColors[finalLevel]}`} style={{ width: `${(avg / 5) * 100}%` }}></div>
                          </div>
                          <div className="text-[10px] uppercase tracking-wider font-bold mb-3 opacity-70">{finalLevel}</div>
                          
                          {isAdmin && (
                            <div className="text-sm font-medium leading-relaxed opacity-90 mt-2 bg-white/40 p-3 rounded-xl border border-black/5">
                              {suggestionText}
                            </div>
                          )}
                        </div>

                        {/* Low Item Warnings based on role */}
                        {isAdmin && dimLowItems.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-black/10">
                            <div className="text-xs font-bold mb-2 flex items-center gap-1">
                              <Info size={14}/> 
                              {subTab === "student" && "Zayıf Halkalar (Öncelikli Odaklan):"}
                              {subTab === "parent" && "Evde Gözlemlenecek Kritik Davranışlar:"}
                              {subTab === "counselor" && "Nokta Atışı Müdahale Maddeleri:"}
                            </div>
                            <ul className="text-xs space-y-1.5 opacity-90">
                              {dimLowItems.map(item => (
                                <li key={item.no} className="flex gap-1">
                                  <span className="font-bold opacity-70">M{item.no}:</span> 
                                  <span className="line-clamp-2" title={item.text}>{item.text}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            {isAdmin && (
              <div className="flex justify-center md:hidden pb-10">
                <button 
                  onClick={()=> setPrintMode(subTab)} 
                  className="bg-slate-800 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 w-full justify-center shadow-lg"
                >
                  <Printer size={20} /> Raporu Yazdır / PDF Kaydet
                </button>
              </div>
            )}
          </div>
        )}

        {/* Class Panel View (Admin Only) */}
        {isAdmin && tab==="class" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-[#1F4E79] flex items-center gap-2">
                <Users size={24} className="text-blue-500" /> Sınıf Paneli 
                <span className="text-sm font-bold bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{classList.length} Kayıt</span>
              </h3>
            </div>
            
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-xs">
                  <tr>
                    <th className="px-4 py-3">Ad Soyad</th>
                    <th className="px-4 py-3">Sınıf</th>
                    <th className="px-4 py-3">Genel Skor</th>
                    <th className="px-4 py-3 hidden sm:table-cell">Tarih</th>
                    <th className="px-4 py-3 text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {classList.length === 0 ? (
                    <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">Henüz kaydedilmiş öğrenci bulunmuyor.</td></tr>
                  ) : (
                    classList.map((s,i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-3 font-bold text-slate-800">{s.name}</td>
                        <td className="px-4 py-3 text-slate-600">{s.classInfo || "-"}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-md font-bold text-xs ${getLevel(s.general)==="Düşük Seviye"?"bg-red-100 text-red-700": getLevel(s.general)==="Orta Seviye"?"bg-amber-100 text-amber-700":"bg-green-100 text-green-700"}`}>
                            {s.general.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 hidden sm:table-cell">{s.date}</td>
                        <td className="px-4 py-3 text-right">
                          <button 
                            onClick={()=>{
                              setAnswers(s.answers); setStudentName(s.name); setStudentClass(s.classInfo||""); setStudentGoal(s.studentGoal||""); setTab("results");
                            }}
                            className="text-blue-600 hover:text-blue-800 font-bold text-xs bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            İncele
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Print Layout Area */}
      {printMode && (
        <div id="print-area" className="text-slate-900 font-sans p-8 max-w-4xl mx-auto">
          {/* Print Header */}
          <div className="border-b-2 border-slate-800 pb-4 mb-6 flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-black uppercase tracking-tight">SA LGS Radar Envanteri</h1>
              <h2 className="text-lg font-bold text-slate-600 mt-1">
                {printMode==="student" ? "Öğrenci Gelişim Raporu" : printMode==="parent" ? "Veli Bilgilendirme Raporu" : "Rehberlik Servisi Sentez Raporu"}
              </h2>
            </div>
            <div className="text-right text-sm">
              <div className="font-bold">Tarih: {new Date().toLocaleDateString("tr-TR")}</div>
              <div>Genel Skor: <span className="font-black text-lg">{scores.general.toFixed(2)}</span> / 5.00</div>
            </div>
          </div>

          {/* Print Student Info */}
          <div className="flex gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex-1"><span className="text-xs font-bold text-slate-500 uppercase block">Öğrenci Adı</span><span className="font-bold">{studentName}</span></div>
            <div className="flex-1"><span className="text-xs font-bold text-slate-500 uppercase block">Sınıfı</span><span className="font-bold">{studentClass || "Belirtilmedi"}</span></div>
            <div className="flex-1"><span className="text-xs font-bold text-slate-500 uppercase block">Hedef Lisesi</span><span className="font-bold">{studentGoal || "Belirtilmedi"}</span></div>
          </div>

          {/* AI Analysis Print Block for Counselor */}
          {printMode === "counselor" && aiAnalysis && (
            <div className="mb-6 border border-slate-300 rounded-xl p-4 bg-slate-50">
              <h3 className="text-sm font-black uppercase mb-2 flex items-center gap-2"><Sparkles size={14}/> Gemini AI Öğrenci Sentezi</h3>
              <div className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: aiAnalysis.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/- /g, '• ') }} />
            </div>
          )}

          {/* Print Dimensions Grid */}
          <div className="print-grid">
            {DIMENSIONS.map((d, i) => {
              const avg = scores.dimScores[d.name] || 0;
              const dimLowItems = d.items.map(no => ({ no, text: ITEMS.find(it=>it.no===no).text, val: answers[no] })).filter(item => item.val <= 2);
              const finalLevel = getDimLevel(avg, dimLowItems.length > 0);
              
              let suggestionText = "";
              if (printMode === "student") suggestionText = SUGGESTIONS[d.name][finalLevel].s;
              if (printMode === "parent") suggestionText = SUGGESTIONS[d.name][finalLevel].p;
              if (printMode === "counselor") suggestionText = SUGGESTIONS[d.name][finalLevel].c;

              return (
                <div key={d.key} className="no-break border border-slate-300 rounded-xl p-4 mb-2 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <b className="text-sm">{i+1}. {d.name}</b>
                      <span className="font-black">{avg.toFixed(2)}</span>
                    </div>
                    <div className="text-[10px] font-bold uppercase text-slate-500 mb-2">{finalLevel}</div>
                    <p className="text-sm">{suggestionText}</p>
                  </div>
                  
                  {dimLowItems.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-200">
                      <div className="text-[10px] font-bold uppercase mb-1">
                        {printMode === "student" && "Zayıf Halkalar:"}
                        {printMode === "parent" && "Kritik Gözlem Maddeleri:"}
                        {printMode === "counselor" && "Müdahale Maddeleri:"}
                      </div>
                      <ul className="text-xs">
                        {dimLowItems.map(item => <li key={item.no} className="mb-0.5">• (M{item.no}) {item.text}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-8 text-center text-xs text-slate-400 font-medium">
            Bu rapor SA LGS Radar Sistemi tarafından pedagojik değerlendirme amacıyla oluşturulmuştur.
          </div>
        </div>
      )}
    </div>
  );
}