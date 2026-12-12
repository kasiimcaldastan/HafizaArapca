# Hafıza Arapça – Android APK

`app/HafizaArapca.apk` dosyası, web uygulamasını (Vite `dist/` çıktısını) cihaz
içinde barındıran bağımsız bir WebView kabuğudur. APK içinde küçük bir yerel HTTP
sunucusu (`AssetServer`) `assets/www` içeriğini `127.0.0.1` üzerinden sunar;
böylece `fetch()`, mutlak `/images/...` yolları ve `localStorage` web sürümüyle
aynı davranır. İnternet gerekmez (yalnızca yerel yüzeydeki istekler).

- Paket: `com.hafiza.arapca` — sürüm 1.0
- minSdk 26 (Android 8.0) / targetSdk 36
- İmza: v2 + v3 (kendi imza anahtarı, Play Store dışı kurulum için)
- Yeniden üretmek için `Build` bölümüne bakın.

## Klasörler

| Yol | Açıklama |
| --- | --- |
| `AndroidManifest.xml` | İzinler, etkinlik, tema |
| `src/com/hafiza/arapca/MainActivity.java` | WebView kurulumu, geri tuşu köprüsü, edge-to-edge |
| `src/com/hafiza/arapca/AssetServer.java` | `assets/www`'yi 18742 portunda sunan HTTP sunucusu |
| `res/values`, `res/xml` | Ad, tema, ağ güvenliği yapılandırması |
| `assets/www` | `npm run build` çıktısının kopyası (service worker'sız) |
| `tools/IconGen.java` | Amiri fontundan launcher ikonlarını üretir |
| `hafiza.keystore` | APK imza anahtarı (alias `hafiza`). Parola depoda tutulmaz; `HAFIZA_KS_PASS` ortam değişkeninden okunur |

## Build

Araç zinciri bu makinenin dışındaki geçici klasörde duruyor:
`C:\Users\glb90018569\AppData\Local\HafizaBuild` (JDK 21, Android build-tools
36.0.0, platform android-36). Derleme betiği:

```bash
# 1) Web paketini tazele
cd app
npm run build
rm -rf android/assets/www && cp -r dist android/assets/www
cd android/assets/www
rm -f sw.js workbox-*.js registerSW.js
node -e "const fs=require('fs');let h=fs.readFileSync('index.html','utf8');h=h.replace(/<script id=\"vite-plugin-pwa:register-sw\"[^>]*><\/script>/,'');fs.writeFileSync('index.html',h)"

# 2) APK'yı derle (aapt2 -> javac -> d8 -> zipalign -> apksigner)
"$LOCALAPPDATA/HafizaBuild/build-apk.sh"
```

Çıktı: `app/HafizaArapca.apk`.

Not: Android 15 (targetSdk 35+) uygulamanın durum çubuğunu kendi çizmesini
zorunlu kılar; `MainActivity` sistem çubuklarını şeffaf yapıp içeriğe inset
uygular. localStorage çıkış noktası (origin) portu içerdiği için sunucu her
açılışta sabit 18742 portunu dener; port doluysa rastgele porta düşer.
