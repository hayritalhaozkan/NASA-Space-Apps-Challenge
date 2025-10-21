# SAR Veri Görselleştirme Arayüzü (React)

Uygulamanın amacı, NASA-Space-Apps-Challenge kapsamında Sentetik Açıklıklı Radar (SAR) verilerinin nasıl toplandığını, "Geri Saçılma Prensibini" (Backscattering Principle) ve özellikle "Zaman Serisi Analizinin" (Time Data Analysis) neden önemli olduğunu interaktif bir şekilde göstermektir.

Proje, SAR verilerinin gerçek dünya senaryolarında (tarımsal değişimler, doğal afetler ve atmosferik etkiler) nasıl kullanıldığını vaka incelemeleri üzerinden görselleştirir.

## Proje İçeriği ve Vaka İncelemeleri

Uygulama, SAR verilerinin sağladığı bilgileri aşağıdaki başlıklar altında inceler:

### 1. SAR Geri Saçılma Prensibi (Backscattering Principle)

* SAR uydusunun sinyallerinin **Su**, **Orman**, **Şehir** ve **Yol** gibi farklı yeryüzü şekillerinden nasıl geri yansıdığını (geri saçıldığını) gösteren temel ilüstrasyon.

### 2. Zaman Serisi Analizi ve Önemi 

Zaman içinde aynı bölgeden alınan birden fazla görüntünün karşılaştırılmasının önemini vurgulayan vaka incelemeleri:

#### Vaka 1: Tarımsal Gözlem (2023)

* Bir tarım arazisinin 2023 yılı boyunca dört farklı tarihte (15 Nisan, 20 Haziran, 25 Ağustos, 30 Ekim) nasıl bir değişim geçirdiğini gösteren zaman serisi görüntüleri.
* Özellikle Haziran ayındaki renkli görüntü, bitki örtüsündeki değişimi analiz etmek için kullanılmıştır.

#### Vaka 2: Tsunami Hasar Tespiti (Endonezya, 2018)

* Endonezya'daki Domas sahilinin 2018'deki tsunamiden **önceki** (12 Aralık 2018) ve **sonraki** (22 Aralık 2018) uydu görüntülerini karşılaştırarak afetin etkilerinin nasıl tespit edildiğini gösterir.

#### Vaka 3: Orman Yangını Analizi (Kaliforniya, 2020)

*Kaliforniya'daki "August Complex Fire" olarak bilinen büyük yangından **önceki** (17 Ağustos 2020) [cite: 7, 8] ve (15 Kasım 2020) görüntüleri içerir.
*Bu analiz, SAR X Band verilerini kullanarak yangının yönü, büyüklüğü ve yayılma hattını incelemeyi amaçlar. [cite: 10, 11]

#### Vaka 4: Yangının Atmosferik Etkileri (İyonosfer)

* "August Complex Fire" felaketinin, yer yüzeyindeki etkilerinin yanı sıra atmosferdeki İyonosfer (Iyonesfer) [cite: 14] tabakası üzerindeki etkilerini de gösterir.
*Yangın **öncesi** (17 Ağustos 2020) ve **sonrası** (15 Kasım 2020) İyonosfer verilerini karşılaştırır.

## Kullanılan Teknolojiler

* **React.js**: Kullanıcı arayüzü için temel kütüphane.


## Kurulum ve Çalıştırma

Bu projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin:

1.  **Projeyi klonlayın:**
    ```bash
    git clone [https://github.com/hayritalhaozkan/NASA-Space-Apps-Challenge.git](https://github.com/hayritalhaozkan/NASA-Space-Apps-Challenge.git)
    ```

2.  **Proje dizinine gidin:**
    ```bash
    cd NASA-Space-Apps-Challenge
    ```

3.  **Gerekli paketleri yükleyin:**
    ```bash
    npm install
    ```

4.  **Projeyi geliştirme modunda çalıştırın:**
    ```bash
    npm start
    ```

5.  Uygulamayı görüntülemek için tarayıcınızda `http://localhost:3000` adresini açın.

