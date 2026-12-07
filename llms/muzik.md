# Titreşimden Şarkıya: Müzik teorisi

> Havadaki bir kıpırtı nasıl ezgiye, akora ve ritme dönüşür? Sesin fiziğinden makamlara, beşliler çemberinden aksak usullere; her slaytta dinleyip çalarak.

Etkileşimli sunum: https://egitim.koraytoksoz.com/muzik/ (38 slayt, Türkçe, sesli anlatımlı). Kaynak kodu: https://github.com/ktoksoz/titresimden-sarkiya. Hazırlayan: Koray Toksöz. İçerik CC BY 4.0, kod MIT lisanslıdır.

Bu dosya sunumdaki slayt metinlerinin düz hâlidir. Her slaytta tarayıcıda çalışan bir deney (devre, grafik, ses, oyun) vardır; deneyler buraya yalnızca slayttaki tarifleriyle girer.

## 1. Ses nedir?

### Ses bir titreşimdir ([slayt 2](https://egitim.koraytoksoz.com/muzik/#titresim))

Hoparlörün zarı ileri gittiğinde önündeki havayı sıkıştırır, geri çekildiğinde seyreltir. Bu sıkışma ve seyrelme halkaları saniyede yaklaşık 343 metre hızla kulağımıza ulaşır.

Hava molekülleri sesle birlikte yolculuk etmez; her biri yerinde ileri geri sallanıp itmeyi komşusuna aktarır. Stadyumdaki "dalga" gibi: insanlar yerinde kalır, dalga tribünü dolaşır.

Kulak zarı bu basınç değişimleriyle birlikte titreşir. İç kulaktaki **salyangoz** titreşimi sinir sinyaline çevirir. Duyduğumuz her şey, havadaki basıncın zamanla nasıl değiştiğinin beyindeki yorumudur.

**Dene:** Frekansı değiştirin: zar hızlandıkça sıkışma halkaları sıklaşır. Alttaki eğri aynı anda basıncı gösterir.

### Frekans ve genlik ([slayt 3](https://egitim.koraytoksoz.com/muzik/#frekans))

Bir sesin iki temel özelliği var: ne kadar sık titreştiği ve ne kadar güçlü titreştiği.

**Frekans**, saniyedeki titreşim sayısıdır ve hertz (Hz) ile ölçülür. Kulak onu *perde* olarak duyar: frekans arttıkça ses incelir. Orkestralar akordu çoğunlukla 440 Hz'lik La notasına göre yapar.

**Genlik**, basınç değişiminin büyüklüğüdür; kulak onu ses şiddeti olarak duyar. Ölçek logaritmiktir: her +6 desibel genliği yaklaşık iki katına çıkarır.

Algımız da logaritmiktir. 110'dan 220 Hz'e çıkmak ile 440'tan 880 Hz'e çıkmak aynı "mesafe" gibi duyulur: ikisi de bir oktavdır.

**Dene:** Osilatörü açın, frekansı ve genliği kaydırın. Osiloskopta dalganın sıklaştığını, ekranda en yakın nota adını görün.

### Kulağınızın sınırı nerede? ([slayt 4](https://egitim.koraytoksoz.com/muzik/#duyma-siniri))

İnsan kulağının duyma aralığı ders kitaplarında 20 Hz ile 20.000 Hz arası olarak geçer. Ama bu, genç ve sağlıklı bir kulak için üst sınırdır.

Yaşla birlikte en önce yüksek frekanslar kaybolur (**presbiakuzi**). Çoğu yetişkin 15–17 kHz'in üstünü duymaz; bu tamamen normaldir ve müzik dinlemeyi neredeyse hiç etkilemez. Piyanonun en tiz notası bile yaklaşık 4.186 Hz'dir.

Kulak her frekansa eşit duyarlı değildir: en hassas olduğumuz bölge, konuşmanın ve bebek ağlamasının bulunduğu 2–5 kHz arasıdır.

**Dene:** Ses düzeyini önce düşük tutun. Taramayı başlatın ve sesi duymadığınız an düğmeye basın.

### Tını: aynı nota, farklı ses ([slayt 5](https://egitim.koraytoksoz.com/muzik/#tini))

Keman ve flüt aynı La'yı, aynı yükseklikte çalsa da hangisinin çaldığını hemen anlarız. Fark nereden geliyor?

Gerçek çalgılar tek bir frekans üretmez. Temel frekansın yanında onun 2, 3, 4… katı olan **harmonikler** de titreşir. Hangi harmoniğin ne kadar güçlü olduğu, sesin parmak izidir: buna **tını** denir.

Flütün sesi temel frekansa yakındır, yumuşaktır. Klarnette tek sayılı harmonikler baskındır, bu yüzden "boğuk" gelir. Kemanın yayı teli testere dişine benzer bir hareketle çeker, bu da zengin, parlak bir harmonik dizisi verir.

Tınıyı yalnız harmonikler belirlemez: sesin nasıl başlayıp söndüğü (zarf) da önemlidir. Piyanonun ilk vuruşunu kesip dinleyen biri onu tanımakta zorlanır.

**Dene:** Çalgılar arasında geçiş yapın: aynı La'nın dalga biçimi ve harmonik çubukları nasıl değişiyor?

### Sesini kendin kur ([slayt 6](https://egitim.koraytoksoz.com/muzik/#additive))

Matematikçi **Fourier**'nin 1822'de yayımladığı fikir: her periyodik dalga, sinüs dalgalarının toplamıdır.

Tersi de doğru: yeterince sinüsü doğru oranlarla toplarsak istediğimiz dalgayı kurabiliriz. Buna toplamsal (**additive**) sentez denir.

- **Testere dişi:** bütün harmonikler, n. harmoniğin genliği 1/n.
- **Kare dalga:** yalnız tek harmonikler (1, 3, 5…), genlik 1/n.
- **Üçgen dalga:** yine tek harmonikler, ama çok daha hızlı sönen 1/n² genlikle; bu yüzden yumuşak duyulur.

Kulağımız da benzer bir analiz yapar: salyangozun farklı bölgeleri farklı frekanslarda titreşir. Bir anlamda her an bir **spektrum** dinliyoruz.

**Dene:** Harmonik çubuklarını yukarı aşağı sürükleyin ya da bir hazır dalga seçin. Dalga biçimi ve ses anında değişir.

### Harmonik dizisi ([slayt 7](https://egitim.koraytoksoz.com/muzik/#harmonik-dizisi))

Bir tel bütün olarak titreşirken aynı anda yarıları, üçte birleri, dörtte birleri de titreşir. Her bölünme bir harmonik verir.

Harmoniklerin perdeleri bize tanıdık gelir. Temel ses Do ise 2. harmonik bir oktav üstteki Do, 3. harmonik Sol, 4. yine Do, 5. Mi, 6. Sol olur. İlk altı harmonik, bir Do majör akorunu oluşturur.

Yani müziğin en temel aralıkları (**oktav 2:1**, **beşli 3:2**, **dörtlü 4:3**, **büyük üçlü 5:4**) her doğal seste zaten saklı. Bu, tınıdan oranlara uzanan köprü.

**Dene:** Bir harmoniğe tıklayın: tel o kalıpta titreşir, oranı ve en yakın nota adı görünür. "Sırayla çal" dizinin tamamını dinletir.

## 2. Oranlar ve akort

### Pisagor'un monokordu ([slayt 8](https://egitim.koraytoksoz.com/muzik/#monokord))

Rivayete göre Pisagor bir demircinin önünden geçerken çekiçlerin bazılarının birlikte hoş, bazılarının kötü ses çıkardığını fark etti.

Hikâye büyük ihtimalle efsane, ama arkasındaki deney gerçek: **monokord**, bir kutunun üzerine gerilmiş tek bir tel ve kaydırılabilen bir köprüden oluşur. Teli kısalttıkça perde yükselir; frekans tel boyuyla ters orantılıdır.

- Teli **yarıdan** bölünce (1/2) **oktav** çıkar: frekans 2:1.
- **Üçte iki** uzunluk **tam beşli** verir: 3:2.
- **Dörtte üç** uzunluk **tam dörtlü** verir: 4:3.

Pisagorcular için bu çok çarpıcıydı: kulağa güzel gelen şey, küçük tam sayıların oranıydı. Evrenin de sayılarla düzenlendiğine inandılar.

**Dene:** Köprüyü sürükleyin. Basit bir orana yaklaşınca kesir belirir ve iki tel parçası birlikte temiz duyulur.

### Konsonans ve dissonans ([slayt 9](https://egitim.koraytoksoz.com/muzik/#konsonans))

Neden bazı aralıklar yumuşak, bazıları pürüzlü duyulur?

Frekansları çok yakın iki ses birlikte çalınınca ses şiddeti, aradaki fark kadar hızla dalgalanır: 440 ve 443 Hz saniyede 3 kez "vuruş" yapar. Buna **vuru** denir. Akortçular bu vuruyu sıfırlayarak çalışır.

Fark büyüdükçe vuru hızlanır ve bir noktadan sonra ayrı ayrı duyulmaz, bir **pürüz** olarak algılanır. 1965'te **Plomp** ve Levelt bu pürüzü ölçtü. Sonra William **Sethares** eğriyi harmonikli seslere genelleştirdi: iki sesin harmonikleri birbirine yakın düşüp çarpıştıkça pürüz artar.

Oktav, beşli ve dörtlü gibi basit oranlarda harmonikler çakışır, çarpışma azalır. Eğrideki **vadiler** tam olarak bu oranlara denk gelir.

**Dene:** İkinci sesi eğri üzerinde sürükleyin. Vuruyu dalgada izleyin, vadilere düşünce sesin nasıl durulduğunu dinleyin.

### İki titreşimin dansı ([slayt 10](https://egitim.koraytoksoz.com/muzik/#lissajous))

İki notayı birlikte çalıp birinciyi yatay, ikinciyi dikey eksene koyalım. Ortadaki nokta ikisinin birleşimini çizer ve şekil, iki titreşimin ne kadar iyi anlaştığını gösterir.

Frekanslar basit bir oranda ise eğri kısa sürede kendi üzerine kapanır. **Oktavda** (2:1) birinci ses tek tur atınca, **beşlide** (3:2) iki turda kapanır. Oran karmaşıklaştıkça yol uzar ve düğümlenir: **küçük ikili** (16:15) için on beş tur, triton (45:32) için otuz iki tur gerekir.

Eşit tamperamanlı beşli hiçbir basit orana tam denk gelmediği için **hiç kapanmaz**: 3:2'den yaklaşık 2 cent pes olduğundan şekil her turda biraz kayar. Bu yavaş kayma, iki sesin harmonikleri arasındaki vurunun görsel karşılığıdır.

**Dene:** Bir aralık seçin ve eğrinin kaç turda kapandığını izleyin. Sonra "Eşit beşli"yi ya da kaydırıcıyla bir ara değeri deneyin, "Dinle" ile iki sesi birlikte duyun.

#### Adı nereden geliyor?

Bu şekillere, 1857'de diyapazonlara tutturduğu aynalarla onları perdeye yansıtan Fransız fizikçinin adıyla **Lissajous** eğrileri denir. Bugün bir **osiloskop**un XY modunda aynı şekilleri görebilirsiniz.

### Oktav ve on iki perde ([slayt 11](https://egitim.koraytoksoz.com/muzik/#perde-cemberi))

Bir Do ile bir oktav üstündeki Do farklı frekanstadır, ama kulağımız onlara "aynı nota" der.

Bu yüzden perdeyi iki boyutlu düşünebiliriz. Yükseklik sürekli artar; ama her oktavda aynı noktaya döneriz. Bu dönen kimliğe **kroma** ya da perde sınıfı denir.

Batı müziği oktavı **12 yarım sese** böler: Do, Do♯, Re, Re♯, Mi, Fa, Fa♯, Sol, Sol♯, La, La♯, Si. On üçüncü adımda yeniden Do'ya, ama bir kat yukarıya varırız. Perdeleri bir sarmal üzerine dizersek her tur bir oktav olur; yukarıdan bakınca sarmal bir çembere dönüşür.

**Dene:** Sarmalı döndürün ya da yukarıdan bakın. Bir notaya tıklayınca bütün oktavlardaki eşleri birlikte yanar.

### Kapanmayan çember: Pisagor koması ([slayt 12](https://egitim.koraytoksoz.com/muzik/#pisagor-komasi))

Do'dan başlayıp saf beşlilerle (3:2) yukarı çıkalım: Do, Sol, Re, La, Mi, Si, Fa♯… On ikinci adımda Si♯'ye, yani Do'ya ulaşmalıyız.

Ama ulaşamıyoruz. On iki saf beşli, yedi oktavı biraz aşar: (3/2)¹² ≈ 129,75 iken 2⁷ = 128. Aradaki fark **Pisagor koması**dır: yaklaşık 23,46 cent, yani yarım sesin dörtte birine yakın.

Bu küçük fark, akort tarihinin bütün derdidir. Beşlileri saf tutarsak sarmal kapanmaz; çemberi kapatmak istersek beşlilerin bir kısmını ya da hepsini biraz daraltmamız gerekir.

**Dene:** "Beşli ekle" ile zinciri adım adım kurun. On ikinci adımda Si♯ ile Do'yu art arda ve birlikte dinleyin: aradaki farkı vuru olarak duyacaksınız.

### Tamperaman: komayı paylaştırmak ([slayt 13](https://egitim.koraytoksoz.com/muzik/#tamperaman))

Pisagor koması bir yere sığmak zorunda. Tamperaman, bu fazlalığı aralıklara bilerek paylaştırmaktır (Latince *temperare*: ölçülü kılmak).

- **Pisagor:** on bir beşli saf, bütün koma tek bir beşlide: uluyan **kurt beşli**.
- **Ortalama ton** (16.–17. yüzyıl): beşliler biraz dar, büyük üçlüler saf. Yakın tonlar tatlı, uzak tonlarda kurt var.
- **İyi düzen** (Werckmeister III, 1691): koma birkaç beşliye dağılır; her ton çalınır, her birinin rengi farklıdır.
- **Eşit tamperaman:** koma on iki beşliye eşit bölünür. Her beşli ~2 cent dar, her üçlü ~14 cent geniş; bütün tonlar aynı.

**Dene:** Bir akort sistemi seçin ve "Sırayla çal"a basın. Ortalama tonda Do majör pürüzsüz, La♭ majör ise kurt yüzünden ulur; eşit tamperamanda bütün tonlar aynı renkte.

#### Bugün hangisi kullanılıyor?

Eşit tamperaman, 19. yüzyıldan beri piyanonun, gitar perdelerinin ve bugün neredeyse bütün elektronik çalgıların akordudur. Kulağımız onun hafif vurularına o kadar alıştı ki artık onları duymuyoruz. Erken müzik topluluklarında ise ortalama ton ve iyi düzenler hâlâ kullanılır.

### Üç akort, bir akor ([slayt 14](https://egitim.koraytoksoz.com/muzik/#akort-sistemleri))

Çember kapanmadığına göre bir şeyden vazgeçmek zorundayız. Her akort sistemi farklı bir şeyden vazgeçer.

- **Pisagor akortu:** beşliler saf (3:2). Ama büyük üçlüler geniş kalır (81:64, saf üçlüden ~22 cent tiz) ve sert duyulur.
- **Saf akort:** majör akor 4:5:6 oranında, pürüzsüz. Ama yalnız tek bir tonda; başka tona geçince bazı aralıklar bozulur.
- **Eşit tamperaman:** oktavı 12 eşit parçaya böler; her yarım ses 2^(1/12) oranında. Hiçbir aralık (oktav dışında) tam saf değil, ama her ton aynı derecede "iyi".

18. yüzyılda klavyeli çalgılar her tonda çalınabilsin diye "iyi" akortlar yaygınlaştı. **Bach**'ın *İyi Düzenlenmiş Klavye*'si 24 majör ve minör tonun her birinde bir prelüd ve füg içerir. Bugün piyanolar eşit tamperamanla akort edilir.

**Dene:** Aynı Do majör akorunu üç sistemde çalın. Tabloda cent farklarını, dalgada vurunun hızını karşılaştırın.

### Türk müziği ve koma ([slayt 15](https://egitim.koraytoksoz.com/muzik/#turk-muzigi))

Batı oktavı 12 eşit yarım sese bölerken, Türk müziği kuramı tam sesi dokuz parçaya, oktavı ise yaklaşık 53 eşit parçaya böler.

Bu küçük birime **koma** denir (**Holdrian** koması, ≈22,64 cent). Bugün eğitimde en yaygın kullanılan **Arel**–Ezgi–Uzdilek sisteminde tam ses 9, bakiye 4, küçük mücenneb 5 koma sayılır.

Bir **makam** yalnız bir dizi değildir; ezginin hangi perdelerde durup nasıl ilerleyeceğini (seyrini) de tarif eder. Ama dizisi makamın rengini taşır. **Hicaz** dörtlüsü 5 + 12 + 5 komalık adımlarla ilerler. Batı'daki en yakın karşılığı yarım ses, artık ikili, yarım ses (100 + 300 + 100 cent) olur. Benzer, ama aynı değil.

**Dene:** Hicaz dizisini ve Batı'daki karşılığını art arda dinleyin. Koma ızgarasında perdelerin nereye düştüğünü karşılaştırın.

#### Kuram ile icra

Arel–Ezgi–Uzdilek sistemi bir yazım ve öğretim kuramıdır. Usta icracılar perdeleri çoğu zaman bu değerlerden farklı, makama ve ezginin yönüne göre esneterek basar. Burada duyduğunuz, kuramın sentezlenmiş hâli.

### Makam: dizi ve yol ([slayt 16](https://egitim.koraytoksoz.com/muzik/#makam-seyri))

Bir makamı yalnızca dizisi tanımlamaz. Ezginin hangi perdede dinlendiği, nereye yaslandığı ve nasıl yürüdüğü de makamın kimliğidir.

Her makamın bir **durak**ı vardır: ezginin sonunda vardığı, tonik gibi davranan perde. Bir de **güçlü**sü vardır: ezginin yolda uğradığı, yarım karar verdiği ikinci merkez. Ezginin bu perdeler arasında izlediği yola **seyir** denir.

- **Rast:** durak Rast (Sol), güçlü Nevâ (Re); rast beşlisi ve rast dörtlüsü. Seyri çıkıcıdır: durak civarından başlar, güçlüye yükselir, durakta biter.
- **Uşşak:** durak Dügâh (La), güçlü Nevâ; uşşak dörtlüsü ve bûselik beşlisi. Seyri çıkıcıdır.
- **Hicaz:** durak Dügâh, güçlü Nevâ; hicaz dörtlüsü ve rast beşlisi. Seyri çoğunlukla inici-çıkıcıdır: güçlü civarından başlayıp durağa iner.

**Dene:** Bir makam seçip dizisini dinleyin, sonra "Kısa seyir" ile ezginin güçlüye uğrayıp durağa nasıl döndüğünü izleyin.

#### Uşşak ile Hicaz neden farklı?

Uşşak ile Hicaz aynı perdede durur, aynı güçlüye yaslanır; onları ayıran, ikinci ve üçüncü perdelerin yeridir. Makamlar, Batı'daki majör–minör ayrımından çok daha ince bir renk paletidir.

## 3. Gamlar ve modlar

### Notaların adları: C'den Do'ya ([slayt 17](https://egitim.koraytoksoz.com/muzik/#nota-adlari))

Aynı tuşa İngilizler C, İtalyanlar ve biz Do deriz. Türk müziğinde ise o perdenin Çârgâh gibi kendine ait bir adı vardır.

**Harfler** en eski adlardır: Orta Çağ kuramcıları sesleri en pesten başlayarak A, B, C… diye sıraladı. Akor sembolleri (C, Am, G7) bugün de her yerde harfle yazılır.

**Do, Re, Mi** ise bir öğretmenin buluşu: **Guido d'Arezzo** 11. yüzyılda, her dizesi bir basamak yukarıdan başlayan *Ut queant laxis* ilahisinin ilk hecelerini kullandı. Si sonradan eklendi, Ut da 17. yüzyılda Do oldu.

**Dene:** Bir tuşa basın ve dört sistemdeki adını görün. "İlahiyi dinle" ile hecelerin basamak basamak nasıl yükseldiğini duyun, sonra adlandırma sistemini değiştirin.

#### Almancada neden H?

Almancada Si'ye **H**, Si bemole **B** denir. Orta Çağ'da B'nin iki yazımı vardı, yuvarlak b ve köşeli b; köşeli olan zamanla h harfine benzetildi. Bemol (♭) ve bekar (♮) işaretleri de bu iki b'den gelir.

#### Türk müziğinin perde adları

Türk müziğinde her **perde**nin kendi adı vardır: Rast, Dügâh, Bûselik, Çârgâh, Nevâ… Adların çoğu Farsçadır: *dügâh* "ikinci yer", *çârgâh* "dördüncü yer" demektir. Oktavda on ikiden fazla perde olduğu için aradaki komalı perdelerin de (Segâh, Kürdî, Hicaz…) ayrı adları vardır.

### Nota yazısı: porte ve anahtarlar ([slayt 18](https://egitim.koraytoksoz.com/muzik/#nota-yazisi))

Notalar beş çizgili bir merdivene yazılır: **porte**. Çizgiler ve aralar sırayla birer basamaktır; nota yukarı çıktıkça ses incelir.

Hangi çizginin hangi nota olduğunu portenin başındaki **anahtar** söyler. **Sol anahtarı**nın kıvrımı alttan ikinci çizgiyi sarar ve orayı Sol4 yapar; şekli zaten süslenmiş bir G harfidir. **Fa anahtarı**nın iki noktası yukarıdan ikinci çizgiyi çevreler ve orayı Fa3 yapar; o da bir F harfinden doğmuştur.

Piyano için iki porte bir parantezle birleştirilir: üstteki sol anahtarlı porte genellikle **sağ el**, alttaki fa anahtarlı porte **sol el** içindir. Tam ortada, iki portenin arasındaki kısa **ek çizgi**de **orta Do** durur. Porteye sığmayan notalar için de böyle ek çizgiler eklenir.

**Dene:** Porteye tıklayarak nota koyun ya da piyanoda bir tuşa basın; adı ve yeri yazılır. Sonra "Nota oku" ile alıştırma yapın: porteye çıkan notayı piyanoda bulun.

#### Diyez, bemol, natürel

Notanın önüne konan **diyez** (♯) onu yarım ses yükseltir, **bemol** (♭) yarım ses alçaltır, **natürel** (♮) işareti kaldırır.

### Aralıklar ([slayt 19](https://egitim.koraytoksoz.com/muzik/#araliklar))

Müziğin kelime dağarcığı, iki nota arasındaki mesafelerdir.

Piyanoda yan yana iki tuş arasındaki mesafe bir **yarım ses**tir; aralarında bir tuş olanlar **tam ses**. Aralıkların adı, kaç yarım ses içerdiğine göre konur: küçük üçlü 3, büyük üçlü 4, tam beşli 7, oktav 12 yarım ses.

Her aralığın kendine has bir rengi vardır. Büyük üçlü aydınlık, küçük üçlü buruk, **triton** (6 yarım ses) huzursuz duyulur. Orta Çağ'da tritona "müzikteki şeytan" denildiği anlatılır.

**Dene:** Önce bir tuşa, sonra ikincisine basın: aralığın adı, yarım ses sayısı ve saf oranı görünür.

### Majör gam ([slayt 20](https://egitim.koraytoksoz.com/muzik/#major-gam))

Do'dan başlayıp yalnız beyaz tuşlara basarak bir oktav yükselin. Duyduğunuz, Batı müziğinin en tanıdık dizisi: majör gam.

Gamı tanımlayan notaların kendisi değil, aralarındaki **adımların deseni**dir: **T T Y T T T Y** (tam, tam, yarım, tam, tam, tam, yarım). Bu deseni hangi notadan başlatırsanız başlatın, aynı "majör" karakterini duyarsınız.

İlk nota **tonik**tir: gamın evi. Yedinci nota toniğin yarım ses altındadır ve ona doğru çekilir; bu yüzden **yeden** denir.

**Dene:** Bir başlangıç notası seçip "Gamı çal"a basın. Bilgisayar klavyesindeki A, S, D, F… tuşlarıyla kendiniz de çalabilirsiniz.

### Minör gamlar ([slayt 21](https://egitim.koraytoksoz.com/muzik/#minor))

Majör gamın üçüncü notasını yarım ses indirin: ışık bir anda değişir.

- **Doğal minör** (T Y T T Y T T): La'dan La'ya beyaz tuşlar. Üçüncü, altıncı ve yedinci dereceler majöre göre küçüktür.
- **Armonik minör**: yedinci derece yarım ses yükseltilir. Böylece toniğe çekilen bir **yeden** kazanılır, ama altıncı ile yedinci arasında doğuya özgü renkte bir artık ikili açılır.
- **Melodik minör**: o artık ikiliyi yumuşatmak için altıncı derece de yükseltilir. Klasik müzikte inerken çoğunlukla doğal minöre dönülür.

**Dene:** Üç minör arasında geçiş yapın. Değişen dereceler klavyede renkle işaretlenir; farkı en çok gamın sonunda duyarsınız.

### Modlar: aynı notalar, farklı ev ([slayt 22](https://egitim.koraytoksoz.com/muzik/#modlar))

Beyaz tuşların hepsini kullanıp yalnızca başlangıç notasını değiştirin. Notalar aynı kalır, ama müzik bambaşka bir yere taşınır.

Çünkü adımların deseni kayar. Re'den başlayınca **Dor**, Mi'den **Frig**, Fa'dan **Lidya**, Sol'dan **Miksolidya**, La'dan **Eol** (doğal minör), Si'den **Lokriya** modu çıkar. Adlarını Antik Yunan bölgelerinden alırlar, ama bugünkü anlamları Orta Çağ kilise müziğinden gelir.

Her modun kendine özgü bir notası, onu majör ya da minörden ayıran bir rengi vardır: Dor'un büyük altılısı, Frig'in küçük ikilisi, Lidya'nın artık dörtlüsü.

**Dene:** Diski çevirin: aynı yedi nota farklı bir tonikten çalınır. Karakteristik nota renkle işaretlenir.

### Pentatonik: her yerde aynı beş nota ([slayt 23](https://egitim.koraytoksoz.com/muzik/#pentatonik))

Piyanodaki siyah tuşlara rastgele basın. Ne çalarsanız çalın, kulağa hoş gelir.

Siyah tuşlar bir **pentatonik** gam oluşturur: oktavda beş nota, aralarında hiç yarım ses yok. Yarım ses olmayınca pürüzlü küçük ikililer ve gergin triton da olmaz; her nota her notayla iyi geçinir.

Aynı beş siyah tuş, Mi♭'den başlayınca **Mi♭ minör pentatonik** olur: blues gitaristlerinin en sevdiği dizi. 12 ölçülük bir blues'un üstünde bu notalardan hangisini çalarsanız çalın, kulağa "doğru" gelir.

**Dene:** Siyah tuşlarla serbestçe çalın ya da "Doğaçla"ya basın: makine 12 ölçülük bir blues eşliğinde (Mi♭7, La♭7, Si♭7) yalnız siyah tuşlarla doğaçlama yapar. "Serbest" eşliksiz çalar.

#### Neden her kültürde var?

Bu beş nota, beşliler zincirinin ilk beş halkasıdır (ör. Do, Sol, Re, La, Mi). Basit ve güçlü oranlardan kurulduğu için Çin, Japonya, Batı Afrika, İskoç ve Anadolu halk müziklerinde, blues'ta ve çocuk şarkılarında birbirinden bağımsız olarak karşımıza çıkar.

## 4. Akorlar ve armoni

### Üç sesliler ([slayt 24](https://egitim.koraytoksoz.com/muzik/#uc-sesliler))

Bir notanın üzerine bir üçlü, onun da üzerine bir üçlü daha koyun: bir akor kurdunuz.

Kök, üçlü ve beşliden oluşan bu yapıya **üç sesli** denir. İki üçlünün büyüklüğüne göre dört tür vardır:

- **Majör**: büyük üçlü + küçük üçlü (4 + 3 yarım ses). Parlak, kararlı. Oranı 4:5:6, harmonik dizisinin içinden çıkar.
- **Minör**: küçük üçlü + büyük üçlü (3 + 4). Buruk, içe dönük.
- **Eksik**: iki küçük üçlü (3 + 3). Sıkışık, gergin; içinde bir triton var.
- **Artık**: iki büyük üçlü (4 + 4). Belirsiz, havada asılı.

**Dene:** Bir kök nota seçip akor türünü değiştirin. Klavyede kök ve aralıklar etiketlenir.

### Çevrimler ([slayt 25](https://egitim.koraytoksoz.com/muzik/#cevrimler))

Akorun notaları aynı kalsa da hangisinin en altta durduğu sesi değiştirir.

Kök en alttaysa akor **kök konumu**ndadır: en sağlam, en kararlı hâli. Kökü bir oktav yukarı taşıyıp üçlüyü en alta bırakırsak **birinci çevrim**, beşliyi en alta bırakırsak **ikinci çevrim** elde ederiz. Notalar hâlâ Do, Mi, Sol'dür; yalnız sıraları değişmiştir.

Klasik kuramda çevrimler, basın üstündeki aralıklarla adlandırılır: kök konumu 5/3, birinci çevrim 6/3, ikinci çevrim 6/4. Pop'ta ise eğik çizgiyle yazılır: **Do/Mi**, "Do akoru, basta Mi" demektir.

Çevrimlerin asıl işi akorları birbirine bağlamaktır. I–IV–V–I'yi hep kök konumunda çalarsanız bütün sesler sıçrar; çevrimlerle çalarsanız her ses yalnızca bir iki adım yürür ve geçişler yumuşar.

**Dene:** Bir kök nota seçin, sonra kök konumu, 1. çevrim ve 2. çevrim arasında geçin. "Çevrimle bağla" ile I–IV–V–I'nin çevrimlerle nasıl yumuşadığını dinleyin.

### Dört sesliler: yedili akorlar ([slayt 26](https://egitim.koraytoksoz.com/muzik/#yedililer))

Üç seslinin üstüne bir üçlü daha koyun: akor dört sesli olur ve bir renk kazanır.

En üstteki yeni nota kökten yedi basamak yukarıdadır, bu yüzden bu akorlara **yedili akor** denir. Alttaki üç seslinin ve eklenen yedilinin türüne göre beş temel renk çıkar:

- **maj7** (majör + büyük yedili): yumuşak, havada asılı; caz ve bossa nova rengi.
- **7, dominant yedili** (majör + küçük yedili): içindeki triton yüzünden çözülmek ister; blues'un da temel akoru.
- **m7** (minör + küçük yedili): yumuşak, sıcak bir minör.
- **ø7, yarım eksik** (eksik + küçük yedili): minör tonun ii akoru, karanlık ve yolda.
- **°7, eksik yedili** (eksik + eksik yedili): tamamen simetrik, gerilim dolu.

**Dene:** Yedili türleri arasında geçiş yapın ve "Çevir" ile çevirin. Notalar klavyede ve portede birlikte görünür.

#### Dört sesliler de çevrilir

Dört sesli akorlar da çevrilebilir: dört notadan biri bas olabileceği için üç çevrimleri vardır.

### Gerilim ve çözülme ([slayt 27](https://egitim.koraytoksoz.com/muzik/#dereceler))

Majör gamın her notası üzerine bir akor kurabiliriz. Bu yedi akor, bir tonun ailesidir.

Roma rakamlarıyla yazılırlar: I, ii, iii, IV, V, vi, vii°. Büyük harf majör, küçük harf minör akor demektir. Ailenin üç direği vardır:

- **I, tonik**: ev. Dinlenme, varış.
- **IV, subdominant**: evden uzaklaşma, yola çıkış.
- **V, dominant**: gerilim. Eve dönme isteği.

Dominant yedili (V7) bu isteği en güçlü hâline getirir. İçindeki **yeden** ses toniğe yarım ses çıkar, yedili de yarım ses iner; arada sıkışan triton çözülür. Bu V–I hareketine tam **kadans** denir ve Batı armonisinin noktalama işaretidir.

**Dene:** I, IV ve V'ye sırayla basın. Sonra "Gerilim → çözülme"yi dinleyin: notaların nereye yürüdüğü oklarla gösterilir.

### Beşliler çemberi ([slayt 28](https://egitim.koraytoksoz.com/muzik/#besliler-cemberi))

On iki tonu tam beşli adımlarla dizin: Do, Sol, Re, La, Mi, Si… On iki adımda yeniden Do'ya dönersiniz. Eşit tamperaman sayesinde çember bu kez kapanır.

Çember, tonlar arasındaki akrabalığı gösterir. Yan yana iki ton yalnızca bir notada ayrılır: saat yönünde her adımda **donanıma** bir diyez eklenir, ters yönde bir bemol. Do majörün hiç diyezi yoktur; Sol majörün bir (Fa♯), Re majörün iki diyezi vardır.

Her majör tonun, aynı notaları paylaşan bir "akraba" minörü vardır: Do majör ile La minör gibi. Besteciler ton değiştirirken (modülasyon) çoğunlukla çemberdeki komşulara geçer; uzak tonlara sıçramak daha çarpıcı duyulur.

**Dene:** Çemberde bir tona tıklayın: çember döner, donanımı ve tonun I–IV–V akorları görünür. İç halkadaki bir minöre tıklarsanız minör tonun i–iv–V akorları çalar.

### Akor yürüyüşleri ([slayt 29](https://egitim.koraytoksoz.com/muzik/#yuruyusler))

Şarkıların çoğu, birkaç akorun belli bir sırayla tekrar etmesiyle yürür.

- **I–V–vi–IV**: son kırk yılın pop müziğinde sayısız şarkının altında yatan dört akor. Do – Sol – Lam – Fa.
- **ii–V–I**: cazın temel cümlesi. Subdominanttan dominanta, oradan toniğe.
- **12 ölçülük blues**: I, IV ve V'nin 12 ölçüye yayıldığı kalıp. Rock and roll'un da iskeleti.

Aynı yürüyüşü bilen iki müzisyen hiç tanışmadan birlikte çalabilir. Bir yürüyüş, şarkının haritasıdır.

**Dene:** Bir yürüyüş seçip "Çal"a basın. Çalan akor çemberde ve klavyede yanar; fonksiyonuna göre rengi değişir.

### Modülasyon: ton değiştirmek ([slayt 30](https://egitim.koraytoksoz.com/muzik/#modulasyon))

Bir şarkı ortasında başka bir tona geçebilir. Bu geçişe modülasyon denir ve dinleyiciye yeni bir oda açılmış gibi gelir.

En yumuşak geçiş, beşliler çemberindeki komşu tona yapılır: Do majörden Sol majöre geçmek için yalnız bir notayı, Fa'yı Fa♯ yapmak yeter. İki tonun ortak akorları köprü olur: Lam, Do majörde vi, Sol majörde ii akorudur. Buna **ortak akorla modülasyon** denir.

Uzak tonlara geçiş daha çarpıcıdır. Pop şarkılarının son nakaratında sık duyulan "bir basamak yukarı" sıçrama, hiç hazırlık yapmadan tonu yarım ya da tam ses yükseltir ve enerjiyi artırır.

**Dene:** Önce Do majörde kısa bir cümle dinleyin, sonra bir hedef seçin: komşu ton, akraba minör, paralel minör ya da bir basamak yukarı. Çemberde yolculuğu, klavyede değişen notaları izleyin.

#### Paralel minör

Aynı tonikte kalıp majörden minöre geçmek (Do majörden Do minöre) ise ışığı bir anda kısar: tonik aynı kalır, üçlü, altılı ve yedili yarım ses iner.

## 5. Ritim ve zaman

### Nabız, tempo, ölçü ([slayt 31](https://egitim.koraytoksoz.com/muzik/#tempo))

Müziğin altında, ayağımızın kendiliğinden yakaladığı düzenli bir nabız atar.

Nabzın hızına **tempo** denir ve dakikadaki vuruş sayısıyla (BPM) ölçülür. 60 BPM saniyede bir vuruştur; çoğu pop şarkısı 90–130 BPM arasındadır, dinlenmekteki kalp atışına yakın tempolar sakin duyulur.

Vuruşlar gruplara ayrılır: bu gruplara **ölçü** denir. Grubun ilk vuruşu **kuvvetli**dir. 4/4 marş ve pop, 3/4 vals, 6/8 ise ikiye bölünen üçlü gruplardan oluşan sallantılı bir ölçüdür.

**Dene:** Metronomu başlatın, tempoyu ve ölçüyü değiştirin. Kuvvetli zamanlar altın renkte, daha tiz bir tıkla duyulur.

### Nota süreleri ([slayt 32](https://egitim.koraytoksoz.com/muzik/#nota-sureleri))

Portede notanın yüksekliğini çizgideki yeri, ne kadar süreceğini ise biçimi söyler.

Süreler ikiye bölünerek ilerler: bir **birlik** nota iki **ikilik**, dört **dörtlük**, sekiz **sekizlik**, on altı **onaltılık** eder. İçi boş nota başı uzun, içi dolu baş kısa sürelerdir; sapına bayrak eklendikçe süre yarıya iner.

Notanın sağına konan **nokta**, süresinin yarısını ekler: noktalı dörtlük, bir dörtlük artı bir sekizlik sürer. Her sürenin bir de **sus** işareti vardır: sessizlik de yazılır ve sayılır.

Ölçü işaretinin üstündeki sayı ölçüde kaç vuruş olduğunu, alttaki sayı hangi sürenin bir vuruş sayıldığını söyler. 4/4'lük bir ölçüye dört dörtlük, iki ikilik ya da bir birlik sığar.

**Dene:** Süre düğmelerine basarak 4/4'lük ölçüyü doldurun; ölçü dolunca metronomla birlikte çalınır. Nokta ve sus da ekleyebilirsiniz.

### Adım sıralayıcı ([slayt 33](https://egitim.koraytoksoz.com/muzik/#sirali))

Bir ölçüyü 16 eşit adıma bölün ve her adımda hangi davulun çalacağını işaretleyin. Elektronik müziğin ve hip hop'un temel aleti budur.

Pop ve rock'ın iskeleti çok basit: **bas davul** 1. ve 3. vuruşta, **trampet** 2. ve 4. vuruşta (arka vuruş), **hi-hat** ise her sekizlikte. Yer değiştiren tek bir nokta bile türü değiştirebilir.

**Bossa nova**'da bas bir "dum… dum-dum" sallantısıyla ilerler, tahta vuruşu ise ölçüye eşit dağılmayan bir kalıp çizer. Bu düzensizlik, bir sonraki slaytın konusu olan senkopun ilk tadıdır.

**Dene:** Hazır desenlerden birini seçip başlatın, sonra hücrelere tıklayarak kendi ritminizi kurun.

### Aksak usuller ([slayt 34](https://egitim.koraytoksoz.com/muzik/#aksak))

Batı'da ölçüler çoğunlukla ikili ve üçlü eşit gruplara bölünür. Anadolu ve Balkanlar'da ise "topal" yürüyen ritimler yaygındır.

Türk müziğinde ritim kalıplarına **usul** denir. Eşit olmayan, ikili ve üçlü grupların karışımından oluşan usullere **aksak** denir:

- **9/8** (2+2+2+3): Roman havası ve Karşılama'nın canlı sallantısı. Son grup bir zaman uzun.
- **7/8** (2+2+3 ya da 3+2+2): Devr-i Turan (2+2+3); Balkan dansları.
- **5/8** (2+3): Türk aksağı; Zeybek ve pek çok türküde.

Dinleyici bunları sayarak değil, bedeniyle "aksayan" bir yürüyüş olarak duyar.

**Dene:** Bir usul seçip başlatın. Çember üzerinde gruplar ve düm–tek vuruşları renkleriyle görünür.

### Senkop ([slayt 35](https://egitim.koraytoksoz.com/muzik/#senkop))

Beklenen yerde gelmeyen bir vurgu, dinleyiciyi öne doğru çeker.

**Senkop**, vurgunun kuvvetli zamandan zayıf zamana ya da vuruşun arasına kaydırılmasıdır. Nabız aynı kalır, ama melodi onunla "saklambaç" oynar. Caz, funk, reggae, Latin müziği ve bugünün pop'u senkopsuz düşünülemez.

Gerilim ve çözülme yalnız armonide değil, zamanda da vardır. Senkop ritmin dominantı gibidir: beklenti yaratır, sonra kuvvetli zamana dönünce rahatlatır.

**Dene:** Aynı ezgiyi önce düz, sonra senkoplu dinleyin. Vurguların nabza göre nereye kaydığını ızgarada izleyin.

### Poliritim: 3'e karşı 2 ([slayt 36](https://egitim.koraytoksoz.com/muzik/#poliritim))

Aynı süreyi bir el ikiye, diğer el üçe bölerse ne olur?

İki farklı bölünme aynı anda çalınınca **poliritim** oluşur. En yaygını 3'e karşı 2'dir: iki ritim yalnızca döngünün başında buluşur, aralarında birbirinin arasına düşen bir desen çizerler.

Batı Afrika davul müziği katmanlı poliritimler üzerine kuruludur ve bu miras caza, Afro-Küba müziğine ve oradan bugünün pop'una taşındı. Klasik müzikte de Chopin ve Brahms'ta sık görülür.

**Dene:** 3:2 ve 4:3 arasında geçiş yapın, sonra iki katmanı tek tek açıp kapatın. İç içe çemberlerde iki nabzın ne zaman buluştuğunu görün.

## 6. Hepsi bir arada

### Mini beste ([slayt 37](https://egitim.koraytoksoz.com/muzik/#beste))

Şimdi hepsini birleştirin: bir akor yürüyüşü, bir davul deseni ve üstünde sizin ezginiz.

Melodi ızgarası varsayılan olarak **gamın içine** kilitlidir: yalnız Do majör notalarını çalabilirsiniz ve ne yazarsanız yazın uyumlu duyulur. Çalan akorun notalarına denk gelen hücreler en kararlı olanlardır.

Kilidi açınca gamın dışındaki notalar da ızgaraya gelir ve **gerilim renginde** görünür. Onları bilinçli kullanın: bir gam dışı nota, hemen yanındaki gam notasına çözülünce renk katar; tutarsanız kulak tırmalar.

**Dene:** Izgaraya birkaç nota yerleştirip çalın. Sonra "Gamın dışına çık"ı açın ve aynı ezgiye bir gam dışı nota ekleyin.

### Kural mı, kulak mı? ([slayt 38](https://egitim.koraytoksoz.com/muzik/#kapanis))

Bütün bu kurallar, yüzyıllar boyunca kulağın sevdiği şeylerin sonradan yazılmış notlarıdır.

Fizik bize basit oranların neden pürüzsüz duyulduğunu anlattı. Akort tarihi, mükemmelliğin bir yerde vazgeçmek demek olduğunu gösterdi. Gamlar, akorlar ve usuller her kültürde aynı malzemeden farklı evler kurdu.

Kurallar bir harita, ama müzik yol üstündeki sürprizlerden doğar: bir gam dışı nota, bir senkop, beklenmeyen bir akor. Büyük besteciler kuralları ezberleyip sonra onları bilerek bozdu.

Bugün yapay zekâ modelleri de müziği bu kalıplardan öğreniyor. Kuralları kimse yazmıyor: milyonlarca örnekte hangi notanın hangisini izlediğini kendileri buluyor. Nasıl öğrendiklerini merak ediyorsanız: [Nörondan dil modeline](https://egitim.koraytoksoz.com/yz/).

Aynı dizinin öteki sunumları: [Dalgadan Sayıya](https://egitim.koraytoksoz.com/sdr/) (yazılım tanımlı radyo), [Kablodan Boşluğa](https://egitim.koraytoksoz.com/anten/) (antenler), [Elektrondan Bilgisayara](https://egitim.koraytoksoz.com/elektronik/) (elektronik), [Bilgelik Sevgisi](https://egitim.koraytoksoz.com/felsefe/) (felsefe).

**Dene:** Teller geri döndü: bu kez hangi gamla çalacaklarını siz seçin.

[← Bütün eğitimler](https://egitim.koraytoksoz.com/) [Kaynak kodu GitHub'da](https://github.com/ktoksoz/titresimden-sarkiya) [İçerik CC BY 4.0 · Kod MIT](https://creativecommons.org/licenses/by/4.0/deed.tr)

© 2026 Koray Toksöz · Anlatım sesi: ElevenLabs “İrem” · Yazı tipleri: Bodoni Moda, Hanken Grotesk (SIL OFL 1.1)
