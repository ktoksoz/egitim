# Elektrondan Bilgisayara: Elektronik ve bilgisayarın temelleri

> Bir pil, bir direnç ve bir LED'den transistörlere, mantık kapılarına, hafızaya ve program çalıştıran basit bir bilgisayara. Her sayfada canlı bir devre var.

Etkileşimli sunum: https://egitim.koraytoksoz.com/elektronik/ (61 slayt, Türkçe, sesli anlatımlı). Kaynak kodu: https://github.com/ktoksoz/elektrondan-bilgisayara. Hazırlayan: Koray Toksöz. İçerik CC BY 4.0, kod MIT lisanslıdır.

Bu dosya sunumdaki slayt metinlerinin düz hâlidir. Her slaytta tarayıcıda çalışan bir deney (devre, grafik, ses, oyun) vardır; deneyler buraya yalnızca slayttaki tarifleriyle girer.

## 1. Elektrik nedir?

### Yük, akım, gerilim ([slayt 2](https://egitim.koraytoksoz.com/elektronik/#su-benzetmesi))

Elektriği göremeyiz ama suyu tanırız: pompa iter, su borudan akar, dar bir yer akışı kısar.

Tellerin içinde hareket edebilen küçük parçacıklar vardır; taşıdıkları şeye **elektrik yükü** denir. Bir noktadan saniyede ne kadar yük geçtiği **akım**dır, borudaki debiye benzer.

Yükleri iten şey **gerilim**dir: iki nokta arasındaki “itme farkı”, pompanın yarattığı basınç farkı gibi. Pil bir pompadır. **Direnç** ise akışa karşı koyan daralmadır.

Deneyde boru suyunun rengi basıncı gösterir. Devredeki tellerin rengi de aynı skalayla gerilimi gösterir: mavi 0 V, kırmızı yüksek gerilim. Basınç daralmada düşer; gerilim de dirençte düşer.

#### Daha fazla: birimler

**Yük** coulomb (C) ile ölçülür. Bir elektronun yükü yaklaşık 1,6·10⁻¹⁹ C'tur; 1 C yaklaşık 6,24·10¹⁸ elektron eder.

**Akım** amper (A) ile ölçülür: 1 A = saniyede 1 C (A = C/s). Elektronikte çoğu akım miliamper (mA) düzeyindedir.

**Gerilim** volt (V) ile ölçülür: 1 V, 1 C yükün iki nokta arasında taşınırken 1 joule enerji kazanması ya da kaybetmesi demektir (V = J/C). Gerilim hep iki nokta arasında ölçülür; tek bir noktanın gerilimi dediğimizde ikinci nokta toprak (0 V) kabul edilen yerdir.

**Dene:** Gerilimi artırın, sonra direnci büyütün. Su parçacıklarının hızını ve ampermetreyi karşılaştırın; vanaya ya da anahtara tıklayın. Sonra “Benzetme nerede çöker?” düğmesine basın.

### Akımın yönü ([slayt 3](https://egitim.koraytoksoz.com/elektronik/#akim-yonu))

Bakır telde hareket edenler eksi yüklü elektronlardır ve pilin eksi ucundan artı ucuna doğru giderler. Ama devre şemalarında akım ters yönde çizilir.

Yüklere “artı” ve “eksi” adları, kimse elektronu bilmezken verildi. Akımın yönü de artı uçtan çıkıp eksi uca dönen bir akış olarak tanımlandı: buna **geleneksel akım** denir.

Sonradan metallerde hareket edenin eksi yüklü elektronlar olduğu anlaşıldı. Eksi yükün sola gitmesi, hesaplarda artı yükün sağa gitmesiyle aynı sonucu verir. Bu yüzden tanım değişmedi; bütün formüller ve semboller geleneksel yönle çalışır. Diyot ve transistör sembollerindeki oklar da bu yönü gösterir.

**Bu siteden sonra akım hep geleneksel yönde çizilir:** sarı noktalar artıdan eksiye akar.

#### Daha fazla: elektronlar çok yavaştır

Bakırda metreküpte yaklaşık 8,5·10²⁸ serbest elektron vardır. 1 mm² kesitli bir telden 1 A geçerken elektronların ortalama **sürüklenme hızı** v = I / (n·e·A) = 1 / (8,5·10²⁸ · 1,6·10⁻¹⁹ · 10⁻⁶) ≈ 0,07 mm/s'dir. Bir metre teli geçmeleri saatler sürer.

Yine de lamba anahtara basar basmaz yanar. Çünkü tel zaten elektronlarla doludur; itmeyi taşıyan elektrik alanı tel boyunca ışık hızının önemli bir kesriyle yayılır ve bütün elektronlar neredeyse aynı anda kaymaya başlar. Su dolu bir hortumun bir ucundan su ittiğinizde diğer ucundan hemen su çıkması gibi.

Tarih: “artı” ve “eksi” adlarını 18. yüzyılın ortasında Benjamin Franklin kullandı. Elektron 1897'de J. J. Thomson'un deneyleriyle bulundu.

**Dene:** “Elektronlar” düğmesine basın: noktalar ters yöne döner. Sonra “İkisi birden” ile karşılaştırın ve gerilimi artırın; ölçümlerde gerçek sürüklenme hızına bakın.

### İletken, yalıtkan, yarı iletken ([slayt 4](https://egitim.koraytoksoz.com/elektronik/#iletken-yalitkan))

Bir malzemenin akımı iletip iletmemesi, elektronlarının atomlarına ne kadar sıkı bağlı olduğuna bağlıdır.

**İletken** metallerde, örneğin bakırda, her atom en dıştaki elektronunu ortaya bırakır. Bu serbest elektronlar bütün metalde gezinir; küçük bir gerilim onları kaydırmaya yeter.

**Yalıtkan** cam ve plastikte elektronlar atomlarına sıkıca bağlıdır. Gerilim onları biraz çeker ama koparamaz; akım neredeyse sıfırdır.

**Yarı iletken** silisyumda elektronlar atomlar arasındaki bağlarda durur. Isı bazılarını koparır; geride bir **boşluk** kalır. Sıcaklık arttıkça serbest elektron ve boşluk sayısı hızla artar, akım büyür. Diyot ve transistörler bu malzemeden yapılır.

#### Daha fazla: özdirenç

Malzemenin akıma karşı koyması **özdirenç** (ρ) ile ölçülür. Uzunluğu L, kesiti A olan bir parçanın direnci R = ρ·L / A'dır. Deneydeki numune 1 cm uzunluğunda, 1 mm² kesitlidir.

Oda sıcaklığında yaklaşık değerler: bakır 1,7·10⁻⁸ Ω·m, saf silisyum yaklaşık 2·10³ Ω·m, cam 10¹⁰–10¹⁴ Ω·m. Bakır ile cam arasında 10²⁰ kattan fazla fark var.

Metallerin direnci sıcaklıkla biraz artar (bakırda kelvin başına yaklaşık %0,4). Saf silisyumun direnci ise sıcaklıkla hızla düşer; oda sıcaklığı civarında her 10 °C yaklaşık iki kat daha fazla taşıyıcı demektir. Animasyon basitleştirilmiş bir modeldir; gerçek silisyumda bir santimetreküpte oda sıcaklığında yaklaşık 10¹⁰ serbest elektron vardır, bakırda ise 10²³ mertebesinde.

**Dene:** Malzemeyi değiştirin ve gerilimi artırın. Silisyumda sıcaklığı yükseltin: serbest elektronlar ve boşluklar çoğalır, ampermetredeki akım büyür.

## 2. Ohm kanunu ve güç

### Ohm kanunu ([slayt 5](https://egitim.koraytoksoz.com/elektronik/#ohm-kanunu))

Bir direncin üzerindeki gerilimi iki katına çıkarırsanız, içinden geçen akım da iki katına çıkar.

Georg Simon Ohm bunu 1827'de deneylerle gösterdi. Gerilim (V), akım (I) ve direnç (R) arasındaki ilişki tek satırdır:

V = I · R

Direnci büyütürseniz aynı gerilim daha az akım iter. V–I grafiğinde her direnç bir doğrudur; doğrunun eğimi 1/R'dir. Dik doğru küçük direnç, yatık doğru büyük direnç demektir.

Formülü unutursanız üçgene bakın: bulmak istediğiniz harfi kapatın, kalan ikisi formülü söyler. Üstteki harf bölünür, alttaki ikisi çarpılır.

#### Daha fazla: birimler

1 volt, 1 ohm'luk dirençten 1 amper akım geçirir. Elektronikte akımlar çoğunlukla miliamper (mA, binde bir amper), dirençler kiloohm (kΩ, bin ohm) düzeyindedir. Pratik kısayol: volt bölü kiloohm doğrudan miliamper verir. 6 V / 1 kΩ = 6 mA.

Ohm kanunu her şey için geçerli değildir. Dirençler ve teller için çok iyi çalışır; diyot ve transistör gibi yarı iletkenlerde akım gerilimle orantılı artmaz. Onlara 5. bölümde geleceğiz.

**Dene:** Gerilimi artırın, sonra direnci küçültün. Ampermetredeki akımı ve grafikteki noktayı izleyin; üçgendeki harflere tıklayın.

### Güç ve ısı ([slayt 6](https://egitim.koraytoksoz.com/elektronik/#guc-ve-isi))

Akım bir dirençten geçerken elektrik enerjisi ısıya dönüşür. Saniyede dönüşen enerjiye güç denir.

P = V · I = I² · R = V² / R

**Güç** watt (W) ile ölçülür. Gerilimi iki katına çıkarırsanız akım da iki katına çıkar; ikisinin çarpımı olan güç dört katına çıkar.

Her direncin bir **güç sınırı** vardır: gövdesinin ısıyı havaya aktarabildiği en fazla güç. Breadboard'da en yaygın olan ¼ W'lık küçük dirençlerdir. Sınır aşılınca direnç ısınır, rengi değişir, ömrü kısalır; çok aşılırsa yanar. Daha büyük gövde daha çok ısı atabilir; bu yüzden güçlü dirençler büyüktür.

#### Daha fazla: enerji ve watt-saat

Enerji = güç × süre. 1 W'lık bir yük 1 saatte 1 watt-saat (Wh) enerji harcar; bu 3600 joule eder. Elektrik faturalarındaki kilowatt-saat (kWh) 1000 Wh'dir.

Bir telefon bataryası yaklaşık 15–20 Wh enerji depolar. Deneydeki direnç her saniye ölçülen güç kadar joule ısı üretir; ölçümlerde bir saatte harcadığı enerji görünüyor.

Pratik kural: bir direnci sınırının yarısını aşmayacak şekilde seçin. Simülasyonda direnç sınırın iki katı aşılınca yanar.

**Dene:** Beslemeyi yavaşça artırın ve direncin kızarışını izleyin. ¼ W'lık direnç yanınca “Onar”a basın, 1 W ya da 5 W seçip tekrar deneyin.

### LED'e direnç hesabı ([slayt 7](https://egitim.koraytoksoz.com/elektronik/#led-direnci))

LED'i doğrudan pile bağlarsanız yanar. Önüne konan küçük bir direnç onu korur.

LED üzerinde, rengine göre neredeyse sabit bir gerilim kalır: kırmızıda yaklaşık 2 V, mavide ve beyazda yaklaşık 3 V. Bu **ileri gerilim**dir (V_f). Beslemenin geri kalanı dirence düşer ve akımı direnç belirler:

R = (V_s − V_f) / I

Hesap çoğu zaman standart olmayan bir değer verir. Dirençler **E12 serisi** denen standart değerlerle satılır (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 ve on katları). Bir üstteki değeri seçmek güvenlidir: akım biraz azalır, LED biraz sönükleşir ama zarar görmez.

#### Daha fazla: dirençsiz LED neden yanar?

LED bir diyottur: ileri gerilimin üstünde akımı gerilimle üstel olarak artar. Biraz fazla gerilim çok fazla akım demektir. Dirençsiz devrede akımı sınırlayan yalnızca LED'in ve pilin küçük iç dirençleridir; akım yüzlerce miliampere çıkar. Tipik bir 5 mm LED sürekli olarak yaklaşık 20–30 mA'e dayanır.

Direncin harcadığı gücü de kontrol edin: P = I²·R. 12 V ve 20 mA ile kırmızı LED'de direnç yaklaşık 0,2 W harcar; ¼ W'lık direnç sınırına yaklaşır.

Simülasyondaki LED modeli basitleştirilmiştir: ileri gerilim 10 mA'de verilen değerdir.

**Dene:** Besleme gerilimini, LED rengini ve istenen akımı seçin; hesabı ve devrede ölçülen akımı karşılaştırın. Sonra “Direnci çıkar” düğmesine basın.

### Direnç renk kodu ([slayt 8](https://egitim.koraytoksoz.com/elektronik/#renk-kodu))

Küçük dirençlerin üzerine değer yazılmaz; renkli şeritler basılır. Okumayı bir kez öğrenince her direnci bir bakışta tanırsınız.

Dört şeritli dirençte ilk iki şerit iki rakamdır, üçüncü şerit kaç sıfır ekleneceğini söyleyen **çarpan**dır. Dördüncü şerit **tolerans**tır; altın renk değerin ±%5 içinde olduğunu söyler. Okumaya altın şeridin karşı ucundan başlayın.

Örnek: sarı (4), mor (7), kırmızı (×100) → 47 × 100 = 4700 Ω = 4,7 kΩ.

Renk sırası gökkuşağına benzer: siyah 0, kahverengi 1, kırmızı 2, turuncu 3, sarı 4, yeşil 5, mavi 6, mor 7, gri 8, beyaz 9.

#### Daha fazla: beş şeritli dirençler

Hassas (metal film) dirençlerde üç rakam şeridi, bir çarpan ve bir tolerans şeridi bulunur; kahverengi tolerans ±%1 demektir. Çarpan şeridi altın olursa ×0,1, gümüş olursa ×0,01 anlamına gelir.

Emin olamadığınızda multimetreyle ölçün: deneydeki gibi direncin üzerine bilinen bir gerilim uygulanır, akım ölçülür ve R = V / I hesaplanır.

**Dene:** “Değeri bul” kipinde direnci okuyup doğru değeri seçin. “Renkleri seç” kipinde verilen değer için şeritleri tablodan boyayın ve “Kontrol et”e basın.

## 3. Devre analizi

### Seri ve paralel bağlantı ([slayt 9](https://egitim.koraytoksoz.com/elektronik/#seri-paralel))

Dirençleri art arda dizerseniz akımın yolu zorlaşır; yan yana koyarsanız akıma yeni yollar açılır.

**Seri** bağlı dirençlerden aynı akım geçer ve dirençler toplanır: iki 1 kΩ'luk direnç seri bağlanınca 2 kΩ gibi davranır. Pilin gerilimi dirençler arasında paylaşılır.

**Paralel** bağlı dirençlerin iki ucu ortaktır, hepsinin üzerinde aynı gerilim vardır. Akım kollara bölünür; küçük dirençli kola daha çok akım gider. Her yeni kol akıma ek bir yol açtığı için toplam direnç azalır: paralel grubun direnci, içindeki en küçük dirençten bile küçüktür.

Bir direnç ağının tamamı, pilin gözünden tek bir dirence eşittir. Buna **eşdeğer direnç** denir. Pil, eşdeğeri aynı olan iki devreyi birbirinden ayıramaz.

Seri: R = R1 + R2 + … Paralel: 1/R = 1/R1 + 1/R2 + …

#### Daha fazla: paralel formülü nereden gelir?

Paralel kollarda gerilim ortaktır, akımlar toplanır: I = V/R1 + V/R2 + … İki taraf V'ye bölünürse 1/R = 1/R1 + 1/R2 + … çıkar. 1/R'ye iletkenlik denir; paralelde iletkenlikler toplanır.

İki direnç için kısayol: R = R1 · R2 / (R1 + R2). Eşit n direnç paralel bağlıysa R/n: 1 kΩ || 1 kΩ = 500 Ω. "||" işareti "paralel" diye okunur.

Deneydeki "Ölçüm" satırı formülü sınar: pilin gerilimini ampermetrenin gösterdiği akıma böler. İkisi her zaman aynı çıkar.

**Dene:** Bir direnç ekleyin ve onu "Paralel" yapın. Akım noktalarının kollara bölünüşünü, her direncin altındaki akımı ve eşdeğer direncin küçülüşünü izleyin.

### Gerilim bölücü ([slayt 10](https://egitim.koraytoksoz.com/elektronik/#gerilim-bolucu))

Seri bağlı iki direnç, bir gerilimi istediğiniz oranda küçültür.

Seri dirençlerden aynı akım geçer, gerilim de dirençlerle orantılı paylaşılır. İki direncin birleştiği noktadan alınan çıkış, girişin belli bir kesridir.

**Potansiyometre** bunun ayarlanabilir hâlidir: iki ucu arasında sabit bir direnç ve onun üzerinde kayan bir orta uç (sürgü) vardır. Sürgü kaydıkça üst ve alt parçanın oranı değişir. Eski radyolardaki ses düğmeleri böyle çalışır.

Bölücünün çıkışına bir **yük** bağlayınca iş değişir. Yük, alt parçaya paralel bağlanır; alt parçanın direnci küçülür, çıkış düşer. Buna **yükleme etkisi** denir. Yük direnci bölücünün dirençlerinden çok büyükse (on kat ve üstü) etki küçüktür; onlara yakınsa çıkış belirgin biçimde düşer.

Vç = Vg · R2 / (R1 + R2)

#### Daha fazla: bölücü neden güç kaynağı değildir?

Formül çıkıştan akım çekilmediğini varsayar. Yük RL bağlanınca R2'nin yerine R2 || RL yazılır: Vç = Vg · (R2 || RL) / (R1 + R2 || RL). Çıkış yüke göre değişir, üstelik bölücü dirençleri sürekli boşa akım harcar.

Bu yüzden bir motoru ya da başka bir devreyi beslemek için gerilim bölücü kullanılmaz. Bölücü, neredeyse hiç akım çekmeyen bir girişe (bir ölçüm girişine ya da opamp girişine) ayarlı bir gerilim vermek için idealdir.

Yükleme etkisinin şık çözümü 8. bölümde: opamp ile kurulan gerilim izleyici, bölücüyü yükten ayırır.

**Dene:** Konumu değiştirin, sonra "Yük bağla"ya basıp yük direncini küçültün. Yüksüz ve yüklü çıkışı karşılaştırın; grafikte eğrinin nasıl çöktüğüne bakın.

### Kirchhoff'un akım yasası ([slayt 11](https://egitim.koraytoksoz.com/elektronik/#kcl))

Bir düğüme ne kadar akım girerse, o kadarı çıkar.

Tellerin birleştiği noktaya **düğüm** denir. Yük bir düğümde birikemez; bu yüzden düğüme giren akımların toplamı, çıkanların toplamına eşittir. Akımlara işaret verirsek (giren artı, çıkan eksi) hepsinin toplamı sıfırdır. Gustav Kirchhoff bu kuralı 1845'te yazdı; adı **akım yasası**, kısaca KCL.

Bir su kavşağı düşünün: kavşağa saniyede ne kadar su giriyorsa o kadarı çıkar. Boru şişmez, su kaybolmaz.

Deneydeki X düğümüne dört kol bağlı. Her koldaki ampermetre, düğüme doğru akan akımı artı, düğümden çıkanı eksi gösterir. V2'yi küçültürseniz o koldaki akım yön değiştirir ve artık düğümden çıkar. Sayılar değişir, toplam hep sıfır kalır.

I1 + I2 + I3 + I4 = 0

#### Daha fazla: düğüm gerilimi yöntemi ve Thevenin eşdeğeri

Bir devreyi çözmek için her düğümde KCL yazılır ve kol akımları Ohm kanunuyla düğüm gerilimleri cinsinden ifade edilir. Bilinmeyen düğüm sayısı kadar denklem çıkar. Bu, **düğüm gerilimi yöntemidir**. Deneyde "Düğüm denklemleri"ni seçince adımları güncel değerlerle görürsünüz. Bu sitedeki simülatör de her devreyi bu yöntemin genelleştirilmiş hâliyle (değiştirilmiş düğüm analizi, MNA) çözer.

**Thevenin teoremi**: dirençler ve kaynaklardan oluşan bir devre, iki ucundan bakıldığında tek bir gerilim kaynağına (Vth) seri bağlı tek bir dirence (Rth) eşdeğerdir. Vth uçların açık devre gerilimidir; Rth = Vth / Isc, burada Isc uçlar kısa devre edilince akan akımdır. "Thevenin" görünümünde R4 kolu yük sayılır, geri kalan devre Vth ve Rth'ye indirilir. Yük iki devrede de aynı akımı çeker.

**Dene:** V2'yi azaltın ve A2'deki akımın işaret değiştirdiğini izleyin. S1'e tıklayıp R4 kolunu kesin; toplam yine sıfır. Sonra "Thevenin" görünümünü açın.

### Kirchhoff'un gerilim yasası ([slayt 12](https://egitim.koraytoksoz.com/elektronik/#kvl))

Devrede hangi yoldan dolaşırsanız dolaşın, başladığınız yere dönünce gerilim değişimlerinin toplamı sıfırdır.

Devredeki kapalı yollara **çevre** denir. Bir çevrede yürüyen bir gezgin düşünün: pilin eksi ucundan artı ucuna geçerken gerilim yükselir, akım yönünde bir direnci geçerken düşer. Başladığı noktaya döndüğünde yine aynı gerilimdedir; yükselişlerle düşüşlerin toplamı sıfırdır. Bu, Kirchhoff'un **gerilim yasasıdır**, kısaca KVL.

Dağ yürüyüşüne benzer: tırmanır, inersiniz; başladığınız yere dönünce rakımınız yine aynıdır. Grafik, gezginin yol boyunca bulunduğu yerin gerilimini çiziyor. Devredeki üç çevreden hangisini seçerseniz seçin, toplam sıfır çıkar.

Çevre boyunca: ΣV = 0

#### Daha fazla: işaret kuralı ve göz akımları

Bir direnç üzerindeki gerilim düşümü I · R'dir ve akım yönündedir. Gezgin bir direnci akıma karşı geçerse gerilim yükselir. Akımın yönünü bilmiyorsanız bir yön tahmin edin; yanlışsa sonuç eksi çıkar.

Her göz için KVL yazmak, devre çözmenin ikinci klasik yoludur (göz akımları yöntemi). KCL düğümlerdeki akımları, KVL çevrelerdeki gerilimleri dengeler; ikisi birlikte her doğrusal devreyi çözmeye yeter.

KVL'nin kökü şudur: devredeki her noktanın tek bir gerilimi (potansiyeli) vardır. Kapalı bir yolun sonu başıyla aynı nokta olduğu için toplam değişim sıfırdır.

**Dene:** Gezgini izleyin: her bileşende durup değişimi yazar. "Sağ çevre"yi seçip V2'yi artırın; R3'teki düşüşün yükselişe döndüğünü ve toplamın yine sıfır kaldığını görün.

### Multimetre kullanımı ([slayt 13](https://egitim.koraytoksoz.com/elektronik/#multimetre))

Gerilim paralel, akım seri ölçülür. Tersini yaparsanız ya yanlış okursunuz ya da sigorta atar.

Multimetre, kademe anahtarıyla seçilen üç alettir: **voltmetre**, **ampermetre** ve **ohmmetre**.

**Gerilim** iki nokta arasındaki farktır; problar parçanın iki ucuna, ona paralel değdirilir. Voltmetrenin iç direnci çok büyüktür (çoğunlukla 10 MΩ), devreden neredeyse akım çekmez.

**Akım** ölçmek için devre açılır, alet araya seri bağlanır. Ampermetrenin iç direnci neredeyse sıfırdır. Bir parçaya paralel bağlanırsa onu **kısa devre** eder ve çok büyük bir akım geçer; akım girişindeki **sigorta** bu yüzden vardır.

**Direnç** yalnızca güç kapalıyken ölçülür: ohmmetre kendi küçük akımını gönderip gerilime bakar, devredeki pil bunu bozar. Kırmızı prob VΩ ya da mA girişine, siyah prob hep COM'a takılır.

#### Daha fazla: gerçek aletlerde

Çoğu multimetrede mA ve 10 A için ayrı girişler, her birinin önünde ayrı sigorta bulunur. En sık yapılan hata, akım ölçtükten sonra kırmızı probu akım girişinde unutup gerilim ölçmeye kalkmaktır: prob bu durumda ölçülen noktayı kısa devre eder. Ölçmeye başlamadan önce kademeyi ve girişi kontrol edin.

Bu deneydeki alet basitleştirilmiştir: voltmetre 10 MΩ'luk bir direnç, ampermetre 0 Ω ve 100 mA'lik bir sigorta, ohmmetre 1 mA'lik sabit bir akım kaynağı olarak modellenir.

Şebeke gerilimi (230 V) ölümcüldür; ölçmek eğitim ve o işe uygun ölçüm kategorisinde (CAT) bir alet ister.

**Dene:** Kademeyi mA'ya alın ve "Devreyi açıp araya"yı seçin: akım doğru ölçülür. Sonra probları "R1'in iki ucu"na koyun ve sigortaya bakın. Direnç ölçmek için önce gücü kesin.

## 4. Kondansatör, bobin ve empedans

### Kondansatör ([slayt 14](https://egitim.koraytoksoz.com/elektronik/#kondansator))

Kondansatör, yükü iki levhada biriktiren küçük bir depodur; dolması da boşalması da zaman alır.

İki iletken levhanın arasında ince bir yalıtkan vardır. Pil, elektronları bir levhadan çekip ötekine iter: bir levha artı, öteki eksi yüklenir ve aralarında gerilim oluşur. Levhaların arasından akım geçmez; ama kondansatör dolarken ve boşalırken devrede akım akar.

Direnç bu akışı yavaşlatır. Kondansatör önce hızlı, sonra giderek yavaşlayarak dolar. Ne kadar süreceğini tek bir sayı söyler, **zaman sabiti**:

τ = R · C

Her τ süresinde kondansatör kalan yolun %63'ünü gider; yaklaşık 5τ sonra neredeyse tamamen dolmuştur. 10 kΩ ve 100 µF için τ tam 1 saniyedir.

#### Daha fazla: formüller

Kapasitenin birimi farad'dır (F). Levhalardaki yük Q = C · V; 100 µF'lık bir kondansatör 5 V'ta 500 µC yük tutar. Pratikte pikofarad (pF), nanofarad (nF) ve mikrofarad (µF) kullanılır.

Şarjda V(t) = V_(kaynak) · (1 − e^(−t/τ)), deşarjda V(t) = V_0 · e^(−t/τ). t = τ anında 1 − 1/e ≈ %63,2'ye ulaşılır, 5τ'da %99,3'e. Depolanan enerji E = ½ · C · V².

Elektrolitik kondansatörlerin artı ve eksi ucu vardır; ters bağlanırsa ısınıp bozulabilir.

**Dene:** Anahtarı Şarj konumuna alın ve osiloskopta eğriyi izleyin: τ çizgisinde gerilim %63'e ulaşır. Sonra Deşarj'a alın; direnci ya da kapasiteyi değiştirip yeniden deneyin.

### Bobin ([slayt 15](https://egitim.koraytoksoz.com/elektronik/#bobin))

Bobin, içinden geçen akımın değişmesine direnir: akımı ne aniden başlatmak ister ne de aniden durdurmak.

Bobin, sarılmış bir teldir. Akım geçince çevresinde manyetik alan oluşur ve enerji bu alanda depolanır. Akım değişmeye çalışınca bobin buna karşı koyan bir gerilim üretir; anahtar kapanınca akım yavaş yavaş yükselir.

Asıl sürpriz anahtar açılınca gelir. Akım bir anda sıfıra inemez; bobin onu sürdürmek için gerilimini yükseltir. Anahtar ucunda beslemenin onlarca katı bir sıçrama oluşur: kontakta kıvılcım çıkar, anahtarlayan transistör bozulabilir.

Çözüm, bobine ters yönde bir **serbest geçiş diyodu** (flyback diyodu) bağlamaktır. Akım diyot üzerinden dönüp yavaşça söner; gerilim beslemeyi yalnızca bir diyot gerilimi kadar (1 V'tan az) aşar. Röle süren her devrede bu diyot vardır.

#### Daha fazla: sayılar ve modelin sınırı

V = L · ΔI / Δt

Endüktansın birimi henry'dir (H). Akım ne kadar hızlı değişirse bobin gerilimi o kadar büyür. Akım I iken depolanan enerji E = ½ · L · I².

Deneydeki röle bobini 0,5 H'lik bir endüktans ve 120 Ω'luk sargı direncinden oluşuyor. Anahtar kapanınca akım 12 V / 120 Ω = 100 mA'e, τ = L / R ≈ 4,2 ms zaman sabitiyle yükselir.

Dürüst bir not: ideal bir anahtar açıldığında akımın gidecek hiçbir yolu kalmaz ve hesap sonsuz gerilim verir. Gerçekte bu yolu kontaktaki kıvılcım (ark) ya da sürücü transistörün kırılması açar. Benzetimde kontaklar ayrılırken aralarında 2,2 kΩ'dan başlayan bir ark oluşuyor; bu yüzden tepe değer yaklaşık 100 mA × 2,2 kΩ ≈ 220 V çıkıyor. Kontaklar uzaklaştıkça arkın direnci hızla büyüyor, birkaç milisaniyede ark sönüyor ve akım sıfıra iniyor. Gerçek devrelerde sıçrama yüzlerce volta ulaşabilir.

**Dene:** Anahtarı kapatın ve akımın yükselişini izleyin; sonra açın: osiloskopta sıçramayı, devrede kıvılcımı görün. Ardından serbest geçiş diyodunu ekleyip aynısını tekrarlayın.

### AC ve frekans ([slayt 16](https://egitim.koraytoksoz.com/elektronik/#ac-frekans))

Prizdeki gerilim saniyede 50 tur atar: artıdan eksiye gider, geri gelir.

Pil hep aynı yönde iter (doğru akım, DC). Alternatif akımda (AC) gerilim bir sinüs dalgası çizer. Bir turun süresi **periyot** (T), saniyedeki tur sayısı **frekans**tır (f); birimi hertz (Hz).

f = 1 / T Vrms = Vp / √2

En yüksek nokta **tepe değeri**dir (Vp), en yüksekle en alçak arası tepeden tepeye değer (Vpp). Lambayı ne kadar ısıttığını **RMS** (etkin) değer söyler: aynı ısıyı veren DC gerilim.

Türkiye'de ve Avrupa'da şebeke 230 V, 50 Hz'tir. 230 V bir RMS değeridir; tepe değeri yaklaşık 325 V'tur.

Şebeke gerilimi öldürücüdür; prizle eğitimsiz çalışılmaz. Buradaki deneyler düşük gerilimlidir.

#### Daha fazla: neden √2?

Güç gerilimin karesiyle orantılıdır. Sinüsün karesinin ortalaması, tepe değerin karesinin yarısıdır; etkin değer bu ortalamanın kareköküdür: Vp / √2. Deneyde La2 lambası, osiloskopta ölçülen RMS değerinde bir DC pille beslenir; iki lambanın ortalama gücü eşit çıkar.

Düşük frekansta AC lamba titrer: güç her periyotta iki kez sıfıra iner. 50 Hz'te lamba teli soğumaya fırsat bulamaz ve titreme kaybolur (benzetimde telin ısınma süresi 40 ms alındı).

Ses de bir titreşimdir; frekansın kulaktaki karşılığı perdedir. Müzik sitesinde dinleyin: [Frekans ve genlik](https://egitim.koraytoksoz.com/muzik/#frekans).

**Dene:** Frekansı 1 Hz'e indirip AC lambanın titreyişini izleyin, sonra "50 Hz (şebeke)" düğmesine basın. İki lambanın gücü hep eşit kalır.

### Reaktans ([slayt 17](https://egitim.koraytoksoz.com/elektronik/#reaktans))

Direnç her frekansta aynı direnir. Kondansatörle bobinin AC'ye karşı koyması ise frekansa bağlıdır.

Kondansatör, gerilim değiştikçe dolup boşalır. Gerilim ne kadar hızlı değişirse o kadar çok akım geçer: yüksek frekansta az, düşük frekansta çok karşı koyar, DC'yi hiç geçirmez. Bobin tersini yapar: akımın değişmesine direnir, yüksek frekansta akımı neredeyse keser.

Bu karşı koymaya **reaktans** (X) denir. Birimi dirençle aynıdır, ohm; tepe gerilimi tepe akımına bölerek ölçülür.

X_C = 1 / (2π · f · C) X_L = 2π · f · L

Dirençten farkı zamanlamadadır. Dirençte akım gerilimle aynı anda tepe yapar. Kondansatörde akım gerilimden çeyrek tur (90°) **önce**, bobinde çeyrek tur **sonra** tepe yapar.

#### Daha fazla: neden 90°, neden ısınmaz?

Kondansatörde akım, gerilimin değişim hızıyla orantılıdır: i = C · dv/dt. Sinüs en hızlı, sıfırdan geçerken değişir; akım tam o anda tepe yapar. Gerilimin tepesinde değişim durur, akım sıfırdır. Sonuç: akım çeyrek periyot öndedir.

Bobinde gerilim, akımın değişim hızıyla orantılıdır: v = L · di/dt. Aynı akıl yürütmeyle bu kez akım çeyrek periyot geride kalır.

Reaktans enerji harcamaz: bir çeyrek periyotta enerjiyi depolar (kondansatör elektrik alanında, bobin manyetik alanında), sonraki çeyrekte kaynağa geri verir. Ortalama güç sıfırdır; ısınan tek eleman dirençtir.

Osiloskobun sarı izi kaynak gerilimi (KN1), pembe iz kaynaktan çekilen akımdır (akım probu). Ölçülen değerler her periyotta benzetimden hesaplanır.

**Dene:** Kondansatörü seçip frekansı artırın: akım büyür, ölçülen X_C küçülür. Sonra bobine geçin ve aynısını deneyin.

### Fazör: dönen ok ([slayt 18](https://egitim.koraytoksoz.com/elektronik/#fazor))

Bir sinüs dalgası, dönen bir okun gölgesidir.

Bir oku başlangıç noktası etrafında sabit hızla, saat yönünün tersine döndürün. Ucunun yüksekliği zamanla bir sinüs çizer. Okun boyu **genlik**, saniyedeki tur sayısı **frekans**, okun başlangıçtaki açısı **faz**dır.

Aynı frekanstaki bütün dalgalar aynı hızla döner; aralarındaki açı hiç değişmez. Bu yüzden dönmeyi bir an dondurup okları tek resimde çizmek yeter. Bu resme **fazör diyagramı** denir. Yatay eksen gerçel (Re), dikey eksen sanal (Im) eksendir; açılar yatay eksenden, saat yönünün tersine ölçülür.

V = A ∠ θ (genlik ∠ faz)

Kondansatörde akımın oku gerilimin okundan 90° ileridedir, bobinde 90° geride. Direnç ile bobin bir aradaysa açı 0° ile −90° arasında bir yere düşer.

#### Daha fazla: karmaşık sayılar ve j

Fazörler karmaşık sayılarla yazılır. Elektrikte sanal birime i yerine **j** denir, çünkü i akım için kullanılır: j² = −1. Bir sayıyı j ile çarpmak, okunu 90° döndürmek demektir.

Aynı ok iki biçimde yazılır: kutupsal (A ∠ θ) ya da dikdörtgen (a + jb). Aralarındaki geçiş: a = A · cos θ, b = A · sin θ. Örnek: 2 ∠ 90° = j2; 5 ∠ 0° = 5.

Bu sitede gölge dikey eksene düşer ve sinüs çizer. Bazı kitaplar gölgeyi yatay eksene düşürüp kosinüs kullanır; yalnızca başlangıç referansı değişir, oklar arasındaki açılar aynı kalır.

Diyagramdaki ok boyları tepe değeridir. Güç hesaplarında çoğu zaman RMS fazör kullanılır: boylar √2'ye bölünür, açılar değişmez. Akım ve gerilim farklı birimlerdir; okları ayrı ölçeklerle çizilir.

**Dene:** Durdur'a basın: oklar 0°'ye döner ve durağan diyagram kalır. Elemanı değiştirince akım okunun nereye döndüğünü izleyin.

### Empedans: AC'nin Ohm kanunu ([slayt 19](https://egitim.koraytoksoz.com/elektronik/#empedans))

Empedans (Z), bir devrenin AC'ye toplam karşı koymasıdır: hem ne kadar karşı koyduğunu hem de akımı ne kadar kaydırdığını söyler.

DC'de V = I · R yetiyordu. AC'de akım hem küçülür hem kayar; ikisini birlikte taşımak için empedans bir **vektördür** (karmaşık sayı):

Z = R + jX |Z| = √(R² + X²)

Yatay bileşen R, enerjiyi ısıya çeviren dirençtir. Dikey bileşen X reaktanstır: bobin yukarı (+jX_L), kondansatör aşağı (−jX_C) çeker. Ohm kanunu aynen geçerlidir: **V = I · Z**.

Ölçmek için iki şey yeter: tepe gerilimi tepe akımına bölün (|Z| = Vp / Ip), aradaki zaman kaymasını açıya çevirin (φ = 360° · f · Δt).

#### Daha fazla: admitans, uç izi, hoparlör

Kutupsal ve dikdörtgen biçim arasında geçiş: R = |Z| cos φ, X = |Z| sin φ, φ = arctan(X / R). V = I · Z çarpımında boylar çarpılır, açılar toplanır.

Empedansın tersi **admitans**tır: Y = 1/Z, birimi siemens (S). Paralel bağlantıda admitanslar toplanır, tıpkı seride empedansların toplanması gibi.

Frekansı tararken Z okunun ucu bir iz bırakır. Seri RL ve RC'de iz dikey bir doğrudur: R sabit kalır, yalnızca X değişir. Paralel RC'de iz yarım çember çizer. Empedans analizörleri ve LCR metreler bir parçanın içini böyle tanır.

Hoparlörün üstündeki "8 Ω" da bir empedanstır. Hoparlör bobinli olduğu için gerçek empedansı frekansla değişir; 8 Ω bir anma değeridir.

Buradaki her nokta ölçümdür: kutunun içindeki elemanlar çözücüde benzetilir, gerilim ve akımın fazörleri her periyotta tek frekanslı Fourier dönüşümüyle (DFT) bulunur.

**Dene:** Bir kutu seçip "Frekansı tara"ya basın ve Z okunun izini izleyin. Ok yukarı mı gidiyor, aşağı mı? Tahmininizi yapın, sonra "Kutuyu aç"a basın.

### Empedans hesaplayıcı ([slayt 20](https://egitim.koraytoksoz.com/elektronik/#empedans-hesap))

R, L ve C'yi seri ya da paralel bağlayın, genlik ve frekansı girin: empedans vektör olarak çizilsin.

Seride akım her elemanda aynıdır ve **empedanslar toplanır**: oklar uç uca eklenir. Paralelde gerilim her elemanda aynıdır ve **akımlar toplanır**; bu yüzden paralelde 1/Z'ler toplanır.

Seri: Z = Z₁ + Z₂ Paralel: 1/Z = 1/Z₁ + 1/Z₂

Elemanların empedansları: Z_R = R, Z_L = jωL, Z_C = 1/(jωC) = −j/(ωC); burada ω = 2πf. Kaynak gerilimi 0° referanstır, akım I = V / Z. φ artıysa devre **endüktif**tir (akım geride), eksiyse **kapasitif** (akım önde).

Yalnızca akımın gerilimle aynı fazdaki kısmı iş yapar. Etkin güç P = V_(rms) · I_(rms) · cos φ; cos φ'ye **güç faktörü** denir.

#### Daha fazla: diyagramlar nasıl okunur, P, Q, S

Empedans düzleminde yatay eksen R, dikey eksen jX'tir; iki eksen aynı ölçekle çizilir, açılar gerçektir. Seri bağlantıda her elemanın oku sırayla uç uca eklenir, toplamın ucu Z'dir. Paralel bağlantıda toplam Z'nin eşdeğer direnci (R_(eş)) ve reaktansı (X_(eş)) kesikli çizgilerle gösterilir.

Fazör diyagramında "Gerilimler" görünümü eleman gerilimlerini uç uca ekler; toplamları kaynak gerilimidir (Kirchhoff'un gerilim yasası, fazörlerle). "Akımlar" görünümü kol akımlarını ekler; toplamları kaynak akımıdır (KCL). İnce ok, öbür büyüklüğün yalnızca yönünü gösterir.

Görünür güç S = V_(rms) · I_(rms) (VA), tepkin güç Q = V_(rms) · I_(rms) · sin φ (VAR). Tepkin güç bobinle kondansatör arasında gidip gelir, ısıya dönüşmez ama kablolardan akım olarak geçer. Fabrikalar bu yüzden kondansatörle güç faktörünü düzeltir (kompanzasyon).

Hesap, ideal elemanlarla karmaşık sayılarla yapılır. Tablonun son satırı aynı devrenin çözücüdeki geçici rejim benzetiminden, her periyotta ölçülür; iki sonuç binde birkaç içinde aynı çıkar.

**Dene:** Seri bağlantıda frekansı değiştirip Z okunun yatay eksene oturduğu frekansı bulun: orada X_L = X_C. Değerleri kutulara da yazabilirsiniz: 4,7k · 100n · 22m.

### Rezonans ([slayt 21](https://egitim.koraytoksoz.com/elektronik/#rezonans))

Bir frekansta bobinle kondansatörün reaktansları eşitlenir ve birbirini götürür.

X_L frekansla büyür, X_C küçülür. Kesiştikleri frekansta seri devredeki ters yönlü iki ok birbirini siler, geriye yalnızca R kalır: empedans en küçük, akım en büyük olur. Bu frekans **rezonans frekansı**dır:

f₀ = 1 / (2π · √(L · C))

Rezonansta bobinin ve kondansatörün gerilimleri kaynak geriliminin **Q** katına çıkar. Q, devrenin ne kadar seçici olduğunu da söyler: Q büyükse tepe sivri, geçirdiği bant dardır.

Q = √(L / C) / R bant genişliği B = f₀ / Q

Paralel LC (**tank devresi**) tersini yapar: rezonansta empedansı en büyüktür. Eski radyolar istasyonu böyle seçer: ayar düğmesi kondansatörü değiştirir, f₀ istasyonun frekansına oturur.

#### Daha fazla: enerji salıncağı, tehlike, radyo

Rezonansta enerji kondansatörün elektrik alanıyla bobinin manyetik alanı arasında gidip gelir, salıncakta potansiyel ve hareket enerjisinin yer değiştirmesi gibi. Kaynak yalnızca dirençte kaybolanı tamamlar. Frekansı değiştirince osiloskopta genliğin birkaç periyotta yavaş yavaş büyüdüğünü görürsünüz: salıncak da bir itişte tepeye çıkmaz.

Yüksek Q tehlikeli de olabilir: 10 V'luk bir kaynak, Q = 20 olan bir devrede kondansatöre 200 V uygular. Kondansatörün gerilim sınırı aşılmamalıdır.

Tank devresinde Q, besleme direnci ve bobin telinin direnciyle (burada 1 Ω) birlikte belirlenir. Grafikteki eğriler formülden çizilir; sarı nokta, benzetimde ölçülen empedanstır.

Radyo alıcısında seçicilik ve antenin rezonansı: [Dalgadan Sayıya](https://egitim.koraytoksoz.com/sdr/) ve [Kablodan Boşluğa](https://egitim.koraytoksoz.com/anten/).

**Dene:** "Rezonansa git"e basın: akım tepe yapar, KN2'deki kondansatör gerilimi kaynağı geçer. Direnci küçültüp tepenin sivrildiğini, sonra tank devresinde empedansın tepe yaptığını görün.

### RC filtre ([slayt 22](https://egitim.koraytoksoz.com/elektronik/#rc-filtre))

Bir direnç ve bir kondansatör, yavaş değişen sinyali geçirir, hızlı değişeni kısar.

Kondansatörün dolması zaman alır. Giriş yavaş değişiyorsa kondansatör yetişir ve çıkış girişi izler. Giriş çok hızlı gidip geliyorsa kondansatör dolmaya fırsat bulamaz: çıkış küçülür ve geride kalır. Bu devreye **alçak geçiren filtre** denir.

Sınırı **kesim frekansı** belirler:

fc = 1 / (2π · R · C)

Kesim frekansında çıkış, girişin %70,7'sine (−3 dB) düşer. Bunun üstünde frekans on katına çıktıkça çıkış on kat küçülür.

Tiz sesler yüksek frekanstır. Filtreyi sese uygularsanız tizler kısılır, ses boğuklaşır. Elektro gitarın ton düğmesi de bir RC alçak geçiren filtredir.

#### Daha fazla: kazanç, faz ve ses

Empedans diliyle: devre, R ile kondansatörün empedansından kurulmuş bir [gerilim bölücüdür](https://egitim.koraytoksoz.com/elektronik/#empedans): V_(çıkış) / V_(giriş) = Z_C / (R + Z_C). Kesim frekansı, X_C'nin R'ye eşit olduğu frekanstır; orada iki ok eşit boydadır ve faz −45° çıkar.

Kazanç |V_(çıkış) / V_(giriş)| = 1 / √(1 + (f/fc)²), faz kayması −arctan(f/fc); kesimde −45°. Desibel cinsinden kazanç 20 · log_(10)(oran). Grafikteki eğri formülden çizilmedi: her frekansta devre ayrıca benzetilip çıkış genliği ölçüldü.

Ses örneği tarayıcının Web Audio arayüzünde birinci dereceden dijital bir filtreden (IIR) geçiyor; katsayıları aynı RC devresinden hesaplanıyor ve kesim frekansı aynı. Web Audio'nun hazır BiquadFilter'ı ikinci derecedendir ve daha dik keser; RC'ye sadık kalmak için kullanılmadı.

Testere dişi sesteki tizler, notanın harmonikleridir. Harmoniklerin sesin rengini nasıl belirlediğini müzik sitesinde dinleyin: [Tını: aynı nota, farklı ses](https://egitim.koraytoksoz.com/muzik/#tini).

**Dene:** Frekansı kesim frekansına, sonra 10 kHz'e çıkarın: KN2 küçülür ve geride kalır. "Sesi çal"a basıp filtreyi açıp kapatın; direnci büyütünce tizlerin kısıldığını duyun.

## 5. Yarı iletkenler ve diyot

### PN eklemi ([slayt 23](https://egitim.koraytoksoz.com/elektronik/#pn-eklemi))

Diyotun bütün sırrı, farklı katkılanmış iki silisyum parçasının birleştiği ince bir sınırda saklı.

Saf silisyum zayıf bir iletkendir. İçine çok az **fosfor** katılırsa her fosfor atomu kristale bir fazla elektron bırakır: bu **N tipi** silisyumdur. **Bor** katılırsa her bor atomunda bir elektron eksik kalır. Bu eksikliğe **boşluk** denir; artı yüklü bir taşıyıcı gibi hareket eder: **P tipi**.

İki tip birleşince sınırdaki elektronlar karşıya geçip boşlukları doldurur. Geride yerinden kıpırdayamayan yüklü atomlar (iyonlar) kalır. Taşıyıcısı boşalmış bu şerit **tükenme bölgesi**dir; içindeki elektrik alanı yeni geçişleri durdurur.

P tarafına artı verirseniz (**ileri kutuplama**) engel alçalır, bölge daralır ve akım akar. Pili ters çevirirseniz (**ters kutuplama**) taşıyıcılar uçlara çekilir, bölge genişler, akım neredeyse sıfıra iner. Tek yönlü kapı budur.

#### Daha fazla: neden yaklaşık 0,7 V?

Dengede tükenme bölgesinin iki yanı arasında bir yerleşik gerilim oluşur; silisyumda katkı miktarına bağlı olarak 0,6–0,8 V civarındadır. Bu gerilim diyotun uçlarından voltmetreyle ölçülemez, çünkü metal temaslardaki gerilimler onu dengeler. Ama akımın gerçekten akması için dışarıdan ona yakın bir ileri gerilim vermek gerekir.

Bölgenin genişliği yaklaşık √(V_(bi) − V) ile değişir: ters gerilim büyüdükçe genişler. Deneydeki çizim bu ilişkiyi kullanır; taşıyıcı sayıları ve boyutlar temsilîdir. Gerçek bir eklemde bölge mikrometreden incedir ve her santimetreküpte 10^(15)–10^(18) katkı atomu bulunur.

Ters kutuplamada çok küçük bir sızıntı akımı kalır. Ters gerilim çok büyürse eklem kırılmaya girer; Zener diyotlar bunu bilerek kullanır.

**Dene:** Pil gerilimini artıya kaydırın ve eklemde birleşen taşıyıcıları izleyin. Sonra eksiye çekin: tükenme bölgesi genişler, akım söner.

### Diyotun akım–gerilim eğrisi ([slayt 24](https://egitim.koraytoksoz.com/elektronik/#diyot-iv))

Diyot bir direnç gibi davranmaz: 0,6 V civarına kadar neredeyse hiç akım geçirmez, sonra kapıyı ardına kadar açar.

Grafikteki eğri, çözücünün diyotuna her gerilim tek tek uygulanarak çizildi. Silisyum diyotta akım **üstel** büyür: gerilimdeki her 60 mV'luk artış akımı yaklaşık on katına çıkarır. Bu yüzden iletimdeki bir diyotun gerilimi 0,6–0,7 V civarında neredeyse sabit kalır; akımı devredeki direnç belirler.

Ters yönde akım çok küçüktür. Doğrusal eksende sıfırdan ayırt edilemez; **logaritmik** eksene geçince görünür. Logaritmik eksende üstel bölge düz bir çizgiye dönüşür.

**Schottky diyot** bir metal–yarı iletken eklemidir. Eşiği 0,2–0,4 V civarındadır ama ters kaçağı daha büyüktür.

#### Daha fazla: Shockley denklemi

I = I_s · (e^(V/(n·V_T)) − 1)

I_s doyma akımıdır (modeldeki silisyum diyotta 10 fA), n ideallik faktörüdür (1 ile 2 arası), V_T = kT/q ısıl gerilimdir: 300 K'de ≈ 25,85 mV. Akımı on katına çıkarmak için n · V_T · ln 10 ≈ 59,5 mV gerekir (n = 1).

"Shockley ile" göstergesi bu formülü devrede ölçülen gerilimle hesaplar; çözücünün bulduğu akımla karşılaştırın. Kesikli doğru **yük doğrusudur**: I = (V_(kaynak) − V_D) / R. Çalışma noktası, diyot eğrisinin bu doğruyla kesiştiği yerdir.

Gerçek diyotlarda ters sızıntı çoğunlukla nanoamper düzeyindedir ve belirli bir ters gerilimde kırılma olur; bu basitleştirilmiş model ikisini de içermez.

**Dene:** Kaynak gerilimini yavaşça artırın: nokta 0,6 V civarında neredeyse dik tırmanır. Sonra "Logaritmik" eksene geçip ters yöndeki küçük akıma bakın.

### Doğrultucu: AC'den DC'ye ([slayt 25](https://egitim.koraytoksoz.com/elektronik/#dogrultucu))

Şebeke gerilimi saniyede 50 kez yön değiştirir; elektronik devreler ise tek yönlü, sabit bir gerilim ister.

**Yarım dalga doğrultucuda** tek diyot yalnızca pozitif yarım dalgaları geçirir. **Köprü doğrultucuda** dört diyot vardır: her yarım periyotta ikisi iletir ve akım yükten hep aynı yönde geçer.

Çıkış tek yönlüdür ama düz değildir. Yüke paralel bir **filtre kondansatörü** tepelerde dolar, aralarda yükü besler; geriye küçük bir **dalgalanma** kalır. Kondansatör büyüdükçe ya da yük akımı azaldıkça dalgalanma küçülür.

Kaynak bir **trafonun** 12 V tepe değerli çıkışıdır. 230 V şebekenin tepesi yaklaşık 325 V'tur ve ölümcüldür; trafo gerilimi güvenli düzeye indirir ve devreyi şebekeden yalıtır.

#### Daha fazla: dalgalanma formülü

V_(pp) ≈ I / (f · C)

f, kondansatörün dolma sıklığıdır: yarım dalgada 50 Hz, köprüde 100 Hz; bu yüzden köprüde dalgalanma yarıya iner. Örneğin 10 mA yükte ve 1000 µF ile köprüde 10 mA / (100 Hz · 1000 µF) = 0,1 V. "Tahmin" göstergesi bu formülü ölçülen yük akımıyla hesaplar. Formül kondansatörün dolma süresini ihmal eden kaba bir tahmindir; ölçümle arasında küçük fark olur.

Diyot düşümleri de görünür: yarım dalgada çıkış tepesi kabaca 12 V − 0,7 V, köprüde iki diyot seri ilettiği için 12 V − 2 · 0,7 V olur. Kondansatör her tepede kısa ve büyük akım darbeleriyle dolar.

Deney gerçek zamanın 20'de 1'i hızında akar; osiloskopun zaman ekseni gerçek 50 Hz zamanını gösterir.

**Dene:** "Tam dalga (köprü)" seçin, sonra kondansatörü bağlayın ve değerini büyütün. Osiloskopta KN2'nin düzleşmesini ve dalgalanma göstergesini izleyin.

### LED renkleri ve Zener diyot ([slayt 26](https://egitim.koraytoksoz.com/elektronik/#led-zener))

LED'in rengi, onu yakmak için gereken gerilimi belirler. Zener diyot ise ters yönde iletip gerilimi sabit tutar.

LED'de eklemi geçen her elektron bir boşlukla birleşirken enerjisini bir **foton** olarak verir; fotonun enerjisi malzemenin **bant aralığı** kadardır. Mavi ışığın dalga boyu kısa, fotonu daha enerjilidir. Bu yüzden mavi LED ≈ 3 V, kırmızı ≈ 2 V ister; aynı besleme ve dirençle mavi LED daha az akım çeker.

**Zener diyot** ters yönde belirli bir gerilimde (burada 5,1 V) iletmeye başlar ve o gerilimi korur. Seri bir dirençle basit bir **regülatör** olur: giriş 7–15 V arasında değişse de çıkış ≈ 5,1 V kalır. Yük, dirençten gelebilecek akımdan fazlasını isterse zener susar ve çıkış düşer.

#### Daha fazla: bant aralığı ve regülatör hesabı

E = h · c / λ ≈ 1239,84 / λ(nm) eV

Kırmızı 630 nm → 1,97 eV; mavi 470 nm → 2,64 eV. LED gerilimi en az bu kadar olmalıdır. Mavi InGaN LED'lerde gerilim, eklem ve seri direnç kayıpları yüzünden foton enerjisinin epey üstündedir. Buradaki yeşil, eski tip 565 nm'lik GaP yeşilidir; parlak saf yeşil (≈ 525 nm) InGaN LED'ler de ≈ 3 V ister.

Seri direnç seçimi: R_S ≤ (V_(giriş,min) − V_Z) / (I_(yük,max) + I_(Z,min)). 7 V girişte ve 330 Ω ile dirençten en çok (7 − 5,1) / 330 ≈ 5,8 mA geçer; yük bundan fazlasını alamaz. Zenerin gücüne de dikkat: P = V_Z · I_Z.

Kırılmanın iki mekanizması vardır: yaklaşık 5 V'un altında kuantum tünellemesi (Zener etkisi), 6–7 V'un üstünde çığ etkisi. 5,1 V'luk diyotlarda ikisi birlikte rol oynar.

**Dene:** Beslemeyi sıfırdan artırın: önce kırmızı, sonra yeşil, en son mavi yanar. Sonra "Zener regülatörü"ne geçin, girişi değiştirin ve yük direncini küçülterek regülasyonun nerede bozulduğunu bulun.

## 6. Transistör: BJT

### Transistör bir musluktur ([slayt 27](https://egitim.koraytoksoz.com/elektronik/#bjt-musluk))

Küçücük bir baz akımı, kendisinden yüz kat büyük bir kollektör akımını açıp kısabilir.

**BJT** (iki kutuplu eklem transistörü) üç bacaklıdır: **baz** (B), **kollektör** (C) ve **emetör** (E). Bazdan akan küçük I_B akımı, kollektörden emetöre akan büyük I_C akımını kontrol eder. Çarpan, akım kazancı **β**'dır (veri kitapçıklarında **hFE**).

I_C = β · I_B (aktif bölgede)

Musluğu düşünün: baz akımı vananın kolunu çevirir, kollektör akımı borudan akan sudur. Kol dönmezse musluk kapalıdır (**kesim**). Vana tamamen açılınca akımı artık yük sınırlar (**doyum**).

Benzetmenin sınırı: baz akımı da sürekli akar ve emetörden kollektör akımıyla birlikte çıkar: I_E = I_C + I_B.

#### Daha fazla: β sabit değildir

Aynı tip iki transistörün β değeri arasında iki üç kat fark olabilir; β sıcaklıkla ve akımla da değişir. Veri kitapçıkları bu yüzden çoğunlukla bir aralık ya da en küçük değeri verir. İyi tasarımlar β'nın tam değerine güvenmez: anahtar olarak kullanırken bazı bolca süreriz, yükselteçte ise emetör direnciyle kazancı β'dan bağımsız hale getiririz. İki sonraki slaytta ikisini de göreceğiz.

Baz–emetör arası bir PN eklemidir, yani bir diyottur: iletimde üzerinde yaklaşık 0,6–0,7 V vardır. PNP transistörde akımların ve gerilimlerin yönü terstir. Bu deneyde çözücü basitleştirilmiş bir Ebers–Moll modeli kullanıyor.

**Dene:** Baz akımını yavaşça artırın: kollektör akımı β katı büyür ve vana açılır. Bir noktadan sonra musluk tamamen açılır, grafikteki eğri düzleşir. Sonra β'yı değiştirip aynı şeyi deneyin.

### Transistör anahtar olarak ([slayt 28](https://egitim.koraytoksoz.com/elektronik/#bjt-anahtar))

Bir mikrodenetleyici pini birkaç miliamper verebilir; bir motor yüzlerce miliamper ister. Aradaki köprü bir transistördür.

Arduino, ESP32 ya da Raspberry Pi Pico'nun pinleri mantık sinyali vermek için yapılmıştır, yük sürmek için değil. Motoru doğrudan pine bağlarsanız pin gerilimi çöker, motor dönmez ve pin zarar görebilir.

Çözüm: pin yalnızca transistörün bazını sürsün, motorun akımını transistör beslemeden çeksin. Anahtar olarak transistör ya **kesimde** (kapalı) ya **doyumda** (tam açık) olmalıdır. Arada, aktif bölgede kalırsa P = V_(CE) · I_C kadar ısınır.

Doyumu garantilemek için baza gereken akımın k katını veririz: fazla sürme (k ≈ 2–10). Ama k'yı abartırsanız bu kez pin zorlanır.

R_B = (V_(pin) − 0,7 V) / (k · I_C / β)

#### Daha fazla: diyot ve pin sınırları

Motor aslında bir bobindir. Akımı aniden kesilince bobin, akımı sürdürmek için yüksek bir ters gerilim üretir ve transistörü delebilir. Motorun uçlarına ters bağlanan **geri dönüş diyotu** (flyback diyotu) bu akıma bir yol açar. Bu deneyde motor yalnızca direnciyle çözülüyor; bobinin etkisini PWM slaytında osiloskopta göreceksiniz.

Pin sınırları karta göre değişir. Arduino Uno'daki ATmega328P'de pin başına mutlak sınır 40 mA'dir, veri kitapçığı 20 mA civarını önerir. Raspberry Pi Pico'nun RP2040'ında pinler varsayılan olarak 4 mA için ayarlıdır ve en fazla 12 mA'ye çıkarılabilir. Deneyde pini 3,3 V'luk, 40 Ω iç dirençli bir kaynak olarak modelledik ve sınırı 10 mA aldık.

**Dene:** Önce "Doğrudan bağla"ya basın: pin akımına ve pin gerilimine bakın. Sonra "Transistörle"ye dönün: transistör yarı açık ve ısınıyor. Hesaplayıcıda β'yı ve fazla sürmeyi seçip "Uygula"ya basın.

### Transistör yükselteç olarak ([slayt 29](https://egitim.koraytoksoz.com/elektronik/#bjt-yukseltec))

Transistörü aktif bölgenin ortasında tutarsanız, bazdaki küçük dalgalanmalar kollektörde büyük dalgalanmalara dönüşür.

**Ortak emetörlü yükselteçte** giriş baza girer, çıkış kollektörden alınır. Baz gerilimi biraz artınca kollektör akımı artar, R_C üzerindeki gerilim büyür, kollektör gerilimi düşer. Çıkış, girişin büyütülmüş ve **ters çevrilmiş** kopyasıdır.

Kazanç ≈ − R_C / R_E = − 4,7 kΩ / 1 kΩ ≈ −4,7

**Kazanç** neredeyse yalnızca iki direncin oranıdır. R_E'ye paralel bir köprüleme kondansatörü (C_E) eklerseniz kazanç yüzlerce kata çıkar; bedeli erken kırpılma ve β'ya duyarlılıktır.

Giriş çok büyürse transistör bir yanda **kesime**, öbür yanda **doyuma** girer ve dalganın tepeleri düzleşir: **kırpılma**.

#### Daha fazla: öngerilim (bias) mantığı

Transistörü sinyal gelmeden önce aktif bölgenin ortasına yerleştirmeye öngerilimleme denir. R1–R2 gerilim bölücüsü bazı yaklaşık 12 V · 10/(47 + 10) ≈ 2,1 V'ta tutar. Emetör bundan bir diyot düşümü aşağıdadır: V_E ≈ 1,3–1,4 V, yani I_E ≈ 1,3 mA. Kollektör 12 V − 4,7 kΩ · 1,3 mA ≈ 5,8 V'ta durur: iki yöne de salınmaya yer vardır.

R_E kendi kendini düzelten bir geri beslemedir: akım artarsa V_E artar, V_(BE) azalır ve akım geri iner. Böylece çalışma noktası β'ya pek bağlı kalmaz. Kuplaj kondansatörleri DC'yi tutar, sinyali geçirir. C_E varken kazanç yaklaşık R_C / r_e olur; r_e ≈ 25 mV / I_E ≈ 19 Ω olduğundan kazanç 200'ü aşar, ama doğrusal değildir.

**Dene:** Giriş genliğini artırın: osiloskopta çıkışın büyüdüğünü ve ters döndüğünü görün. Yaklaşık 1 V'tan sonra tepeler düzleşir. Sonra genliği küçültüp köprüleme kondansatörünü açın.

## 7. Transistör: MOSFET

### MOSFET: gerilimle açılan anahtar ([slayt 30](https://egitim.koraytoksoz.com/elektronik/#mosfet))

MOSFET'in kapısı neredeyse hiç akım çekmez; onu açan şey akım değil, gerilimdir.

**MOSFET** (metal–oksit–yarı iletken alan etkili transistör) üç uçludur: **kapı** (G, gate), **akaç** (D, drain) ve **kaynak** (S, source). Kapı ince bir **oksit** katmanıyla yalıtılmıştır, küçük bir kondansatör gibidir; bu yüzden akım çekmez.

N kanal bir MOSFET'in kapısına pozitif gerilim verince elektronlar oksidin altına toplanır. Gerilim **eşik gerilimini** (V_(th)) geçince bu ince katman kaynak ile akaç arasında bir **kanal** olur. Tam açık MOSFET küçük bir dirençtir: **R_(DS(on))**.

**Logic level** MOSFET'ler 3,3–5 V kapı geriliminde tam açılır; standart olanlar 10 V civarı ister ve 3,3 V'luk pinle yarı açık kalıp ısınır. P kanalda her şey terstir: kapı, kaynağa göre eksiye inince açılır.

#### Daha fazla: kare yasası ve kapı kapasitesi

Basit modelde, kanal sıkıştığında (doyum bölgesi) I_D = K/2 · (V_(GS) − V_(th))². Akaç gerilimi küçükken (doğrusal bölge) MOSFET bir dirençtir: R_(DS) ≈ 1 / (K · (V_(GS) − V_(th))). Kapı gerilimi arttıkça kanal kalınlaşır ve direnç düşer.

DC'de kapı akımı sıfırdır, ama kapı kapasitesi (güç MOSFET'lerinde nanofaradlar) her açılıp kapanmada doldurulup boşaltılır; hızlı anahtarlamada bunun için kısa ve büyük akım darbeleri gerekir. Gerçek MOSFET'lerde kaynak ile akaç arasında yapıdan gelen bir gövde diyotu da vardır (deneydeki modelde yok). İnce oksit statik elektrikle delinebilir; MOSFET'leri tutarken dikkat edin.

**Dene:** Kapı gerilimini yavaşça artırın: eşik gerilimini geçince kesitte kanal oluşur ve lamba yanar. Kapı ampermetresine bakın. 3,3 V'ta türü "Standart"a çevirin, sonra P kanalı deneyin.

### PWM: hızlı aç-kapa ile ayar ([slayt 31](https://egitim.koraytoksoz.com/elektronik/#pwm))

Bir LED'i yarı parlaklıkta yakmak için yarım gerilim gerekmez: onu çok hızlı yakıp söndürmek yeter.

**PWM** (pulse width modulation, darbe genişlik modülasyonu) ile pin sabit bir frekansta açılıp kapanır. Açık kalınan sürenin periyoda oranına **görev oranı** (duty cycle, d) denir. Yükün gördüğü **ortalama gerilim**:

V_(ort) = d · V_(besleme)

Göz hızlı yanıp sönmeyi ayırt edemez, ortalama parlaklığı görür; motorun kütlesi ve sargısı da akımı yumuşatır. MOSFET ya tam açık ya tam kapalı olduğu için neredeyse hiç ısınmaz.

Deneyde zaman ağır çekimde: şemadaki LED yanıp sönüyor, "gözün gördüğü" parlaklık ortalamayı izliyor.

#### Daha fazla: frekans ve motor sargısı

Arduino Uno'da analogWrite(pin, 0…255) PWM üretir; pinlerin çoğunda frekans yaklaşık 490 Hz, 5 ve 6 numaralı pinlerde yaklaşık 980 Hz'dir.

Motor seçeneğinde MOSFET kapanınca sargının akımı birden duramaz; geri dönüş diyotu üzerinden dolaşmaya devam eder. Bu sırada yükün gerilimi diyot gerilimi kadar eksiye iner; osiloskopta mavi iz sıfırın altına düşer. Düşük frekansta motor akımı her periyotta sıfıra yaklaşır (titreme, vınlama); yüksek frekansta akım düzleşir. Kapı ile toprak arasındaki 10 kΩ direnç, pin henüz ayarlanmamışken (ör. açılışta) MOSFET'i kapalı tutar.

**Dene:** Görev oranını %20'ye, sonra %85'e çekin: darbe genişliği, ortalama çizgisi ve LED'in parlaklığı değişir. Sonra yükü motora çevirip frekansı değiştirin.

### BJT mi, MOSFET mi? ([slayt 32](https://egitim.koraytoksoz.com/elektronik/#bjt-mi-mosfet-mi))

İkisi de anahtar, ikisi de yükselteç olabilir; farkları nasıl sürüldükleri ve ne kadar ısındıklarıdır.

BJT akımla, MOSFET gerilimle kontrol edilir. BJT'yi açık tutmak için pin sürekli baz akımı vermelidir; MOSFET'in kapısı ise bir kez dolduktan sonra akım çekmez.

Tam açık bir BJT'nin üzerinde V_(CE(sat)) kadar gerilim kalır ve kayıp yaklaşık V_(CE(sat)) · I'dır. Tam açık bir MOSFET ise bir dirençtir ve kaybı I² · R_(DS(on))'dur. Güç MOSFET'lerinde R_(DS(on)) miliohmlar düzeyinde olduğundan, amperler söz konusu olunca MOSFET çok daha az ısınır.

Deneyde aynı yük, aynı türden iki 3,3 V'luk pinle sürülüyor: biri BJT ile, öbürü logic level MOSFET ile. Yük akımını artırdıkça BJT'nin baz akımı yetmez hale gelir; transistör aktif bölgeye kayar, yük tam akımı alamaz ve BJT ısınır.

#### Daha fazla: JFET ve diğerleri

**JFET** (eklem alan etkili transistör) da bir alan etkili transistördür, ama kapısı oksitle değil ters kutuplanmış bir PN eklemiyle yalıtılır. Kapıya gerilim verilmezken iletimdedir; kapıya ters gerilim verildikçe kanal daralır ve sonunda kapanır. Giriş akımı çok küçük, gürültüsü düşük olduğundan ses ön yükselteçlerinde ve ölçü aletlerinin girişlerinde kullanılır.

Yüksek gerilim ve yüksek güç için bir de IGBT vardır: girişi MOSFET gibi gerilimle sürülür, çıkışı BJT gibi iletir. Elektrikli araçların ve endüstriyel motor sürücülerinin inverterlerinde yaygındır.

**Dene:** Yük akımını 2 A'e çıkarın; iki tarafın kayıp gücünü ve transistörlerin parıltısını karşılaştırın. Sonra "Hangisini seçerdin?" sekmesindeki senaryoları çözün.

## 8. Opamp

### Opamp nedir? ([slayt 33](https://egitim.koraytoksoz.com/elektronik/#opamp-nedir))

Opamp, iki girişi arasındaki farkı yüz bin kez büyüten bir yükselteçtir.

**Opamp** (işlemsel yükselteç, İngilizce *operational amplifier*) iki girişe ve bir çıkışa sahiptir: + (evirmeyen) ve − (eviren) giriş. Çıkış, iki giriş arasındaki farkın A katıdır:

V_(çıkış) = A · (V+ − V−) A ≈ 100 000

Fark yalnızca 1 mV olsa bile A · fark 100 V eder. Çıkış oraya gidemez; beslemenin sınırına, yani **ray**a yapışır.

Çıkışı − girişe geri bağlayınca (negatif **geri besleme**) opamp kendini dengeler. İki altın kural:

1. **Girişlerden akım akmaz.**
2. Geri besleme varken opamp, çıkışını **V+ = V−** olacak şekilde ayarlar.

#### Daha fazla: kurallar neden tutuyor?

Geri beslemede − giriş çıkışın kendisidir: V_ç = A · (V+ − V_ç), yani V_ç = V+ · A / (1 + A). A = 100 000 iken çıkış, V+'nın %99,999'udur. İki giriş arasında yalnızca V_ç / A kadar, mikrovoltlarca fark kalır. Deneyde bunu ölçebilirsiniz.

Gerçek opamp girişleri pikoamper ile nanoamper düzeyinde akım çeker; çoğu devrede bunu sıfır saymak hata yaptırmaz. Sembolde besleme uçları çoğu zaman çizilmez ama her opampın beslemesi vardır. Deneydeki opamp ±12 V ile beslenir ve çıkışı raylara 1,5 V'tan fazla yaklaşamaz (basitleştirilmiş model). İnce ayar kaydırıcısıyla çıkışın gerçekten A · fark olduğu dar bölgeyi bulabilirsiniz.

**Dene:** V+ ile V− kaydırıcılarını birbirinin üstünden geçirin: çıkış bir raydan ötekine atlar. Sonra «Geri besleme bağla»ya basın; ölçülen V−, V+'yı izler.

### Karşılaştırıcı ([slayt 34](https://egitim.koraytoksoz.com/elektronik/#karsilastirici))

Geri beslemesiz bir opamp tek bir soru sorar: hangi giriş daha yüksek?

+ giriş − girişten biraz yüksekse çıkış üst raya, alçaksa alt raya gider. Bu kullanıma **karşılaştırıcı** (İngilizce *comparator*) denir.

Deneyde + girişte bir ışık sensörü var. **LDR** (ışığa bağımlı direnç) aydınlıkta yaklaşık 1 kΩ, karanlıkta yüzlerce kiloohm olur. 10 kΩ'luk dirençle kurduğu bölücü sayesinde ışık azaldıkça KN1 gerilimi yükselir. − girişe ise potansiyometreyle ayarlanan **eşik** gerilimi (KN2) gelir.

KN1 eşiği geçince çıkış 5 V'a fırlar ve LED yanar. Bahçe lambalarındaki alacakaranlık sensörleri bu fikirle çalışır; eşik, lambanın ne kadar karanlıkta yanacağını seçer.

#### Daha fazla: titreme ve histerezis

Işık tam eşiğin üzerindeyken küçük dalgalanmalar (bulut, lamba titremesi, elektriksel gürültü) çıkışı hızla açıp kapatır. «Gürültü» düğmesiyle bunu osiloskopta görebilirsiniz.

Çözüm **histerezis**tir: çıkıştan + girişe büyük bir dirençle küçük bir pozitif geri besleme verilir. Böylece açılma eşiği kapanma eşiğinden biraz yüksek olur ve sınırdaki gürültü çıkışı oynatamaz. Bu devreye Schmitt tetikleyici denir.

Gerçek projelerde LM393 gibi karşılaştırma için üretilmiş entegreler de kullanılır. Bunların çoğunun çıkışı açık kollektörlüdür ve bir çekme (pull-up) direnci ister.

**Dene:** Işık kaydırıcısını oda ışığından geceye indirin ya da «Gün batımı»na basın: KN1, KN2'yi geçtiği anda LED yanar. Sonra eşiği değiştirip yeniden deneyin.

### Eviren ve evirmeyen yükselteç ([slayt 35](https://egitim.koraytoksoz.com/elektronik/#opamp-yukseltec))

İki dirençle opampın dev kazancını tam istediğiniz değere indirirsiniz: 5 kat, 10 kat, 47 kat.

R_f direnci çıkışın bir kısmını − girişe geri yollar. Opamp V+ = V− kuralını sağlarken **kazanç** yalnızca dirençlerin oranına bağlı kalır.

**Eviren** devrede + giriş toprakta olduğu için − giriş de 0 V'ta tutulur (**sanal toprak**); çıkış ters işaretlidir. **Evirmeyen** devrede sinyal doğrudan + girişe gelir; çıkış aynı yöndedir.

Eviren: K = −R_f / R_(in) Evirmeyen: K = 1 + R_f / R_g

Çıkış besleme gerilimini aşamaz. Kazanç ya da genlik fazla olunca sinüsün tepeleri raylarda düz kesilir: **kırpılma**; seste bozulma olarak duyulur.

#### Daha fazla: formüller nereden geliyor?

Eviren devrede − giriş 0 V'ta olduğundan R_(in)'den geçen akım I = V_(giriş) / R_(in). Bu akım R_f'den de geçer: V_(çıkış) = 0 − I · R_f = −V_(giriş) · R_f / R_(in). Opampın kendi A değeri sonuca neredeyse hiç girmez; kazancı dirençler belirler.

Evirmeyen devrede R_f ile R_g bir gerilim bölücüdür: V− = V_(çıkış) · R_g / (R_f + R_g). V− = V+ = V_(giriş) olduğundan V_(çıkış) = V_(giriş) · (1 + R_f / R_g). Evirmeyen yükseltecin giriş direnci çok yüksektir; eviren yükseltecinki R_(in) kadardır.

Deneydeki opamp çıkışı raylara 1,5 V'tan fazla yaklaşamaz; ±12 V beslemede çıkış en fazla ±10,5 V olur (basitleştirilmiş model). Beslemeyi değiştirip kırpılma sınırının nasıl kaydığına bakın.

**Dene:** R_f'yi büyütün: çıkış (KN2) büyür ve girişe (KN1) göre ters döner. Tepeler raya değince ölçülen kazanç formülden ayrılır. Sonra «Evirmeyen»e geçin.

### Toplayıcı ve gerilim izleyici ([slayt 36](https://egitim.koraytoksoz.com/elektronik/#toplayici-izleyici))

Sanal toprak bir buluşma noktasıdır: oraya akan akımlar toplanır. Bir ses mikserinin kalbi budur.

**Toplayıcı yükselteçte** birkaç giriş, her biri kendi direnciyle, − girişe bağlanır. Akımları R_f'de toplanır; çıkış girişlerin ağırlıklı toplamıdır (ters işaretli). Bir kanalın direncini küçültmek o kanalın sesini açar.

V_(çıkış) = −R_f · (V_1/R_1 + V_2/R_2)

Deneyde 200 Hz'lik bir bas ile 1 kHz'lik bir tiz karışıyor; «Dinle» ile duyabilirsiniz.

**Gerilim izleyici**, kazancı 1 olan evirmeyen yükselteçtir. Girişi akım çekmez, çıkışı yükü kendi beslemesinden sürer. [Gerilim bölücü](https://egitim.koraytoksoz.com/elektronik/#gerilim-bolucu) slaytında gördüğümüz **yükleme etkisi** böylece ortadan kalkar.

#### Daha fazla: gerçek opampların sınırları

Kanallar birbirini etkilemez, çünkü − giriş 0 V'ta tutulur: her kanalın akımı yalnızca kendi gerilimine ve direncine bağlıdır.

**Rail-to-rail:** eski opampların çıkışı besleme raylarına 1–2 V yaklaşamaz. «Rail-to-rail» opamplar raya birkaç on milivolta kadar yaklaşır; tek pille çalışan devrelerde bu önemlidir.

**Kazanç–bant genişliği çarpımı:** kazanç frekans arttıkça düşer. Bu çarpımı 1 MHz olan bir opampla 100 kat kazanç ancak 10 kHz civarına kadar alınır.

**Ofset gerilimi:** girişler eşitken bile opamp birkaç milivoltluk bir fark varmış gibi davranır; yüksek kazançta bu hata da büyür. Çıkışın verebileceği akım da sınırlıdır, çoğunda birkaç on miliamper.

**Dene:** Kanal seviyelerini değiştirip karışımı osiloskopta izleyin; ikisini birden sonuna kadar açın. Sonra «Gerilim izleyici»ye geçip yük direncini küçültün ve iki voltmetreyi karşılaştırın.

## 9. Analogdan dijitale

### Transistörlü NOT kapısı ([slayt 37](https://egitim.koraytoksoz.com/elektronik/#transistorlu-not))

Bir transistör ve iki direnç, girişini tersine çeviren bir mantık kapısı kurmaya yeter.

Dijital elektronikte gerilimi iki aralığa ayırırız: **düşük gerilim 0**, **yüksek gerilim 1** demektir.

Giriş 0 V iken baz akımı yoktur; transistör kesimdedir, anahtar açıktır. RC direnci çıkışı besleme gerilimine çeker: çıkış yüksek, yani 1. LED yanar.

Girişe 5 V verince baz akımı akar, transistör doyuma girer ve kollektörü neredeyse toprağa bağlar. Çıkış birkaç yüz milivolta iner: 0.

Devre her zaman girişin tersini verir. Bu bir **NOT (DEĞİL) kapısı**dır. Dirençlerle ve transistörlerle kurulan bu tür kapılara direnç–transistör mantığı (RTL) denir.

#### Daha fazla: RTL neden kalmadı?

Çıkış 0 iken RC'den sürekli akım akar: kabaca 5 V / 220 Ω ≈ 23 mA, yani her kapı için yaklaşık 0,1 W. Deneydeki "Besleme gücü" göstergesinde bunu ölçebilirsiniz. Bir kapı için sorun değil, ama milyonlarca kapıda yonga ısıdan erirdi. Bir sonraki slayttaki CMOS evirici bu sorunu çözer.

Tarih notu: Apollo rehberlik bilgisayarının (1960'lar) mantık devreleri RTL teknolojisiyle yapılmış NOR kapılarından kuruluydu.

Tablodaki 0,8 V ve 2 V sınırları, 5 V TTL ailesinin giriş eşikleridir. Nereden geldiklerini "Gürültü payları" slaytında göreceğiz.

**Dene:** Giriş gerilimini 0 V'tan 5 V'a kaydırın. LED'i, çıkış rozetini ve tablonun dolmasını izleyin; ara değerlerde çıkışın ne olduğuna da bakın.

### CMOS evirici ([slayt 38](https://egitim.koraytoksoz.com/elektronik/#cmos-evirici))

Bugünkü işlemcilerdeki NOT kapısı iki transistördür: biri çıkışı 1'e, öteki 0'a çeker.

**CMOS** (Complementary MOS, tümleyen MOS) evirici bir P kanallı ve bir N kanallı MOSFET'ten oluşur. Kapıları birlikte girişe, akaçları birlikte çıkışa bağlıdır.

Giriş 0 iken PMOS açık, NMOS kapalıdır: çıkış beslemeye bağlanır, 1 olur. Giriş 1 iken tersi olur: çıkış toprağa bağlanır, 0 olur.

Her durumda iki transistörden biri kapalıdır; besleme ile toprak arasında yol yoktur. Bu yüzden CMOS kapı dururken **neredeyse hiç akım çekmez**. Akım yalnız geçiş sırasında, ikisinin de kısa süre iletimde olduğu bölgede akar.

**Aktarım eğrisi** bunu tek resimde gösterir: girişin büyük kısmında çıkış tam 1 ya da tam 0, arada dik bir geçiş bölgesi.

#### Daha fazla: güç, eşik ve tarih

CMOS'u 1963'te Fairchild'da Frank Wanlass geliştirdi. Bugün neredeyse bütün sayısal tümleşik devreler CMOS'tur.

CMOS kapı dururken güç harcamaz, ama her geçişte çıkıştaki küçük kapasite (sonraki kapıların girişleri, teller) dolup boşalır. Bu dinamik güç kabaca P ≈ C · V² · f ile büyür: saat frekansı ve besleme gerilimi arttıkça güç artar. İşlemcilerin besleme gerilimini düşürmeye çalışmasının nedeni bu.

İki transistör eşit güçteyse eşik (çıkışın girişe eşit olduğu nokta) beslemenin yarısındadır. Bu deneydeki MOSFET'ler basit kare yasası modeliyle, tümleşik devre ölçeğinde hesaplandı (eşik gerilimi 1 V); eğri, aynı devrenin girişi taranarak çözücüyle çizildi.

**Dene:** Giriş gerilimini yavaşça 0'dan 5 V'a kaydırın ya da Tara'ya basın. Hangi transistörün açıldığını, eğrideki noktayı ve besleme akımının yalnız geçişte tepe yaptığını izleyin.

### Gürültü payları ([slayt 39](https://egitim.koraytoksoz.com/elektronik/#gurultu-paylari))

Bu gerilim 1 mi, 0 mı? Dijitalde cevap tek bir eşik değil, aralıklardır.

Teller gürültü toplar. Bu yüzden **alıcı** V_(IL)'nin altını kesinlikle 0, V_(IH)'nin üstünü kesinlikle 1 okur; aradaki yasak bölgede ne okuyacağı garanti değildir.

**Gönderici** daha sıkı söz verir: 1 için en az V_(OH), 0 için en çok V_(OL). Aradaki fark **gürültü payı**dır:

NMH = VOH − VIH · NML = VIL − VOL

5 V TTL'de pay iki tarafta da 0,4 V'tur. Gürültü bu paydan küçükse alıcı her biti doğru okur; çıkışında gürültüden iz kalmaz. Analogda her gürültü sonuca eklenir, dijitalde pay aşılana kadar hiçbiri. Dijitalin sağlamlığı buradan gelir.

#### Daha fazla: standart değerler

**5 V TTL** (74LS gibi): V_(IL) ≤ 0,8 V, V_(IH) ≥ 2,0 V, V_(OL) ≤ 0,4 V, V_(OH) ≥ 2,4 V.

**3,3 V LVCMOS** (JEDEC JESD8C): girişler aynı (0,8 V ve 2,0 V); çıkışlar küçük yükte (100 µA) V_(OL) ≤ 0,2 V ve V_(OH) ≥ V_(DD) − 0,2 V. Aynı standarttaki LVTTL çıkışları 2 mA yükte V_(OH) ≥ 2,4 V, V_(OL) ≤ 0,4 V'tur.

Deneyde gönderici en kötü durum seviyelerinde (V_(OH), V_(OL)) çalışıyor. Alıcı, çözücüyle hesaplanan iki CMOS eviricidir. TTL modunda ilk eviricinin transistör oranı, eşiği 74HCT gibi TTL uyumlu yongalarda olduğu gibi 1,4 V civarına getirecek biçimde seçildi. Gerçek eşik yasak bölgede bir yerdedir ve yongadan yongaya değişir; garanti edilen yalnız V_(IL) ve V_(IH)'dir. Bu yüzden pay aşıldığında hatalar hemen başlamayabilir, ama artık hiçbir şey garanti değildir.

**Dene:** Gürültü genliğini artırın: gürültü alıcının eşiğine ulaşınca osiloskopta hatalı bitler turuncu yanar ve sayaç işler. Mantık ailesini değiştirin; test gerilimiyle bir değerin 1 mi 0 mı okunacağını sorun.

### CMOS NAND kapısı ([slayt 40](https://egitim.koraytoksoz.com/elektronik/#cmos-nand))

Dört transistör, bir NAND kapısı. Her bilgisayar bu deseni milyarlarca kez tekrarlar.

Üstte iki PMOS **paralel** bağlıdır: girişlerden biri bile 0 olursa çıkışı 1'e çeker. Altta iki NMOS **seri** bağlıdır: çıkışı 0'a çekmeleri için ikisinin de açık olması, yani A ile B'nin ikisinin de 1 olması gerekir.

Sonuç: yalnız A = 1 ve B = 1 iken Y = 0. Bu, VE (AND) işleminin tersidir: **NAND** (VE DEĞİL). Evirici gibi burada da her durumda ya üst ya alt yol kapalıdır; kapı dururken akım çekmez.

Apple'ın 2020'de tanıttığı M1 yongasında **16 milyar transistör** var. Bunların hepsi mantık kapısı değil (önbellek gibi başka yapılar da var), ama temel desen aynı: tümleyen PMOS–NMOS çiftleri.

#### Daha fazla: NOR, evrensellik ve kaynak

NAND kapısı evrenseldir: yalnız NAND kullanarak NOT, AND, OR, hatta toplayıcı kurulabilir. Bunu sonraki bölümde bir bulmacayla deneyeceğiz.

NOR kapısı bunun tersidir: PMOS'lar seri, NMOS'lar paralel. Ama PMOS'ta yük taşıyan delikler elektronlardan daha yavaş hareket eder; seri PMOS'lu NOR aynı hız için daha büyük transistörler ister. Bu yüzden CMOS tasarımında NAND genellikle tercih edilir.

Transistör sayısı kaynağı: Apple Newsroom, "Apple unleashes M1", 10 Kasım 2020 — [apple.com/newsroom/2020/11/apple-unleashes-m1](https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/).

**Dene:** Devredeki A ve B kutularına ya da düğmelere tıklayın. Hangi transistörlerin açıldığını, Y çıkışını ve doğruluk tablosunun dolmasını izleyin.

## 10. Mantık kapıları

### İkili sayılar: bitler ve anahtarlar ([slayt 41](https://egitim.koraytoksoz.com/elektronik/#ikili-sayilar))

Bir anahtar yalnız iki şey söyler: açık ya da kapalı. Sekiz anahtar yan yana gelince 256 farklı sayı yazılır.

Dijital devrede her tel ya 0 ya 1 taşır. Bu tek bilgiye **bit**, sekiz bitlik gruba **bayt** denir. Onluk sistemde her basamak bir sağdakinin 10 katıdır; **ikili sayı** sisteminde 2 katı: 1, 2, 4, 8, 16, 32, 64, 128.

Bir baytı okumak için açık anahtarların basamak değerlerini toplayın: 0010 1010 = 32 + 8 + 2 = 42. En büyük bayt 1111 1111 = 255'tir; sıfırla birlikte 256 değer eder.

Bir eklemek onluk sistemdeki gibi **elde** ile olur: 1 + 1 = 10, yani "0 yaz, 1 elde". Elde sağdan sola, birler dizisi boyunca dalga gibi ilerler. Bir sayıyı ikiyle çarpmak ise bütün bitleri bir basamak sola kaydırmaktır.

#### Daha fazla: neden 2 tabanı, onaltılık ve negatif sayılar

Bir teli yalnız iki seviyede kullanmak gürültüye karşı en sağlam yoldur: "yüksek mi, alçak mı?" sorusu, "on seviyeden hangisi?" sorusundan çok daha az yanılır ([gürültü payları](https://egitim.koraytoksoz.com/elektronik/#gurultu-paylari)).

Dört bit (yarım bayt, İngilizce *nibble*) 0–15 arası değer alır; bu, **onaltılık** (hex) sistemin tek basamağıdır: 0–9, sonra A–F. Bu yüzden 1010 0101 kısaca 0xA5 yazılır: A = 10, 5 = 5, 10 · 16 + 5 = 165.

Negatif sayılar için **ikiye tümleyen** kullanılır: en soldaki bitin değeri +128 yerine −128 sayılır. 8 bitle −128 ile +127 arası yazılır. Bir sayının eksilisi: bütün bitleri ters çevir, 1 ekle. Toplama devresi hiç değişmeden negatif sayılarla da çalışır.

**Dene:** Anahtarlara tıklayın; ondalık ve onaltılık değerlerin değişmesini izleyin. +1 düğmesine basıp eldenin sağdan sola ilerleyişini görün ya da kutuya bir sayı yazın.

### Temel mantık kapıları ([slayt 42](https://egitim.koraytoksoz.com/elektronik/#temel-kapilar))

Mantık kapısı, girişlerindeki 0 ve 1'lere bakıp kuralına göre tek bir çıkış veren devredir.

Yedi temel kapı var. **AND** (VE) yalnız bütün girişler 1 iken 1 verir; **OR** (VEYA) en az biri 1 ise. **NOT** (DEĞİL) tek girişlidir, girişin tersini verir. NAND ve NOR, AND ve OR'un tersidir: semboldeki küçük daire (kabarcık) "ters çevir" demektir. **XOR** (özel VEYA) girişler farklıyken, XNOR aynıyken 1 verir.

Bir kapının bütün davranışı **doğruluk tablosu**na sığar. Kapı fikri anahtarlardan doğdu. Seri iki anahtar AND'dir: LED ancak ikisi de kapalıyken yanar. Paralel iki anahtar OR'dur. Bugünkü kapılarda anahtarların yerinde transistörler vardır ([CMOS NAND](https://egitim.koraytoksoz.com/elektronik/#cmos-nand)).

Sitede ABD'de yaygın ANSI sembolleri kullanılıyor; Avrupa'da sık görülen IEC dikdörtgen sembollerini ANSI / IEC seçimiyle bir kez görün.

#### Daha fazla: Boole, Shannon ve IEC sembolleri

George Boole 1854'te mantığı 0 ve 1'li bir cebirle yazdı. Claude Shannon 1937'deki yüksek lisans tezinde bu cebirin röle ve anahtar devrelerini birebir tarif ettiğini gösterdi; dijital devre tasarımı bu fikirden doğdu.

IEC sembollerinde kutunun içindeki işaret kuralı söyler: & (AND), ≥1 (OR: en az bir giriş 1), =1 (XOR: tam olarak bir giriş 1), 1 (tampon ya da NOT). Çıkıştaki daire yine "ters çevir" demektir.

XOR ve XNOR'un anahtar karşılığı merdiven lambasıdır: iki **vavien** (iki yollu) anahtar. Aradaki teller düz bağlanınca XNOR, çapraz bağlanınca XOR elde edilir. Hangisinin hangisi olduğu, anahtarın hangi konumuna "1" dediğinize bağlıdır.

**Dene:** Bir kapı seçin, A ve B girişlerine ya da anahtarlara tıklayın. Çıkışı, tablodaki satırı ve LED'i karşılaştırın.

### Boole cebiri ve De Morgan ([slayt 43](https://egitim.koraytoksoz.com/elektronik/#de-morgan))

Birbirine hiç benzemeyen iki ifade aynı devre olabilir. Bunun en kesin kanıtı doğruluk tablosudur.

**Boole cebiri**nde değişkenler yalnız 0 ya da 1 olur. "·" VE, "+" VEYA, kesme işareti (A') ya da üst çizgi DEĞİL demektir. Kurallar sıradan cebire benzer ama sürprizleri var: A + A·B = A (yutma kuralı).

İki ifade, bütün giriş birleşimlerinde (n değişken için 2ⁿ satır) aynı sonucu veriyorsa eşittir. En kullanışlı iki kural **De Morgan** kurallarıdır:

(A·B)' = A' + B' · (A + B)' = A'·B'

"İkisi birden değil" demek, "en az biri değil" demektir. Şemada: çıkıştaki kabarcığı girişlere itince AND, OR'a dönüşür (OR da AND'e). Buna **kabarcık itme** denir.

#### Daha fazla: kurallar listesi

Değişme: A·B = B·A. Birleşme: (A·B)·C = A·(B·C). Dağılma: A·(B + C) = A·B + A·C ve sıradan cebirde olmayan A + B·C = (A + B)·(A + C). Tümleme: A·A' = 0, A + A' = 1. Kendisiyle: A·A = A, A + A = A. Yutma: A + A·B = A, A·(A + B) = A.

Kurallar 19. yüzyıl İngiliz matematikçisi Augustus De Morgan'ın adını taşır. Tuzak örneği unutmayın: (A·B)' ile A'·B' eşit değildir; tersini alırken "·" işaretini "+" yapmak gerekir.

Kabarcık itmenin pratik değeri: NAND'dan başka kapı olmayan bir yongada OR gerekirse, girişleri ters çevirip NAND kullanmak yeter. Sonraki slaytın bulmacasında bu işe yarayacak.

**Dene:** Bir örnek seçin ya da kendi ifadenizi yazın; farklı satırlar işaretlenir. Kabarcık itme kaydırıcısını sürükleyin: kapı biçim değiştirir, çıkış aynı kalır.

### NAND evrenseldir ([slayt 44](https://egitim.koraytoksoz.com/elektronik/#nand-evrensel))

Elinizde tek tür kapı olsa, yalnız NAND, yine de her mantık devresini kurabilirdiniz.

Her mantık işlevi AND, OR ve NOT ile yazılabilir. Bu üçü de NAND'dan yapılabildiği için NAND **evrensel kapı**dır. NOR da öyledir.

Bulmaca: yalnız NAND kapıları kullanarak hedef kapıyı kurun. NOT ile başlayın: bir NAND'ın iki girişine aynı sinyali verirseniz ne olur? Sonra AND (NAND'ın arkasına bir NOT), sonra OR (De Morgan'ı hatırlayın), en son XOR.

Kurduğunuz devre her değişiklikte bütün giriş birleşimlerinde denenir ve doğruluk tablosu hedefle karşılaştırılır. Hedef en az kapı: NOT 1, AND 2, OR 3, XOR 4 kapıyla kurulabilir.

Gerçek yongalarda bu önemlidir: aynı küçük hücre binlerce kez kopyalanır, kapı sayısı azaldıkça devre küçülür.

#### Daha fazla: çözümlerin cebiri ve Apollo

NOT: (A·A)' = A'. AND: ((A·B)')' = A·B. OR: (A'·B')' = A + B (De Morgan). XOR: önce N = (A·B)', sonra Y = ((A·N)' · (B·N)')'. Dört kapı; ilk kapının çıkışı iki kapıya birden gider.

Apollo uzay programının rehberlik bilgisayarındaki mantık devrelerinin tamamı tek tür kapıdan, üç girişli NOR kapılarından kuruluydu. Tek bir yonga türü üretmek ve sınamak, güvenilirliği artırıyordu.

Bu bulmacada bir kapının çıkışını kendi girişlerine geri dolaştırmak (geri besleme) kapalı. O yol hafızaya çıkar: 13. bölümde iki kapıyla bir bit saklayacağız.

**Dene:** NOT hedefiyle başlayın: boş bir yuvaya dokunup NAND ekleyin. A ucuna, sonra kapının bir girişine dokunarak tel çekin; çıkışı Y'ye bağlayın. Tablo baştan sona ✓ olunca sonraki hedefe geçin.

### Yapay zekâ köprüsü: perceptron ve XOR ([slayt 45](https://egitim.koraytoksoz.com/elektronik/#perceptron-xor))

Bir yapay nöron da bir mantık kapısıdır: girişleri ağırlıklarla toplar, toplam eşiği geçerse 1 verir.

**Perceptron** iki girişi w1 ve w2 ağırlıklarıyla çarpar, b'yi ekler; sonuç 0 ya da büyükse çıkış 1, değilse 0. Grafikte bu kural bir doğrudur: bir yanı 1, öbür yanı 0.

"Öğren"e basınca perceptron her yanlışında ağırlıklarını hatasının yönünde biraz kaydırır. AND ve OR'da birkaç turda hiç hata kalmaz.

XOR'da 1 olan noktalar çaprazdadır: (0,1) ve (1,0). Onları ayıran tek bir doğru yoktur; öğrenme hiç durmaz. Çözüm iki katman: OR ve NAND nöronları iki doğru çizer, AND nöronu aradaki şeridi seçer. Derin öğrenmenin özü de budur. Aynı konu yapay zekâ sitesinde: [XOR: tek nöronun duvarı](https://egitim.koraytoksoz.com/yz/#xor-tek-noron).

#### Daha fazla: öğrenme kuralı ve tarih

w ← w + η · (hedef − çıkış) · x · b ← b + η · (hedef − çıkış)

Deneyde η = 0,25. Noktalar tek doğruyla ayrılabiliyorsa bu kuralın sonlu sayıda adımda durduğu kanıtlanmıştır (perceptron yakınsama teoremi). Ayrılamıyorsa ağırlıklar sonsuza dek döner.

Frank Rosenblatt perceptronu 1958'de yayımladı. Marvin Minsky ve Seymour Papert 1969'daki *Perceptrons* kitabında tek katmanlı perceptronların XOR gibi doğrusal olarak ayrılamayan işlevleri hesaplayamadığını matematiksel olarak gösterdi. Çok katmanlı ağları eğitmenin yolu, geri yayılım (backpropagation), 1986'da Rumelhart, Hinton ve Williams'ın makalesiyle yaygınlaştı.

**Dene:** AND seçip "Öğren"e basın; doğrunun noktaları ayırmasını izleyin. Sonra XOR'u deneyin: hata hiç sıfırlanmaz. "İki katman" ile çözümü görün.

## 11. Karnaugh haritaları

### Doğruluk tablosundan ifadeye ([slayt 46](https://egitim.koraytoksoz.com/elektronik/#minterm))

Doğruluk tablosu devreyi kurmak için gereken her şeyi zaten söyler: çıkışın 1 olduğu her satır bir VE kapısı demektir.

Üç girişli bir devrenin (A, B, C) 8 olası girişi vardır. Doğruluk tablosu her biri için çıkışın 0 mı 1 mi olacağını yazar.

Çıkışın 1 olduğu her satır için o satırı, yalnız onu tanıyan bir VE terimi yazılır: 1 olan giriş olduğu gibi (A), 0 olan girişin tersi (A') alınır. A = 0, B = 1, C = 1 satırının terimi **A'BC**'dir; yalnız bu girişte 1 olur. Bu terimlere **minterm** denir.

Mintermler VEYA ile birleşince ifade hazırdır: **çarpımların toplamı** (SOP, sum of products). Bu **kanonik** biçim her zaman doğrudur, ama uzundur: her yeni 1 satırı devreye bir VE kapısı daha ekler.

Bunu kısaltabilir miyiz? Evet; nasıl yapılacağını [Karnaugh haritası](https://egitim.koraytoksoz.com/elektronik/#karnaugh) gösterecek.

#### Daha fazla: yazım, sayılar ve POS

A' yerine Ā ya da ¬A de yazılır; hepsi "A değil" demektir. Çarpım (·) VE, toplam (+) VEYA'dır: A'BC = A'·B·C.

Mintermler satır numarasıyla da anılır: A'BC = 011 = m_3. Çoğunluk fonksiyonu kısaca Y = Σm(3, 5, 6, 7) diye yazılır.

Aynı tablo 0 satırlarından da kurulabilir: her 0 satırı için bir VEYA terimi (maxterm), hepsinin VE'si. Buna toplamların çarpımı (POS) denir.

n girişli bir tablonun 2^n satırı, her satırın iki olası çıkışı vardır. Bu yüzden 3 girişle 2^8 = 256 farklı fonksiyon yazılabilir; her birinin kanonik SOP'u tektir.

**Dene:** Doğruluk tablosunun Y sütunundaki değerlere tıklayın. Her 1 satırının mintermini, ifadenin uzamasını ve devreye yeni bir VE kapısı eklendiğini izleyin. Sonra devredeki A, B, C girişlerine tıklayıp çıkışın tablodaki satırla aynı olduğunu görün.

### Karnaugh haritası ([slayt 47](https://egitim.koraytoksoz.com/elektronik/#karnaugh))

Doğruluk tablosunu bir haritaya dizince sadeleştirme bir boyama oyununa dönüşür.

**Karnaugh haritası** tablonun her satırını bir hücreye koyar. Satırlar ve sütunlar **Gray kodu** sırasıyla dizilir: 00, 01, 11, 10. Böylece yan yana iki hücrenin girişleri yalnız bir bitte farklıdır.

Yan yana iki 1, o tek farklı değişkenin sonucu etkilemediğini söyler: A'BC + ABC = BC. Bu yüzden komşu 1'leri **gruplarız**. Grup dikdörtgen olmalı ve 1, 2, 4, 8 ya da 16 hücre içermelidir. Grup ikiye katlandıkça terimden bir değişken daha düşer.

Harita kenarlarda **sarmalanır**: en sağ sütun en solun, en alt satır en üstün komşusudur; dört köşe de birbirine komşudur. **X** (önemsiz) hücreler işe yararsa gruba katılır, yaramazsa dışarıda kalır.

Bütün 1'leri olabildiğince az ve olabildiğince büyük grupla örtün. Her grup bir VE terimidir; hepsinin VEYA'sı en basit ifadedir.

#### Daha fazla: kurallar, tarih, algoritma

Haritayı 1953'te Bell Laboratuvarları'nda Maurice Karnaugh yayımladı; bir yıl önce Edward Veitch'in önerdiği diyagramı geliştirmişti. Gray kodu adını yine Bell Laboratuvarları'ndan Frank Gray'den alır.

Bir grubun terimi, grup içinde değişmeyen değişkenlerden oluşur: hep 1 olan olduğu gibi, hep 0 olan tersiyle yazılır. 2^k hücrelik bir grup, n değişkenli haritada n − k harflik bir terim verir.

Daha fazla büyütülemeyen gruplara **asal çarpan** (prime implicant) denir. Bir 1'i yalnız tek bir asal çarpan örtüyorsa o çarpan mutlaka ifadeye girer. "Çöz" düğmesi bu adımları Quine–McCluskey yöntemiyle, haritaya bakmadan, tablodan yapar.

Beş ve daha çok değişkende harita göze karışık gelir. Gerçek tasarım araçları çok büyük fonksiyonlar için Espresso gibi sezgisel algoritmalar kullanır.

**Dene:** Grup çiz modunda bir dikdörtgen sürükleyin; geçersizse nedeni hemen yazılır. Kenardan sarmalanan bir grup için hücrelere tek tek dokunup "Grubu ekle"ye basın. Sonra "Çöz" ile kendi ifadenizi en basitiyle karşılaştırın. "Neden Gray kodu?" komşu hücrelerde hangi bitin değiştiğini gösterir.

### Uygulama: 7 segment kod çözücü ([slayt 48](https://egitim.koraytoksoz.com/elektronik/#yedi-segment))

Hesap makinesindeki her rakam yedi çubuktan oluşur. Hangisinin yanacağına dört bitlik bir sayı karar verir.

**7 segment gösterge**de a'dan g'ye yedi segment vardır. Dört bitlik giriş (A en anlamlı bit) 0'dan 15'e kadar sayabilir, ama göstermek istediğimiz yalnız 0–9 rakamlarıdır. Her segment, dört girişin ayrı bir mantık fonksiyonudur: yedi segment için yedi Karnaugh haritası.

Devreye hiç 10–15 gelmeyecekse oradaki çıkışlar bizi ilgilendirmez: bunlar **önemsiz** (X) hücrelerdir. X'ler gruplara katılınca gruplar büyür, ifadeler kısalır, kapı sayısı düşer.

Ekran tablodan değil, yedi segmentin en basit ifadelerinden canlı hesaplanır. Peki yine de 10–15 girilirse? Devre bir şey yakar: X hücrelerine o anda verilen değerler neyse o. Şekiller tuhaftır ama dürüsttür; tasarım bu girişler için hiçbir söz vermedi.

#### Daha fazla: BCD ve gerçek yongalar

Her ondalık rakamı dört bitle yazmaya BCD (ikili kodlu ondalık) denir. 74LS47 ve 74LS48 gibi hazır BCD–7 segment kod çözücü yongaları bu işi tek kılıfta yapar; onlar da 10–15 için veri sayfasında çizili tuhaf şekiller gösterir, 15'te ekran söner.

Ortak katotlu göstergede segment 1 ile yanar; ortak anotluda segmentin ucu 0'a çekilince yanar (aktif düşük). 74LS47 ortak anotlu göstergeler içindir.

6 ile 9'un "kuyruklu" (a ve d segmentleri yanık) ya da kuyruksuz yazılması bir tasarım kararıdır; bu deneyde ikisi de kuyruklu, 7 ise üç segmentle yazılıyor (Logic.SEG7 tablosu).

**Dene:** Bitlere tıklayarak ya da +1 ile girişi değiştirin. Bir segment seçin (ekrandaki çubuğa da tıklayabilirsiniz) ve haritada Çöz'e basın. Sonra "X'siz (0)" seçeneğine geçip ifadenin ne kadar uzadığına bakın. 10–15 girişlerinde ekranın ne gösterdiğini izleyin.

## 12. Kombinasyonel devreler

### Yarım ve tam toplayıcı ([slayt 49](https://egitim.koraytoksoz.com/elektronik/#tam-toplayici))

Bilgisayarın yaptığı her hesap, iki biti toplayan küçük bir kapı devresine dayanır.

İkili sistemde yalnız iki rakam var: 0 ve 1. 1 + 1 iki eder ve ikili sistemde iki "10" diye yazılır: sütuna 0 yazılır, 1 **elde** olarak sola geçer. Onluk sistemde 7 + 5 = 12 yazarken 2'yi yazıp 1'i elde tutmakla aynı şey.

**Yarım toplayıcı** iki biti toplar. Toplam biti S, A ile B'nin XOR'udur: ikisinden yalnız biri 1 ise 1. Elde biti Cout ise AND'dir: yalnız ikisi de 1 iken elde oluşur.

Çok bitli toplamada her sütuna bir de sağdaki sütundan gelen elde eklenir; üç bit toplamak gerekir. **Tam toplayıcı** bunu iki yarım toplayıcı ve bir OR kapısıyla yapar: önce A ile B toplanır, sonra sonuca gelen elde Cin eklenir.

S = A ⊕ B ⊕ Cin · Cout = A·B + Cin·(A ⊕ B)

#### Daha fazla: neden OR yeterli?

İki yarım toplayıcı aynı anda elde üretemez. İlki elde üretiyorsa A = B = 1'dir; o zaman A ⊕ B = 0 olur ve ikinci yarım toplayıcının girişlerinden biri 0 olduğu için o elde üretemez. İki elde hiçbir zaman birlikte 1 olmadığından onları birleştirmek için OR yeterlidir (XOR da aynı sonucu verirdi).

Tam toplayıcının doğruluk tablosuna dikkatle bakın: Cout S, üç girişteki 1'lerin *sayısını* ikili olarak yazar: hiç 1 yoksa 00, bir tane 01, iki tane 10, üç tane 11. Toplayıcı aslında bir "1 sayacı"dır.

Aynı mantık onluk toplamada da geçerli: her sütunda iki rakam ve en fazla 1 elde toplanır, sonuç hiçbir zaman 19'u aşmaz; bu yüzden elde de hep 0 ya da 1'dir.

**Dene:** Devredeki A ve B kutularına tıklayın: 1 + 1'de S'nin 0, Cout'un 1 olduğunu görün. Sonra "Tam toplayıcı"ya geçin ve Cin'i de 1 yapın: 1 + 1 + 1 = 11.

### 4 bitlik toplayıcı: elde dalgası ([slayt 50](https://egitim.koraytoksoz.com/elektronik/#dort-bit-toplayici))

Dört tam toplayıcıyı zincirleyin: 4 bitlik sayıları toplayan bir devre olur. Ama elde, kapıdan kapıya yürümek zorundadır.

Her tam toplayıcı (TT) bir sütunu toplar ve eldesini soldaki komşusuna verir, tıpkı kâğıt üzerinde sağdan sola toplarken olduğu gibi. Bu yapıya **dalgalı elde toplayıcı** (ripple-carry) denir.

Gerçek kapılar anında çalışmaz: çıkış, girişten biraz sonra değişir. Buna **yayılma gecikmesi** denir. Deneyde her kapının gecikmesi bir birimdir. Bir sütunun eldesi, sağdaki sütunun eldesi gelmeden kesinleşemez; bu yüzden elde, devrede bir dalga gibi sağdan sola ilerler.

Sonuç oturana kadar çıkışta yanlış ara değerler görünür. Toplayıcıyı kullanan sistem, en kötü durumdaki **oturma süresini** beklemek zorundadır; bu süre, işlemcinin saat hızına bir üst sınır koyar.

4 bitle en çok 15 yazılır, iki sayının toplamı ise 30'a kadar çıkabilir. Toplam 15'i aşınca 5. bit C4 1 olur: buna **taşma** denir.

#### Daha fazla: ileri bakışlı elde ve işlemciler

**İleri bakışlı elde** (carry-lookahead) eldeyi beklemek yerine önceden hesaplar. Her sütun için iki sinyal bulunur: *üret* G = A·B (bu sütun kendisi elde üretir) ve *yay* P = A ⊕ B (gelen eldeyi geçirir). Sonra C1 = G0 + P0·C0, C2 = G1 + P1·G0 + P1·P0·C0 gibi ifadeler bütün sütunlar için aynı anda, birkaç kapı katmanında hesaplanır. Bedeli daha çok kapıdır.

Bu deneydeki toplayıcıda elde her sütunda iki kapıdan (AND ve OR) geçer. 64 bitlik bir dalgalı toplayıcıda en kötü durumda elde 128 kapıdan geçmek zorunda kalırdı. İşlemciler her saat vuruşunda toplama yaptığı için ileri bakışlı ya da benzeri hızlı toplayıcılar kullanır. Klasik 74HC283 yongası da 4 bitlik bir toplayıcıdır ve içinde ileri bakışlı elde kullanır.

Bir kapının gecikmesi 74HC serisi yongalarda birkaç nanosaniye, modern işlemcilerin içinde ise pikosaniyeler mertebesindedir.

**Dene:** "En kötü durum" düğmesine basın: 1111 + 0001'de elde bitleri C1'den C4'e sırayla değişir. Lojik analizörde merdiveni ve ölçülen oturma süresini izleyin. Sonra hızı düşürün, kendi sayılarınızı deneyin.

### Çoklayıcı ve kod çözücü ([slayt 51](https://egitim.koraytoksoz.com/elektronik/#mux-kod-cozucu))

Bir kapı devresi, birçok veriden birini seçebilir ya da birçok hedeften birini adresleyebilir.

**Çoklayıcı** (MUX, multiplexer) bir veri seçicidir. Dört veri girişinden (D0–D3) hangisinin çıkışa geçeceğini iki seçim biti belirler. Seçim bitleri ikili bir sayıdır: S1 S0 = 10 ise 2, yani D2 seçilir. Devredeki her AND kapısı bir anahtar gibidir; seçim bitleri bunlardan yalnız birini açar.

**Kod çözücü** (decoder) 2 bitlik bir adres alır ve dört çıkışından yalnız birini 1 yapar. Bilgisayar belleğinde her hücrenin bir adresi vardır; kod çözücü, işlemcinin gönderdiği adresten tek bir hücreyi seçer. Buna **adres çözme** denir. Deneydeki dört hücrede "KAPI" kelimesinin harfleri saklı.

Her iki devrede de kural aynı: n seçim biti 2ⁿ yoldan birini seçer. 3 bit 8, 10 bit 1024 yol demektir.

#### Daha fazla: MUX ile her fonksiyon, gerçek yongalar

Bir MUX ile her mantık fonksiyonu kurulabilir: değişkenleri seçim girişlerine, doğruluk tablosunun çıkış sütununu veri girişlerine bağlayın. 4:1 MUX böylece iki değişkenli her fonksiyonu hesaplar. FPGA yongalarındaki "arama tabloları" (LUT) bu fikre dayanır.

Gerçek kod çözücülerde genellikle bir de etkinleştirme (enable) girişi bulunur; bununla birden çok yonga arasından biri seçilir. Örnek yongalar: 74HC138 (3'ten 8'e kod çözücü), 74HC153 (iki adet 4:1 MUX).

Hücrelerdeki baytlar ASCII kodlarıdır: K = 75 (01001011), A = 65, P = 80, I = 73.

**Dene:** S1 ve S0 kutularına tıklayın ve seçilen yolun yandığını izleyin. D girişlerini değiştirin: yalnız seçilen girişin Y'yi etkilediğini görün. Sonra "Kod çözücü"ye geçip adresi değiştirin.

## 13. Hafıza: latch ve flip-flop

### Geri besleme ile hafıza: SR latch ([slayt 52](https://egitim.koraytoksoz.com/elektronik/#sr-latch))

İki NOR kapısının çıkışını birbirinin girişine bağlayın: devre, verdiğiniz son komutu hatırlar.

Şimdiye kadarki kapılarda çıkış yalnız o anki girişlere bağlıydı. Burada her kapının çıkışı ötekinin girişine döner; buna **geri besleme** denir.

**S** (set, kur) bir an 1 olunca Q = 1 olur. S yeniden 0 olsa da Q 1'de kalır, çünkü Q' = 0 değeri Q'yu 1'de tutar. **R** (reset, sıfırla) Q'yu 0 yapar. İkisi de 0 iken devre son durumu korur: bu bir bitlik hafızadır, adı **latch** (mandal).

S = R = 1 **yasak** durumdur: iki çıkış da 0 olur, Q ile Q' artık birbirinin tersi değildir. Asıl sorun ikisi aynı anda bırakılınca çıkar: iki kapı aynı anda 1'e, sonra aynı anda 0'a geçer ve yarış başlar.

#### Daha fazla: salınım, metastabilite ve denklemler

Devrenin denklemleri: Q = (R + Q')' ve Q' = (S + Q)'. Benzetimde her kapının yayılma gecikmesi 1 birimdir (burada 1 birim = 0,25 s, zaman yavaşlatıldı).

Benzetimde iki kapının gecikmesi tıpatıp aynı olduğu için salınım sonsuza kadar sürer. Gerçek kapılarda gecikmeler hiçbir zaman tam eşit değildir ve gürültü vardır; salınım söner ve latch 0'a ya da 1'e düşer. Hangisine düşeceği önceden bilinemez. Çıkış bazen 0 ile 1 arasında bir ara gerilimde, süresi öngörülemeyen bir zaman asılı kalır: buna **metastabilite** (yarı kararlılık) denir. Bu yüzden tasarımlarda S = R = 1 kullanılmaz.

Aynı devre iki NAND kapısıyla da kurulur; o zaman girişler ters mantıklıdır: S' ve R' 0 iken etkindir.

**Dene:** S'ye tıklayın ve Q'nun yandığını görün; S'yi yeniden 0 yapın: Q yanık kalır. R ile sıfırlayın. Sonra S ile R'yi birlikte 1 yapıp "S ve R'yi birlikte bırak"a basın ve zamanlama diyagramını izleyin.

### D latch ve D flip-flop ([slayt 53](https://egitim.koraytoksoz.com/elektronik/#d-flipflop))

Hafızaya ne zaman yazılacağını saat belirler: latch saat 1 iken dinler, flip-flop yalnız saatin yükseldiği anda bakar.

SR latch'in yasak durumundan kurtulmanın yolu tek bir veri girişi kullanmaktır: **D** (data, veri). Bir **D latch**'te EN (etkin) 1 iken çıkış D'yi izler; latch "saydamdır". EN 0 olunca son değeri tutar.

**Kenar tetiklemeli D flip-flop** ise saatin **yükselen kenarında**, yani 0'dan 1'e geçtiği anda D'ye bakar ve bu değeri bir sonraki yükselen kenara kadar tutar. Saat 1 iken D ne kadar değişirse değişsin Q etkilenmez.

Deneyde ikisi aynı D'yi ve aynı **saat sinyalini** alıyor. Bilgisayarlar flip-flop'u tercih eder: bütün devre aynı saat kenarında bir adım ilerler, kapıların ara değerleri hafızaya sızmaz.

#### Daha fazla: kurulma süresi ve içyapı

Flip-flop D'yi güvenle okuyabilmek için D'nin kenardan biraz önce (**kurulma süresi**, setup, t_(su)) ve biraz sonra (tutma süresi, hold, t_h) sabit kalmasını ister. Bu kurala uyulmazsa çıkış metastabil kalabilir. Gerçek HC serisi flip-flop'larda bu süreler nanosaniyeler düzeyindedir.

Deneyde "Kurulma süresi" açıkken D, yükselen kenardan önceki 3 birim (0,3 s) içinde değişirse flip-flop çıkışı belirsiz (taralı, x) gösterilir; bir sonraki temiz kenarda düzelir. Benzetimde 1 birim = 0,1 s.

Kenar tetiklemeli flip-flop çoğu zaman iki latch'in arka arkaya bağlanmasıyla yapılır (master–slave): ilki saat 0 iken, ikincisi saat 1 iken saydamdır. Böylece veri yalnız saatin yükseldiği anda içeri geçer.

**Dene:** Saat çalışırken D'ye tıklayın. Saat 1 iken (sarı "saydam" bölge) değiştirirseniz Q latch hemen değişir, Q flip-flop bir sonraki yükselen kenarı (bakır ok) bekler. "Durdu"ya alıp "Saat darbesi"yle adım adım deneyin.

### T flip-flop ve sayaç ([slayt 54](https://egitim.koraytoksoz.com/elektronik/#sayac))

Her saat kenarında durum değiştiren bir flip-flop frekansı ikiye böler; dördünü zincirleyin, 0'dan 15'e sayan bir sayaç olur.

**T flip-flop**'ta (toggle, değiştir) T = 1 iken her yükselen kenarda Q tersine döner. Çıkışın bir tam periyodu iki saat periyodu sürer: frekansı saatinkinin yarısıdır, f/2.

**JK flip-flop** SR latch'in kenar tetiklemeli ve yasaksız hâlidir: J kurar, K sıfırlar, J = K = 1 iken değiştirir. J ile K'yı birlikte 1'e bağlayınca T flip-flop elde edilir.

Deneyde her basamağın saati bir öncekinin Q' çıkışına bağlı. Q0 her darbede, Q1 iki darbede, Q2 dört darbede bir değişir. Q3 Q2 Q1 Q0 birlikte bir **ikili sayı** okur: bu bir **sayaç**. 1111 (15) sonrasında hepsi 0'a döner: 4 bit, 16 durum.

#### Daha fazla: dalgalı ve eşzamanlı sayaç

Bu deneydeki sayaç **dalgalı** (asenkron) sayaçtır: değişim basamaktan basamağa yayılır, her flip-flop bir gecikme ekler. 0111'den 1000'e geçerken çıkış kısa bir an 0110, 0100 ve 0000 ara değerlerinden geçer; onlu gösterge bu yüzden bir an titreyebilir.

**Eşzamanlı** (senkron) sayaçta bütün flip-flop'lar aynı saati alır. i. basamağın T girişi VE kapılarıyla hesaplanır: T_i = Q_0 · Q_1 · … · Q_(i−1). Bütün bitler aynı anda değişir, ara değer oluşmaz. n bitlik bir sayaç 2^n durum sayar.

Hazır entegre örnekleri: 74HC393 (iki adet 4 bitlik dalgalı sayaç) ve 74HC161 (4 bitlik eşzamanlı sayaç).

**Dene:** Saat hızını artırın ve zamanlama diyagramında her satırın bir öncekinin yarı frekansında olduğunu (f/2, f/4, …) görün. Sonra saati durdurup "Saat darbesi"yle tek tek sayın: 15'ten sonra ne oluyor?

### Kaydırmalı yazmaç ve kayan ışık ([slayt 55](https://egitim.koraytoksoz.com/elektronik/#kaydirmali-yazmac))

D flip-flop'ları zincir gibi bağlayın: her saat kenarında bitler bir basamak ilerler.

Her flip-flop'un D girişi bir öncekinin Q çıkışına bağlı. Saat yükseldiğinde hepsi aynı anda örnek alır; bitler kova zinciri gibi el değiştirir. Bu yapıya **kaydırmalı yazmaç** (shift register) denir: tek telden sırayla gelen bitleri paralel çıkışlara çevirir.

Son çıkışı başa bağlarsanız veri kaybolmaz: **halka sayacında** tek bir 1 dönüp durur, kayan ışık olur. Geri beslemeye bir NOT kapısı eklerseniz **Johnson sayacı** olur: önce 1'ler dolar, sonra 0'lar; 4 flip-flop ile 8 farklı durum.

Arduino ile çok sayıda LED sürmek için kullanılan **74HC595** de 8 bitlik bir kaydırmalı yazmaçtır: 3 pinle (veri, kaydırma saati, mandal) 8 çıkış sürer, zincirlenerek daha fazlasını.

#### Daha fazla: 74HC595 nasıl kullanılır?

74HC595'te bitler DS (14. pin) girişinden, SH_CP (11. pin) kaydırma saatinin her yükselen kenarında içeri kayar. Kaydırma sırasında çıkışlar titremesin diye 8 bit önce içerideki yazmaçta toplanır; ST_CP (12. pin) mandal saatine verilen tek bir darbe hepsini birden Q0–Q7 çıkışlarına aktarır.

Q7' (9. pin) kaydırılan son biti dışarı verir; bunu sonraki entegrenin DS girişine bağlayınca iki entegre 16 bitlik tek bir yazmaç gibi çalışır. Arduino'daki shiftOut() işlevi veri ve saat pinini bu sırayla sürer.

Kaydırmalı yazmaçlar seri iletişimin de temelidir: SPI ve UART gibi arabirimler baytları bu yolla tek tele dizer ve öbür uçta yeniden toplar.

**Dene:** Veri girişine tıklayıp 1 yapın, birkaç darbe sonra yeniden 0 yapın: bitin Q0'dan Q3'e kaydığını izleyin. Sonra "Halka sayacı"nı ve "Johnson sayacı"nı seçin.

### Durum makinesi: trafik lambası ([slayt 56](https://egitim.koraytoksoz.com/elektronik/#trafik-lambasi))

Trafik lambası, hangi adımda olduğunu hatırlayan küçük bir makinedir. İki flip-flop ve birkaç kapı yeter.

Lambanın dört **durumu** var: kırmızı, kırmızı + sarı, yeşil, sarı. Türkiye'deki sıra budur: kırmızıyla birlikte yanan sarı, yolun açılmak üzere olduğunu bildirir. Dört durum iki bitle yazılır; bu iki biti iki D flip-flop saklar.

Her **saat sinyali** darbesinde flip-flop'lar, kapıların hesapladığı sonraki durumu yakalar. Yeşil, yaya düğmesine basılana kadar yanar; sonra sarı ve kırmızı gelir, yayalar yürür. Kısa bir basışı iki NOR kapısından yapılmış bir **SR latch** hatırlar.

Bu desene **durum makinesi** denir: durum flip-flop'larda, kurallar kapılarda. Asansörler ve işlemcilerin denetim birimi de böyle çalışır.

D1 = Q0 · D0 = Q1' + Q0·W'

#### Daha fazla: tasarım adımları

**1. Durumları kodla.** 00 kırmızı, 01 kırmızı + sarı, 11 yeşil, 10 sarı. Bu sıra bir **Gray kodu**dur: her geçişte yalnız bir bit değişir.

**2. Durum tablosunu yaz, sonraki durumu çıkar.** Tablodan Q1'in sonraki değerinin her durumda Q0'a eşit olduğu görülür: D1 = Q0. Q0'ın sonraki değeri kırmızı ve kırmızı + sarıda 1, sarıda 0; yeşilde ise istek yoksa 1, varsa 0. Karnaugh haritasıyla D0 = Q1' + Q0·W' bulunur.

**3. Çıkışları çöz.** Kırmızı = Q1', sarı = Q1 ⊕ Q0, yeşil = Q1·Q0, yaya yeşili = (Q1 + Q0)'. Lambalar yalnız duruma bağlı olduğu için bu bir **Moore makinesi**dir.

Gerçek kavşak denetleyicilerinde her durum farklı sürer: kırmızı uzun, sarı kısadır. Bunun için durum makinesine bir sayaç eklenir; sayaç dolunca bir sonraki duruma geçilir. Burada her durum bir saat periyodu sürer.

Işıkların anlamı: Trafik İşaretleri Hakkında Yönetmelik, Madde 9 ("Kırmızı ışıkla birlikte yanması, yolun trafiğe açılmak üzere olduğunu bildirir").

**Dene:** Yeşil yanarken "Yaya düğmesi"ne basın: W isteği yanar, sonraki saat darbesinde sarıya geçilir. Diyagramı ve tabloda parlayan satırı izleyin.

### Saat sinyali: 555 zamanlayıcı ([slayt 57](https://egitim.koraytoksoz.com/elektronik/#saat-555))

Flip-flop'ları adım adım ilerleten şey saattir. En ünlü saat üreteci, 1971'de tasarlanan ve hâlâ üretilen 555 yongasıdır.

[Kapaktaki](https://egitim.koraytoksoz.com/elektronik/#kapak) iki transistörlü devre de bir saatti: kendi kendine gidip gelen bir **astable multivibratör**. 555 aynı işi tek yongayla, daha kararlı yapar. İçinde iki **karşılaştırıcı** ve bir SR flip-flop var.

Kondansatör RA ve RB üzerinden dolar. Gerilimi ⅔ Vcc'ye ulaşınca flip-flop sıfırlanır: çıkış 0 olur, deşarj transistörü açılır ve kondansatör yalnız RB üzerinden boşalır. ⅓ Vcc'ye inince flip-flop kurulur, çıkış 1 olur ve döngü baştan başlar.

Eşikler beslemenin oranı olduğu için frekans besleme gerilimine neredeyse bağlı değildir.

f ≈ 1,44 / ((RA + 2·RB) · C)

#### Daha fazla: formül, model ve tarihçe

Kondansatör ⅓'ten ⅔'e dolarken hedefi Vcc'dir; aradaki süre ln 2 · τ olur. Bu yüzden t_(yüksek) = 0,693 · (RA + RB) · C ve t_(düşük) = 0,693 · RB · C. Periyot T = 0,693 · (RA + 2·RB) · C, frekans f = 1/T ≈ 1,44 / ((RA + 2·RB) · C). Görev oranı (çıkışın 1 olduğu pay) = (RA + RB) / (RA + 2·RB); her zaman %50'den büyüktür, çünkü dolma RA + RB, boşalma yalnız RB üzerinden olur. RB'ye paralel bir diyotla dolma yolu RB'yi atlar ve %50'nin altına inilebilir.

**Benzetim modeli (basitleştirilmiş):** RA, RB, C, LED, yonganın içindeki 3 × 5 kΩ bölücü, deşarj transistörü ve çıkış katı devre çözücüde gerçekten çözülür; transistör ve çıkış katı anahtar olarak modellenir. Karşılaştırıcılar ve flip-flop ideal kabul edilir: her zaman adımında 6, 2 ve 5 numaralı bacakların gerilimine bakılıp anahtarlar kurulur. Hızlı salınımlar ekranda yavaşlatılarak gösterilir; ölçülen frekans benzetim zamanına göredir. Ölçülen değerin formülden küçük farkı anahtarların direncinden ve sayısal adımdan gelir.

5. bacak (CTRL) eşik bölücüsünün ⅔ noktasıdır; gürültüye karşı 10 nF ile toprağa bağlanır. 4. bacak (RESET) 0,7 V'un altına çekilirse çıkış 0 olur; burada beslemeye bağlı.

555'i Hans Camenzind, Signetics şirketi için 1971'de tasarladı. Bugün de pek çok üretici tarafından üretiliyor.

**Dene:** "İç yapı"ya basıp karşılaştırıcıları ve flip-flop'u canlı izleyin. Sonra RB'yi ve C'yi değiştirin; ölçülen frekansı formülle karşılaştırın. Beslemeyi değiştirince frekans neredeyse aynı kalır.

## 14. Büyük resim

### Yapı taşlarından bilgisayara ([slayt 58](https://egitim.koraytoksoz.com/elektronik/#mini-bilgisayar))

Sayaç, yazmaçlar, toplayıcı, bellek ve saat. Hepsini tek bir hatta bağlayın: program çalıştıran bir bilgisayar elde edersiniz.

Deneydeki 8 bitlik bilgisayar, ders kitaplarındaki SAP-1'in ("olabildiğince basit") bir benzeri. Her blok önceki bir slayttan:

- **Program sayacı** bir [sayaç](https://egitim.koraytoksoz.com/elektronik/#sayac): sıradaki komutun adresini tutar.
- **Yazmaçlar** yan yana [D flip-flop'lar](https://egitim.koraytoksoz.com/elektronik/#d-flipflop).
- **ALU**, art arda iki [4 bitlik toplayıcı](https://egitim.koraytoksoz.com/elektronik/#dort-bit-toplayici).
- **Denetim birimi** bir [kod çözücü](https://egitim.koraytoksoz.com/elektronik/#mux-kod-cozucu): hangi bloğun konuşacağını seçer.
- [Saat](https://egitim.koraytoksoz.com/elektronik/#saat-555) hepsini birlikte ilerletir.

Bloklar tek bir ortak hattı, **veri yolunu** paylaşır: her saat vuruşunda bir blok yazar, bir başkası okur. Her komut önce bellekten **getirilir** (T0, T1), sonra **yürütülür**. Bellekteki bir bayt ya komuttur (üst 4 bit işlem, alt 4 bit adres) ya da sayı.

#### Daha fazla: komutlar, von Neumann, gerçek işlemciler

Komutlar: LDA x (A ← Bellek[x]), ADD x (A ← A + Bellek[x]), SUB x, STA x (Bellek[x] ← A), JMP x (x'e atla), JC x (elde varsa atla), OUT, HLT. Kodlar Ben Eater'ın breadboard bilgisayarındakiyle aynı: LDA = 0001, ADD = 0010, SUB = 0011, STA = 0100, JMP = 0110, JC = 0111, OUT = 1110, HLT = 1111.

Çıkarma için ayrı bir devre yok. A − B = A + (B'nin bitleri ters) + 1 (ikiye tümleyen). SU sinyali B'nin bitlerini XOR kapılarıyla ters çevirir ve toplayıcının elde girişine 1 verir. 8 bit 0–255 arasını tutar; sonuç taşarsa elde bayrağı C = 1 olur. Fibonacci programı bu bayrağa bakıp (JC) 233'ten sonra durur, çünkü 144 + 233 = 377 sığmaz.

Program ve veri aynı bellekte durur: buna **von Neumann mimarisi** denir. Getir–çöz–yürüt döngüsü bugünkü işlemcilerde de aynıdır. Farkları ölçek: milyarlarca transistör ([CMOS NAND](https://egitim.koraytoksoz.com/elektronik/#cmos-nand)), 64 bitlik yazmaçlar, gigahertz düzeyinde saat ve aynı anda birkaç komutu farklı aşamalarda işleyen ardışık düzen (pipeline).

Kaynaklar: SAP-1, Albert Paul Malvino'nun *Digital Computer Electronics* kitabından; Ben Eater'ın "8-bit breadboard computer" video dizisi (eater.net/8bit).

**Dene:** Adım'a iki kez basın: ilk komut getirilirken değer veri yolunda yürür. Sonra Çalıştır. 15. adresin bitlerine tıklayıp 3'ü değiştirin; 1. adresteki 0010'u (ADD) 0011 (SUB) yapın.

### Mikrodenetleyici ([slayt 59](https://egitim.koraytoksoz.com/elektronik/#mikrodenetleyici))

Arduino kartındaki küçük siyah yonga, önceki slayttaki bilgisayarın hepsini taşır: işlemci, bellek, saat ve dış dünyaya açılan pinler.

Arduino Uno'nun kalbi **ATmega328P** mikrodenetleyicisidir: 8 bitlik bir işlemci, programın durduğu 32 KB flaş bellek, 2 KB RAM ve 16 MHz'lik bir saat. Pinleri 5 V ile çalışır.

Yazdığınız kod derlenip flaş belleğe yüklenir. İşlemci onu, mini bilgisayardaki gibi komut komut getirip yürütür. digitalWrite(13, HIGH) bir yazmacın tek bir bitini 1 yapar. O bit pinin **çıkış katını** sürer: bir PMOS ve bir NMOS'tan oluşan bir [CMOS evirici](https://egitim.koraytoksoz.com/elektronik/#cmos-evirici). Kodla yanan LED'in arkasında, bu sitede gördüğümüz transistörler var.

Pin bir güç kaynağı değildir. ATmega328P'de pin başına mutlak sınır 40 mA, önerilen 20 mA civarı. LED'e bu yüzden [seri direnç](https://egitim.koraytoksoz.com/elektronik/#led-direnci) koyarız; motor gibi büyük yükleri bir [transistörle](https://egitim.koraytoksoz.com/elektronik/#bjt-anahtar) süreriz.

#### Daha fazla: PWM, hız ve model

analogWrite gerçek bir analog gerilim üretmez, [PWM](https://egitim.koraytoksoz.com/elektronik/#pwm) üretir: pin çok hızlı açılıp kapanır, göz ortalamayı görür. Uno'da yalnız 3, 5, 6, 9, 10 ve 11 numaralı pinler PWM verebilir; 13. pin veremez. 9. pinde frekans yaklaşık 490 Hz'dir (5 ve 6'da yaklaşık 980 Hz).

16 MHz'te bir saat çevrimi 62,5 ns sürer. ATmega328P komutlarının çoğu tek çevrimde biter; ama digitalWrite işlevi pin numarasını çözdüğü için birkaç mikrosaniye sürer. Deneyde bu yüzden yalnız delay satırları zaman alır.

Kartın üstündeki "L" LED'i de 13. pine bağlıdır (Uno R3'te arada bir tampon opamp var). Deneyde pini 5 V'luk, 25 Ω iç dirençli bir kaynak olarak modelledik: veri kitapçığına göre 20 mA çekilirken pin gerilimi en az 4,2 V kalır. Çıkış katındaki MOSFET'ler bu açık direnci verecek şekilde basitleştirildi.

**Dene:** Yanık ve sönük kalma sürelerini kısaltın: koddaki delay sayıları değişir. "Pinin içine bak" ile hangi transistörün açık olduğunu izleyin. Seri direnci 47 Ω'a indirip pin akımı uyarısına bakın; sonra "Yavaşça parlama"yı seçin.

### Güvenlik ([slayt 60](https://egitim.koraytoksoz.com/elektronik/#guvenlik))

Bu sitedeki deneyler birkaç voltluktur ve zararsızdır. İki istisnayı bilin: priz ve kısa devre edilen pil.

**Şebeke gerilimi öldürür.** Türkiye'de prizde 230 V, 50 Hz alternatif gerilim var. Elden ele, göğüsten geçen birkaç on miliamper kalbin ritmini bozabilir. Aynı vücut direncinde akım gerilimle orantılıdır: 5 V'luk USB'ye kuru elle dokunmak hissedilmez bile.

**Kısa devre edilen pil yangın çıkarabilir.** Uçlar bir telle birleşince akımı yalnız pilin küçük **iç direnci** sınırlar. Lityum iyon hücrede bu onlarca amper, pilin içinde yüzlerce watt ısı demektir; hücre **termal kaçağa** girip alev alabilir. **Sigorta** bunun için var.

- Şebekeyle eğitimsiz çalışmayın; prize bağlı cihazın içini açmayın.
- Deneyleri pil, USB ya da hazır adaptörle yapın.
- Devreyi değiştirirken beslemeyi ayırın.
- Li-ion pili metal eşyayla taşımayın; ısınan ya da şişen pili hemen ayırın.

#### Daha fazla: vücut direnci, eşikler ve modeller

IEC 60479-1'e göre elden ele vücut empedansı gerilime ve temasa bağlıdır. Düşük gerilimde kuru deri ve küçük temasla yüz kiloohm düzeyine çıkabilir; 230 V'ta deri kısa sürede delinir ve geniş temasta 1–2 kΩ civarına iner.

50 Hz AC için kabaca: 0,5 mA civarı algılama eşiği, 10 mA civarı "bırakabilme" sınırı; 30 mA'in üstünde kalp ritmi bozulabilir (ventriküler fibrilasyon). Ev tesisatlarında 30 mA'lik kaçak akım rölesi bu yüzden kullanılır. DC'de eşikler daha yüksektir; deneyde karşılaştırma için AC eşiklerini kullandık, şebekeyi etkin (RMS) değeriyle çözdük.

Pil modelleri yaklaşıktır: 18650 Li-ion 3,7 V ve 0,05 Ω (yüksek akımlı hücrelerde daha da düşük), AA alkalin 1,5 V ve ≈ 0,15 Ω, 9 V alkalin ≈ 1,5 Ω. Gerçek kısa devrede gerilim ve iç direnç zamanla değişir. Sıcaklık tahmini kabadır: ısı kapasitesi ≈ 1 J/(g·K), çevreye ısı kaybı yaklaşık 2 dakikalık zaman sabitiyle. Birçok Li-ion hücrede ya da pil paketinde koruma devresi bulunur, ama buna güvenmeyin.

**Dene:** "Kısa devre yap"a basın: sigorta atar. "Sigorta yok"u seçip akımı ve termometreyi izleyin; AA ve 9 V pille karşılaştırın. Sonra "Vücut direnci"nde kaynağı şebekeye çevirin.
