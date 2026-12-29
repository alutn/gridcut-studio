# GridCut Studio

Görselleri üç parçalı Instagram ızgaraları için hazırlayan web aracı.

[![Browser tests](https://github.com/jeepo03/gridcut-studio/actions/workflows/tests.yml/badge.svg)](https://github.com/jeepo03/gridcut-studio/actions/workflows/tests.yml)

[Canlı demo](https://jeepo03.github.io/gridcut-studio/) · [Tanıtım videosu](./demo/tanitim.mp4) · [English](#english)

![GridCut Studio arayüzü](./screenshots/preview.png)

## Kullanım

1. Görsel Seç ile PNG, JPEG veya WebP açın. Örnek Görselle Dene seçeneğini de kullanabilirsiniz.
2. Tuvalde konumu ve yakınlaştırmayı, ardından renk ayarlarını düzenleyin.
3. Profil önizlemesini kontrol edin ve üç parçayı indirin. Arayüzdeki yükleme sırasını izleyin.

### Örnek senaryo

Örnek görseli açın, parlaklığı değiştirin ve sıfırlayın. Profil önizlemesinde üç parçayı kontrol edin.

### Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açın. Yerel sunucu için Node.js 22 ile aşağıdaki komutları kullanabilirsiniz.

```bash
npm ci
npm start
```

Ardından `http://127.0.0.1:4173` adresini açın. Bazı harici kütüphaneler için internet bağlantısı gerekebilir.

### Testler

```bash
npx playwright install chromium
npm test
```

Test kapsamı Örnek görselin düzenleyiciye ve profil önizlemesine açılması; renk ayarlarının sıfırlanması. Testler Chromium üzerinde çalışır. Mevcut Chrome kurulumu için isteğe bağlı `CHROME_PATH` ortam değişkenini kullanabilirsiniz. GitHub Actions testleri her push ve pull request sırasında çalıştırır.

### Değişiklik geçmişi

[CHANGELOG.md](./CHANGELOG.md)

## English

A web tool for preparing three-part Instagram image grids. Open `index.html` in a browser, or run `npm ci` followed by `npm start` and visit `http://127.0.0.1:4173`. Some external libraries may require an internet connection.

Install Chromium with `npx playwright install chromium` and run `npm test` for the browser tests. The repository includes a silent [demo video](./demo/tanitim.mp4) and [changelog](./CHANGELOG.md).
