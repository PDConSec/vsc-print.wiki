1. [Genel kullanım] (#1)
2. [Kurulumunuzu özelleştirme] (#2)
3. [İndirim] (#3)
4. [İşlenen diğer formatları yazdırma] (#4)
5. [Sorun Giderme] (#5)


<a name="1"></a>

# Genel kullanım

Yazdırmanın birkaç yolu vardır.

* Etkin belgeyi simge veya bağlam menüsü ile yazdırabilirsiniz.
* Etkin belgeden bir seçimi simge veya bağlam menüsü ile yazdırabilirsiniz.
* Bir veya daha fazla dosyayı doğrudan dosya gezgini panelinden, bir klasör, dosya veya çoklu dosya seçimindeki bağlam menüsünden yazdırabilirsiniz.
* Dosyalar, dosya yollarıyla adlandırılabilir. Başlık belgede görünmez, ancak bazı tarayıcılar tarafından başlıklarda kullanılabilir.
  - Aşağıdaki formatlar arasından seçim yapabilirsiniz. 
      - Yol yok
      - Kısaltılmış ('D:\...\containing-folder\file.ext' gibi)
      - Çalışma alanı göreli 
* Dosyalar, dosya yollarının belgenin başında başlık olarak görünmesini sağlayabilir.
  - Bir ayar, göreli veya mutlak dosya yollarının kullanılıp kullanılmayacağını belirler.
  - Çalışma alanı olmayan dosyalar her zaman mutlak kullanır.
  - Mutlak yollar, kullanıcının ana dizininin içindeyken yaklaşık işaretlerine dönüştürülür.
* Bir ayar, tek tek yazdırılan dosyaların başında bir dosya yolu başlığının görünüp görünmeyeceğini belirler.
* Dışlama listeleri hem klasör hem de dosya seçimleri için geçerlidir. Bunların amacı, yazdırılamayan ikili dosyaları yok saymaktır.


Markdown belgeleri oluşturulabilir ve stillendirilebilir. Bu, Markdown bölümünde ayrıntılı olarak açıklanmıştır.

## Etkin belgeyi yazdırma

Etkin belgeyi yazdırmak için, belge sekmelerinin sağındaki yazıcı simgesini tıklatmanız yeterlidir. Birden fazla metin satırı seçmediğinizden emin olun. Aksi takdirde, belgenin tamamını değil, seçimi yazdırırsınız. **Kağıt boyutu, kenar boşlukları ve sayfa yönü kontrolü yazdırma iletişim kutusundadır.**

## Etkin belgede bir seçimi yazdırma

Etkin belgede çok satırlı bir metin bloğu seçin. Ardından, belge sekmelerinin sağındaki yazıcı simgesine tıklayın veya seçime sağ tıklayın ve `Yazdırmak` bağlam menüsünden. Bağlam menüsü göründüğünde, `Yazdırmak` ayara bağlı olarak üstte, altta veya hiçbir yerde (veya yakınında) görünür `Yazdır: Düzenleyici Bağlam Menüsü Öğe Konumu` .

Çıktınızdaki satır numaraları, görünür olsun ya da olmasın, düzenleyicideki satır numaralarıyla hizalanır. Yani bir kod incelemesinde 1145 numaralı bir kod satırını tartışıyorsanız ve dosyayı değiştirmek için açarsanız, `Ctrl+G tuşları` ve sonra 1145 `[Giriş]` imlecinizi doğrudan söz konusu kod satırına getirecektir.

## Dosyayı açmadan yazdırma

Etkin belgeden başka bir dosya yazdırmak için, dosyayı EXPLORER bölmesinde bulun ve üzerine sağ tıklayın. Dosya bağlam menüsünde `Yazdırmak` her zaman menünün üst kısmında veya yakınında görünür. Bu, dosyanın tamamını yazdırır.

## Bir klasördeki tüm dosyaları yazdırma

tuşuna basarsanız `F1 Turnuvası` ve yazın `Klasörü Yazdır` Etkin belgeyi içeren klasördeki tüm yazdırılabilir dosyaları yazdırabileceğinizi göreceksiniz. Tüm dosyaların adlarını gösteren başlıklarla ayrıldığı tek bir yazdırma işi oluşturulur.

<a name="2"></a>

# Kurulumunuzu özelleştirme

Bu ayarların çoğu kullanıcı deneyimini özelleştirir (simge, menü konumu vb.). Bu ayarları bulmak için VS Code&#39;un ayarlar bölmesini açın ve Uzantılar/Yazdırma&#39;ya gidin veya yalnızca &quot;yazdırma&quot; araması yapın.

Yapılandırma dosyasında göründükleri şekliyle kullanılabilir ayar adlarının listesi aşağıda verilmiştir.

* 'print.alternateBrowser': alternatif bir tarayıcıyı etkinleştirin/devre dışı bırakın
* 'print.browserPath': bir web tarayıcısının yolu
* 'print.colourScheme' : sözdizimini renklendirmek için kullanılan stil sayfası
* 'print.editorContextMenuItemPosition' : düzenleyici bağlam menüsündeki 'Yazdır' konumu
* 'print.editorTitleMenuButton' : editör başlık menüsünde yazdır düğmesini göster
* 'print.fontSize' : yazı tipi boyutu (6 ila 13 punto arası seçenekler)
* 'print.formatMarkdown': yazdırırken Markdown'ı stillendirilmiş HTML olarak işle
* 'print.lineNumbers': açık, kapalı veya devral (düzenleyiciden)
* 'print.lineSpacing' : tek, bir buçuk satır veya çift aralıklı
* 'print.printAndClose' : yazdırdıktan sonra tarayıcıyı kapatın
* 'print.folder.include': eklenecek dosyalar için desen. Boş her şeyle eşleşir.
* 'print.folder.exclude': hariç tutulacak desenler
* 'print.folder.maxFiles': bir klasör yazdırılırken içeriğin oluşturulduğu maksimum dosya sayısı
* 'print.folder.maxLines': Bu eşikten daha fazla satır içeren dosyalar yok sayılır
* 'print.logLevel': günlük dosyasına giren ayrıntı düzeyini kontrol eder
* 'print.filepathAsDocumentHeading': dosya yolunun belgenin başında başlık olarak kullanımını kontrol eder
* 'print.filepathAsDocumentTitle': dosya yolunun belge başlığı olarak kullanımını kontrol eder (bazı tarayıcılar tarafından sayfa başlığında kullanılır)
* 'print.filepathHeadingForIndividuallyPrintedDocuments': dosya yolu başlığının tek tek yazdırılan belgelerin başında görünüp görünmeyeceğini kontrol eder


## Kullanıcı arayüzünü özelleştirme

Düzenleyici bölmesine odaklandığınızda yazdırma simgesinin araç çubuğunda görünüp görünmeyeceğini denetleyebilirsiniz. Bu ayar etiketlenmiştir `Editör Başlığı Menü Butonu`.

&quot;Yazdır&quot; menü öğesinin bağlam menülerinde üstte, altta veya hiçbir yerde görünüp görünmediğini kontrol edebilirsiniz. `Düzenleyici Bağlam Menüsü Öğe Konumu` ayar.

Ne zaman `Yazdır ve Kapat` ayarı işaretliyse, bir şey yazdırmak otomatik olarak tarayıcının Yazdır iletişim kutusunu açar ve yazdırdıktan veya iptal ettikten sonra tarayıcıyı otomatik olarak kapatır. Bunu kapatmak, tarayıcıyı işlenen belgenin incelemeye hazır olduğu şekilde açacaktır. Daha sonra Yazdır iletişim kutusunu manuel olarak açarsanız, yazdırdığınızda veya iptal ettiğinizde tarayıcı kapanmaz.

## Yazdırmak için belirli bir tarayıcıyı kullanma

**Bu sürümün yayınlandığı sırada, komut yönlendirmeyle ilgili sorunlar, uzak çalışma alanlarından yazdırmanın varsayılan yazıcıyı kullanmaya geri dönmesine neden oluyordu. Tam hizmet mümkün olan en kısa sürede geri yüklenecektir.**

Varsayılan olarak, yazdırma işlemi varsayılan tarayıcınızı kullanır. Ancak, yazdırma en iyi Chromium'dan türetilmiş bir tarayıcıyla çalışır ve varsayılan tarayıcınızı değiştirmek mümkün veya istenmeyebilir. 

Varsayılan tarayıcınız olmayan bir tarayıcı kullanarak yazdırmanıza izin vermek için, alternatif bir tarayıcının yolunu belirtebilirsiniz ve yolu kaybetmeden bunu açıp kapatmanıza olanak tanıyan bir onay kutusu da vardır.

Bu ayarlar etiketlenmiştir `Tarayıcı Yolu` ve `Alternatif Tarayıcı` sırasıyla.

Alternatif tarayıcının yolu Windows'ta otomatik olarak alıntılanır ve Unix tabanlı platformlarda boşluklardan kaçılır. Ne yazık ki bu, komut satırı seçenekleri sağlamakla uyumlu değildir.

Komut satırı seçenekleri sağlamanız gerekiyorsa, seçenekleri belirten bir toplu iş dosyası (veya bash betik dosyası) oluşturun ve alternatif tarayıcı yolunuzdaki bash betik dosyasına başvurun.

## Kaynak kodunu yazdırma

Kullanma `Renk Şeması` Ayarı Sözdizimi renklendirmesi için kullanılan renk şemasını belirleyebilirsiniz. Yazıcılar beyaz kağıt kullandığından seçenekler açık temalarla sınırlıdır. 

Etkin belgeyi yazdırırsanız ve çok satırlı bir seçim varsa, yalnızca seçim yazdırılır.

### Yazı, yüz ve boyut

Yazı tipi, VS Code düzenleyici ayarları tarafından belirlenir. Ekranda Fira Kodu görürseniz, yazdırılacak olan budur. 

bu _boyut_ yazdırılan metin boyutu bir Yazdır ayarıdır, çünkü ekranda en iyi çalışan boyut kağıt üzerinde en iyi çalışan boyut olmayabilir. 

Buna neden yazı tipi değil de yazı tipi dediğimizi merak ediyorsanız, bunun nedeni yazı tipinin belirli bir boyut ve işlemde belirli bir yazı tipi olmasıdır. &quot;12pt Times italik&quot; bir yazı tipidir. &quot;Times&quot; bir yazı tipidir. Windows Yazı Tipi Seçici'nin (ki _yapar_ bir yazı tipi seçin, yazı tipini, boyutunu ve tedavisini belirtmeniz gerekir) yazı tipini &quot;Yazı Tipi&quot; olarak yanlış etiketler.

## Markdown'ı Yazdırma

Büyük olasılıkla Markdown yazdırma işlerinin işlenmesini ve stillendirilmesini istiyorsunuz ve bu varsayılan davranıştır. Markdown'ı kaynak kodu olarak yazdırmak istiyorsanız, ayarın işaretini kaldırabilirsiniz `Yazdır: Markdown'ı Oluştur` .

### Renk şeması

Kaynak kodu yazdırma için, stil sayfaları paketlenmiştir ve bir listeden ada göre seçilebilir. Yazıcı kağıdı beyaz, yazıcı mürekkepleri ve tonerleri beyaz kağıt için tasarlandığından seçenekler açık renkli stil sayfalarıyla sınırlıdır. 

<a name="3"></a>

# İndirim

## İndiriminizi şekillendirme

### CSS dosyalarını Markdown belgesine uygulama

* Stil sayfası bağlantı etiketini doğrudan Markdown'a gömebilirsiniz. Bu, belgeye özgüdür.  
* 'markdown.styles' adlı bir ayar var. Bu, URL'lerin bir listesidir. Hem yerleşik Markdown önizlemesi hem de Yazdırma bu listeyi onurlandıracaktır. Aşağıdaki örnekte gösterildiği gibi mutlak URL'leri, çalışma alanına göre URL'leri veya belgeye göre URL'leri kullanabilirsiniz.


```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css",
    "path/to/document/relative/custom.css",
    "workspace.resource/path/to/stylesheet.css"
]
```

Çalışma alanına göreli URL'ler, belgeler arasında kaynak paylaşmanın en iyi yoludur. Belgelerle birlikte kaynak denetimli olabilmeleri için çalışma alanındadırlar ve URL, belgeden ziyade çalışma alanına göre olduğundan, URL'leri bozmadan belgeleri klasörler halinde düzenleyebilirsiniz (ve yeniden düzenleyebilirsiniz). Bunun yalnızca stil sayfaları için değil, aynı zamanda görüntü dosyası kaynakları için de geçerli olduğunu unutmayın.

### Bir stili Markdown ile ilişkilendirme

Markdown'dan oluşturulan HTML'ye eşleme açıktır. Tablolar olur `masa`, `lik` ve `Td` Öğe. Başlıklar `H1 Serisi` Hedef `H9 Serisi`. Paragraflar `P` öğeler, madde işaretleri ve sayılar `Ul` ve `ol` Öğe. 


HTML&#39;yi Markdown&#39;a gömebileceğinizi unutmayın, böylece sizi kullanmaktan alıkoyan hiçbir şey yoktur `Div` veya `Span` bir CSS sınıfını bir bloğa veya Markdown çalıştırmasına uygulamak için.

## Web sunucusu

Katıştırılmış web sunucusu yalnızca geri döngü adresine bağlanır ve yalnızca belirtilen bağlantıları kabul eder.

## Katex Markdown uzantıları

Katex, web'deki CSS ve yazı tiplerine bağlıdır. Yazdırmanın çalışması için gerekli stil sayfasını ayarlarınıza eklemeniz gerekir. Önizlemede çalışan ancak yazdırılmayan bir veya iki şey bulursanız, KaTeX web sitesinden geçerli sürümü belirleyin ve URL'yi güncelleyin. 

```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css"
]
```
Kabloyu kesmek istiyorsanız, önceki bölümde açıklandığı gibi Katex kaynaklarını projenize aktarın ve çalışma alanına göre bir başvuru kullanın. 

Yapılandırmanızı denetlemenize yardımcı olacak bazı örnekler aşağıda verilmiştir.```
$$
\begin{alignedat}{2}
   10&x+ &3&y = 2 \\
   3&x+&13&y = 4
\end{alignedat}
$$
and thus

$$
x = \begin{cases}
   a &\text{if } b \\
   c &\text{if } d
\end{cases}
$$
```

## İşlenmiş Markdown ve uzak çalışma alanları

Uzak çalışma alanlarıyla çalışmak için uzak konakta bir Markdown uzantısının çalışması gerekir çünkü Markdown işleme işlem hattının çalıştığı yer burasıdır. Uzak çalışma alanlarıyla kullanılmak üzere tasarlanmış Print gibi uzantılar, tek bir tıklamayla uzak ana bilgisayara dağıtılabilir. Çoğu Markdown uzantısı bu şekilde çalışabilir, ancak bunun için ayarlanmamıştır.

Ne yazık ki, Markdown uzantıları normalde uzaktan kullanım için yapılandırılmamıştır; Tasarımcılar yerel olarak çalışmalarını bekliyorlardı. 

### Markdown uzantılarının DIY yamaları

İhtiyacınız acilse, uzantıları kendiniz yamalayabilirsiniz. 

1. İş istasyonunuzda yüklü oldukları uzantıları '~/.vscode/extensions' içinde bulun (Windows'ta '~' yerine '%userprofile%' kullanın)
2. Uzak ana bilgisayarlarda kullanmak istediğiniz Markdown uzantıları için 'package.json' dosyalarını düzenleyin. 'extensionKind' özniteliğini kök düzeyi özniteliği olarak ekleyin. 
3. Tüm Markdown uzantılarını düzenledikten sonra VS Code'u yeniden başlatın.
4. Uzantıyı uzak ana bilgisayara yükleyin ve uzantıyı uzak ana bilgisayara aynı şekilde yamalayın.


```json
...
"extensionKind": [
  "workspace"
],
...
```

Bunun gibi yamalar, bir uzantı için bir sonraki güncellemede kaybolacaktır, bu nedenle yamanız başarılı olduysa, yayıncıya bir PR göndermek isteyebilirsiniz.

<a name="4"></a>

# İşlenen diğer formatları yazdırma

Markdown dışındaki biçimlerin yazdırılmasını isteyen sorunlar günlüğe kaydedildi. Örnekler arasında ABC müzik işaretlemesinden notalar ve Jupyter Notebooks yer alır. VS Code ile kullanılan her metin tabanlı belge biçimine ayak uydurmanın yönetilemez yükünü üstlenmeden bunu desteklemek için bir API'yi kullanıma sunduk ve bakımcıların yazdırmayı önizleme özelliklerine dahil etmelerine olanak tanıyan bir SDK yayınladık.

Sonuç olarak, önizleme sağlayan bir uzantıya sahip olduğunuz belirli bir format için işlenmiş yazdırma istiyorsanız, bu uzantının yayımcısına bir sorun bildirin. Yazdırma isteğinizi açıklayın ve yazdırmak için yönlendirin ve yönlendirin 

<a name="5"></a>

# Sorun giderme

## Önkoşullar

* Tarayıcınızdan bir web sayfası yazdırabildiğinizden emin olarak başlayın.
* VS Code'un çalıştığı kullanıcı bir dinleme yuvası oluşturabilmelidir.


## İlk başlatma sorunları

* Hiçbir şey olmuyor gibi görünüyor — VS Code'u yeniden başlatın.
* Tarayıcı açılıyor ancak sayfa yüklenmiyor — ağ izinlerini kontrol edin.
* Tarayıcı, bizim tarafımızdan hazırlanmamış bir VSIX'ten yüklediğiniz bir CSS dosyasını bulamamayla ilgili bir hata mesajı gösteriyor. [Resmi paketi](https://marketplace.visualstudio.com/items?itemName=pdconsec.vscode-print) alın ve tekrar deneyin.


Başka bir sorun varsa veya bir iyileştirme fikriniz varsa, sizi GitHub deposunda bir sorun kaydetmeye davet ediyoruz.

## Tarayıcı seçimi

Kullanılan tarayıcı deneyiminizi etkileyecektir.  

### Yazdırma için önerilir

En iyi yazdırma sonuçları için Chromium tabanlı bir tarayıcı veya Firefox yükleyin. Bunu varsayılan tarayıcınız yapmak istemiyorsanız, alternatif tarayıcı ayarlarından yararlanın. **Bu sürümün yayınlandığı sırada, komut yönlendirmeyle ilgili sorunlar, uzak çalışma alanlarından yazdırmanın varsayılan yazıcıyı kullanmaya geri dönmesine neden oluyordu. Tam hizmet mümkün olan en kısa sürede geri yüklenecektir.**

Aşağıdakilerin iyi çalıştığı bilinmektedir.* Cesur
* Krom
* Krom
* Kenar
* Firefox (Türkçe)


### Yazdırma için önerilmez

* Edge Classic artık desteklenmemektedir.
* Internet Explorer desteklenmiyor.


## Markdown uzantıları ve uzaktan iletişim

Yazdırma'yı uzak bir ana bilgisayarla kullanmak için yüklemeniz gerekir **Uzak ana bilgisayarda**. 

Uzak bir ana bilgisayardan belge yazdırırken Markdown uzantısından yararlanmak için, Markdown uzantısının bir `extensionKind (uzantı türü)` in `çalışma alanı` _ve_ Uzak ana bilgisayara yüklenmesi gerekir. 

Bu tür uzantıların çoğu için oluşturulmamıştır. `çalışma alanı`. Değiştirilerek önemsiz bir şekilde düzeltilebilirler. `package.json`. Ne yazık ki, bu manuel yama, uzantı güncellendiğinde kaybolacaktır, bu nedenle yamaladığınız uzantıların yazarıyla bir sorun oluşturmalısınız.

## Alternatif tarayıcı

**Bu sürümün yayınlandığı sırada, komut yönlendirmeyle ilgili sorunlar, uzak çalışma alanlarından yazdırmanın varsayılan yazıcıyı kullanmaya geri dönmesine neden oluyordu. Tam hizmet mümkün olan en kısa sürede geri yüklenecektir.**

Alternatif tarayıcı yolunda komut satırı seçenekleri sağlayamazsınız. Windows'ta, dosya veya klasör adlarında boşluk olması durumunda yolunuzun etrafına otomatik olarak tırnak işaretleri koyarız. Diğer platformlarda, boşluklar otomatik olarak kaçar.

Hem otomatik alıntı hem de boşluklardan kaçış, komut satırı seçeneklerinin kullanımıyla uyumsuzdur. Çözüm, tarayıcıyı komut satırı seçenekleriyle başlatan bir toplu iş dosyası (veya kabuk komut dosyası) oluşturmak ve toplu iş dosyasının (veya kabuk komut dosyasının) yolunu sağlamaktır.

### Chrome ve eklentiler

Chrome, yazdırma işleri arasında yazıcı, kağıt boyutu ve kenar boşluğu seçimlerinizi koruyabilir. Bazı Chrome komut satırı seçenekleri, yazdırma başarılı olsa bile hataların bildirilmesine neden olur. 

Bazı Chrome eklentileri, yazdırma işinin stilini engeller. Eklentileri bastırmak mümkün olsa da `--devre dışı bırak-eklentileri` bu, zaten çalışan bir Chrome örneği olduğunda çalışmaz. bu `--Gizli` Switch, çalışan bir örnek olduğunda eklentileri bastırır, ancak kendi sorunları vardır.

## Sorun bildirme

Eğer sen _hâlâ_ Print&#39;i çalıştıramıyorum, [Depoda bir sorun oluşturun](https://github.com/PDConSec/vsc-print/issues). Size yardımcı olmaya çalışacağız.

Sizden günlük tutma seviyenizi yükseltmenizi, sorunu yeniden oluşturmanızı ve ardından günlüğü bize göndermenizi isteyebiliriz.

### Günlük tutmak

ile günlüğe kaydetme düzeyini ayarlayın. `Yazdır: Günlük Düzeyi` ayar. Bu varsayılan olarak `hata` (minimum günlük kaydı) ancak sonuna kadar açabilirsiniz. `hata ayıklama` ki bu çok ayrıntılı, hatta `aptal` Bu, çöp toplayıcıya yapılan çağrıları bile günlüğe kaydeder.