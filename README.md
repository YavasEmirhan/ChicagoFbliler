# fbchicago.org

Chicago Fenerbahçeliler Derneği ana sitesi. Statik bir sitedir: derleme adımı, paket ya da sunucu kodu yoktur.

## Klasör yapısı

```
index.html            Ana sayfa
dernek.html           Dernek
etkinlikler.html      Etkinlikler ve FB TV
yonetim-kurulu.html   Yönetim Kurulu
iletisim.html         İletişim ve sık sorulanlar
uyelik.html           Üyelik (başvuru paneline yönlendirir)
network.html          Network (network paneline yönlendirir)
404.html              Bulunamayan sayfa
sitemap.xml
assets/css/style.css  Tüm stiller
assets/js/main.js     Menü, dönen kartlar, FB TV oynatıcısı, 3B madalyon
assets/img/           Açılış görseli (hero.*) ve dernek logosu (logo.*)
favicon.png           Sekme simgesi (dernek logosu)
apple-touch-icon.png  Telefon ana ekran simgesi
robots.txt
.nojekyll             GitHub Pages dosyaları olduğu gibi yayınlasın diye
```

## Yerelde açmak

`index.html` dosyasını tarayıcıda açmak yeterli. İstenirse: `python3 -m http.server` ve `http://localhost:8000`.

## GitHub Pages ile yayınlamak

1. Dosyaları reponun köküne yükle.
2. Repo > Settings > Pages > "Deploy from a branch", dal `main`, klasör `/ (root)`.
3. Alan adı bağlanacağı zaman Settings > Pages > Custom domain alanına `www.fbchicago.org` yaz. GitHub repoya bir `CNAME` dosyası ekler.
4. GoDaddy tarafında: eski yönlendirme kaldırılır, `www` için GitHub'ın verdiği CNAME, kök alan adı için GitHub Pages A kayıtları girilir. MX, TXT ve `uyelik` / `network` kayıtlarına dokunulmaz.

## İçerik güncellemek

- Etkinlikler: `etkinlikler.html` içindeki `.ev` satırları. Ana sayfada ilk iki etkinlik ayrıca yer alır.
- Yönetim kurulu: `yonetim-kurulu.html` içindeki `.row` kartları. Ana sayfadaki üç isim ayrıca güncellenir. Fotoğraf gelince `.ph` içindeki baş harfler yerine `<img>` konur.
- FB TV: `assets/js/main.js` içindeki YouTube liste kimliği.

## Dernekten beklenenler

- Yönetim kurulunun tam listesi, fotoğraflar ve kısa özgeçmişler
- Etkinlik fotoğrafları
- Açılış görselindeki arma kullanımı için kulüp onayı

Üst menü ve alt bilgi her sayfada tekrarlanır; birinde yapılan değişiklik diğer sayfalara da işlenmelidir.
