import type { PowerfulCopy, CommandPageCopy } from "../cli-commands.ts";

export const cliPageCopy = {
  "title": "CLI",
  "description": "DataTug komut satırı uygulaması — insanlar için TUI, ardışık düzenler ve AI ajanları için CLI.",
  "eyebrow": "Uygulamalar / CLI",
  "headline": "Tek ikili. İki mod.",
  "lede": "datatug, insanlar için tam ekran TUI ve kabuk ardışık düzenleri ile AI ajanları için tek seferlik CLI komutları içeren tek bir ikili olarak gelir.",
  "tuiTitle": "Mod 1 — TUI (etkileşimli)",
  "tui": "İnsanlar için tam ekran metin arayüzü. Proje seçici, şema ağacı, sorgu düzenleyici, sonuç bölmesi, geçmiş. Geliştirici iş istasyonunda geçici keşif için en iyisi.",
  "tty": "TTY gerektirir. Desteklenen terminaller: iTerm2, Alacritty, kitty, Terminal.app, Windows Terminal.",
  "cliTitle": "Mod 2 — Parametreli CLI (stdin / stdout)",
  "cli": "Tek seferlik komutlar. Parametreleri bayraklardan ve (uygun olduğunda) stdin'den okur. Sonuçları stdout'a ve tanılama bilgilerini stderr'a yazar; `query run` gibi komutlar biçimi `--format` ile seçer (varsayılan olarak grid veya json, jsonl, csv, yaml) ve `compare` komutunda `--json` bulunur. Kabuk ardışık düzenleri, CI işleri, Makefile'lar ve AI ajanları için tasarlanmıştır.",
  "query": "Bir veritabanı URL'sine veya bir projenin kayıtlı sorgusuna karşı sorgu çalıştırın; JSON, CSV veya grid olarak.",
  "snapshot": "Proje / veritabanı anlık görüntülerini oluşturun, listeleyin ve geri yükleyin.",
  "diff": "Bir veritabanının iki kopyasını karşılaştırın: önce şema değişiklikleri, sonra her satır.",
  "schema": "Taranan bir projenin şemalarını, tablolarını ve sütunlarını metin veya JSON olarak yazdırın.",
  "reference": "Her komut ve bayrak: `datatug -h` ve `datatug <command> -h` ve belgelerdeki CLI referansı."
};

export const aiCopy = {
  "title": "Yapay Zeka",
  "description": "Yapay zeka ajanları ve yapay zeka kodlama asistanları için DataTug — akıllı niyet altında deterministik yürütme.",
  "eyebrow": "Yapay Zeka",
  "headline": "Yapay zekanın verilerinizle güvenle çalışmasına izin verin.",
  "lede": "Yapay zeka niyete karar verir; DataTug deterministik olarak yürütür. Hem otonom ajanlar hem de yapay zeka kodlama asistanları için, modelin güvenebileceği kararlı sözleşmelerle tasarlandı.",
  "whyTitle": "Neden özellikle bir yapay zeka yüzeyi?",
  "why": "LLM'ler ne yapılması gerektiğini seçmede mükemmeldir. Ancak üretim verileri üzerinde güvenle çalışan serbest biçimli SQL üretmede güvenilmezdirler. DataTug, modelin bunun yerine çağırdığı yapılandırılmış bir komut katmanıyla bu boşluğu kapatır.",
  "waysTitle": "DataTug ve yapay zeka ile çalışmanın üç yolu",
  "waysAria": "DataTug ve yapay zeka ile çalışmanın üç yolu",
  "statusesLabel": "Özellik durumu",
  "ways": [
    {
      "title": "Tarayıcınızda",
      "text": "Barındırılan DataTug uygulamasında projeleri keşfedin, verileri inceleyin, sorgular oluşturun ve yapay zeka ile sohbet edin. Tarayıcı sohbeti, yapılandırılmış yola bağlı olarak kendi sağlayıcı anahtarınızı veya yönetilen yapay zekayı kullanabilir.",
      "first": "DataTug.app'i aç",
      "label": "Şununla başla"
    },
    {
      "title": "Terminalinizde",
      "text": "Etkileşimli TUI'yi kullanın, verileriniz hakkında sade bir dille sohbet edin veya betiklerde ve işlem hatlarında tekrarlanabilir komutlar çalıştırın. Tarayıcı ve terminal sohbet yolları bir oturumu yüzeyler arasında devredebilir.",
      "first": "datatug chat",
      "label": "Şununla başla"
    },
    {
      "title": "Yapay zeka ajanınıza entegre",
      "text": "Claude Code becerileri proje kurulumunu, keşfi, şema taramalarını ve doğrulamayı destekler. Yerel MCP sunucusu proje keşfini, şemaları ve kaydedilmiş SQL sorgularını sunar. Kaydedilmiş SQLite sonuçlarını tablo ve kayıt olarak keşfedin, satırları sıralayın ve sayfalayın ve MCP Apps explorer geliştirici önizlemesinde sorguları parametrelerle yeniden çalıştırın. Katkıda bulunan referans ana bilgisayarıyla test edildi; desteklenen kapsam için MCP kılavuzuna bakın.",
      "first": "/plugin marketplace add sneat-co/ai-marketplace",
      "label": "Şununla başla"
    }
  ],
  "openApp": "DataTug.app'i aç ↗",
  "terminalGuide": "Terminal uygulaması kılavuzunu oku →",
  "skillsGuide": "Claude Code entegrasyon kılavuzu →",
  "mcpGuide": "MCP kurulum kılavuzu →",
  "seeAi": "Üç yolu DataTug.ai üzerinde iş başında görün →",
  "installSkills": "Beceriler eklentisini yükle",
  "integrations": "Entegrasyonlar",
  "featuresTitle": "Bu yollar içindeki yapay zeka özellikleri",
  "features": "DataTug sohbeti tarayıcıda ve terminalde kullanılabilir. Sorgu oluşturucu ve şema keşfi, yapay zeka tarafından önerilen birleştirmeleri, tablo açıklamalarını ve önerilen sorguları içerecek şekilde genişleyebilir; bu yetenekler planlanmıştır.",
  "plannedLabel": "Planlanan yapay zeka özelliği durumu",
  "sessionHandoff": "Bir yapay zeka sohbet oturumunu tarayıcı ve terminal arasında taşıyın",
  "compareTitle": "SQL asistanlarına ve yapay zeka sohbet DB araçlarına karşı",
  "comparisons": [
    "Serbest biçimli SQL yürütme yok. Türlenmiş parametrelerle yapılandırılmış komutlar.",
    "Deterministik: aynı çağrı, aynı sonuç. Yürütme yolunda model sıcaklığı yok.",
    "Tasarım gereği güvenli: temel yapı taşları olarak anlık görüntüler, deneme çalıştırmaları ve çapraz DB farkları.",
    "Gözlemlenebilir: makine tarafından ayrıştırılabilir çıktı, kararlı çıkış kodları, açık hatalar."
  ],
  "compare": "Tam karşılaştırma →"
};

export const platformHomeCopy = {
  "title": "DataTug Platform",
  "description": "Tarayıcıda, terminalden veya bir AI ajanıyla verileri keşfetmek ve anlamak için tek bir açık platform.",
  "brand": "DATATUG PLATFORM",
  "lighthouseAlt": "Limanda parlayan bir deniz feneri",
  "headline": "Tek platform.",
  "headlineAccent": "Verinizden daha fazlası.",
  "lede": "Sizin gibi çalışan açık araçlarla verileri keşfedin, bağlayın ve otomatikleştirin. Bir soruyu tarayıcıya, terminale veya bir AI ajanına götürün, ardından faydalı bağlamı yakın tutun.",
  "choose": "Giriş yolunuzu seçin",
  "docs": "Belgeleri okuyun",
  "proof": [
    "Açık formatlar",
    "Yerel ve barındırılan iş akışları",
    "İnsanlar ve AI için tasarlandı"
  ],
  "heroAlt": "Mavi saatte limanda gemilere rehberlik eden römorkörlerin illüstrasyonu",
  "heroCaption": "DataTug limanı · İllüstrasyon",
  "jumpLabel": "Platformu keşfedin",
  "jump": [
    "Üç giriş yolu",
    "Açık formatlar",
    "DataTug üzerine kurulu",
    "Ekosistem"
  ],
  "waysKicker": "VERİNİZE ÜÇ GİRİŞ YOLU",
  "waysTitle": "Tek platform. Çalışma alanınızı seçin.",
  "waysLede": "AI sohbeti hem tarayıcı çalışma alanının hem de terminal uygulamasının bir parçasıdır. Ajan becerileri, MCP ve sohbet içi görünümler, AI-ajanı yolundaki yeteneklerdir ve her biri için durum gösterilir.",
  "showcase": {
    "kicker": "TARAYICI ÇALIŞMA ALANINI KEŞFEDİN",
    "title": "Kendiniz tamamlayabileceğiniz bir kontrol paneli.",
    "body": "Eksiksiz bir Northwind kontrol paneliyle başlayın veya kartlarını tek tek ekleyen rehberli bir yolu izleyin. Her iki yol da aynı kayıtlı panoya çıkar; eğitim değişiklikleri tarayıcı oturumunuzda kalır.",
    "link": "Kontrol paneli vitrinini keşfedin",
    "pending": "Hazırlanıyor"
  },
  "preview": {
    "browserCaption": "Tarayıcı arayüzü önizlemesi",
    "terminalCaption": "Terminal arayüzü önizlemesi",
    "agentCaption": "Ajan arayüzü önizlemesi",
    "browser": "Tarayıcı çalışma alanı önizlemesi",
    "terminal": "Terminal çalışma alanı önizlemesi",
    "agent": "AI-ajanı aracı önizlemesi",
    "workspace": "Çalışma alanı",
    "source": "Chinook · SQLite",
    "tables": "Tablolar",
    "customer": "Müşteri",
    "invoice": "Fatura",
    "queryName": "Ülkeye göre toplam harcama",
    "question": "Hangi ülkeler en yüksek toplam harcamaya sahip?",
    "run": "Çalıştır",
    "results": "Sonuçlar",
    "country": "Ülke",
    "invoices": "Faturalar",
    "totalSpend": "Toplam",
    "aiChat": "AI sohbeti",
    "assistant": "DataTug",
    "answer": "İşte en yüksek toplam harcamaya sahip ülkeler.",
    "command": "datatug",
    "agentTitle": "Kodlama ajanı",
    "toolCall": "POST /datatug/exec/run_query",
    "completed": "Örnek sonuç",
    "toolSummary": "Chinook · Fatura toplamları · 3 ülke",
    "askFollowUp": "Takip sorusu sorun…",
    "countries": [
      "USA",
      "Canada",
      "France"
    ],
    "invoicesList": [
      "91",
      "56",
      "35"
    ],
    "totals": [
      "$523.06",
      "$303.96",
      "$195.10"
    ]
  },
  "interfaces": [
    {
      "title": "Tarayıcınızda",
      "eyebrow": "DataTug.app",
      "alt": "Bağlı bir veri şemasını keşfetme illüstrasyonu",
      "body": "Projeleri keşfedin, şemaları inceleyin, görsel sorgu oluşturucuyu kullanarak ilişkileri sürükleyip birleştirin, etkileşimli grafikleri görüntüleyin, ekiple işbirliği yapın ve AI ile sohbet edin. Barındırılan uygulamayı seçin veya kendi barındırma seçeneklerini keşfedin.",
      "links": [
        "DataTug.app'i aç ↗",
        "DataTug kullanma yolları"
      ]
    },
    {
      "title": "Terminalinizde",
      "eyebrow": "Terminal UI & CLI",
      "alt": "Bir sorgu ve terminal iş akışı illüstrasyonu",
      "body": "Klavye odaklı bir TUI, AI sohbeti, TugQL sorguları, şema keşfi ve doğrulama veya yinelenebilir iş akışlarında komut dosyası ve dbcopy için bağımsız Go ikili dosyasını kullanın.",
      "links": [
        "Terminal uygulaması kılavuzu →",
        "CLI referansı →"
      ]
    },
    {
      "title": "AI ajanınıza entegre",
      "eyebrow": "Beceriler, MCP ve sonuç gezgini",
      "alt": "AI ajan entegrasyonları illüstrasyonu",
      "body": "Kurulum, keşif, şema taramaları ve doğrulama için Claude Code becerilerini kullanın. Projeler, şemalar ve kayıtlı SQL sorguları için yerel MCP sunucusuna bağlanın. MCP Apps gezgini geliştirici önizlemesi, kayıtlı SQLite sorguları için tablo ve kayıt görünümleri, sıralama, sayfalama ve parametre yeniden çalıştırmaları ekler. Katkıda bulunan referans ana bilgisayarıyla test edilmiştir; desteklenen kapsam için kurulum kılavuzuna bakın.",
      "links": [
        "DataTug.ai üzerindeki becerileri keşfedin ↗",
        "Claude Code entegrasyon kılavuzu →",
        "MCP kurulum kılavuzu →",
        "Ajan API referansı →"
      ]
    }
  ],
  "statusesLabel": "Yetenek durumu",
  "foundationKicker": "ORTAK BİR TEMEL",
  "foundationTitle": "Kaynaktan paylaşılan bağlama.",
  "foundationLede": "DataTug, veri çalışmalarını insanların ve araçların geri dönebileceği bir projeye taşır. Her katman bir sonrakine bağlanır; tam kaynak ve özellik desteği mevcut ürün yoluna bağlıdır.",
  "foundationLink": "Platformun nasıl bir araya geldiğini görün",
  "layers": [
    {
      "title": "Veri kaynaklarınız",
      "text": "Veritabanları, API'ler, dosyalar ve bulut hizmetleri. Desteklenen küme, sürücüye ve iş akışına bağlıdır."
    },
    {
      "title": "Yeniden kullanılabilir proje bağlamı",
      "text": "Projeler, şemalar, TugQL sorguları ve alan anlamı, insanlara ve araçlara ortak bir çalışma alanı sağlar."
    },
    {
      "title": "Üç çalışma yolu",
      "text": "Tarayıcı çalışma alanını, terminal arayüzünü ve CLI'yı kullanın veya DataTug'ı bir AI aracısına entegre edin."
    }
  ],
  "formatsKicker": "AÇIK FORMATLAR",
  "formatsTitle": "Veri çalışmalarınızı anlaşılır tutun.",
  "formatsIntro": "Veri tanımlarınız, sorgularınız ve anlamsal üst verileriniz size aittir. DataTug, ekiplerin inceleyebileceği, gözden geçirebileceği ve yeniden kullanabileceği insan tarafından okunabilir, Git ile sürümlenmiş formatlar kullanır.",
  "formats": [
    {
      "title": "Git-yerel projeler",
      "code": ".datatug/",
      "body": "Proje tanımları, ortamlar ve kaydedilmiş sorgular Git deponuzda okunabilir JSON veya YAML olarak saklanabilir. Dallandırın, değişiklikleri çekme isteklerinde inceleyin ve geçmişlerini tanıdık araçlarla görüntüleyin.",
      "link": "Git-yerel projeler hakkında bilgi edinin"
    },
    {
      "title": "TugQL sorgu dili",
      "code": "Tug Query Language · eski adıyla DTQL",
      "body": "SQL, NoSQL ve dosya kaynakları arasında çalışmak için taşınabilir bir sorgu tanımlama dili. Parametreleri, erişim politikalarını ve sorgu birleştirmeyi destekler; kaynak desteği ve yürütme yolları sürüme göre değişir.",
      "link": "TugQL sorgu dili hakkında bilgi edinin"
    },
    {
      "title": "MeaningGraph kayıt defteri",
      "code": "Yapı, anlam veya her ikisi",
      "body": "MeaningGraph, veri modelleri ve anlamsal tanımlar için açık bir kayıt defteridir. Bir DataModel, bir anlam veya her ikisini yayınlayın. ModelSpec desteklenen mantıksal model formatı olmaya devam eder; anlamsal bağlantılar isteğe bağlıdır. DataTug entegrasyonu planlanmaktadır.",
      "link": "MeaningGraph kayıt defterini keşfedin"
    }
  ],
  "incident": {
    "kicker": "BİR DATATUG PLATFORM ÜRÜNÜ",
    "title": "Olaylar gerçeği ortaya çıkarır. Incidentius onu korur.",
    "body": "Incidentius, DataTug platformunda yaklaşan bir üründür; bir olayı, kanıtlarını ve çözümünü koruyarak zor kazanılmış operasyonel içgörünün sonraki adımları bilgilendirebildiği bir yer olarak tasarlanmıştır. Olaylar gelişirken mühendislerin bağlamı korumasına yardımcı olmak için DataTug.app'in araştırma temeli üzerine inşa edilecektir.",
    "alt": "Bir olayın öğrettiklerini kaydetmek için açık bir seyir defteri illüstrasyonu",
    "caption": "Olay öğrenimi · illüstrasyon",
    "statusTitle": "Incidentius'un durumu",
    "status": [
      "Incidentius açılış sayfası",
      "Olay çalışma alanı",
      "DataTug motoru entegrasyonu"
    ],
    "state": [
      "Yayında",
      "Geliştiriliyor",
      "Planlandı"
    ],
    "explore": "Incidentius'u keşfedin",
    "docs": "DataTug belgelerini keşfedin"
  },
  "ecosystemKicker": "DATATUG EKOSİSTEMİ",
  "ecosystemTitle": "Bağlantılı projeler, farklı roller.",
  "ecosystemIntro": "Bu projeler DataTug etrafında daha geniş bir ekosistem oluşturur. Her birinin kendi kapsamı, sürümü ve entegrasyon düzeyi vardır.",
  "ecosystem": [
    {
      "name": "inGitDB",
      "badge": "DataTug ekosistemi",
      "role": "Git altında metin dosyalarında yapılandırılmış verileri depolayan sürümlenmiş bir veritabanı; Git destekli DataTug projelerini ve çekme isteği veya CI iş akışlarını desteklemek için tasarlanmıştır.",
      "link": "inGitDB'yi ziyaret edin"
    },
    {
      "name": "DALgo",
      "badge": "DataTug ekosistemi",
      "role": "Go için bir veritabanı soyutlama katmanı. DataTug, heterojen veritabanlarıyla ortak bir arayüz üzerinden çalışmak için DALgo kullanır; erişim davranışı yapılandırılmış kaynağa ve politikaya bağlıdır.",
      "link": "DALgo'yu ziyaret edin"
    },
    {
      "name": "SpecScore",
      "badge": "DataTug ekosistemi",
      "role": "Gereksinimleri ve uygulamayı izlenebilir kılmak için daha geniş mühendislik ekosisteminde kullanılan bir spesifikasyon ve linting metodolojisi.",
      "link": "SpecScore'u ziyaret edin"
    }
  ],
  "ecosystemAlt": "Bir limanda bağlantılı veri yolları illüstrasyonu",
  "ecosystemCaption": "Bağlantılı veri yolları · İllüstrasyon",
  "dependencies": "Açık kaynak bağımlılıkları listesini görüntüleyin",
  "wider": "Daha geniş ekosistemde ayrıca: MeaningGraph (ModelSpec formatı dahil), OpenVaultDB, UIBubbles ve Incidentius.",
  "ctaKicker": "OLDUĞUNUZ YERDEN BAŞLAYIN",
  "ctaTitle": "Bir veri sorusu getirin.",
  "ctaLede": "CLI'yı yükleyin, belgeleri keşfedin veya tarayıcı çalışma alanını açın. Bir yol seçin ve ilerledikçe mevcut yetenek durumunu görün.",
  "openApp": "DataTug.app'i aç",
  "exploreDocs": "Belgeleri keşfedin",
  "cliOptions": "CLI yükleme seçenekleri",
  "quickInstall": "HIZLI YÜKLEME · macOS ve Linux",
  "copy": "Kopyala",
  "copyLabel": "macOS ve Linux CLI yükleme komutunu kopyala",
  "windows": "Windows PowerShell:",
  "copied": "Kopyalandı",
  "copyFeedback": "Yükleme komutu kopyalandı.",
  "copyFailed": "Kopyalama başarısız oldu",
  "clipboardFailed": "Pano erişimi engellendi. Yukarıdaki komutu seçip kopyalayın."
};

export const powerfulCopy: PowerfulCopy = {
  "eyebrow": "Güçlü komutlar",
  "title": "Bilmeniz gereken beş komut",
  "lede": "Bunlar bugün ikili dosyada mevcut. Aşağıdakilerin her biri genel örnek veri üzerinde çalıştırıldı ve gösterilen çıktı komutun yazdırdığıdır.",
  "more": "Sayfayı oku",
  "cards": {
    "compare": {
      "title": "datatug compare",
      "text": "İki veritabanı kopyasını karşılaştırın: önce şema değişiklikleri, sonra tablo tablo her satır. Farklılık sayılarını ve tam olarak farklı olan alanları veya aynısını JSON olarak yazdırır."
    },
    "copy": {
      "title": "datatug db copy / db export",
      "text": "Tabloları veritabanları arasında kopyalayın veya bir veritabanını Git'e işleyebileceğiniz düz dosyalara aktarın. Bugün tarih sütunları olmayan tabloları yedekler, geri yükler ve taşır; sayfa önce bilmeniz gereken diğer şeyleri listeler."
    },
    "queryRun": {
      "title": "datatug query run",
      "text": "Bir veritabanı URL'sine karşı sorgu çalıştırın ve satırları stdout'ta JSON, JSONL, CSV veya YAML olarak alın. Erişim politikaları, siz kapatmadıkça geçerlidir."
    },
    "scanShow": {
      "title": "datatug scan and show",
      "text": "Bir veritabanını DataTug projesine tarayın, ardından şemalarını, tablolarını ve sütunlarını bir ajanın okuyabileceği kararlı metin veya JSON olarak yazdırın."
    },
    "skills": {
      "title": "Ajan becerileri",
      "text": "DataTug eklentisi, bir AI kodlama ajanına CLI için beceriler kazandırır. Bugün altısı çalışıyor (install, init, projects, scan, validate, serve); datasets, queries ve query builder eklentide var ancak henüz kullanılamıyor. Compare, copy, export, query run ve show için beceri yok.",
      "link": "Becerileri görün"
    }
  },
  "queryRunLabel": "Örnek: bir tablonun satırları JSON olarak ($key alanı, komutun her satırda yazdırdığı dahili bir kayıt kimliğidir)",
  "checked": "{date} tarihinde datatug {version} ile kontrol edildi."
};

export const comparePageCopy: CommandPageCopy = {
  "title": "datatug compare",
  "description": "İki veritabanını şema düzeyinde ve her satırda datatug compare ile karşılaştırın: sayımlar, farklı olan tam alanlar ve ajanlar için JSON. Örnek veriler üzerinde gerçek çıktı.",
  "eyebrow": "Uygulamalar / CLI / compare",
  "headline": "İki veritabanı arasında tam olarak neyin farklı olduğunu öğrenin.",
  "lede": "datatug compare, bir veritabanının iki kopyasının şemasını ve her satırını okur ve size neyin eklendiğini, kaldırıldığını veya değiştiğini söyler. İnsanlar metni okur. Ajanlar ve betikler JSON'u okur.",
  "problemTitle": "Çözdüğü problem",
  "problem": [
    "Bir yedeği geri yüklediniz, bir geçiş çalıştırdınız veya ortamlar arasında veri kopyaladınız ve kopyanın eşleştiğine dair kanıta ihtiyacınız var, satır sayısına değil.",
    "Bir test veya hazırlık veritabanı referanstan sapmış ve sadece bir şeyin farklı olduğunu değil, hangi tabloların ve hangi alanların farklı olduğunu bilmeniz gerekiyor.",
    "Bir ajanın \"ne değişti?\" sorusunu olgulardan yanıtlamasını istiyorsunuz. Karşılaştırma her tablonun her satırını okur ve önce şema değişikliklerini bildirir, böylece yanıt bir örneğe bağlı kalmaz."
  ],
  "exampleTitle": "Gerçek bir çalıştırma",
  "exampleIntro": "Genel Northwind örnek veritabanının iki SQLite kopyası. Sağdaki kopyada dört tohumlanmış fark var: iki fiyat değişti, bir kategori eklendi, bir gönderici silindi ve Regions tablosuna bir sütun eklendi.",
  "steps": {
    "setup": {
      "label": "1. İki kopya oluşturun ve farkları tohumlayın",
      "text": "git, curl, sqlite3 ve datatug CLI gerektirir. Demo projesi, ortamı ve komutun ihtiyaç duyduğu veritabanı adını sağlar."
    },
    "run": {
      "label": "2. Bunları karşılaştırın",
      "text": "Ortam her iki tarafta da dev'dir; --left-source ve --right-source her bir tarafı bir ortam değişkeninde tutulan bir veritabanı URL'sine bağlar, böylece komut satırında hiçbir bağlantı dizesi görünmez.",
      "outputLabel": "Çıktı, tam"
    }
  },
  "agentsTitle": "Ajanlar ve betikler için",
  "agentsText": "--json ekleyin ve aynı karşılaştırma tek bir JSON belgesi olarak döner: bir özet, şema değişiklikleri ve her tablo için bir girdi ile onun sayımları ve --details ile farklı olan kayıtlar.",
  "agentSteps": {
    "json": {
      "label": "JSON isteyin ve ihtiyacınız olanı okuyun",
      "outputLabel": "Çıktı, tam"
    }
  },
  "agentNotes": [
    "Veritabanları farklı olsun ya da olmasın çıkış durumu 0'dır (bu çalıştırma ve aynı bir çift ile kontrol edildi). Bir işlem hattını kapılamak için JSON'dan summary okuyun ve added, removed veya changed sıfır değilse kendiniz başarısız olun.",
    "--details yalnızca kaç örnek kaydın yazdırılacağını veya döndürüleceğini sınırlar (--limit, varsayılan 100). Her satır yine de karşılaştırılır.",
    "compare için henüz bir DataTug becerisi yok, bu yüzden bir AI kodlama ajanı komutu bir kabukta çalıştırır. Bir beceri takip işidir."
  ],
  "limitsTitle": "Bu sayfanın iddia etmediği şeyler",
  "limitsIntro": "Örnek SQLite'a karşı SQLite'tır ve bu sayfanın çalıştırdığı tek şey budur.",
  "limits": [
    "Komut, bir DataTug projesinin ortamları için bildirdiği iki veritabanını okur ve her bir tarafı --left-source ve --right-source ile bağlarsınız. İki çıplak veritabanı URL'si almaz.",
    "Tarihler katıdır. Northwind, 1968-12-08 gibi tarihleri saklar (Employees.BirthDate) ve compare bunları okur. Chinook örneği DATETIME sütunlarında 1962-02-18 00:00:00 saklar ve compare Employee.BirthDate üzerinde \"unsupported temporal value string\" ile durur (datatug 0.78.0).",
    "Demo veritabanlarının SQLite ile PostgreSQL kopyalarının ayrı bir kontrolü (datatug 0.78.0, DATATUG_PREVIEW_POSTGRES=1, --right-schema) bu sayfanın parçası değildir ve mevcut sınırlamalar olarak şunları buldu: compare, Chinook, Northwind ve AdventureWorks kopyalarını gönderildiği haliyle \"shared columns have incompatible DALgo types\" ile reddetti (tarih veya datetime metne karşı, DECIMAL_TEXT sayısala karşı); anahtarları eşleşen tablolarda \"foreign keys differ\" bildirdi (o ayrı kontrolden; aynı Chinook kopyalarını PostgreSQL'e karşı PostgreSQL ile karşılaştırmak yabancı anahtar farkı göstermedi); farklarda 0 ile çıktı; ve barındırılan PostgreSQL kopyalarına karşı küçük veritabanlarında yaklaşık 9 ila 20 saniye ve AdventureWorks'te yaklaşık 65 ila 96 saniye sürdü.",
    "Yardım ayrıca BigQuery kaynaklarını, yeniden adlandırılmış tablolar için tablo ve anahtar eşlemelerini ve anahtarsız tabloları listeler. Bunların hiçbiri bu sayfa için çalıştırılmadı, bu yüzden burada hiçbiri vaat edilmiyor.",
    "Bu süreler barındırılan PostgreSQL kopyalarına karşıdır, bu yüzden çoğunlukla ağ süresidir, compare hızı değil (yerel olarak bir ret yaklaşık 0,1 sn sürer). Hız veya ölçek hakkında hiçbir şey iddia edilmiyor.",
    "Yalnızca bir tarafta bulunan bir sütun, önce bir şema değişikliği olarak ve ardından her satırda değişmiş bir değer olarak bildirilir, yukarıdaki Regions satırlarının gösterdiği gibi (null'dan null'a)."
  ],
  "startTitle": "Deneyin",
  "startText": "CLI'yi yükleyin, ardından yukarıdaki komutları çalıştırın. Her bayrak için datatug compare -h çalıştırın; CLI referansında aynı liste vardır.",
  "docsLabel": "CLI referansı: datatug compare",
  "back": "CLI sayfasına dön",
  "skillsNote": "Bir AI kodlama ajanı mı kullanıyorsunuz? Beceriler sayfası DataTug eklentisinin neleri kapsadığını listeler.",
  "skillsLink": "Beceriler",
  "checked": "datatug {version} ile {date} tarihinde, yalnızca genel örnek veriler üzerinde çalıştırıldı.",
  "pathNote": "Kaydedilen çıktıdaki yollar, çalıştırmanın yapıldığı klasör olan /work olarak gösterilir. Başka hiçbir şey düzenlenmedi.",
  "helpHint": "datatug compare -h"
};

export const backupPageCopy: CommandPageCopy = {
  "title": "Veritabanlarını kopyalama ve dışa aktarma",
  "description": "datatug db copy ile tabloları veritabanları arasında kopyalayın, datatug db export ile bir veritabanını Git dostu dosyalara aktarın ve kopyayı datatug compare ile doğrulayın. Bugün tarih sütunu olmayan tablolar için çalışır. Örnek veriler üzerinde gerçek çıktı.",
  "eyebrow": "Uygulamalar / CLI / db copy ve db export",
  "headline": "Tarih sütunu olmayan tabloları yedekleyin, geri yükleyin ve taşıyın, ardından kopyayı doğrulayın.",
  "lede": "datatug db copy, tabloları bir veritabanından diğerine kopyalar. datatug db export, bir veritabanını Git'te saklayabileceğiniz düz dosyalar olarak yazar. Ardından datatug compare çalıştırın; kontrol güvene bağlı değildir. Bugün bu, tarih sütunu olmayan tablolar için güvenilirdir; sınırlamalar örneğin altında listelenmiştir.",
  "problemTitle": "Çözdükleri sorun",
  "problem": [
    "Yedekleme ve geri yükleme: bir veritabanının kopyasını Git'te okunabilir dosyalar olarak saklayın ve ihtiyaç duyduğunuzda bir veritabanına geri yükleyin.",
    "Taşıma veya dağıtım: tabloları bir ortamdan diğerine, tamamını veya seçilen bir kısmını, her tablo için betik yazmadan taşıyın.",
    "Güven: herhangi bir kopyalamadan sonra, satır saymak yerine sonucu kaynakla satır satır karşılaştırın."
  ],
  "exampleTitle": "Gerçek bir gidiş-dönüş",
  "exampleIntro": "Herkese açık Northwind örnek veritabanından başlayın, onu ikinci bir SQLite dosyasına kopyalayın, inGitDB dosyalarına aktarın, bu dosyalardan üçüncü bir dosyaya geri yükleyin ve her sonucu kaynakla karşılaştırın.",
  "steps": {
    "setup": {
      "label": "1. Örneğin çalışma kopyası",
      "text": "Bu, görünümleri ve tarih sütunları olan veya bunlara başvuran dört tabloyu kaldırır. Tarihler aşağıda listelenen ilk sınırlamadır."
    },
    "backup": {
      "label": "2. Başka bir veritabanına kopyalayın",
      "text": "Hedef SQLite dosyası db copy çalışmadan önce var olmalıdır; sqlite3 ile oluşturulmuş boş bir dosya yeterlidir.",
      "outputLabel": "Çıktı"
    },
    "verify": {
      "label": "3. Kopyayı compare ile kontrol edin",
      "text": "Her satır eşleşiyor. Üç şema satırı gerçektir: kopya yabancı anahtarları taşımaz ve compare tam olarak bunu bildirir.",
      "outputLabel": "Çıktı, tam"
    },
    "export": {
      "label": "4. İşleyebileceğiniz dosyalara aktarın",
      "text": "Tablo başına bir kayıt dosyası, henüz var olmayan bir klasörde; klasör ancak her tablo yazıldıktan sonra görünür.",
      "outputLabel": "Çıktı (dışa aktarmanın ilk yazdığı {n} zaman damgalı günlük satırı atlanmıştır)"
    },
    "restore": {
      "label": "5. Bu dosyalardan geri yükleyin ve tekrar karşılaştırın",
      "text": "Geri yüklenen dosya, adım 3'teki kopyayla aynı şekilde karşılaştırılır: 267 değişmemiş, hiçbir şey eklenmemiş, kaldırılmamış veya değiştirilmemiş.",
      "outputLabel": "Çıktı, tam"
    },
    "partial": {
      "label": "6. Bir veritabanının bir kısmını kopyalayın",
      "text": "Tabloları --include veya --exclude ile, satırları --where ile seçin. İlk çalıştırma başarılı olur.",
      "outputLabel": "Çıktı"
    },
    "again": {
      "label": "7. Aynı kopyalamayı tekrar çalıştırın",
      "text": "Hedef tablo bu satırları zaten içerdiğinden, komut --overwrite=recreate veya --overwrite=reload vermediğiniz sürece reddeder ve 1 ile çıkar.",
      "outputLabel": "Çıktı (çıkış durumu 1)"
    }
  },
  "agentsTitle": "Aracılar ve betikler için",
  "agentsText": "Her iki komut da düz bayraklar alır ve ilerleme ile hataları stderr'e yazdırır; bugün üzerlerinde --json yoktur. Makine tarafından okunabilir bir karar için, compare sayfasında gösterildiği gibi datatug compare --json ile bitirin ve özetini okuyun.",
  "agentSteps": {},
  "agentNotes": [
    "Hatalar sıfır olmayan çıkış yapar: yukarıdaki reddetmede 1 ve aşağıdaki sınırlamalar altında listelenen tarih ve eksik dosya durumlarında 4; başarılı bir kopyalama 0 ile çıkar.",
    "--progress, kopyalama sırasında stderr'e tablo başına bir satır yazdırır.",
    "db copy veya db export için henüz bir DataTug becerisi yoktur."
  ],
  "limitsTitle": "Önce bu sınırlamaları bilin",
  "limitsIntro": "datatug 0.78.0 ile kontrol edildi. Bunlar bu sayfadaki çalıştırmalardan elde edilen gerçek bulgulardır, tahmin değildir.",
  "limits": [
    "Yalnızca tablolar. Görünümler kopyalanmaz ve yabancı anahtarlar kopyaya taşınmaz (compare bunları şema farklılıkları olarak bildirir).",
    "Tarihler henüz güvenli değil. SQLite'tan SQLite'a kopyalama, 1968-12-08 gibi tarih metnini \"1968-12-08 00:00:00 +0000 UTC\" olarak yeniden yazdı ve 0 ile çıktı, ardından compare kopyayı okumayı reddetti (\"unsupported temporal value string\"). Bu nedenle örnek Employees ve Orders tablolarını düşürür.",
    "Hedef SQLite dosyası zaten var olmalıdır. Yoksa, hata \"source file does not exist\" der ve datatug demo çalıştırmayı önerir, ki bu çözüm değildir; adım 2'de yapıldığı gibi boş bir dosya oluşturun.",
    "db export, yabancı anahtarları kontrol eder ve işaret ettikleri bir tablo eksikse hiçbir şey yazmadan durur.",
    "Örnek, SQLite ve inGitDB verilerini taşır. Yardım, PostgreSQL ve BigQuery hedeflerini listeler; bu sayfa için hiçbiri çalıştırılmadı, bu nedenle hiçbiri vaat edilmez.",
    "Hız veya boyut rakamları verilmemiştir; yayın için hiçbiri ölçülmemiştir."
  ],
  "startTitle": "Deneyin",
  "startText": "CLI'yı yükleyin, ardından yukarıdaki komutları boş bir klasörde çalıştırın. Her bayrak için datatug db copy -h ve datatug db export -h çalıştırın.",
  "docsLabel": "CLI referansı: datatug db",
  "back": "CLI sayfasına dön",
  "skillsNote": "Bir AI kodlama aracısı mı kullanıyorsunuz? Beceriler sayfası DataTug eklentisinin neleri kapsadığını listeler.",
  "skillsLink": "Beceriler",
  "checked": "datatug {version} ile {date} tarihinde, yalnızca herkese açık örnek veriler üzerinde çalıştırıldı.",
  "pathNote": "Kaydedilen çıktıdaki yollar, çalıştırmanın yapıldığı klasör olan /work olarak gösterilir. Diğer tek düzenleme, adım 4'te belirtilen düzenlemedir.",
  "helpHint": "datatug db copy -h"
};
