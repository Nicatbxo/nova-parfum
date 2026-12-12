# NOVA PARFUM — sayt v4

## Saytda hazır olanlar
- Mobilə uyğun, qara-qızılı dizayn.
- Təchizatçının 10.10.2026 tarixli siyahısından çıxarılmış 404 ətir kataloqu; axtarış və kateqoriya filtri.
- 50 ml üçün tək qiymət 13 AZN; 5 ədəd 50 AZN; 10 ədəd 95 AZN.
- Səbətdə qiymət avtomatik optimallaşır: hər 10 ədədə 95 AZN, qalan 5-lik paketə 50 AZN, qalan tək ədədə 13 AZN.
- Siyahıda olmayan ətiri adı ilə əlavə etmək.
- 4 ətirdən sonra 5-li, 9 ətirdən sonra 10-luq paketə tamamlama qısayolu.
- Ad, telefon, təhvil/çatdırılma, ödəniş, ünvan və satış köməkçisi qeydi sifariş mesajına daxil edilir.
- Son sifariş bu cihazın brauzerində yadda saxlanılır.
- Sifariş WhatsApp-da hazır mətn kimi açılır; müştəri özü “Göndər” düyməsini basır.
- Admin səhifəsi və Supabase ilə ziyarətçi/aktiv sessiya statistikası.

## Kataloq barədə vacib qeyd
404 ad təchizatçının PDF siyahısından götürülüb. Bu, real vaxt stok təsdiqi deyil. Sifarişi qəbul etməzdən əvvəl çeşidin mövcudluğunu yoxla. PDF-də cins göstərilməyən məhsullar “Hamısı” kateqoriyasına salınıb. Saytda bütün kataloq məhsulları 13 AZN göstərilir; qiymət və stok dəyişərsə admin/Supabase məlumatlarını və saytdakı qiymət siyasətini yenilə.

## Pulsuz yayımlama — GitHub Pages
1. GitHub-da `nova-parfum` adlı repository yarat.
2. Bu qovluqdakı faylları repository-nin root hissəsinə yüklə.
3. Repository → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
4. Bir neçə dəqiqədən sonra `https://USERNAME.github.io/nova-parfum/` ünvanı yaranır.

## Admin və ziyarətçi statistikası
1. https://supabase.com saytında pulsuz layihə yarat.
2. SQL Editor-də `supabase-schema.sql` faylını bütöv icra et.
3. Authentication → Users bölməsində öz admin hesabını yarat.
4. Project Settings → API-dən Project URL və anon/public key-i götür.
5. `config.js` daxilində `SUPABASE_URL` və `SUPABASE_ANON_KEY` sahələrini doldur.
6. Saytın `/admin.html` ünvanına daxil ol və həmin e-poçt/parolla giriş et.

**Təhlükəsizlik:** `service_role` və ya secret key-i heç vaxt `config.js`-ə yazma. Sayt yalnız anon/public açardan istifadə etməlidir. Admin paneli Supabase qoşulmadan ziyarətçi statistikası göstərə bilməz.

## WhatsApp
Əlaqə nömrəsi: +994 77 175 61 63. Nömrə `config.js` daxilində `994771756163` formatında saxlanılır.

## Məlumatların saxlanması və məhdudiyyətlər
- Səbət və son sifariş yalnız müştərinin öz brauzerində `localStorage` vasitəsilə saxlanılır; başqa cihazda görünmür.
- Sifarişlər avtomatik serverə yazılmır və WhatsApp-a avtomatik göndərilmir.
- Sayt kart ödənişi qəbul etmir; ödəniş və çatdırılma üsulu sifariş mesajında razılaşdırma üçün qeyd olunur.
- Aktiv ziyarətçi göstəricisi son 5 dəqiqədə görünən brauzer sessiyalarını sayır, unikal insan sayını yox.
- Təchizatçı kataloqunda olan hər ətirin stokda olması zəmanətli deyil.
