import { KeyEscrow } from "@/components/interactive/KeyEscrow";
import { PolicyPendulum } from "@/components/interactive/PolicyPendulum";
import { WebOfTrust } from "@/components/interactive/WebOfTrust";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function EscrowSection() {
  return (
    <Section id="omonat" number="XII" title="Kalitni omonatga topshirish" lead="Hukumatning murosa taklifi: kalitingiz nusxasi ishonchli vositachida.">
      <p>
        So‘nggi o‘n yillikda kriptograflar va siyosatchilar{" "}
        <Term def="Kalit omonati (key escrow): yopiq kalitning nusxasi mustaqil vositachida saqlanadi va faqat qonuniy asos bo‘lganda politsiyaga beriladi.">kalitni omonatga topshirish</Term>{" "}
        deb ataladigan sxemaning foyda va zararlarini o‘rganishdi. «Omonat» so‘zi odatda shunday kelishuvni anglatadi: kimdir pulni uchinchi tomonga topshiradi, u esa
        muayyan shartlar bajarilganda pulni ikkinchi tomonga beradi. Masalan, ijarachi garov pulini advokatga qoldiradi; uyga zarar yetsa, advokat pulni uy egasiga
        beradi.
      </p>
      <p>
        Kriptografiyada omonat shuni anglatadi: Alisa o‘z yopiq kalitining nusxasini omonat agentiga — mustaqil, ishonchli vositachiga beradi. Agar Alisa jinoyatga
        aloqador ekaniga yetarli dalil bo‘lsa, agent yopiq kalitni politsiyaga berish huquqiga ega.
      </p>
      <p>
        Omonat g‘oyasining eng mashhur sinovi — 1994-yilda qabul qilingan Amerika omonatli shifrlash standarti. Uning maqsadi ikki shifrlash tizimini ommalashtirish
        edi: telefon aloqasi uchun <strong>Clipper</strong> va kompyuter aloqasi uchun <strong>Capstone</strong>. Clipper shifridan foydalanish uchun Alisa yopiq kalit
        ma’lumotlari saqlanadigan maxsus chip o‘rnatilgan telefon sotib olishi kerak edi. Telefonni sotib olgan zahoti chipdagi yopiq kalit nusxasi ikki bo‘lakka
        bo‘linib, har bir bo‘lak saqlash uchun ikki alohida federal idoraga yuborilardi. AQSh hukumatining aytishicha, Alisa xavfsiz shifrlashdan foydalanadi, uning
        maxfiyligi esa faqat huquq-tartibot idoralari ikkala federal idorani ham omonatdagi kalitni olish zarurligiga ishontirgandagina buziladi.
      </p>

      <Lab title="Ikki idoradagi ikki bo‘lak" hint="Ssenariylarni tanlab, «Ssenariyni boshlash»ni bosing. Bitta bo‘lak nega hech narsa bermasligini, ikkalasi qanday qilib kalitni tiklashini va tizim qayerda zaif ekanini kuzating.">
        <KeyEscrow />
      </Lab>

      <p>
        AQSh hukumati Clipper va Capstone dan o‘z aloqasi uchun foydalandi va davlat buyurtmalarida ishtirok etuvchi kompaniyalar uchun omonatli standartni majburiy
        qildi. Boshqa biznes va fuqarolar istalgan shifrlashdan foydalanishi mumkin edi, lekin hukumat Clipper va Capstone asta-sekin mamlakatning sevimli shifriga
        aylanadi, deb umid qilgan. Biroq bu siyosat ishlamadi. Omonat g‘oyasi hukumatdan tashqarida deyarli tarafdor topmadi:
      </p>

      <Reveal>
        <ul className="my-8 grid gap-3 font-sans sm:grid-cols-3">
          {[
            { t: "Erkinlik himoyachilari", d: "Federal idoralarda hammaning kaliti turishini yoqtirmadi: hukumatda hamma uylarning kaliti bo‘lsa, o‘zingizni qanday his qilardingiz?" },
            { t: "Kriptograflar", d: "Bitta poraxo‘r xodim omonatdagi kalitlarni eng ko‘p pul taklif qilganga sotib, butun tizimni barbod qilishi mumkinligini ko‘rsatdi." },
            { t: "Biznes", d: "Maxfiylikdan xavotirlandi: AQSh dagi Yevropa kompaniyasi xabarlarini raqobatchilar foydasiga amerikalik amaldorlar o‘qishidan qo‘rqdi." },
          ].map((x) => (
            <li key={x.t} className="rounded-xl border border-ink/10 bg-paper-2/60 p-4">
              <p className="font-semibold text-ink">{x.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.d}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <p>
        AQSh hukumati omonat takliflaridan chekinsa-da, ko‘pchilik u kelajakda omonatning boshqa shaklini qayta kiritishga urinadi, deb gumon qilardi. Ixtiyoriy
        omonatning muvaffaqiyatsizligini ko‘rgan hukumatlar hatto majburiy omonatni ham o‘ylab ko‘rishi mumkin edi. Shifrlash tarafdorlari esa omonatga qarshi
        kurashni davom ettirdi. Texnologiya jurnalisti Kennet Neyl Kukyer bu haqda shunday hazil qilgan: kriptobahs ishtirokchilarining hammasi aqlli, halol va
        omonat tarafdori — lekin hech biri bir vaqtning o‘zida bu uch sifatdan ikkitasidan ortig‘iga ega emas.
      </p>

      <Callout kind="term" title="sirni bo‘lish">
        Kalitni ikki bo‘lakka bo‘lishning eng oddiy usuli — XOR (5-bobni eslang). Tasodifiy A bo‘lagi tanlanadi, ikkinchi bo‘lak B = K ⊕ A. Har bir bo‘lak alohida
        qaraganda butunlay tasodifiy: undan kalit haqida birorta ham bit bilib bo‘lmaydi. Lekin A ⊕ B = K. Bu usul bugun ham muhim kalitlarni bir necha kishi o‘rtasida
        bo‘lib saqlashda ishlatiladi.
      </Callout>
    </Section>
  );
}

export function PendulumSection() {
  return (
    <Section id="mayatnik" number="XIII" title="Kimdan ko‘proq qo‘rqamiz?" lead="Muallifning bashorati: siyosat mayatnikdek tebranadi.">
      <p>
        Hukumatlar fuqarolik erkinliklari, biznes va huquq-tartibot manfaatlarini muvozanatlash uchun boshqa yo‘llarni ham tanlashi mumkin edi. Qaysi biri afzal
        ko‘rilishi noma’lum edi, chunki kriptografik siyosat doimiy o‘zgarishda edi. Muallif ogohlantirganidek, kitobni o‘qiyotganingizda bahs yana bir necha marta
        burilib ulguradi.
      </p>
      <p>
        O‘n yildan keyin kriptografik siyosat qanday bo‘lishini hech kim aniq ayta olmasdi. Saymon Singxning shaxsiy taxmini shunday edi: yaqin kelajakda dastlab
        shifrlash tarafdorlari yutadi, chunki hech bir davlat elektron savdoni taqiqlaydigan qonunlarni xohlamaydi. Agar bu siyosat xato bo‘lib chiqsa ham, uzoq
        muddatli falokat bo‘lmaydi, chunki qonunlarni har doim o‘zgartirish mumkin. Agar huquq-tartibot idoralari tinglash terror fojialarini oldini olishi mumkinligini
        ko‘rsata olsa, hukumatlar tezda omonat siyosatiga xayrixohlik qozonadi. Kuchli shifr foydalanuvchilari kalitlarini omonat agentiga topshirishga majbur bo‘ladi,
        omonatsiz kalit bilan shifrlagan har kim esa qonunni buzgan bo‘ladi. Keyinchalik hukumatlar omonat tizimiga bo‘lgan ishonchni suiiste’mol qilsa, jamoatchilik
        kriptografik erkinlikni qaytarishni talab qiladi va mayatnik orqaga qaytadi.
      </p>

      <Reveal>
        <p className="my-10 text-center font-display text-2xl leading-snug font-bold text-crimson sm:text-3xl">
          Hal qiluvchi savol: jamiyat ko‘proq kimdan qo‘rqadi — jinoyatchilardanmi yoki hukumatdanmi?
        </p>
      </Reveal>

      <Lab title="Siyosat mayatnigi" hint="Avval Singxning bashoratini voqeama-voqea ko‘ring, keyin «Kitobdan keyin nima bo‘ldi» bo‘limida haqiqiy tarix bilan solishtiring. Oxirida o‘zingiz qaror qiling.">
        <PolicyPendulum />
      </Lab>

      <Callout kind="life" title="maktab qoidasi">
        Maktabda telefonlarni dars paytida yig‘ib olish qoidasi kiritilgan deylik. Bir necha hafta hammasi joyida. Keyin bir o‘qituvchi yig‘ilgan telefonlardagi
        xabarlarni o‘qiganini bilib qolishsa, ota-onalar qoidani bekor qilishni talab qiladi. Keyinroq darsda telefon tufayli jiddiy janjal chiqsa — qoida yana
        qaytadi. Qoida qaysi tomonga og‘ishi odamlar ayni damda nimadan ko‘proq xavotirda ekaniga bog‘liq. Singxning mayatnigi xuddi shunday.
      </Callout>
    </Section>
  );
}

export function FreedomSection() {
  return (
    <Section id="ozod" number="XIV" title="Ish yopildi: ishonch tarmog‘i" lead="PGP qonuniy bo‘ldi — lekin kalit haqiqatan kimniki ekanini qanday bilamiz?">
      <p>
        1996-yilda, uch yillik tergovdan keyin, AQSh bosh prokuraturasi Zimmermannga qarshi ishni yopdi. Rasmiylar kech qolganini tushundi: PGP allaqachon Internetga
        «qochib» ketgan edi va Zimmermannni jazolash hech narsa bermasdi. Yana bir muammo bor edi: Zimmermannni yirik muassasalar, masalan, Massachusets texnologiya
        instituti (MIT) nashriyoti qo‘llab-quvvatlardi. Nashriyot PGP ni olti yuz sahifalik kitob sifatida chop etgan edi. Kitob butun dunyoga tarqatilayotgan edi,
        demak, Zimmermannni sudlash MIT nashriyotini ham sudlashni anglatardi. Rasmiylar Zimmermann oqlanib ketishi mumkinligidan ham cho‘chishdi. Sud jarayoni shaxsiy
        hayot huquqi haqida noqulay konstitutsiyaviy bahsga aylanib, shifrlashga xayrixohlikni yanada oshirishi mumkin edi.
      </p>

      <Callout kind="fact" title="kitobdan tashqari: kitob shaklidagi dastur">
        Nega dastur kitob qilib chop etildi? AQSh konstitutsiyasining birinchi tuzatishi so‘z va matbuot erkinligini himoya qiladi: bosma kitobni chetga olib chiqish
        taqiqlanmagan edi, kompyuter disketini esa — ha. Keyinchalik PGP manba kodi yana kitob ko‘rinishida qonuniy ravishda Yevropaga olib chiqildi, u yerda
        sahifalar skaner qilinib, dastur qaytadan yig‘ildi. Shu tariqa «qurol» qonuniy yo‘l bilan «kitob» bo‘lib chegaradan o‘tdi.
      </Callout>

      <p>
        Nihoyat PGP qonuniy mahsulotga, Zimmermann esa erkin odamga aylandi. Tergov uni kriptografiya uchun kurashuvchi qahramonga aylantirgan edi — dunyodagi har
        qanday marketing menejeri bu ish PGP ga keltirgan shuhrat va bepul reklamaga havas qilsa kerak. 1997-yil oxirida Zimmermann PGP ni Network Associates
        kompaniyasiga sotdi va uning katta hamkorlaridan biriga aylandi. PGP endi biznesga sotilsa-da, tijoriy maqsadda foydalanmaydigan shaxslar uchun bepulligicha
        qoldi. Boshqacha aytganda, shunchaki shaxsiy hayot huquqidan foydalanmoqchi bo‘lgan har kim PGP ni Internetdan tekinga yuklab olishi mumkin edi.
      </p>
      <p>
        PGP ning Zimmermann hal qilishi kerak bo‘lgan yana bir muammosi bor edi — 5-bobda ochiq qolgan savol. Alisa Bobning ochiq kalitini katalogdan oladi. Lekin
        katalogdagi «Bob» kaliti haqiqatan Bobnikimi? Agar Eva u yerga o‘z kalitini Bob nomi bilan joylab qo‘ysa, Alisa Bobga emas, Evaga yozgan bo‘ladi. PGP buni{" "}
        <Term def="PGP da kalitlarni markaziy idora emas, foydalanuvchilarning o‘zi tasdiqlaydigan tizim: men tekshirgan do‘stim imzolagan kalitga men ham ishonaman.">ishonch tarmog‘i</Term>{" "}
        bilan hal qildi: foydalanuvchilar o‘zlari tekshirgan kalitlarni raqamli imzo bilan tasdiqlaydi, boshqalar esa o‘zlari ishongan odamlarning imzosiga tayanadi.
      </p>

      <Lab title="Ishonch tarmog‘i" hint="Kalitlar serverida ikkita «Bob» kaliti bor. Alisa tanishlariga qanchalik ishonishini o‘zgartiring va qaysi kalit tasdiqlanishini kuzating. Bu laboratoriya kitobdan tashqari.">
        <WebOfTrust />
      </Lab>

      <Callout kind="life" title="«Bu kim?» deb so‘rash">
        Yangi raqamdan «Salom, bu men, telefonim almashdi, pul tashlab tur» degan xabar kelsa, tajribali odam darhol eski raqamga qo‘ng‘iroq qilib tekshiradi. PGP dagi
        «barmoq izini telefonda solishtirish» ham xuddi shu: kalitni boshqa, ishonchli kanal orqali tasdiqlash. Messenjerlardagi «xavfsizlik kodini tekshirish» funksiyasi
        ham shu g‘oyaning davomi.
      </Callout>
    </Section>
  );
}
