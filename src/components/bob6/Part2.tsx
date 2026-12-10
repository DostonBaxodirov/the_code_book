import { ExportKeyLength } from "@/components/interactive/ExportKeyLength";
import { HybridEnvelope } from "@/components/interactive/HybridEnvelope";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const PGP_STORY: StoryEvent[] = [
  { date: "1980-yillar oxiri", title: "Boulderdagi uy", text: "Zimmermann uyida, bo‘sh vaqtida oddiy kompyuter uchun tez va qulay RSA dasturini yig‘adi.", tone: "neutral" },
  {
    date: "1991-yil boshi",
    title: "Senat qonun loyihasi",
    text: "Jinoyatchilikka qarshi qonun loyihasida aloqa kompaniyalari hukumatga xabarlarning ochiq matnini bera olishi kerakligi haqida band paydo bo‘ladi. Bu har qanday kuchli shifrga tahdid edi.",
    tone: "bad",
  },
  { date: "1991, iyun", title: "PGP Internetda", text: "Zimmermann do‘stidan PGP ni Usenet e’lonlar taxtasiga joylashni so‘raydi. Endi uni dunyoning istalgan nuqtasida bepul yuklab olish mumkin.", tone: "good" },
  {
    date: "1991–1992",
    title: "Dunyo bo‘ylab",
    text: "Avval kriptografiya ishqibozlari, keyin kompyuter jurnallari, so‘ng inson huquqlari tashkilotlari PGP dan foydalana boshlaydi.",
    tone: "good",
  },
  {
    date: "1993, fevral",
    title: "Tergovchilar tashrifi",
    text: "Ikki hukumat tergovchisi Zimmermannning eshigini taqillatadi: shifrlash dasturi qonunda qurol-yarog‘ qatorida turadi, demak, uni litsenziyasiz chetga chiqarib bo‘lmaydi.",
    tone: "bad",
  },
  { date: "1993–1996", title: "Uch yillik surishtiruv", text: "Sud hay’ati tergovi davom etadi. Zimmermann «qurol sotuvchisi»da ayblanish xavfi ostida yashaydi.", tone: "bad" },
  { date: "1996, yanvar", title: "Ish yopildi", text: "AQSh bosh prokuraturasi ishni yopadi: PGP allaqachon butun dunyoga tarqalgan edi.", tone: "good" },
  { date: "1997, oxiri", title: "Network Associates", text: "Zimmermann PGP ni Network Associates kompaniyasiga sotadi. Shaxsiy foydalanuvchilar uchun u bepulligicha qoladi.", tone: "neutral" },
];

export function HybridSection() {
  return (
    <Section id="gibrid" number="V" title="Zimmermannning hiylasi: RSA + IDEA" lead="Uzun xat — tez shifr bilan, qisqa kalit — sekin, lekin xavfsiz RSA bilan.">
      <p>
        Shifrlashni tezlashtirish uchun Zimmermann chiroyli hiyla ishlatdi: asimmetrik RSA ni eski, «an’anaviy» simmetrik shifrlash bilan birlashtirdi. Simmetrik
        shifr asimmetrik shifr kabi xavfsiz bo‘lishi mumkin va u ancha tez ishlaydi. Uning yagona kamchiligi — kalitni yetkazish: kalit yuboruvchidan qabul qiluvchiga
        xavfsiz olib borilishi kerak. Mana shu yerda RSA yordamga keladi — chunki RSA yordamida simmetrik kalitning o‘zini shifrlash mumkin.
      </p>
      <p>
        Zimmermann quyidagi ssenariyni tasavvur qildi. Alisa Bobga shifrlangan xat yubormoqchi. Avval u xatni simmetrik shifr bilan shifrlaydi — Zimmermann buning
        uchun{" "}
        <Term def="International Data Encryption Algorithm — 1990-yillar boshida Shveytsariyada yaratilgan 128 bitli kalitli simmetrik blok shifr.">IDEA</Term>{" "}
        shifrini taklif qildi. IDEA bilan shifrlash uchun Alisa kalit tanlashi kerak, Bob esa xatni ochishi uchun shu kalitni qandaydir yo‘l bilan olishi kerak. Alisa
        bu muammoni shunday hal qiladi: Bobning RSA ochiq kalitini topib, u bilan IDEA kalitini shifrlaydi. Natijada Alisa Bobga ikki narsa yuboradi: IDEA bilan
        shifrlangan xat va RSA bilan shifrlangan IDEA kaliti. Bob avval yopiq RSA kaliti bilan IDEA kalitini ochadi, keyin IDEA kaliti bilan xatni ochadi.
      </p>
      <p>
        Bu chalkash tuyulishi mumkin, lekin afzalligi katta: hajmi katta bo‘lishi mumkin bo‘lgan xat tez simmetrik shifr bilan, faqat qisqa IDEA kaliti esa sekin
        asimmetrik shifr bilan shifrlanadi. Zimmermann RSA va IDEA ning bu murakkab birikmasini PGP ichiga joylashtirmoqchi edi, qulay interfeys esa foydalanuvchini
        bu «gayka-boltlar» bilan ovora qilmasligi kerak edi.
      </p>

      <Lab title="Ikki bo‘lmali konvert" hint="Qadamlarni birma-bir bosing: Alisa xatini yozadi, dastur seans kalitini tanlaydi, xatni tez shifr bilan, kalitni esa Bobning RSA kaliti bilan yopadi. Pastdagi tezlik poygasida xat uzunligini o‘zgartirib ko‘ring.">
        <HybridEnvelope />
      </Lab>

      <Callout kind="life" title="seyf va kichik quti">
        Tasavvur qiling, siz do‘stingizga bir yashik hujjat yubormoqchisiz. Har bir varaqni alohida seyfga qulflash juda uzoq va qimmat. Buning o‘rniga hamma
        hujjatlarni bitta oddiy qulfli yashikka solasiz, yashikning kalitini esa kichkina, lekin juda mustahkam qutiga qulflab, yashikka bog‘laysiz. Kichik qutini faqat
        do‘stingiz ocha oladi. PGP — aynan shu: katta yashik — IDEA, kichik mustahkam quti — RSA.
      </Callout>

      <Callout kind="fact" title="bugun ham shunday">
        Zimmermannning gibrid g‘oyasi bugungi deyarli barcha xavfsiz tizimlarda yashaydi. Brauzerdagi qulf belgisi, messenjerlar, Wi-Fi va bank ilovalari ham sekin
        ochiq kalitli kriptografiyani faqat qisqa seans kalitini kelishish uchun ishlatadi. Qolgan hamma narsa tez simmetrik shifr bilan yopiladi — bugun odatda AES.
      </Callout>
    </Section>
  );
}

export function InternetSection() {
  return (
    <Section id="internet" number="VI" title="PGP erkinlikka chiqadi" lead="Taqiqlanishidan oldin hammaning qo‘liga yetib borishi kerak edi.">
      <p>
        1991-yil yoziga kelib Zimmermann PGP ni tayyor mahsulotga aylantirishga yaqin qolgan edi. Bitta muammo qolgandi: AQSh Senatining 1991-yilgi jinoyatchilikka
        qarshi keng qamrovli qonun loyihasi. Unda Kongress fikriga ko‘ra elektron aloqa xizmatlari va uskunalarini ishlab chiqaruvchilar qonun ruxsat bergan holda
        hukumatga ovoz, ma’lumot va boshqa xabarlarning ochiq matnini olish imkonini ta’minlashi kerakligi aytilgan edi. Senat raqamli texnologiyalar, masalan, uyali
        telefonlar politsiyaning tinglash imkoniyatini yo‘qqa chiqarishidan xavotirda edi. Lekin bu band kompaniyalarni tinglash imkoniyatini kafolatlashga majburlash
        bilan birga, har qanday xavfsiz shifrlashga ham tahdid solardi.
      </p>
      <p>
        RSA Data Security, aloqa sanoati va fuqarolik erkinliklari tashkilotlarining birgalikdagi harakati bu bandni olib tashlashga majbur qildi. Ammo hamma buni
        vaqtinchalik tanaffus deb bildi. Zimmermann ertami-kechmi hukumat PGP kabi shifrlashni amalda taqiqlaydigan qonunni yana kiritishidan qo‘rqardi. U PGP ni
        sotmoqchi edi, endi esa rejasini qayta ko‘rib chiqdi: hukumat uni taqiqlashini kutib o‘tirgandan ko‘ra, kech bo‘lmasdan hammaning qo‘liga yetkazish muhimroq.
        1991-yil iyunida u keskin qadam tashladi — do‘stidan PGP ni{" "}
        <Term def="1980-yillardan mavjud bo‘lgan, mavzular bo‘yicha bo‘lingan butun dunyo e’lonlar taxtasi tarmog‘i — Internetdagi forumlarning ajdodi.">Usenet</Term>{" "}
        e’lonlar taxtasiga joylashni so‘radi. PGP shunchaki dastur edi, demak, uni istalgan odam bepul yuklab olishi mumkin edi. PGP endi Internetda erkin edi.
      </p>

      <Lab title="PGP tarixi" hint="Nuqtalarni bosib yoki tugmalar bilan PGP ning Boulderdagi uydan butun dunyoga yo‘lini kuzating.">
        <StoryTimeline events={PGP_STORY} />
      </Lab>

      <p>
        Avvaliga PGP faqat kriptografiya ishqibozlari orasida shov-shuv bo‘ldi. Keyin uni Internetning kengroq muxlislari yuklab ola boshladi. So‘ng kompyuter
        jurnallari avval qisqa xabarlar, keyin butun sahifali maqolalar chop etdi. Asta-sekin PGP raqamli dunyoning eng chekka burchaklariga ham yetib bordi. Masalan,
        butun dunyodagi inson huquqlari tashkilotlari hujjatlarini PGP bilan shifrlay boshladi — toki ma’lumotlar inson huquqlarini buzishda ayblanayotgan rejimlar
        qo‘liga tushmasin.
      </p>
      <p>
        Zimmermann o‘z ixtirosi uchun minnatdorchilik xatlari ola boshladi. Uning aytishicha, Birmadagi qarshilik guruhlari PGP ni o‘rmondagi o‘quv lagerlarida
        ishlatgan. Ilgari qo‘lga tushgan hujjatlar butun oilalarning hibsga olinishi, qiynoqqa solinishi va qatl etilishiga olib kelgani uchun, PGP ularning ruhini
        ko‘targan. Rossiyada siyosiy inqiroz avjiga chiqqan kunlarning birida Zimmermannga Latviya orqali shunday mazmundagi xat keldi: «Fil, bilib qo‘y: hech qachon
        bo‘lmasin, lekin agar Rossiyada diktatura hokimiyatni egallasa, sening PGP ing endi Boltiqdan Uzoq Sharqqacha tarqalgan va kerak bo‘lsa, demokratik odamlarga
        yordam beradi. Rahmat».
      </p>

      <Callout kind="fact" title="kitobdan tashqari">
        PGP ning aynan 1991-yil iyunida chiqqan 1.0 versiyasi bugungi ochiq standartning ajdodi. 1990-yillar oxirida PGP formati <b>OpenPGP</b> nomi bilan Internet
        standartiga aylandi, 1999-yilda esa uning bepul va ochiq kodli muqobili — <b>GnuPG</b> chiqdi. Jurnalistlar, dasturchilar va inson huquqlari faollari ulardan
        hozir ham foydalanadi.
      </Callout>
    </Section>
  );
}

export function MunitionsSection() {
  return (
    <Section id="qurol" number="VII" title="Dastur — qurolmi?" lead="Zimmermannni raketa va pulemyotlar qatorida «qurol sotuvchisi»da aybladilar.">
      <p>
        Zimmermann butun dunyoda muxlis orttirayotgan bir paytda vatanida unchalik yoqmasdi. 1993-yil fevralida ikki hukumat tergovchisi uning uyiga keldi. Sababi:
        AQSh hukumati shifrlash dasturlarini raketalar, minomyotlar va pulemyotlar bilan bir qatorda <strong>qurol-yarog‘</strong> ta’rifiga kiritgan edi. Demak, PGP
        ni Davlat departamenti litsenziyasisiz chetga olib chiqib bo‘lmasdi. Boshqacha aytganda, Zimmermann PGP ni Internet orqali chetga chiqargani uchun qurol
        sotuvchisi sifatida ayblandi. Keyingi uch yil davomida u sud hay’ati tergovining ob’ekti bo‘ldi va hukumat amaldorlari uni ta’qib qildi.
      </p>

      <Reveal>
        <div className="my-8 grid gap-3 font-sans sm:grid-cols-3">
          {[
            { t: "Raketa", d: "Qurol-yarog‘ ro‘yxatida" },
            { t: "Pulemyot", d: "Qurol-yarog‘ ro‘yxatida" },
            { t: "Shifrlash dasturi", d: "Qurol-yarog‘ ro‘yxatida (!)" },
          ].map((x, i) => (
            <div key={x.t} className={`rounded-xl border p-4 text-center ${i === 2 ? "border-crimson/40 bg-rose-50/70" : "border-ink/10 bg-paper-2/60"}`}>
              <p className="font-display text-lg font-bold text-ink">{x.t}</p>
              <p className={`mt-1 text-xs ${i === 2 ? "text-crimson" : "text-ink-soft"}`}>{x.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <p>
        Eksport cheklovlari 1990-yillarning butun dasturiy sanoatiga ta’sir qildi. Amerika kompaniyalari chetga faqat qasddan zaiflashtirilgan — qisqa kalitli —
        shifrlash dasturlarini sotishi mumkin edi. Kalit qanchalik qisqa bo‘lsa, uni hamma variantlarni sinab chiqish yo‘li bilan shuncha tez topish mumkin. Har bir
        qo‘shimcha bit esa ishni ikki baravar qiyinlashtiradi.
      </p>

      <Lab title="Kalit uzunligi va buzish vaqti" hint="Kalit uzunligini va hujumchini tanlang. 40 bitli «eksport» kaliti bilan PGP dagi 128 bitli kalitni solishtiring. Bu laboratoriya kitobdan tashqari.">
        <ExportKeyLength />
      </Lab>

      <Callout kind="fact" title="kitobdan tashqari: «Bu futbolka — qurol»">
        1990-yillar o‘rtasida faollar eksport qoidalarining bema’niligini ko‘rsatish uchun ustiga RSA algoritmi bir necha qatorlik dastur sifatida bosilgan futbolkalar
        tayyorlashdi. Futbolkada «Bu kiyim AQSh qonunlariga ko‘ra qurol hisoblanadi» degan ogohlantirish ham bor edi. Bunday futbolka kiygan amerikalik chet elga
        uchsa, nazariy jihatdan «qurol eksport qilgan» bo‘lardi. Cheklovlarning aksariyati 2000-yilda olib tashlandi.
      </Callout>
    </Section>
  );
}
