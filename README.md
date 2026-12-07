# KiberYordam

O‘zbek tilidagi kiberxavfsizlik yordamchisi uchun Next.js, TypeScript va
Tailwind CSS asosidagi loyiha.

## Ishga tushirish

Node.js o‘rnatilgan bo‘lishi kerak. Loyiha papkasidagi PowerShell terminalida:

```powershell
Copy-Item .env.local.example .env.local
```

`.env.local` faylini ochib `OPENAI_API_KEY` qiymatiga OpenAI API kalitingizni
kiriting. Kalitni `NEXT_PUBLIC_` bilan boshlamang va chatga yoki Git’ga
yubormang. `OPENAI_MODEL` qiymatini OpenAI hisobingizda ruxsat etilgan modelga
moslab o‘zgartirishingiz mumkin.

So‘ng:

```powershell
npm run dev
```

Brauzerda [http://localhost:3000](http://localhost:3000) manzilini oching.
Ishlayotgan serverni to‘xtatish uchun terminalda `Ctrl+C` bosing.

## OpenAI chat

- Chat faqat foydalanuvchi rozilik belgisini qo‘ygandan keyin savolni OpenAI
  Responses API va uning web-qidiruv vositasiga yuboradi.
- Ilova chat tarixini bazaga yozmaydi; har bir so‘rov faqat joriy savolni
  yuboradi. OpenAI’da ishlov berish va ma’lumotlarni saqlash OpenAI siyosatiga
  bo‘ysunadi — maxfiy savollarni yubormang.
- Javobda OpenAI qidiruvida keltirilgan manba URL’lari ko‘rsatiladi. Manba
  bo‘lmasa, AI matni tasdiqlangan fakt sifatida berilmaydi. Bu havolalar rasmiy
  tekshiruv yoki zararli URL skani degani emas.
- API kaliti bo‘lmasa, hisob kvotasi tugasa yoki OpenAI xizmati ishlamasa,
  xatolik foydalanuvchiga ochiq ko‘rsatiladi. ChatGPT Free obunasi OpenAI API
  krediti degani emas; API va web-qidiruv narxlarini alohida tekshiring.
- Maxfiyga o‘xshash ayrim kodlar va uzun raqamlar aniqlansa, so‘rov OpenAI’ga
  yuborilmaydi. Bu avtomatik tekshiruv mukammal emas — maxfiy ma’lumotni
  kiritmaslik foydalanuvchining zimmasida.
- Hozirgi API marshruti bitta server jarayonida daqiqasiga 10 ta so‘rov bilan
  cheklangan. Ommaviy ishga tushirishdan oldin Clerk autentifikatsiyasi va
  serverlararo doimiy so‘rov cheklagichi qo‘shish kerak.

## Hozircha ulanmagan

- Clerk autentifikatsiyasi va Convex ma’lumotlar bazasi.
- URL va fayllarni tekshiruvchi VirusTotal yoki boshqa xavfsizlik servislar.
- Rasmiy IIB murojaat manbalari. Ular tekshirilmaguncha sayt aniq telefon,
  manzil yoki havolani rasmiy kanal deb ko‘rsatmaydi.

Yordamchi rasmiy organ xodimi emas, rasmiy qaror yoki tergov xulosasi bermaydi.
# cyber-assistant
