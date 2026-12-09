import { ClockArithmetic } from "@/components/interactive/ClockArithmetic";
import { HotColdPowers } from "@/components/interactive/HotColdPowers";
import { OneWaySorter } from "@/components/interactive/OneWaySorter";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function OneWaySection() {
  return (
    <Section id="bir-tomonlama" number="IX" title="Bir tomonlama funksiyalar" lead="Qilish oson, ortga qaytarish qiyin.">
      <p>
        Qulflar bilan tushuntirganda tizim oddiy ko‘rinadi. Lekin xuddi shu ishni bajaradigan va haqiqiy shifrlash tizimiga joylasa bo‘ladigan matematik funksiyani
        topish umuman oson emas edi. Asimmetrik shifrni ajoyib g‘oyadan amaliy ixtiroga aylantirish uchun kimdir «matematik qulf» vazifasini bajaradigan funksiyani
        kashf etishi kerak edi.
      </p>
      <p>
        <Term def="Bir sonni boshqa songa aylantiradigan har qanday matematik amal.">Funksiya</Term> — bir sonni boshqa songa aylantiradigan har qanday matematik amal.
        Masalan, ikkiga ko‘paytirish funksiya: u 3 ni 6 ga, 9 ni 18 ga aylantiradi. Kompyuterdagi har qanday shifrlashni ham funksiya deb qarash mumkin, chunki u bir
        sonni (ochiq matnni) boshqa songa (shifrmatnga) aylantiradi.
      </p>
      <p>
        Ko‘pchilik funksiyalar <strong>ikki tomonlama</strong>: ularni bajarish ham, ortga qaytarish ham oson. Ikkiga ko‘paytirish shunday: natija 26 bo‘lsa, boshlang‘ich
        son 13 ekanini topish arzimas ish. Kundalik hayotdan misol — chiroqni yoqish: tugmani bossangiz lampa yonadi, yana bossangiz — avvalgi holatiga qaytadi.
      </p>
      <p>
        Diffi va Hellmanni esa ikki tomonlama funksiyalar qiziqtirmasdi. Ular <strong>bir tomonlama</strong> funksiyalarga e’tibor qaratishdi: bunday funksiyani
        bajarish oson, lekin ortga qaytarish juda qiyin. Sariq va ko‘k bo‘yoqni aralashtirib yashil bo‘yoq hosil qilish — bir tomonlama funksiya: aralashtirish oson,
        ajratish esa imkonsiz. Tuxumni chaqish ham shunday — chaqish oson, butun holiga qaytarish imkonsiz. Shuning uchun bunday funksiyalarni ba’zan «Shaltay-Boltay
        funksiyalari» deyishadi: devordan yiqilgan Shaltay-Boltayni hech kim qayta yig‘a olmagan.
      </p>
      <p>
        Qulflar ham bir tomonlama funksiyaga misol: yopish oson, ochish esa juda qiyin. Diffining g‘oyasi matematik qulfga tayanardi — shuning uchun Diffi, Hellman va
        Merkledan iborat Stenford jamoasi butun e’tiborini bir tomonlama funksiyalarga qaratdi.
      </p>

      <Lab title="Ortga qaytsa bo‘ladimi?" hint="Avval bo‘yoqlarni aralashtirib, keyin ajratib ko‘ring. So‘ng har bir kartani uchta qutidan biriga joylang. Uchinchi quti — eng qiziq: bajarish oson, ortga qaytarish qiyin, lekin maxsus «kalit» bo‘lsa — oson.">
        <OneWaySorter />
      </Lab>
    </Section>
  );
}

export function ModularSection() {
  return (
    <Section id="modul" number="X" title="Soat arifmetikasi" lead="Sonlar to‘g‘ri chiziqda emas, halqada yashaydigan dunyo.">
      <p>
        Matematikada bir tomonlama funksiyalarga eng boy soha —{" "}
        <Term def="Sonlar halqa bo‘ylab joylashgan arifmetika: n ga yetganda yana 0 dan boshlanadi. Natija — oddiy natijani n ga bo‘lgandagi qoldiq.">modul arifmetikasi</Term>
        . Maktabda uni ba’zan «soat arifmetikasi» deyishadi. U soat siferblatidagi raqamlar kabi halqa shaklida joylashgan cheklangan sonlar to‘plami bilan ishlaydi.
        Masalan, 7 moduli bo‘yicha (qisqacha mod 7) soatda faqat 0 dan 6 gacha yettita son bor. 2 + 3 ni hisoblash uchun 2 dan boshlab uch qadam yuramiz va 5 ga
        kelamiz — oddiy arifmetikadagi bilan bir xil. 2 + 6 uchun esa 2 dan olti qadam yurib, halqadan aylanib o‘tamiz va 1 ga kelamiz:
      </p>
      <p className="text-center font-mono text-lg">2 + 3 = 5 (mod 7) &nbsp;va&nbsp; 2 + 6 = 1 (mod 7)</p>
      <p>
        Modul arifmetikasi aslida juda oddiy — biz uni har kuni vaqt haqida gapirganda qo‘llaymiz. Hozir soat to‘qqiz bo‘lsa va uchrashuv sakkiz soatdan keyin
        bo‘lsa, biz uchrashuv soat beshda deymiz, o‘n yettida emas. Ya’ni xayolan 9 + 8 ni mod 12 da hisobladik: 9 + 8 = 5 (mod 12).
      </p>
      <p>
        Matematiklar soatni tasavvur qilib o‘tirmasdan, qisqa yo‘ldan boradi: avval oddiy arifmetikada hisoblanadi, keyin natija modulga bo‘linadi va{" "}
        <strong>qoldiq</strong> olinadi. Masalan, 11 × 9 (mod 13): 11 × 9 = 99; 99 ÷ 13 = 7, qoldiq 8; demak, 11 × 9 = 8 (mod 13).
      </p>

      <Lab title="Soat arifmetikasi" hint="Tayyor misollardan birini tanlang yoki modul va sonlarni o‘zingiz kiriting. Mil qadam-baqadam yuradi; oxirida oddiy hisob, bo‘lish va qoldiq yonma-yon ko‘rsatiladi.">
        <ClockArithmetic />
      </Lab>

      <p>
        Modul arifmetikasidagi funksiyalar o‘zini g‘alati tutadi va shu sababli ba’zan bir tomonlama bo‘lib chiqadi. Buni oddiy arifmetikadagi funksiyani modul
        arifmetikasidagi xuddi shunday funksiya bilan solishtirganda ko‘rish mumkin. 3ˣ funksiyasini olaylik: x sonini olib, 3 ni o‘zini o‘ziga x marta ko‘paytiramiz.
        x = 2 bo‘lsa, 3² = 3 × 3 = 9 — funksiya 2 ni 9 ga aylantiradi.
      </p>
      <p>
        Oddiy arifmetikada x oshgani sari natija ham o‘sib boradi. Shuning uchun natijadan boshlang‘ich sonni topish nisbatan oson. Natija 81 bo‘lsa, x = 4, chunki
        3⁴ = 81. Agar adashib x = 5 desak, 3⁵ = 243 chiqadi — bu juda katta, demak, x ni kamaytirish kerak. Xato qilsak ham, «iliq-sovuq» o‘yinidagidek to‘g‘ri javobga
        yaqinlashib boramiz.
      </p>
      <p>
        Modul arifmetikasida esa bu funksiya o‘zini bunday aqlli tutmaydi. Aytaylik, 3ˣ (mod 7) = 1 ekani ma’lum va x ni topish kerak. Hech qanday son darhol xayolga
        kelmaydi. x = 5 deb ko‘ramiz: 3⁵ (mod 7) = 5. Bu bizga kerak bo‘lgan 1 dan katta, shuning uchun x ni 4 ga kamaytirgimiz keladi. Lekin bu noto‘g‘ri yo‘nalish:
        to‘g‘ri javob x = 6. Modul arifmetikasi «iliqmi, sovuqmi» degan hech qanday ishora bermaydi. Ko‘pincha funksiyani ortga qaytarishning yagona yo‘li — x ning
        ko‘plab qiymatlari uchun jadval tuzib, kerakli javob chiqquncha hisoblash.
      </p>
      <p>
        Kichik sonlar uchun bunday jadval biroz zerikarli, xolos. Ammo 453ˣ (mod 21 997) kabi funksiya uchun jadval tuzish azobning o‘zi. Bu — bir tomonlama
        funksiyaning klassik namunasi: x ni tanlab natijani hisoblash oson, lekin sizga natijani, masalan, 5 787 ni bersam, x ni topish uchun soatlab jadval tuzishingizga
        to‘g‘ri keladi.
      </p>

      <Lab title="Iliqmi, sovuqmi?" hint="Ikki taxtada bir vaqtda x ni toping. Chapda har bir urinishdan keyin «katta» yoki «kichik» degan ishora bor, o‘ngda — yo‘q. Pastda esa kitobdagi katta misolni kompyuterga yechdirib ko‘ring.">
        <HotColdPowers />
      </Lab>

      <Callout kind="life" title="100 kundan keyin qaysi kun?">
        Bugun seshanba bo‘lsa, 100 kundan keyin haftaning qaysi kuni bo‘ladi? 100 kunni sanab o‘tirish shart emas: hafta 7 kunlik halqa, 100 ni 7 ga bo‘lsak, 14 marta
        to‘liq hafta va 2 kun qoladi. Seshanbadan 2 kun keyin — payshanba. Siz hozirgina 100 mod 7 = 2 ni hisobladingiz. Taqvim — kundalik hayotdagi eng mashhur modul
        arifmetikasi.
      </Callout>
    </Section>
  );
}

export function TrapdoorSection() {
  return (
    <Section id="qulf" number="XI" title="Kalitli qulf" lead="Hamma uchun qiyin, faqat bitta odam uchun oson.">
      <p>
        453ˣ (mod 21 997) kabi bir tomonlama funksiya hali matematik qulf bo‘la olmaydi, chunki qulflar bir tomonlamalikning <em>alohida</em> turiga kiradi. Qulfni
        chiq etib yopish oson, uni ochish juda qiyin… agar, albatta, kalitingiz bo‘lmasa! Qulfni o‘ziga xos bir tomonlama funksiyaga aylantiradigan narsa — kalit.
        Qulfning haqiqiy matematik nusxasi bir yo‘nalishda har doim oson, teskari yo‘nalishda esa odatda qiyin bo‘lgan funksiyadir — faqat maxsus ma’lumot, ya’ni
        kalit egasidan tashqari.
      </p>
      <p>
        Agar bunday funksiya topilsa, Alisa uni o‘ziga moslashtiradi va funksiyani ortga qaytarish uchun maxsus ma’lumotga ega bo‘ladi. U bu ma’lumotni sir saqlaydi,
        moslashtirilgan funksiyani esa hammaga tarqatadi: Bob va boshqalar u bilan Alisaga xabar shifrlaydi. Alisa xabarlarni o‘sha maxsus ma’lumot — yopiq kaliti
        bilan ochadi. Bob ham funksiyani o‘ziga moslashtirib, o‘z sirini oladi va o‘z «matematik qulfi»ni tarqatadi. Unga yuborilgan xabarlarni faqat u ocha oladi.
      </p>
      <p>
        Diffi, Hellman va Merkle kriptografiya olamiga yangi jon kiritishdi. Ular dunyoni kalit taqsimlash muammosining yechimi ufqning narigi tomonida ekaniga
        ishontirishdi. Ular asimmetrik shifr tushunchasini taklif qilishdi — mukammal, lekin hali ishlamaydigan tizimni. Stenfordda tadqiqot davom etdi: ular
        asimmetrik shifrni haqiqatga aylantiradigan maxsus bir tomonlama funksiyani izlashdi. Ammo topa olishmadi. Bu poygada ularni Amerikaning sharqiy sohilida,
        5000 kilometr narida ishlayotgan boshqa uch kishilik guruh quvib o‘tdi.
      </p>

      <Callout kind="term" title="maxfiy eshikli funksiya">
        Kriptograflar bunday funksiyani <strong>maxfiy eshikli bir tomonlama funksiya</strong> (inglizcha <em>trapdoor one-way function</em>) deb atashadi. Uni devor
        kabi tasavvur qiling: bir tomonga oshib o‘tish oson, ortga qaytish esa deyarli imkonsiz — faqat devordagi yashirin eshikni biladigan odam bemalol qaytadi.
      </Callout>

      <Callout kind="life" title="kodli chamadon">
        Chamadonning uch xonali kodli qulfi bor. Uni yopish uchun g‘ildiraklarni tasodifiy aylantirib qo‘yish kifoya — buni istalgan odam qila oladi. Kodni bilmagan
        odam esa 000 dan 999 gacha mingta kombinatsiyani sinab chiqishi kerak. Egasi uchun ochish bir necha soniyalik ish. Haqiqiy shifrlarda «kombinatsiyalar» soni
        mingta emas, koinotdagi atomlardan ham ko‘p.
      </Callout>
    </Section>
  );
}
