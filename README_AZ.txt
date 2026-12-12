NOVA PARFUM PRO — QURAŞDIRMA TƏLİMATI

Bu paketdə:
- Müştəri vitrini və təchizatçı kataloqundan 404 ad
- Axtarış və növ filtri, səbət və WhatsApp sifarişi
- Tərəfdaşlıq çağırışı və tərəfdaş giriş interfeysi
- Admin giriş interfeysi, sifariş təsdiqi və pul çıxarışı idarəsi
- Tərəfdaş kabineti, 2 AZN / ətir komissiyası, minimum 10 AZN çıxarış müraciəti
- Supabase SQL sxemi

VACİB: Bu, backend-ə qoşulmağa hazır paketdir. Supabase layihəsi yaradılmadan, URL/anon key əlavə edilmədən və admin/tərəfdaş hesabları yaradılmadan canlı admin və tərəfdaş kabineti işləməyəcək. GitHub Pages özü verilənlər bazası və autentifikasiya xidməti deyil.

QURAŞDIRMA:
1. supabase.com saytında layihə yarat.
2. Supabase → SQL Editor → New query → supabase_schema.sql faylının hamısını yapışdır → Run.
3. Supabase → Project Settings → API bölməsindən Project URL və anon/public key götür.
4. config.js faylında SUPABASE_PROJECT_URL və SUPABASE_ANON_KEY yerlərini doldur. Service role key-i heç vaxt sayta yazma.
5. Supabase → Authentication → Users bölməsində öz admin hesabını yarat. Sonra SQL Editor-də aşağıdakı sorğunu öz admin e-poçtuna uyğun dəyişərək işə sal:
   insert into public.profiles(id,role,full_name)
   select id,'admin','NOVA PARFUM Admin' from auth.users where email='SENIN_EMAILIN';
6. Tərəfdaş istifadəçi yaratdıqdan sonra profil əlavə et:
   insert into public.profiles(id,role,full_name,partner_code)
   select id,'partner','Tərəfdaş adı','NOVA001' from auth.users where email='TEREFDAS_EMAILI';
7. GitHub repository-də əvvəlki sayt fayllarını bu paketdəki index.html, style.css, app.js, catalog.js, config.js ilə əvəz et. supabase_schema.sql və README_AZ.txt də saxla.
8. Commit changes. GitHub Pages main / root seçili olmalıdır.

QAYDALAR:
- Təsdiqlənən tərəfdaş sifarişində hər ətirə 2 AZN komissiya hesablanır.
- Minimum çıxarış 10 AZN.
- Tərəfdaş çıxarış sorğusu yaradır; WhatsApp-da sənə müraciət mətni açılır. Kart nömrəsi/CVV saytda saxlanmır. Ödənişi admin əl ilə göndərir və statusu idarə edir.
- Admin təsdiqi komissiyanı balansda artırır.
- Stok və real mövcudluq təchizatçı ilə ayrıca təsdiqlənməlidir.

TƏHLÜKƏSİZLİK / İSTİFADƏDƏN ƏVVƏL YOXLAMA:
Bu ilkin versiyanın SQL RLS qaydalarını real müştəri məlumatı ilə istifadəyə verməzdən əvvəl yoxlamaq lazımdır. Xüsusilə anonim sifariş yaradılarkən partner_code ilə partner_id bağlanması üçün server tərəfli təhlükəsiz funksiya/Edge Function əlavə edilməlidir; hazırkı brauzer kodu partner_code göndərir, lakin avtomatik partner_id bağlanmasını təmin etmir. Pul çıxarışında balans rezervasiyası və ikiqat müraciətin qarşısının alınması üçün ayrıca atomik RPC əlavə etmək tövsiyə olunur. Bu səbəbdən canlı real ödənişləri başlatmazdan əvvəl test sifarişləri ilə yoxla.
