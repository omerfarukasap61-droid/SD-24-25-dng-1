// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum ve Dolaşım 1. Döngü 2. Grup Sınavı 24-25)
// NOT: Kaynak PDF'te "Tüm sorular standart ve doğru cevabı A seçeneğinde olacak şekilde sıralanmıştır" 
// ifadesi yer aldığı için, A şıkkı her zaman doğru cevap olarak ayarlanmıştır.

const questions = [
  {
    "qNumber": "1",
    "question": "Yetmiş sekiz yaşında 50 paket yıl sigara öyküsü olan ve 3 aydır kuru öksürük, nefes darlığı ve 10kg zayıflaması olan hasta birinci basamakta size geldiğinde hangi on tanı düşünür ve bu hastayı nasıl yönetirdiniz?",
    "options": [
      "Hastanın anamnezini derinleştirir. FM yapar, akciğer grafisi alırdım",
      "Akciğer kanseri düşünür, 2-3 basamak göğüs hastalıkları bölümüne gönderirdim",
      "Interstisyel Akciğer Hastalığı düşünür, 2-3 basamak göğüs hastalıkları bölümüne gönderirdim",
      "Kalp yetmezliği düşünür, 2-3. basamak Kardiyoloji bölümüne gönderirdim",
      "Akciğer Tüberkülozo düşünür. Verem Savaşa gönderirdim."
    ],
    "correctAnswer": "Hastanın anamnezini derinleştirir. FM yapar, akciğer grafisi alırdım"
  },
  {
    "qNumber": "2",
    "question": "Elli dört yaşında emekli öğretmen 60 paket yıl sigara içmiş. Şu anda HT tanısı konduğu için sigara bırakması söylenmiş. Hasta size bırakmak istediğini söyleyerek gelmiş. Bu hastada ilk ne yapardınız?",
    "options": [
      "Tütün anamnezini alırdım",
      "5R müdahelsinde bulunurdum",
      "Biyokimyasını çalışırdım",
      "Bupropion başlardım",
      "Soluk havasında CO ölçerdim"
    ],
    "correctAnswer": "Tütün anamnezini alırdım"
  },
  {
    "qNumber": "3",
    "question": "34 yaşında erkek hastanın astımı mevcut ve en iyi PEF değeri 625 L/dk dır. Bu hasta astım atak ile başvurduğunda aşağıdakilerden hangileri olursa hafif-orta astım atağıdır?\nI. Kalp hızı 122 atm/dk\nII. PEF değeri 250 L/dk\nIII. Oksijen saturasyonu %92\nIV. Kısa cümlelerle konuşur\nV. Solunum sayısı 28/dk",
    "options": [
      "III, IV, V",
      "II, III, IV, V",
      "I, II, III, IV, V",
      "II, III",
      "I, II"
    ],
    "correctAnswer": "III, IV, V"
  },
  {
    "qNumber": "4",
    "question": "Kronik öksürüğü olan hastalarda aşağıdakilerden hangisi ikinci basamağa yönlendirmemiz gereken uyarıcı (red flags) bulgulardan değildir?",
    "options": [
      "Reflü şikayeti",
      "Kan tükürmek",
      "Ses kısıklığı",
      "Kilo kaybı",
      "Sigara kullanımı"
    ],
    "correctAnswer": "Reflü şikayeti"
  },
  {
    "qNumber": "5",
    "question": "40 yaşında erkek hastayı sağ elinden tek bir yaban arısı sokuyor, 2 dakika içinde ellerinin içinde kaşıntı ve kızarıklık başlıyor ve acile geliyor, kollarında gövdesinde bacaklarında kırmızı kaşıntılı şişlikler ve alt dudağında şişlik görülüyor, ek şikayeti yok. Fizik muayenesinde solunum sesleri doğal, uvulası normal, tansiyon: 100/70 mmHg, SpO2:%98, nb: 88/dk, ss:18/dk saptanıyor. Hastaya ilk olarak hangi tedavinin verilmesi uygundur?",
    "options": [
      "Antihistaminik",
      "Sistemik steroid",
      "Serum fizyolojik intravenöz",
      "Adrenalin intramuskuler",
      "Adrenalin intravenöz"
    ],
    "correctAnswer": "Antihistaminik"
  },
  {
    "qNumber": "6",
    "question": "25 yaş kadın. 3 yıldır yıl boyu olan, tozla ve ilkbaharda artan, her gun olan hapşırık, burun akıntısı ve kaşıntısı şikayeti ile başvurdu. Hapşıık krizleri ile haftada 2-3 gece uykudan uyanması gerekiyormuş. Bu şikayetleri için hiç tedavi almamış. Deri prik testinde ev tozu akan pozitif saptandı. Bu hastada tedavide öncelikle hangi ilaç kullanılır?",
    "options": [
      "intranazal kortikosteroid",
      "oral antihistaminik",
      "intranazal antihistaminik",
      "lökotrien reseptör antagonisti",
      "sistemik steroid"
    ],
    "correctAnswer": "intranazal kortikosteroid"
  },
  {
    "qNumber": "7",
    "question": "Bronşektazi için hangisi doğrudur?",
    "options": [
      "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir",
      "Tubuler bronşektazide akciğerin ciddi yapısal hasarı olabilir",
      "Variköz bronşektazide en sık semptom yan ağrısı olabilir",
      "Kistik bronşektazide en sık semptom kuru ökrüsürük olabilir",
      "Kistik bronşektazi en sık üst lopları tutabilir"
    ],
    "correctAnswer": "Romatoid artritin akciğer tutulumunda bronşektazi görülebilir"
  },
  {
    "qNumber": "8",
    "question": "Yirmi altı yaşında banka memuru kadın hasta 10 yıldır sigara kullanmaktaymış. Polikliniğinize sigara bırakmak için başvurdu. Bu süre içerisinde 2 kez sigarayı en uzun 2 gün süre ile bırakmış. Yaz tatiline gidince arkadaş etkisi ile tekrar başlamış. başvuruda günlük 22 adet sigara içiyormuş Hastariın FNBT skoru :8 ve ilk sigarasını uyanır uyanmaz ilk 5 dakika içerisinde içiyormuş. Bu hasta için davranış tedavisine ek olarak aşağıdakilerden hangi tedaviyı eklerdiniz?",
    "options": [
      "Nikotin Bandı 21 mg/24 saatlik",
      "Nikotin pastili 2mg",
      "Nikotin sakızı 2mg",
      "Nikotin bandı 7mg/24 saatlik",
      "Nikotin bandı 14 mg/24 saatlik"
    ],
    "correctAnswer": "Nikotin Bandı 21 mg/24 saatlik"
  },
  {
    "qNumber": "9",
    "question": "Aşağıdakilerden hangisi rüptüre Kist Hidatik görüntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "10",
    "question": "Bağ Doku Hastalıkların'da en sık bronşektazi birlikteliği olan hangisidir?",
    "options": [
      "Sjögren",
      "RA",
      "SLE",
      "Dermatomiyozit",
      "Polikondritit"
    ],
    "correctAnswer": "Sjögren"
  },
  {
    "qNumber": "11",
    "question": "43 yaşında erkek hastanın 5 yıldır aralıklı öksürüğü var. Eşlik eden hırıltı, nefes darlığı, burun tıkanıklığı oluyor. Ev tozu ile şikayetleri artıyor. Sigara kullanımı yok. Solunum fonksiyon testinde bronkodilator oncesi; FEV1/FVC: %70, FEV1: 1.69 litre (%72), FVC: 2.42 lt (%80) olup bronkodilatör sonrası; FEV1/FVC: %73, FEV1: 1.93 litre (%83), FVC: 2.64 lt (%88) ve FEV1 değişimi %14 bulundu. Kanında eozinofil sayısı 340/mm3 ve balgamında eozinofil %5 olarak bulundu. Bu hastanın öncelikli tanısı aşağıdakilerden hangisidir?",
    "options": [
      "Astım",
      "Nonastmatik cozinofilik bronşit",
      "Öksürük hipersensitivite sendromu",
      "Kronik obstruktif akciğer hastalığı",
      "Üst hava yolu öksürük sendromu"
    ],
    "correctAnswer": "Astım"
  },
  {
    "qNumber": "12",
    "question": "Astım nedeni ile tedavi alan bir hasta ses kısıklığı ile başvurduğunda, aşağıdaki ilaç gruplarından hangisinin buna yol açma riski en yüksektir?",
    "options": [
      "Inhale kortikosteroidler",
      "Inhale uzun etkili beta2 agonistler",
      "Sistemik steroidler",
      "Inhale antikolinerjikler",
      "Inhale kısa etkili beta2 agonistler"
    ],
    "correctAnswer": "Inhale kortikosteroidler"
  },
  {
    "qNumber": "13",
    "question": "Astım hastasında hava yolu obstruksiyonunun postbronkodilatör yanıtlı (reversibl) olduğunun gösterilmesi için kullanılan parametrelerden hangısı doğrudur, hangisi reversibl obstruksiyonu gösterir?",
    "options": [
      "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında %12 ve 200 ml'lik artış olması",
      "4 haftalık inhale steroid sonrası FEV1 değerinde bazale göre %12 veya 200 ml artış olması",
      "İki hafta boyunca günde iki kez yapılan PEF tetkikinde ortalama günlük PEF değişkenliği<%10 olması",
      "Egzersiz provokasyon testinde FEV1'de bazale göre %10 ve 100 ml düşüş olması",
      "Metakolin ile yapılan bronş provokasyon testinde FEV1'de %12 düşüş olması"
    ],
    "correctAnswer": "Klinik kontroller sırasında, solunum yolu enfeksiyonu yokken, FEV1'de kontroller arasında %12 ve 200 ml'lik artış olması"
  },
  {
    "qNumber": "14",
    "question": "32 yaş kadın hastanın 5 yıldır astımı mevcut, astım tedavisi almıyor, astım tanısı kanıtlı, aile hekimine uzun süredir haftada 1-2 kez olan nefes darlığı, hırıltı şikayeti olması nedeniyle başvuruyor. Gece semptomu yok, solunum fonksiyon testi normal. Hastaya aşağıdakı tedavilerden hangisi ile başlanması en uygundur? (IKS: inhale kortikosteroid, LABA: uzun etkili beta agonist, SABA, kısa etkili beta agonist)",
    "options": [
      "Gereğinde düşük doz IKS- Formoterol",
      "Düşük doz IKS-LABA",
      "Gereğinde düşük doz IKS- LABA",
      "Düşük doz IKS- Formoterol",
      "Gereğinde SABA"
    ],
    "correctAnswer": "Gereğinde düşük doz IKS- Formoterol"
  },
  {
    "qNumber": "15",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı pH<7,2",
      "Plevral sıvı LDH 150IU",
      "Plevral sıvı Htc %68",
      "Plevral kolesterol>20mg/dl",
      "Plevral glukoz> 150mg/dl"
    ],
    "correctAnswer": "Plevral sıvı pH<7,2"
  },
  {
    "qNumber": "16",
    "question": "Küçük hücreli dışı akciğer kanserinin medikal tedavisinde aşağıdakilerden hangisi kullanılmaz?",
    "options": [
      "Irinotekan",
      "Gemsitabine",
      "Paxitaksel",
      "Vinorelbine",
      "Pemetrexate"
    ],
    "correctAnswer": "Irinotekan"
  },
  {
    "qNumber": "17",
    "question": "65 yaşında, erkek hasta acil servise başvurdu. Hastanın hikayesinde, birkaç gündür süren artmış öksürük, nefes darlığı ve sarı-yeşil renkli balgam çıkarma şikayetleri bulunuyor. Ateşi 38.5°C'ye kadar çıkmış ve genel halsizlik mevcut. Hasta yakın zamanda geçirdiği inme nedeniyle yutma güçlüğü yaşıyor ve beslenme sırasında birkaç kez öksürdüğünü belirtiyor. Özgeçmişinde hipertansiyon ve diyabet öyküsü var. Akciğer oskültasyonunda sağ alt lobda kaba raller duyuluyor. Göğüs röntgeni (X-ray) bulguları: Sağ alt lobda konsolidasyon alanları mevcut, Alveolar infiltratlar belirgin. Diafragmanın sağ kubbesi altında minimal pleural effüzyon izleniyor.",
    "options": [
      "Aspirasyon pnömonisi",
      "Bakteriyel pnömoni",
      "Akut bronşit",
      "Viral pnömoni",
      "Kronik obstrüktif akciğer hastalığı (KOAH) alevlenmesi"
    ],
    "correctAnswer": "Aspirasyon pnömonisi"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdaki arter kan gazı bulgularına göre hastada hangi asit-baz bozukluğu vardır ve kompansasyon durumu nasıldır?\npH: 7.48, PaCO2: 52 mmHg, HCO3-: 35 mEq/L, PaO2: 90 mmHg, SaO2: %96",
    "options": [
      "Metabolik alkaloz, de-kompanse solunum asidozu",
      "Kompanse metabolik alkaloz",
      "Akut solunum alkalozu",
      "Solunum asidozu, tam kompanse",
      "Solunum asidozu, dekompanse"
    ],
    "correctAnswer": "Metabolik alkaloz, de-kompanse solunum asidozu"
  },
  {
    "qNumber": "19",
    "question": "Oksijen destek sistemlerinden hangisiyle en düşük oksijen desteği sağlanır?",
    "options": [
      "Nazal Kanül",
      "Ventüri Maske",
      "Oro-nazal maske",
      "Rezervuar maske",
      "Yüksek akış oksijen destek sistemi"
    ],
    "correctAnswer": "Nazal Kanül"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi veya hangileri arteriyel ve venöz kan gazı analizi arasındaki temel farklardır?\nI- Venöz kan gazında PaCO2 arter kan gazından daha yüksektir\nII- Arter kanında pH, venöz kana göre her zaman daha düşüktür\nIII- Venöz kanda PvO2, arter kanındaki PaO2'den daha yüksektir\nIV- Arter kan gazında PaO2 venöz kan gazındaki PvO2'den daha yüksektir",
    "options": [
      "I-IV",
      "Sadece IV",
      "I-II-IV",
      "II-II-III",
      "II-III-IV"
    ],
    "correctAnswer": "I-IV"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 orani 300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FiO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 orani 300 mmHg olmalıdır"
  },
  {
    "qNumber": "22",
    "question": "ARDS ile ilgili hangisi yanlıştır?",
    "options": [
      "Tek taraflı infiltrasyon ağır ve yaygın ise ARDS tanımını karşılayabilir",
      "Patofizyolojik 3 evreden oluşur, eksudatif, proliferatif, fibrotik",
      "Mortalitesi çok yüksek bir solunum yetmezliği durumudur",
      "Asıl tedavi mekanik ventilasyon ve PEEP uygulamasıdır",
      "Görüntüleme yöntemi olarak akciğer grafisi tanıda yeterlidir"
    ],
    "correctAnswer": "Tek taraflı infiltrasyon ağır ve yaygın ise ARDS tanımını karşılayabilir"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi alveoler hipoventilasyon nedenlerinden değildir?",
    "options": [
      "Pnömoni",
      "Santral sinir sistemi hastalıkları",
      "Nöromuskuler hastalıklar",
      "Obezite-hipoventilasyon",
      "Göğüs Duvarı Hastalıkları"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "24",
    "question": "Aşağıdaki hasta gruplarından hangisi non-invaziv ventilasyona en uygun aday değildir?",
    "options": [
      "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar",
      "Akut hiperkapnik solunum yetmezliği olan KOAH hastaları",
      "Kalp yetmezliği sonucu gelişen akut pulmoner ödemli hastalar",
      "Postoperatif dönemde hafif solunum sıkıntısı olan hastalar",
      "Hafif-orta hiperkapni ile seyreden uyku apnesi hastaları"
    ],
    "correctAnswer": "Şiddetli pH düşüşü ve hemodinamik instabilitesi olan hastalar"
  },
  {
    "qNumber": "25",
    "question": "Veno-venöz (VV) ECMO'da kan oksijenasyonu için optimal kateter konfigürasyonu aşağıdakilerden hangisidir?",
    "options": [
      "Femoral ven ve juguler ven arasında venöz köprü",
      "Sağ atriyumdan gelen kanı pulmoner artere yönlendiren kateter",
      "Sağ atriyum ile inferior vena cava arasında yerleştirilmiş çift lümenli kateter",
      "Subklavyen ven ile pulmoner ven arasında yerleştirilen kateter",
      "Hem femoral hem de pulmoner artere yerleştirilen kateterler"
    ],
    "correctAnswer": "Femoral ven ve juguler ven arasında venöz köprü"
  },
  {
    "qNumber": "26",
    "question": "Aşağıdakı amfizem özelliklerine göre eşleştirmelerden yanlış olanı hangisidir?",
    "options": [
      "Paraseptal amfizem-Sigara içimine bağlı gelişir",
      "Panasiner amfizem-Alfa-1 Antitiripsin eksikliğine bağlı gelişir",
      "Sentriasiner anıfizem- Üst lob ağırlıklı tutulum mevcuttur",
      "Paraseptal amfizem-Spontan pnömotoraks sık görülür",
      "Panasiner amfizem-Alt lob ağırlıklı tutulum mevcuttur"
    ],
    "correctAnswer": "Paraseptal amfizem-Sigara içimine bağlı gelişir"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakı PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "Interkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "28",
    "question": "Göğüs kafesinin palpasyonu ile aşağıdakilerden hangi durum saptanamaz?",
    "options": [
      "Hava yolu darlığı",
      "Cilt altı amfizemi",
      "Mediastenin sağa ve sola şifti",
      "Vibrasyon torasikte artma",
      "Göğüs ekspansiyonunda tek taraflı azalma"
    ],
    "correctAnswer": "Hava yolu darlığı"
  },
  {
    "qNumber": "29",
    "question": "Tüberküloz tedavisinde kortikosteroid kullanım endikasyonlarından yanlış olanı işaretleyiniz",
    "options": [
      "Nüks The olguları",
      "Ağır milier The",
      "Hava yolu obstrüksiyonu ile seyreden The larenjit",
      "The perikardit",
      "The menenjit"
    ],
    "correctAnswer": "Nüks The olguları"
  },
  {
    "qNumber": "30",
    "question": "Tüberküloz konusunda uzmanlaşmış merkeze sevk kararını gerektiren durumlardan hangisi yanlıştır?",
    "options": [
      "Çocuk emziren tüberküloz hastaları",
      "Çok ilaca dirençli tüberküloz olguları",
      "Tedavinin 3. ayında ARB pozitif olan hastalar",
      "Karaciğer e böbrek yetmezliği olan tüberküloz olguları",
      "Klinik ve radyolojik iyileşme olmayan hastalar"
    ],
    "correctAnswer": "Çocuk emziren tüberküloz hastaları"
  },
  {
    "qNumber": "31",
    "question": "Tüberküloz tedavisinde kullanılan ilaçlarla ilgili verilen bilgilerden hangisi yanlıştır?",
    "options": [
      "En güçlü sterilizan ilaç isoniaziddir",
      "Makrofajların içinde bulunan ve yavaş çoğalan basillere en etkili ilaç pirazinamiddir",
      "Hızlı çoğalan bakterilere en etkili ilaç isoniaziddir",
      "Aralıklı çoğalan basillere en etkili ilaç rifampisindir",
      "Etambutol bakteriostatik etkilidir"
    ],
    "correctAnswer": "En güçlü sterilizan ilaç isoniaziddir"
  },
  {
    "qNumber": "32",
    "question": "Aşağıdaki ilaçlardan hangisi birinci basamak tüberküloz tedavisinde kullanılan ilaçlardan değildir?",
    "options": [
      "Kanamisin",
      "Rifampisin",
      "Isoniazid",
      "Etambutol",
      "Streptomisin"
    ],
    "correctAnswer": "Kanamisin"
  },
  {
    "qNumber": "33",
    "question": "Göğüs muayenesi ile ilgili aşağıda verilen seslerden hangisi patolojik ses değildir?",
    "options": [
      "Veziküler ses",
      "Frotman",
      "Ral",
      "Ronküs",
      "Weezing"
    ],
    "correctAnswer": "Veziküler ses"
  },
  {
    "qNumber": "34",
    "question": "Aşağıdakilerden hangisi çomak parmak sebebi değildir?",
    "options": [
      "Viral pnomoni",
      "Akciğer apsesi",
      "Bronşiektazi",
      "Siyanotik konjenital kalp hastalıkları",
      "Hepatik siroz"
    ],
    "correctAnswer": "Viral pnomoni"
  },
  {
    "qNumber": "35",
    "question": "Aşağıda solunum fonksiyon testi parametreleri ile ilgili verilen bilgilerden yanlış olanı işaretleyiniz",
    "options": [
      "FEVI değerinin normal olması solunum yollarında obstrüksiyonu dışlar",
      "FEV1/FVC değeri obsrüktüf hastalıklarda azalır",
      "FEVI zorlu ekspirasyonda ilk 1 saniyede çıkarılabilen volümdür",
      "Restriktif hastalıklarda FVC düşük olarak saptanır",
      "Restriktif hastalıklarda FEV1/FVC normaldir"
    ],
    "correctAnswer": "FEVI değerinin normal olması solunum yollarında obstrüksiyonu dışlar"
  },
  {
    "qNumber": "36",
    "question": "Aşağıdakilerden hangisi KOAH'a özgü muayene bulguları arasında sayılamaz?",
    "options": [
      "Bilateral göğüs ekspansiyonunda artma",
      "Ekspiryum süresinde uzama",
      "Siyanoz",
      "Oskültasyonda ronküs duyulması",
      "Solunum seslerinde azalma"
    ],
    "correctAnswer": "Bilateral göğüs ekspansiyonunda artma"
  },
  {
    "qNumber": "37",
    "question": "Aşağıda hemoptizi ile ilgili verilen bilgilerden yanlış olanı işaretleyiniz?",
    "options": [
      "Kanın pH değeri asidotiktir",
      "Alt solunum yollarından kaynaklanır",
      "En sik odak bronşial arterlerdir",
      "Tek seferde 150 cc ve üzeri kan tükürme masif hemoptizi olarak adlandırılır",
      "Akciğer kanseri sık görülen hemoptizi sebeplerinden biridir"
    ],
    "correctAnswer": "Kanın pH değeri asidotiktir"
  },
  {
    "qNumber": "38",
    "question": "Uzun yıllar sigara içmekte olan 63 yaşındaki erkek hastanın akciğer radyografisinde sağ apikal bölgede, klavikula arkasında kuşkulu bir lezyon izlendi. Bu olguda kuşkuyu gidermek için hangi radyografi isteği yapılmalıdır?",
    "options": [
      "Apikolordotik akciğer grafisi",
      "Lateral akciğer grafisi",
      "Dekübit grafi",
      "AP akciğer grafisi",
      "Oblik akciğer grafisi"
    ],
    "correctAnswer": "Apikolordotik akciğer grafisi"
  },
  {
    "qNumber": "39",
    "question": "Asbest maruziyeti ile ilişkili olmayan durum hangisidir?",
    "options": [
      "Plevral lenfoma",
      "Benign asbest plörezisi",
      "Benign plevral plaklar",
      "Diffüz plevral kalınlaşma",
      "Mezotelyoma"
    ],
    "correctAnswer": "Plevral lenfoma"
  },
  {
    "qNumber": "40",
    "question": "Aşağıda verilenlerden hangisi mesleki havayolu hastalıklarından değildir?",
    "options": [
      "Berilyozis",
      "Mesleki astım",
      "Bissinozis",
      "Mesleki KOΛΗ",
      "RADS"
    ],
    "correctAnswer": "Berilyozis"
  },
  {
    "qNumber": "41",
    "question": "Dahiliye servisinde yatmakta olan bir hastada alınan radyografide sağ orta zona kadar yükselen plevral sıvı saptandı. Torasentez sonrası yapılan incelemede sıvı/serum protein oranı: 0.6, sıvı/serum LDH oranı: 0.7 bulundu. Bu olguda etyolojik neden hangisi olamaz?",
    "options": [
      "Hipervolemi",
      "Tüberküloz plörezi",
      "Malign efüzyon",
      "Parapnömonik plörezi",
      "Kollagen doku hastalığı"
    ],
    "correctAnswer": "Hipervolemi"
  },
  {
    "qNumber": "42",
    "question": "Glioblastoma multiforme nedeniyle bir hafta önce opere olan 53 yaşındaki kadın hastada ani başlayan nefes darlığı ve hipotansiyon saptandı. Alınan CT anjiyoda pulmoner emboli izlenen bu olgu için en uygun tedavi seçeneği hangisi olmalıdır?",
    "options": [
      "Embolektomi",
      "Trombolitik",
      "Düşük molekül ağırlıklı heparin",
      "Vena kava inferior filresi",
      "Standart/unfraksiyone heparin"
    ],
    "correctAnswer": "Embolektomi"
  },
  {
    "qNumber": "43",
    "question": "Femur kırığı nedeniyle opere olan 72 yaşında hastaya, ameliyatının ertesi günü gelişen solunum sıkıntısı sonrasında yağ embolisi tanısı konuldu. Aşağıda verilen radyografik bulgulardan hangisinin bu olguda saptanması beklenir?",
    "options": [
      "Bilateral diffüz infiltratif görünüm",
      "Hampton hörgücü",
      "Fokal pnömonik infiltrasyon",
      "Lineer atelektazi",
      "Westernmark işareti"
    ],
    "correctAnswer": "Bilateral diffüz infiltratif görünüm"
  },
  {
    "qNumber": "44",
    "question": "Pulmoner tromboemboli kuşkulu bir olguda klinik skorlama amacıyla kullanılan skorlama sistemi hangisidir?",
    "options": [
      "Wells skorlama sistemi",
      "PESİ skorlama sistemi",
      "CAT skorlama",
      "Liechester ölçeği",
      "AKT"
    ],
    "correctAnswer": "Wells skorlama sistemi"
  },
  {
    "qNumber": "45",
    "question": "Yüksek ateş, öksürük, pürülan balgam ve sağ yan ağrısı şikayetleri ile başvuran 25 yaşındaki erkek hastanın ek kronik bir hastalığı olmadığı öğrenildi. Tetkikleri sonucunda lober pnömoni tanısı konulan ve belirgin lokositozu saptanan genel durumu iyi, bilinci yerinde ve diğer vital bulguları (artertal tansiyonu, solunum sayısı, nabzı) normal olarak değerlendirilen hastada en uygun antibiyotik hangi seçenekte verilmiştir?",
    "options": [
      "Amoksisilin",
      "Moksifloksasin",
      "Azitromisin",
      "Seftriakson",
      "Aztreonam"
    ],
    "correctAnswer": "Amoksisilin"
  },
  {
    "qNumber": "46",
    "question": "Son 2-3 gündür hafif ateş, baş ağrısı, nazal akıntı, hafif ishal, öksürük ve beyaz balgarn şikayetleriyle başvuran 32 yaşındaki kadın hastanın muayenesinde sağ akciğerde tek tük ince raller alındı. Akciğer radyografisinde sağ akciğerde dağınık yama tarzı infiltratif lezyonlar izlendi. Pnömoni olarak değerlendirilen bu olguda en muhternel etken hangisidir?",
    "options": [
      "Mycoplasma pneumonia",
      "Streptococcus pneumonia",
      "Haemophilus influenza",
      "Moraxella catarrhalis",
      "Klepsiella pneumonia"
    ],
    "correctAnswer": "Mycoplasma pneumonia"
  },
  {
    "qNumber": "47",
    "question": "Nefes darlığı şikayeti ile başvuran 58 yaşındaki erkek hastanın uzun yıllar karayollarında yol ve tünel yapımı işlerinde çalıştığı öğrenildi. Alınan radyografide üst ve orta zonlarda bilateral retiküler ve nodüler opasiteler, bazılanı birleşmeye eğilimli ve kalsifik alanlar içeren 2-3 cm boyuta ulaşan nodüller ve mediastende kalsifik lenf nodları saptandı. Bu olguda en öncelikli tanınız hangisidir?",
    "options": [
      "Silikozis",
      "Tüberküloz",
      "Antrakozis",
      "Sarkoidoz",
      "Asbestozis"
    ],
    "correctAnswer": "Silikozis"
  },
  {
    "qNumber": "48",
    "question": "10 yıldır sigara kullanmakta olan 29 yaşındaki erkek hasta saatler içinde artan nefes darlığı şikayeti ile acil polikliniğe başvurdu. Akciğer radyografisinde sağ hemitorakın 2/3 dış kısmında akciğer parankimi izlenemedi ve belirgin hiperlüsensi saptandı. Aşağıdakilerden hangisi bu hastada beklenen muayene bulguları arasındadır?",
    "options": [
      "Sağ hemitoraksta solunum seslerinde azalma",
      "Sağ hemitoraksta raller",
      "Sağ hemitoraksta ekspiratuar ronküsler",
      "Sağ hemitoraksta vibrasyon torasik artışı",
      "Sol hemitoraksta tuber sufl"
    ],
    "correctAnswer": "Sağ hemitoraksta solunum seslerinde azalma"
  },
  {
    "qNumber": "49",
    "question": "Göğüs ağrısı şikayeti ile başvuran ve inceleme sonunda sol hemitoraksta masif plevral sıVI saptanan 21 yaşındaki erkek hastaya torasentez yapıldı. Alınan bulanık görünümlü sıvıda 6000 lökosit (%92'si nötrofil), 30 mg/dL trigliserid, 80 mg/dl kolesterol ve 2000 IU/L LDH saptandı. Direkt bakıda bol miktarda gr (+) bakteri görülen bu olguda en uygun tanı hangisidir?",
    "options": [
      "Ampiyem",
      "Şilotoraks",
      "Hemotoraks",
      "Psödoşilotoraks",
      "Ksantokromik sıvı"
    ],
    "correctAnswer": "Ampiyem"
  },
  {
    "qNumber": "50",
    "question": "Atrioventriküler disosiasyonla ilgili ifadelerden hangisi yanlıştır?",
    "options": [
      "Atrial fibrilasyon ve flattırdaki en tipik bulgudur",
      "Ventriküler taşikardinin belirleyici özelliklerinden birisidir",
      "Boyunda Cannon A dalgalarına sebep olabilir",
      "AV tam blokta görülebilir",
      "VT de AV disosiasyonu tespit etmek AV tam bloktaki Av disosiasyonu tespit etmekten daha zordur"
    ],
    "correctAnswer": "Atrial fibrilasyon ve flattırdaki en tipik bulgudur"
  },
  {
    "qNumber": "51",
    "question": "Kardiyoversiyonla ilişkili ifadelerden hangisi yanlıştır?",
    "options": [
      "Sinüs aritmisinde en etkili tedavidir",
      "Hemodinamiyi bozan AVNRT li bir hasta hastanede ise mutlaka yapılmalıdır",
      "Genel durum bozukluğu ve tansiyon düşüklüğü yapan ortodromik AVRT li hasta hastanede ise mutlaka yapılmalıdır",
      "Nabız alınabilen ama genel durum bozukluğu yapan VT lerde mutlaka yapılmalıdır",
      "Atrial fibrilasyonla gelen ve spontan sinüse dönmeyen hastalarda TEE sonrasında LAA de trombüs yoksa elektif olarak yapılabilir"
    ],
    "correctAnswer": "Sinüs aritmisinde en etkili tedavidir"
  },
  {
    "qNumber": "52",
    "question": "Defibrilasyonla ilgili ifadelerden hangisi yanlıştır?",
    "options": [
      "Asistolide ilk seçenek tedavidir",
      "Ventriküler fibrilasyonun (Vf) tedavisinde mutlak gereklidir.",
      "Nabızsız ventriküler taşikardide mutlak gereklidir.",
      "Elektromekanik disosiasyonda CPR sonrası Vf elde edilmişse mutlaka yapılmalıdır.",
      "Defibrilasyon endikasyonu olan durumlarda defibrilasyona kadar geçen sürede mutlaka CPR yapılmalıdır..."
    ],
    "correctAnswer": "Asistolide ilk seçenek tedavidir"
  },
  {
    "qNumber": "53",
    "question": "Atrial fibrilasyon tehlikeli bir ritm bozukluğudur cümlesinin gerekçesi nedir?",
    "options": [
      "Yukardakilerden hepsine sebep olabilir",
      "İskemik inmenin en önemli sebeplerinden birisidir",
      "Hastanaye en sık yatış yapılan ritm bozukluğudur",
      "Yaşam kalitesini bozup psikolojik problemlere sebep olabilir",
      "Kalp yetmezliğine sebep olabilir..."
    ],
    "correctAnswer": "Yukardakilerden hepsine sebep olabilir"
  },
  {
    "qNumber": "54",
    "question": "Ventriküler erken vuruların tedavisi konusunda hangisi yanlıştır?",
    "options": [
      "Her yaşta ve bireyde oluşabilir. Genellikle masumdur ve asla tedavi gerekmez",
      "Kalp yetmezliğine yol açacak kadar sık ve semptomatikse tedavi edilmelidir",
      "Ventriküler taşikardi veya fibrilasyona yol açıyorsa tedavi edilmelidir",
      "24 saatlik EKG Holterde %5-20 sıklığı var ve semptomatikse tedavi edilmelidir",
      "LV disfonksiyonuna yol açmış ve 24 saatlik EKG Holterde sıklığı %20 nin üzerindeyse tedavi edilmelidir."
    ],
    "correctAnswer": "Her yaşta ve bireyde oluşabilir. Genellikle masumdur ve asla tedavi gerekmez"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdakilerden hangisinin mitral darlığı tedavisinde yeri yoktur?",
    "options": [
      "Sinüs ritminde olan hastalarda oral warfarin tedavisi ile inme profilaksisi yapılması.",
      "Infektif endokardit ve ARA profilaksilerinin yapılması.",
      "Hızlı ventriklül yanıtlı atrial fibrilasyon varsa kalp hızının kontrol edilmesi.",
      "Kalp yetmezliği varsa uygun dozda diüretik tedavi.",
      "Semptomatik ileri mitral darlığı varsa perkütan balon valvuloplasti yapılması."
    ],
    "correctAnswer": "Sinüs ritminde olan hastalarda oral warfarin tedavisi ile inme profilaksisi yapılması."
  },
  {
    "qNumber": "56",
    "question": "Kapak hastalıkları için aşağıdaki oskültasyon bulgularından hangisi yanlıştır?",
    "options": [
      "Aort yetmezliğinde erken sistolik üfürüm duyulur.",
      "Mitral darlığında geç diastolde üfürüm şiddeti artar.",
      "Aort darlığında sistolik ejeksiyon üfürümü duyulur.",
      "Mitral yetmezliğinde pan-sistolik üfürüm duyulur.",
      "Aort darlığında ikinci kalp sesi paradoksisk olarak çift duyulur."
    ],
    "correctAnswer": "Aort yetmezliğinde erken sistolik üfürüm duyulur."
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisi mitral kapak hastalıkları için yanlıştır?",
    "options": [
      "Mitral darlığında pulmoner hipertansiyon gelişmesi sol ventrikül dilatasyonuna neden olur.",
      "Mitral darlığında sol atriyum dilate olur.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede sağ ventrikül dilate olur.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede pulmoner hipertansiyon gelişir.",
      "İleri mitral yetmezliğine bağlı olarak kronik evrede triküspit yetmezliği gelişir."
    ],
    "correctAnswer": "Mitral darlığında pulmoner hipertansiyon gelişmesi sol ventrikül dilatasyonuna neden olur."
  },
  {
    "qNumber": "58",
    "question": "20 yaşında erkek hasta futbol oynarken senkop gelişmesi üzerine acil serviste değerlendiriliyor. Hastanın muayenesinde mezokardiyak odakta 4/6 sistolik üfürüm duyuluyor. Ailede ani kardiyak ölüm öyküsü olan hastada en olası tanı hangisidir?",
    "options": [
      "Hipertrofik obstruktif kardiyomiyopati",
      "Vazovagal senkop",
      "Supraventriküler taşikardi",
      "Brugada sendromu",
      "Aritmojenik sağ ventrikül kardiyomiyopatisi (ARVD)"
    ],
    "correctAnswer": "Hipertrofik obstruktif kardiyomiyopati"
  },
  {
    "qNumber": "59",
    "question": "Miyokard enfaktüsü sonrası ejeksiyon fraksiyonu %30 olan bir hastada aşağıdakilerden hangisinin mortalite üzerine olumlu etkisi yoktur?",
    "options": [
      "Digoxin",
      "Sakubutril/valsartan",
      "Dapagliflozin",
      "İntrakardiyak defibrilatör",
      "Bisoprolol"
    ],
    "correctAnswer": "Digoxin"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangisi Takotsubo cardiomyopathy'nin özelliklerinden değildir?",
    "options": [
      "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi.",
      "Bölgesel sistolik disfonksiyon",
      "Koroner arterlerin normal olması",
      "Myokard infarktüsünü taklit etmesi (troponin yüksekliği)",
      "Aşırı katekolamin salımımının myokard üzerine etkileri sonucu oluşması"
    ],
    "correctAnswer": "Bölgesel disfonksiyonun spontan veya medikal tedaviye rağmen sebat etmesi."
  },
  {
    "qNumber": "61",
    "question": "Yeni tespit edilmiş hipertansif bir vakaya aşağıdaki ilaçlar gruplarından hangisi ilk seçeneklerden biri olarak verilmez?",
    "options": [
      "Alfa blokerleri.",
      "Anjiotensin reseptör blokerleri",
      "ACE inhibitorleri",
      "Nondihidropiridin grubu kalsiyum kanal blokerleri.",
      "Dihidropridin grubu kalsiyum kanal blokerleri"
    ],
    "correctAnswer": "Alfa blokerleri."
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisi akut perikardit düşünülen hastada öncelikle istenmesi gereken tetkiklerden değildir?",
    "options": [
      "Transözofageal ekokardiyografi",
      "Elektrokardiyografi",
      "Transtorasik ekokardiyografi",
      "Akciğer grafisi",
      "Inflamasyon belirteçleri (Sedim, CRP) ve kardiyak belirteçler (troponin)"
    ],
    "correctAnswer": "Transözofageal ekokardiyografi"
  },
  {
    "qNumber": "63",
    "question": "Infektif endokardit ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir",
      "Endokardit tanısında görüntüleme yöntemi olarak transtorasik ekokardiyografi çoğunlukla yeterli olmaktadır",
      "Kan kültüründe herhangi bir mikrabiyal ajanın üremesi majör kriter olarak kabul edilir",
      "Kesin endokardit tanısı koyulan hastalarda kültür sonucu beklenmeden antibiyotik tedavisi başlanmamalıdır",
      "Yüksek riskli tüm hastalara her türlü diş tedavisinden önce mutlaka antibiyotik profilaksisi önerilmelidir."
    ],
    "correctAnswer": "Kalp pili olan hastalar endokadit gelişimi açısından yüksek risklidir"
  },
  {
    "qNumber": "64",
    "question": "Yeni tanı almış genç hipertansif bayanda aşağıdakilerden hangisine başlangıçta bakmazsınız?",
    "options": [
      "Renal dopler ultrasonografi",
      "Lipid paneli",
      "Kan sayımı",
      "Açlık kan şekeri",
      "Kan kreatinin düzeyi"
    ],
    "correctAnswer": "Renal dopler ultrasonografi"
  },
  {
    "qNumber": "65",
    "question": "Preload ve afterload kavramları ile ilgili olarak hangisi yanlıştır?",
    "options": [
      "Arteriyel vazodilatasyon preloadu, venöz vazodilatasyon afterloadu azaltır.",
      "İleri aort darlığında afterload artar.",
      "İleri derecede aort kapak yetersizlik preload artışına neden olur.",
      "Afterloadun çok yüksek olması kalp yetersizliğini kötüleştirir.",
      "Arteryel hipertansiyon afterload artışının en önemli nedenidir."
    ],
    "correctAnswer": "Arteriyel vazodilatasyon preloadu, venöz vazodilatasyon afterloadu azaltır."
  },
  {
    "qNumber": "66",
    "question": "Aşağıdaki göğüs ağrısı özelliklerinden hangisi unstabil anjina karakterindedir?",
    "options": [
      "İstirahatle de olması",
      "Üç aydır aynı şiddette olması",
      "Nitratla rahatlaması",
      "Beş dakikadan kısa sürmesi",
      "Batma şeklinde olması"
    ],
    "correctAnswer": "İstirahatle de olması"
  },
  {
    "qNumber": "67",
    "question": "EKG üzerinde işaretlenmiş yerlere denk gelen kalp sesleri hangi şıkta doğru olarak verilmiştir? (Görsel sorusu, seçeneklere göre tahmin)",
    "options": [
      "4 numara S1",
      "1 numara S2",
      "2-4 arasında duyulan üfürüm sistolik üfürümdür.",
      "2 numara S3",
      "3 numara S4"
    ],
    "correctAnswer": "4 numara S1"
  },
  {
    "qNumber": "68",
    "question": "ST elevasyonlu miyokard infarktüsünde gelişebilecek komplikasyonlara uygun fizik muayene bulgularından hangisi yanlıştır?",
    "options": [
      "Dördüncü kalp sesi - Akut sol kalp yetmezliği",
      "Mezokardiyak odakta şiddetli pansistolik üfürüm- Ventriküler septal defekt",
      "Venöz dolgunluk-Tamponad",
      "Apikal odakta pansistolik üfürüm- Mitral yetmezliği",
      "Frotman-Perikardit"
    ],
    "correctAnswer": "Dördüncü kalp sesi - Akut sol kalp yetmezliği"
  },
  {
    "qNumber": "69",
    "question": "Aşağıdakilerden hangisi akut koroner sendrom düşündüren klinik tablolardan biri değildir?",
    "options": [
      "Soğukta rüzgara karşı yürümekle ve ağır yemek sonrası tetiklenen ağrı",
      "Yeni başlangıçlı, sınıf 2-3 şiddetinde anjina",
      "Daha önce stabil olan anjinanın son zamanlarda en az sınıf 3 şiddetinde artışı",
      "Varyant (prinzmetal) anjina",
      "İstirahatte açığa çıkan ve >20 dakikanın üzerinde süren anjinal ağrılar"
    ],
    "correctAnswer": "Soğukta rüzgara karşı yürümekle ve ağır yemek sonrası tetiklenen ağrı"
  },
  {
    "qNumber": "70",
    "question": "Kırk dört yaşında, vücut kitle indeksi 29 olan bir erkek hastanın, özgeçmişinde diyabet ve ablasında 75 yaşında miyokard infarktüsü öyküsü mevcuttur. Bu hastanın sahip olduğu aterosklerotik risk faktör sayısı kaçtır?",
    "options": [
      "1",
      "risk faktörü yok",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": "1"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki hastalıklardan hangisi miyokardiyal iskemi nedeni olamaz?",
    "options": [
      "Miyokardit",
      "Hipertrofik kardiyomiyopati",
      "Hipoksi",
      "Anemi",
      "Taşiaritmiler"
    ],
    "correctAnswer": "Miyokardit"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdaki ilaçlardan hangisi antianjinal etkili değildir?",
    "options": [
      "Propafenon",
      "Metoprolol",
      "Diltiazem",
      "Trimetazidin",
      "İvabradin"
    ],
    "correctAnswer": "Propafenon"
  },
  {
    "qNumber": "73",
    "question": "45 yaşında erkek hasta yaklaşık 1 saattir süren, sıkıştırıcı tarzda göğüs ağrısı şikayetiyle başvuruyor. Bu hastanın sol ventrikül akut lateral miyokard infarktüsü tanısı alması için EKG'de hangi derivasyonlarda ST yükselmesi olmalıdır?",
    "options": [
      "V5, V6",
      "V3, V4",
      "D1, D2",
      "D3, AVF",
      "V1, V2"
    ],
    "correctAnswer": "V5, V6"
  },
  {
    "qNumber": "74",
    "question": "Çarpıntı ve baygınlık şikayeti ile acil servise başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Atriyoventriküler nodal reentran taşikardi",
      "Hızlı ventrikül cevaplı atrial fibrilasyon",
      "Atriyoventriküler reentran taşikardi",
      "Multifokal atrial taşikardi",
      "Ventriküler taşikardi"
    ],
    "correctAnswer": "Atriyoventriküler nodal reentran taşikardi"
  },
  {
    "qNumber": "75",
    "question": "Kardiyoloji polikliniğine kontrol amaçlı başvuran hipertansif hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Sol dal bloğu",
      "Sağ dal bloğu",
      "Atrial fibrilasyon",
      "Wolf parkinson white sendromu",
      "1. dereceden AV blok"
    ],
    "correctAnswer": "Sol dal bloğu"
  },
  {
    "qNumber": "76",
    "question": "Acil servise 30 dakikadır devam eden anginal vasıflı göğüs ağrısı, soğuk terleme, bulantı, kusma şikayeti ile başvuran, Tn değeri 145 olan 48 yaşındki erkek hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "ST yükselmesiz Mİ",
      "Yaygın anterior MI",
      "Inferior Ml Sağ ventrikül Mİ",
      "Wolf Parkinson White sendromu",
      "Inferio MI+ Anterior MI"
    ],
    "correctAnswer": "ST yükselmesiz Mİ"
  },
  {
    "qNumber": "77",
    "question": "76 yaşındakı erkek hasta senkop atağı ile kardiyoloji polikliniğine başvuruyor. Hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "AV tam blok",
      "Mobitz tip 2, 2. dereceden AV blok",
      "Mobitz tip 1, 2. dereceden AV blok",
      "1. dereceden AV blok",
      "Wandering atrial pacemaker"
    ],
    "correctAnswer": "AV tam blok"
  },
  {
    "qNumber": "78",
    "question": "Fotoğrafta görülen hasta 45 yaşında erkek, doğduğundan beri bacaklarında kırmızı-mavi renk değişikliklerinin olduğunu söylüyor. Muayenesinde bacağın iç kısımlarında ve posteriyor bölgelerde variköz venlerin de olduğu, kırmızı lekelerin cilt yüzeyinde ve ayak bileklerinden kalçaya kadar çıktığı görülüyor. Başka şikayeti olmayan, diğer sistemlerinin muayenesi normal olan hastanın en olası tanısı sizce nedir?",
    "options": [
      "Klippel-Treunay Sendromu",
      "Komplike hemanjioma",
      "Arteriovenöz malformasyon",
      "Osler-Weber Sendromu",
      "Arteriyel malformasyon"
    ],
    "correctAnswer": "Klippel-Treunay Sendromu"
  },
  {
    "qNumber": "79",
    "question": "Akut arter tıkanıklığında en sık emboli yapan sebep aşağıdaki seçeneklerden hangisıdır?",
    "options": [
      "Kronik atrial fibrillasyon",
      "MI sonrası mural trombüs",
      "Sol atrial mixoma",
      "Aort anevrizması",
      "Paradoksal emboli"
    ],
    "correctAnswer": "Kronik atrial fibrillasyon"
  },
  {
    "qNumber": "80",
    "question": "Aşağıdaki hastalıklardan hangisi damar duvarının intima bölgesini tutar?",
    "options": [
      "Aterosklerozis obliterans",
      "Behçet hastalığı",
      "Livedo retikülaris",
      "Tromboanjiitis obliterans",
      "Skleroderma"
    ],
    "correctAnswer": "Aterosklerozis obliterans"
  },
  {
    "qNumber": "81",
    "question": "Araç içi trafik kazasında sol axiller bölgede cam kesisi olan 37 yaşında kadın hastada sol el soğuk, soluk, nabızlar alınmıyor. TA: 110/80mmHg, Nabız: 75/dk, yarada aktif kanaması yok. Diğer sistemik muayene bulguları ve tetkikleri normal. Bu hasta damar yaralanması yönünden hangi sınıflamaya girer ve yapılacak en uygun işlem hangisidir?",
    "options": [
      "Kesin belirtiler - Cerrahi onarım",
      "Kesin belirtiler - Dolaşım ve CBC takibi",
      "Rölatif belirtiler - Kesinin cerrahi olarak kapatılması",
      "Minör belirtiler - Genel durum takibi",
      "Rölatif belirtiler - BT anjiyografi"
    ],
    "correctAnswer": "Kesin belirtiler - Cerrahi onarım"
  },
  {
    "qNumber": "82",
    "question": "Düz yolda 250 metre yürüdüğünde sol baldırına kramp giren 70 yaşındaki bir erkek hastanın fizik muayenesinde aşağıdaki seçeneklerden hangisini görme olasılığınız en azdır?",
    "options": [
      "Corona flebetica",
      "Sol bacakta incelme",
      "Ayak parmaklarında kapiller dolum süresinin uzaması",
      "Buerger testinin pozitif olması",
      "Tırnak deformitesi"
    ],
    "correctAnswer": "Corona flebetica"
  },
  {
    "qNumber": "83",
    "question": "47 yaşındaki erkek hastada 1 haftadan beri sağ bacak iç yüzünde ağı, kızarıklık ve şişlik oluşmuş. Bu bölge palpasyonda hassas ve ısı artışı mevcut. Lökosit: 15.000, Sedim: 110/h Bu hastada olası tanınız nedir?",
    "options": [
      "Tromboflebit",
      "Varis trombozu",
      "Buerger hastalığı",
      "Akut arter tıkanıklığı",
      "Venöz tromboembolizm"
    ],
    "correctAnswer": "Tromboflebit"
  },
  {
    "qNumber": "84",
    "question": "Aortanın herhangi bir bölgesinin anevrizmatik kabul edilebilmesi için çapının en az ne kadar artmış olması gerekir?",
    "options": [
      "%50",
      "%15",
      "%10",
      "%5",
      "%1,5"
    ],
    "correctAnswer": "%50"
  },
  {
    "qNumber": "85",
    "question": "Fonksiyonel (primer) mitral yetmezliğinde öncelikli olarak seçilmesi gereken cerrahi yöntem hangisidir?",
    "options": [
      "Mitral kapak tamiri",
      "Perkütan koroner girişim",
      "Balon mitral kommisürotomi",
      "Mitral kapak replasmanı",
      "Koroner Bypass"
    ],
    "correctAnswer": "Mitral kapak tamiri"
  },
  {
    "qNumber": "86",
    "question": "Koroner Bypass ameliyatlarında Kalp akciğer makinesinden gelen oksijenlenmiş basınçlı kanın vücut dolaşımına veriliken en sık kullanılan yol hangisidir?",
    "options": [
      "Asendan Aort",
      "Sağ atriyum",
      "Sol atriyum",
      "Pulmoner arter",
      "Vena kavalar"
    ],
    "correctAnswer": "Asendan Aort"
  },
  {
    "qNumber": "87",
    "question": "Aşağıdakilerden hangisi lenfödem ile ilgili yanlış bir ifadedir?",
    "options": [
      "Çocukluk çağı lenfödem tüm hasta grubunun %90'ını oluşturmaktadır.",
      "İleri evre lenfödemde deri turgoru artmış, ciltte papilomatöz lezyonlar görülebilir.",
      "Hastalığın tam bir tedavisi olmayıp, mevcut tedaviler ve yaşam şekli değişiklikleri progresyonu azaltmaya yöneliktir.",
      "Ayrıcı tanıda venöz yetmezlik ve lipoödem düşünülmelidir.",
      "Evre 2 lenfödemde spontan regresyon beklenmez."
    ],
    "correctAnswer": "Çocukluk çağı lenfödem tüm hasta grubunun %90'ını oluşturmaktadır."
  },
  {
    "qNumber": "88",
    "question": "Çok uzun etkili beta2 mimetiklerin rutin uygulama saatleri nedir?",
    "options": [
      "24 saatte bir",
      "12 saatte bir",
      "18 saatte bir",
      "36 saatte bir",
      "48 saatte bir"
    ],
    "correctAnswer": "24 saatte bir"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerde hangisi teofilin için doğrudur?",
    "options": [
      "Santral sinir sistemini uyarır",
      "Ishal yapar",
      "Güvenlik aralığı geniştir",
      "Ağız kuruluğu yapar",
      "Sitotoksik etki yapar"
    ],
    "correctAnswer": "Santral sinir sistemini uyarır"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdaki akut dispne nedenlerinden hangisi saatler günler içinde semptom verir?",
    "options": [
      "Bronşektazi",
      "Astım atağı",
      "Koah atağı",
      "Pulmoner Emboli",
      "Akciğer Ödemi"
    ],
    "correctAnswer": "Bronşektazi"
  },
  {
    "qNumber": "91",
    "question": "Aşağıdakilerden hangisi Medical Research Council (MRC) sınıf 3'ü tanımlar?",
    "options": [
      "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var",
      "Düz yolda yaşıtlarından daha yavaş yürüme ya da kendi hızında yürürken durup soluklanma gereği var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne var",
      "Evden dışarı çıkamayacak kadar soluksuz, giyinme ve soyunma sırasında soluk darlığı var",
      "Düz yolda hızlı yürüme ya da hafif yokuşta dispne yok"
    ],
    "correctAnswer": "Düz yolda 100 m ya da birkaç dakika yürüdükten sonra durup soluklanma gereği var"
  },
  {
    "qNumber": "92",
    "question": "Dispne ve akciğer ödemi ile başvuran bir hastada hangisi hasta yönetimini zorlaştıran durumlardan değildir?",
    "options": [
      "Hipertansiyon",
      "Ciddi hipoksi",
      "Anüri",
      "Dirençli aritmi",
      "Dirençli hipotansiyon"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "93",
    "question": "Ampiyemin en sık nedeni aşağıdakilerden hangisidir?",
    "options": [
      "Pnömoni sonrası",
      "Lobektomi sonrası",
      "Özofagus perforasyonu sonrası",
      "Bronşektazi",
      "Bronkoskopi"
    ],
    "correctAnswer": "Pnömoni sonrası"
  },
  {
    "qNumber": "94",
    "question": "Akciğer kanseri cerrahisinde en sık tercih edilen cerrahi işlem aşağıdakilerden hangisidir?",
    "options": [
      "Lobektomi, mediastinal lenf nodu didseksiyonu",
      "Segmentektomi",
      "Bilobektomi",
      "Pnömonektomi",
      "Wedge rezeksiyon, mediastinel lenf nodu didseksiyonu"
    ],
    "correctAnswer": "Lobektomi, mediastinal lenf nodu didseksiyonu"
  },
  {
    "qNumber": "95",
    "question": "Sekonder spontan pnömotoraksın en sık sebebi aşağıdakilerden hangisidir?",
    "options": [
      "Kronik obstrüktif akciğer hastalığı",
      "Akciğer kanseri",
      "Intersisiyel akciğer hastalığı",
      "Tüberküloz",
      "Viral pnömoni"
    ],
    "correctAnswer": "Kronik obstrüktif akciğer hastalığı"
  },
  {
    "qNumber": "96",
    "question": "Aşağıdakilerin hangisi pektus karinatum için doğru değildir?",
    "options": [
      "Pektus karinatumun cerrahi tedavisinde metal bir barın toraks içinde sternumun arkası ile perikart arasından geçirilerek yerleştirilmesi esasına dayanan Nuss prosedürü ile yüz güldürücü sonuçlar alınmaktadır.",
      "Pektus karinatum tüm toraks deformitelerinin %6-16'sını oluşturur ve pektus ekskavatumdan sonra 2. sıklıkta görülen deformitedir.",
      "Pektus karinatum olgularının %25 inde aile hikayesi vardır.",
      "Pektus karinatuma başlıca skolyoz ve vertebra anomalileri olmak üzere iskelet sistemine ait anomaliler eşlik edebilir.",
      "Pektus karinatum toraks ön duvarının çıkıntısı şeklindedir ve görüntü açısından kondro-gladiolar tip, kondro-manubrial tip ve mikst tip deformite şeklinde başlıca 3 gruba ayrılır."
    ],
    "correctAnswer": "Pektus karinatumun cerrahi tedavisinde metal bir barın toraks içinde sternumun arkası ile perikart arasından geçirilerek yerleştirilmesi esasına dayanan Nuss prosedürü ile yüz güldürücü sonuçlar alınmaktadır."
  },
  {
    "qNumber": "97",
    "question": "PA akciğer grafisinin teknik olarak yeterli olması için hangisi geçerli değildir?",
    "options": [
      "Kalbin arkasındaki disk aralıkları görülmelidir.",
      "Üst dorsal kesimdeki disk aralıkları görülmelidir.",
      "Klaviküla uçları vertebral spinözlara eşit uzaklıkta olmalıdır",
      "Diyafragma 5. ve 6. önkostalar düzeyinde olmalıdır.",
      "Diyafragma 10. ve 11. kostalar düzeyinde olmalıdır."
    ],
    "correctAnswer": "Kalbin arkasındaki disk aralıkları görülmelidir."
  },
  {
    "qNumber": "98",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı içerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar izlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  },
  {
    "qNumber": "99",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "Invaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "100",
    "question": "Floroskopi ile ilgili olarak aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Interstisyel akciğer hastalıklarını değerlendirmek için kullanılır.",
      "Diafragma hareketlerinin değerlendirilmesi için kullanılır.",
      "Biyopside kılavuz yöntem olarak kullanılır.",
      "Özofagus motilitesini değerlendirmek için kullanılır",
      "Periferik akciğer lezyonlarını değerlendirmek için kullanılır."
    ],
    "correctAnswer": "Interstisyel akciğer hastalıklarını değerlendirmek için kullanılır."
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
