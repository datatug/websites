import type { KitStrings } from '../strings';

type Deep<T> = { [K in keyof T]?: T[K] extends object ? Deep<T[K]> : T[K] };

export const tr: Deep<KitStrings> = {
  "chrome": {
    "skipToContent": "İçeriğe atla",
    "primaryNav": "Ana gezinme",
    "menuOpen": "Menüyü aç",
    "menuClose": "Menüyü kapat",
    "themeToDark": "Karanlık temaya geç",
    "themeToLight": "Aydınlık temaya geç",
    "language": "Dili değiştir",
    "doors": {
      "io": "Platform",
      "ai": "Yapay Zeka",
      "app": "Uygulama",
      "docs": "Belgeler",
      "pricing": "Fiyatlandırma"
    },
    "skills": "Beceriler",
    "perimeter": "Perimeter",
    "getStarted": "Başlayın"
  },
  "github": {
    "star": "GitHub'da Yıldızla",
    "stars": "yıldız",
    "dismiss": "Kapat"
  },
  "footer": {
    "tagline": "Karmaşık veriler. Sakin arayüz.",
    "product": "DataTug",
    "ecosystem": "Ekosistem",
    "resources": "Kaynaklar",
    "legal": "Yasal",
    "install": "CLI'yi kur",
    "docs": "Belgeler",
    "skills": "Beceri eklentisi",
    "github": "GitHub",
    "privacy": "Gizlilik",
    "terms": "Koşullar",
    "note": "Özenle geliştirildi.",
    "languages": "Diller"
  },
  "analytics": {
    "label": "Analitik tercihi",
    "text": "Ziyaretleri saymak ve hangi sayfaların faydalı olduğunu görmek için Google Analytics kullanmak istiyoruz. Çerezler yalnızca onaylarsanız yerleştirilir.",
    "accept": "Analitiği kabul et",
    "reject": "Reddet",
    "privacy": "Gizlilik bildirimi",
    "choices": "Analitik tercihleri"
  },
  "status": {
    "available": "Kullanılabilir",
    "preview": "Önizleme",
    "in-development": "Geliştirilme aşamasında",
    "planned": "Planlandı",
    "exploring": "Değerlendiriliyor",
    "concept": "Konsept"
  },
  "statusTitle": "Durum",
  "platform": {
    "id": "platform",
    "title": "Tek platform,",
    "accent": "üç farklı erişim.",
    "lede": "Tarayıcıda keşfedin ve sohbet edin, terminalde çalışın veya bir yapay zeka ajanını bağlayın. Her yeteneğin durumu burada gösterilmektedir.",
    "label": "DataTug'ın parçaları",
    "statusLabel": "Durum",
    "mcpGuide": "MCP ve gezgini yapılandırın →",
    "whole": {
      "label": "Tüm platform:",
      "link": "datatug.io"
    },
    "parts": {
      "app": {
        "name": "DataTug.app",
        "line": "Tarayıcıda verilerinizi keşfedin, sorgulayın ve yapay zeka ile sohbet edin.",
        "chips": [
          "Web uygulaması",
          "Yapay zeka sohbeti",
          "Yönetilen yapay zeka"
        ]
      },
      "terminal": {
        "name": "Terminal Arayüzü ve CLI",
        "line": "Projeleri inceleyin, TugQL çalıştırın, yapay zeka sohbetini kullanın veya işleri otomatikleştirin.",
        "chips": [
          "Terminal uygulaması",
          "Yapay zeka sohbeti",
          "Yönetilen yapay zeka"
        ]
      },
      "agent": {
        "name": "Yapay zeka ajanınıza entegre",
        "line": "Claude Code'da becerileri kullanın, MCP araçlarını bağlayın veya kayıtlı SQLite sonuçlarını MCP Apps gezginiyle inceleyin.",
        "chips": [
          "Beceri eklentisi",
          "MCP sunucusu",
          "MCP Apps gezgini"
        ]
      }
    }
  },
  "provenance": {
    "schema": {
      "name": "Şemadan bilinen",
      "blurb": "Doğrudan veritabanı tarafından bildirilen: tipler, anahtarlar, kısıtlamalar."
    },
    "declared": {
      "name": "Bildirilmiş",
      "blurb": "Bir kişi veya API açıklaması tarafından yazılmış."
    },
    "confirmed": {
      "name": "İnsan tarafından onaylanmış",
      "blurb": "Ekipteki biri kontrol edip onayladı."
    },
    "verified": {
      "name": "Doğrulanmış",
      "blurb": "Gerçek verilere karşı deterministik olarak denetlendi."
    },
    "observed": {
      "name": "Gözlemlenmiş",
      "blurb": "Sorgularda ve gezinmede defalarca görüldü."
    },
    "inferred": {
      "name": "Verilerden çıkarılmış",
      "blurb": "Değerlerdeki örüntüler buna işaret ediyor."
    },
    "ai": {
      "name": "Yapay zeka önerisi",
      "blurb": "Bir model önerdi. Hâlâ kontrol edilmesi gerekiyor."
    },
    "hypothesis": {
      "name": "Hipotez",
      "blurb": "Test edilmeye değer bir tahmin, asla sessizce yeniden kullanılmaz."
    }
  },
  "tiers": {
    "authoritative": {
      "name": "Otoriter",
      "blurb": "Sormadan yeniden kullanılır."
    },
    "corroborated": {
      "name": "Doğrulanmış",
      "blurb": "Kanıtlar görünür durumdayken yeniden kullanılır."
    },
    "suggested": {
      "name": "Önerilen",
      "blurb": "Gösterilir, asla sessizce güvenilmez."
    }
  },
  "ecosystem": {
    "datatug": {
      "job": "Araştır ve öğren",
      "blurb": "Sizin ve yapay zekanın bağlantılı veriler üzerinde çalıştığı alan."
    },
    "meaninggraph": {
      "job": "Anla",
      "blurb": "Alanların, değerlerin ve ilişkilerin ne anlama geldiği ve kanıtları."
    },
    "ovdb": {
      "job": "Eriş ve paylaş",
      "blurb": "Çok farklı kaynaklardaki verilere ulaşmanın ve yayınlamanın birleşik yolu."
    },
    "ingitdb": {
      "job": "Veriyi kalıcılaştır ve sürümle",
      "blurb": "Git'te okunabilir dosyalar olarak referans veriler ve anlık görüntüler."
    },
    "uibubbles": {
      "job": "Etkileşim kur ve genişlet",
      "blurb": "Doğrudan yanıtın içinde görünen tablolar, grafikler ve denetçiler."
    },
    "incidentius": {
      "job": "Olay derslerini sakla",
      "blurb": "Olay bağlamı ve yanıtı, böylece kazanılan deneyim olay sonrasında da kalıcı olur."
    }
  },
  "ask": {
    "label": "Chinook müzik mağazası hakkında soru sorun",
    "placeholder": "Bu veriler hakkında bir soru sorun",
    "suggestions": "Veya bunlardan biriyle başlayın",
    "empty": "Lütfen önce bir soru yazın.",
    "live": {
      "cta": "DataTug'a Sor",
      "note": "Sorunuz önceden sorulmuş olarak DataTug.app canlı demosunu açar. Hesap gerekmez.",
      "bar": "Canlı demo, hesapsız"
    },
    "preview": {
      "cta": "DataTug'ın nasıl yanıtladığını görün",
      "note": "DataTug.app canlı demosu geliştirme aşamasındadır. Şimdilik araştırmanın bir prototipini açar.",
      "bar": "Geliştirilmekte olan canlı demo"
    },
    "scenarios": {
      "countries-music-per-capita": {
        "label": "Kişi başına satış",
        "q": "Nüfuslarına oranla en çok müzik satın alan ülkeler hangileridir?",
        "shows": "Chinook satışlarını Dünya Bankası nüfus verileriyle ülke adları tablosu üzerinden bağlar."
      },
      "jazz-artists": {
        "label": "Caz dinleyicileri",
        "q": "Caz satın alan müşteriler arasında en popüler sanatçılar hangileridir?",
        "shows": "İlgili tabloları ve birleştirme yollarını seçer, emin olmadığında size sorar."
      },
      "customer-artist-path": {
        "label": "Bağlantıları anlama",
        "q": "Bu verilerde bir müşteri ile bir sanatçı nasıl bağlantılıdır?",
        "shows": "Customer, Invoice, InvoiceLine, Track, Album, Artist yolunu ve her bağlantının anlamını açıklar."
      }
    },
    "answer": {
      "label": "Yanıtın önizlemesi",
      "title": "Milyon kişi başına satış",
      "unit": "Milyon kişi başına USD",
      "realBadge": "Gerçek demo çalıştırması",
      "preparedBadge": "Hazırlanmış görselleştirme",
      "insight": "ABD toplamda en çok satın alımı yapar ancak kişi başına {rank}. sırada yer alır.",
      "jazzTitle": "Caz alıcıları arasında en popüler sanatçılar",
      "jazzUnit": "müşteri",
      "pathTitle": "Müşteriden sanatçıya",
      "pathLinks": [
        "oluşturur",
        "içerir",
        "ilgilidir",
        "aittir",
        "tarafındandır"
      ]
    }
  },
  "countries": {
    "IRL": "İrlanda",
    "CZE": "Çekya",
    "FIN": "Finlandiya",
    "CAN": "Kanada",
    "PRT": "Portekiz",
    "NOR": "Norveç",
    "DNK": "Danimarka",
    "HUN": "Macaristan",
    "AUT": "Avusturya",
    "SWE": "İsveç",
    "BEL": "Belçika",
    "FRA": "Fransa",
    "CHL": "Şili",
    "NLD": "Hollanda",
    "DEU": "Almanya",
    "GBR": "Birleşik Krallık",
    "USA": "ABD",
    "AUS": "Avustralya",
    "POL": "Polonya",
    "BRA": "Brezilya",
    "ARG": "Arjantin",
    "ESP": "İspanya",
    "ITA": "İtalya",
    "IND": "Hindistan"
  },
  "perimeter": {
    "id": "perimeter",
    "kicker": "DataTug Perimeter",
    "chip": "Hızla gelişiyor",
    "title": "Verilerinize kim erişebilir",
    "accent": "ve neden?",
    "lede": {
      "app": "Verilerinize erişim; veritabanı yetkileri, gruplar ve roller arasında dağınık ve kimse resmin tamamını görmüyor. Perimeter bunu, DataTug’da keşfettiğiniz verilerin hemen yanında tek bir yerde toplar.",
      "ai": "Verilerinizi daha fazla kişi ve yapay zekâ ajanı sorgulamadan önce, onlara kimin erişebildiğini bilmeniz gerekir. Perimeter resmin tamamını gösterir; böylece erişim tahminle değil, bilinçli olarak verilir ve denetlenir.",
      "io": "Perimeter, tüm veritabanlarınızdaki erişimin tek bir görünümüdür: doğrudan yetkiler, gruplar ve yerel veritabanı rollerinden oluşturulur; her geçici erişimin ve her işlemin kaydını tutar."
    },
    "pointsLabel": "Perimeter ne işe yarar",
    "points": [
      "Hangi verilere kimin erişebildiğini ve nedenini görün: doğrudan yetkiler, gruplar ve yerel veritabanı rolleri.",
      "Onayla geçici erişim verin.",
      "Kimin neyi ne zaman yaptığını denetleyin."
    ],
    "film": {
      "title": "Perimeter filmini izleyin",
      "play": "DataTug Perimeter filmini oynat",
      "player": "DataTug Perimeter filmi",
      "close": "Videoyu kapat"
    },
    "shortFilm": {
      "title": "Kısa sürümü izleyin",
      "play": "Kısa DataTug Perimeter filmini oynatın",
      "player": "DataTug Perimeter, kısa film"
    },
    "agentsFilm": {
      "title": "Yapay zekâ ajanları filmini izleyin",
      "play": "Yapay zekâ ajanları ve veritabanınız hakkındaki DataTug filmini oynat",
      "player": "Yapay zekâ ajanları hakkında DataTug filmi"
    },
    "status": "Perimeter hızla gelişiyor. Tüm özellikler çok yakında.",
    "inEnglish": "Film İngilizcedir.",
    "englishOnly": "(İngilizce)",
    "videos": "Tüm DataTug filmleri"
  },
  "reconcile": {
    "id": "multi-tenant",
    "kicker": "Çok kiracılı mutabakat",
    "title": "Tek uygulama, çok sayıda veritabanı.",
    "accent": "Hâlâ uyuşuyorlar mı?",
    "lede": "Birçok şirket tek bir uygulamayı çok sayıda veritabanı olarak çalıştırır: her fabrika, bölge veya kiracı için bir tane, her birinin üretim ve test kopyalarıyla. DataTug bunların aynı veri modelini paylaştığını tanır ve bir veri kümesini hepsinde tek geçişte karşılaştırır; beklenen farkları beklenmeyenlerden ayırır.",
    "caption": "Beş fabrika, üretim veritabanları",
    "datasetHeader": "Veri",
    "instance": "Fabrika {name}",
    "rows": [
      {
        "name": "Ülkeler",
        "rule": "Aynı olmalı"
      },
      {
        "name": "Para birimleri",
        "rule": "Aynı olmalı"
      },
      {
        "name": "Yerel fiyatlar",
        "rule": "Farklı olabilir"
      }
    ],
    "cells": {
      "same": "Aynı",
      "unexpected": "Beklenmeyen fark",
      "expected": "Beklenen fark",
      "inconclusive": "Sonuçsuz"
    },
    "finding": "Fabrika C ayrışıyor: ülke listesi Fransa için FRF para birimini veriyor, A, B ve D ise EUR diyor. Fabrika E okunamadı, bu yüzden sonuçsuz; asla “aynı” değil.",
    "pointsLabel": "Mutabakat ne yapar",
    "points": [
      "Kurallar neyin aynı olması gerektiğini söyler: ülkeler ve para birimleri gibi referans veriler her yerde aynı olmalı, yerel bir fiyat ise bilerek farklı olabilir. Yapay zeka bir kural önerebilir; kural ancak siz onayladığınızda geçerli olur.",
      "Hangi örneğin aykırı olduğunu görün, ardından kayda ve alana kadar inin. Yetkili olarak belirlediğiniz bir örnekle karşılaştırın ya da çoğunluğun haklı olduğunu varsaymadan örneklerin nasıl ayrıştığını görün.",
      "Her veritabanı DataTug Perimeter üzerinden, sizin kendi erişiminizle okunur. Okuyamadığınız bir veritabanı sonuçsuz olarak raporlanır, asla “aynı” olarak değil.",
      "Salt okunur: DataTug farkları bulur ve açıklar, verilerinizi asla değiştirmez. Kuralı, bir zamanlamaya göre çalışan bir Check olarak kaydedin."
    ],
    "cliLabel": "Yakında CLI'da"
  }
};
