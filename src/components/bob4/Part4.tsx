import { CartoucheSolver } from "@/components/interactive/CartoucheSolver";
import { RamsesRebus } from "@/components/interactive/RamsesRebus";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const HIERO_STORY: StoryEvent[] = [
  { date: "1652", title: "Kirxerning lug‘ati", text: "Iyerogliflar rasmli yozuv deb e’lon qilinadi. Bu xato ikki asr davomida tadqiqotchilarni adashtiradi.", tone: "bad" },
  { date: "1799", title: "Rozetta toshi topiladi", text: "Napoleon askarlari uch yozuvli toshni topishadi — tayyor krib.", tone: "good" },
  { date: "1800", title: "Furye va o‘n yoshli bola", text: "Matematik Furye kichkina Shampolyonga Misr yodgorliklarini ko‘rsatadi. Bola bir kun ularni o‘qishga va’da beradi." },
  { date: "1802", title: "Tosh Londonda", text: "Taslim bo‘lish shartnomasiga ko‘ra tosh inglizlarga o‘tadi va Britaniya muzeyiga joylashadi." },
  { date: "1814", title: "Yang va kartush", text: "Tomas Yang Ptolemey va Berenika ismlaridagi belgilarning yarmiga yaqinini to‘g‘ri o‘qiydi.", tone: "good" },
  { date: "1819", title: "Yang to‘xtaydi", text: "Yang tovushlar faqat chet el ismlari uchun ishlatilgan deb hisoblab, ishni ensiklopediya maqolasi bilan yakunlaydi.", tone: "bad" },
  { date: "1822", title: "«Je tiens l’affaire!»", text: "Shampolyon Kleopatra, Iskandar va nihoyat Ramzes ismlarini o‘qiydi: iyerogliflar tovushlarni bildiradi.", tone: "good" },
  { date: "1824", title: "«Précis du système hiéroglyphique»", text: "Shampolyon barcha natijalarini kitob qilib chiqaradi. O‘n to‘rt asrdan keyin fir’avnlar tarixini ularning o‘z kotiblari yozgan holda o‘qish mumkin bo‘ladi.", tone: "good" },
  { date: "1828 — 1829", title: "Misrga safar", text: "O‘n sakkiz oy davomida Shampolyon ibodatxona yozuvlarini o‘z ko‘zi bilan ko‘rib, harfma-harf o‘qiydi.", tone: "good" },
  { date: "4-mart, 1832", title: "Shampolyon vafot etadi", text: "Og‘ir insultdan keyin, atigi 41 yoshida. Uning kashfiyoti esa misrshunoslik ilmini boshlab beradi.", tone: "bad" },
];

const PRINCIPLES = [
  { t: "Til — kopt tili", d: "Iyerogliflar kopt tilining ajdodini ifodalaydi. Shuning uchun Shampolyonning kopt tilini bilishi hal qiluvchi bo‘ldi." },
  { t: "Semagrammalar", d: "Ba’zi so‘zlar rasm bilan yoziladi: quyosh rasmi — «quyosh» so‘zi." },
  { t: "Rebus", d: "Ba’zi uzun so‘zlar to‘liq yoki qisman rebus usulida — tovushi mos rasmlar bilan yoziladi." },
  { t: "Fonetik alifbo", d: "Yozuvning asosiy qismi tovushlarni bildiruvchi belgilardan iborat. Shampolyon fonetikani iyerogliflarning «joni» deb atadi." },
];

export function ChampollionSection() {
  return (
    <Section id="shampolyon" number="XVI" title="Shampolyon: Kleopatra va Iskandar" lead="O‘n yoshida bergan va’dasini o‘ttiz bir yoshida bajargan olim.">
      <p>
        Bu orada Fransiyada iste’dodli yosh tilshunos <strong>Jan-Fransua Shampolyon</strong> Yang g‘oyalarini mantiqiy yakuniga yetkazishga tayyor edi. U hali
        o‘ttiz yoshga ham to‘lmagan bo‘lsa-da, qariyb yigirma yildan beri iyerogliflar bilan band edi. Bu ishtiyoq 1800-yilda boshlangan: Napoleonning
        «pekines kuchuklari»dan biri, frantsuz matematigi <strong>Jan-Batist Furye</strong> o‘n yoshli Shampolyonga g‘alati yozuvlar bilan bezatilgan Misr
        yodgorliklari to‘plamini ko‘rsatdi. Furye bu sirli yozuvni hech kim o‘qiy olmasligini aytganida, bola bir kun albatta bu sirni ochishga va’da berdi.
      </p>
      <p>
        Atigi yetti yildan keyin, o‘n yetti yoshida u «Fir’avnlar davridagi Misr» nomli ma’ruza qildi. Ma’ruza shu qadar yangi edi-ki, uni darhol Grenobl
        akademiyasi a’zoligiga saylashdi. O‘smirligida professor bo‘lganini eshitib, Shampolyon hayajondan hushidan ketdi.
      </p>
      <p>
        U tengdoshlarini hayratda qoldirishda davom etdi: iyerogliflarga hujum uchun qurollanish maqsadida lotin, yunon, ibroniy, efiop, sanskrit, zend, pahlaviy,
        arab, suriya, xaldey, fors va xitoy tillarini o‘rgandi. Uning bu ishga naqadar berilib ketganini 1808-yildagi voqea yaxshi ko‘rsatadi. Ko‘chada eski
        tanishi unga mashhur misrshunos <strong>Aleksandr Lenuar</strong> iyerogliflarni to‘liq ochganini aytib qoldi. Shampolyon shu zahoti yiqilib tushdi —
        hushdan ketishga uning alohida «iste’dodi» bor edi. Uning butun hayoti qadimgi misrliklar yozuvini birinchi bo‘lib o‘qishga bog‘liq edi. Baxtiga,
        Lenuarning «tarjimalari» Kirxernikidek xayoliy chiqdi va jumboq ochiqligicha qoldi.
      </p>
      <p>
        1822-yilda Shampolyon Yangning usulini boshqa kartushlarga qo‘lladi. Ingliz tabiatshunosi <strong>Uilyam Benks</strong> yunoncha va iyeroglif yozuvli
        obeliskni Dorsetga olib kelgan va ikki tilli yozuvlarning litografiyasini nashr qilgan edi. Unda Ptolemey va Kleopatra kartushlari bor edi. Shampolyon
        nusxani qo‘lga kiritib, alohida iyerogliflarga tovush qiymatlarini berib chiqdi.
      </p>
      <p>
        p, t, o, l va e harflari ikkala ismda ham bor. Ulardan to‘rttasi ikkala ismda bir xil belgi bilan yozilgan, faqat <strong>t</strong> farq qiladi.
        Shampolyon t tovushini ikki xil iyeroglif bildirishi mumkin, deb hisobladi — xuddi inglizchada k tovushini c ham, k ham bildirgani kabi (<em>cat</em> va{" "}
        <em>kid</em>).
      </p>

      <Callout kind="uz" title="bir tovush — bir necha harf">
        Eski o‘zbek yozuvida ham «s» tovushi uchun uchta harf bo‘lgan: س (sin), ص (sod) va ث (se). Ular arab tilida farq qilgan, o‘zbekchada esa bir xil
        o‘qilgan. Arab yozuvini o‘rgangan o‘quvchi buni Shampolyon kabi qabul qilishi kerak edi: bitta tovushni bir necha belgi bildirishi mumkin, qaysi biri
        yozilishi esa an’anaga bog‘liq.
      </Callout>

      <p>
        Muvaffaqiyatdan ruhlangan Shampolyon ikki tilli tarjimasi bo‘lmagan kartushlarga o‘tdi va iloji boricha Ptolemey va Kleopatra ismlaridan olingan tovush
        qiymatlarini qo‘yib chiqdi. Uning birinchi sirli kartushida qadimgi dunyoning eng buyuk ismlaridan biri yashiringan edi.
      </p>

      <Lab title="Shampolyon kabi o‘qing" hint="Kartushdan kartushga o‘ting: har bir o‘qilgan ism tovushlar lug‘atingizni boyitadi. Belgini yoki pastdagi katakchani tanlab, tovushini bosing.">
        <CartoucheSolver />
      </Lab>

      <p>
        Shampolyonga kartush <em>a-l-?-s-e-?-t-r-?</em> deb o‘qilishi ayon bo‘ldi. Bu <em>alksentrs</em> — yunoncha Aleksandros, ya’ni Iskandar edi.
        Shampolyon yana bir narsani payqadi: kotiblar unlilarni yoqtirmagan va ko‘pincha ularni tushirib qoldirgan. Ular o‘quvchi yetishmayotgan unlilarni
        o‘zi qo‘shib o‘qiy oladi, deb hisoblagan.
      </p>

      <Callout kind="life" title="«slm, qlsn?»">
        Messenjerda «slm, qlsn? rhmt, yxshman» deb yozasiz va do‘stingiz bemalol «salom, qalaysan? rahmat, yaxshiman» deb o‘qiydi. Misr kotiblari ham shunday
        qilgan: unlilarni tashlab ketishgan, chunki tilni biladigan odam ularni o‘zi qo‘shib o‘qiydi. Arab yozuvida ham qisqa unlilar odatda yozilmaydi. Lekin
        tilni bilmagan begona uchun «slm» shunchaki uchta harf — Shampolyon aynan shu bo‘shliqlarni to‘ldirishi kerak edi.
      </Callout>

      <p>
        Yana uchta iyeroglifni o‘zlashtirgan yosh olim boshqa yozuvlarni ham o‘rganib, bir qator kartushlarni o‘qidi. Lekin bu yutuqlarning hammasi Yang ishining
        davomi edi, xolos. Iskandar va Kleopatra kabi barcha ismlar hamon chet elliklarniki edi. Bu esa tovushli yozuv faqat an’anaviy Misr lug‘atida yo‘q
        so‘zlar uchun ishlatilgan, degan nazariyani qo‘llab-quvvatlardi.
      </p>
    </Section>
  );
}

export function RamsesSection() {
  return (
    <Section id="ramzes" number="XVII" title="«Je tiens l’affaire!» — Ramzes" lead="Quyosh rasmi qadimgi Misr tilining sirini ochdi.">
      <p>
        1822-yil 14-sentabrda Shampolyon <strong>Abu-Simbel</strong> ibodatxonasidagi bo‘rtma tasvirlarning nusxalarini oldi. Undagi kartushlar yunon-rim
        hukmronligidan oldingi davrga oid edi. Ularning ahamiyati katta edi: ular an’anaviy Misr ismlarini o‘z ichiga oladigan darajada qadimiy bo‘lsa-da,
        baribir tovushlar bilan harflab yozilgan edi. Bu tovushli yozuv faqat chet el ismlari uchun ishlatilgan, degan nazariyaga qarshi aniq dalil edi.
      </p>
      <p>
        Shampolyon atigi to‘rtta iyeroglifdan iborat kartushga e’tibor qaratdi. Birinchi ikki belgi noma’lum edi, oxiridagi takrorlangan juftlik esa avvalgi
        kartushlardan ma’lum: ikkalasi ham «s». Demak, kartush <em>?-?-s-s</em> deb o‘qiladi. Shu yerda Shampolyon o‘zining ulkan til bilimini ishga soldi.
      </p>
      <p>
        Qadimgi Misr tilining bevosita davomchisi bo‘lgan kopt tili XI asrda tirik til sifatida yo‘qolgan edi. Lekin u kopt xristian cherkovining ibodat
        tilida «qotib qolgan» holda saqlanib qolgandi. Shampolyon kopt tilini o‘smirligida o‘rgangan va shu qadar yaxshi bilardiki, kundaligini ham shu tilda
        yozardi. Ammo shu paytgacha u iyerogliflarning tili ham kopt tili bo‘lishi mumkinligi haqida o‘ylamagan edi.
      </p>
      <p>
        Kartushdagi birinchi belgi quyosh tasviri edi. Shampolyon bu semagramma — ya’ni quyosh rasmi «quyosh» so‘zini bildiradi, deb taxmin qildi. So‘ng
        dahoga xos fahm bilan uning tovushini kopt tilidagi «quyosh» so‘zi — <strong>ra</strong> deb oldi. Natijada <em>ra-?-s-s</em> chiqdi. Bunga faqat
        bitta fir’avn ismi mos kelardi. Tushib qolgan unlilarni qo‘shib, yetishmayotgan harfni «m» deb olsa, bu eng buyuk va eng qadimgi fir’avnlardan biri —{" "}
        <strong>Ramzes</strong>ning ismi bo‘lardi.
      </p>
      <p>
        Sehr buzildi: hatto qadimiy an’anaviy ismlar ham tovushlar bilan yozilgan ekan. Shampolyon akasining xonasiga yugurib kirib, «Je tiens l’affaire!» —
        «Topdim!» deb qichqirdi. Lekin iyerogliflarga bo‘lgan ishtiyoqi yana ustun keldi: u yiqilib tushdi va besh kun to‘shakdan turolmadi.
      </p>
      <p>
        Shampolyon kotiblar ba’zan{" "}
        <Term def="So‘zni bo‘g‘inlarga ajratib, har bir bo‘g‘inni tovushi mos rasm bilan ifodalash. Masalan, tosh + baqa rasmi = «toshbaqa».">rebus</Term>{" "}
        tamoyilidan foydalanganini ko‘rsatdi. Rebusda uzun so‘zlar tovush qismlariga ajratiladi va har bir qism rasm bilan beriladi. Masalan, inglizcha{" "}
        <em>belief</em> (ishonch) so‘zini <em>be-lief</em> deb ikki bo‘g‘inga ajratib, «bee» (ari) va «leaf» (barg) rasmlari bilan yozish mumkin. Shampolyon
        topgan misolda faqat birinchi bo‘g‘in (ra) rebus-rasm — quyosh bilan berilgan, qolgan qismi esa odatdagidek harflab yozilgan.
      </p>

      <Lab title="Ramzes va rebuslar" hint="Avval quyosh belgisini turli tillarda o‘qib ko‘ring. Keyin o‘zbekcha rebuslarni yeching: rasmlarning nomini qo‘shib, yangi so‘z hosil qiling.">
        <RamsesRebus />
      </Lab>

      <p>
        Ramzes kartushidagi quyosh semagrammasining ahamiyati juda katta, chunki u kotiblar qaysi tilda gapirganini aniq ko‘rsatadi. Masalan, ular yunoncha
        gapira olmagan: aks holda kartush «helios-meses» deb o‘qilardi, chunki yunoncha «quyosh» — <em>helios</em>. Kartush faqat kotiblar kopt tilining biror
        shaklida gapirgandagina ma’noga ega: «ra-meses».
      </p>
      <p>
        Bu bor-yo‘g‘i yana bitta kartush edi, lekin uning ochilishi iyerogliflarning to‘rtta asosiy tamoyilini aniq ko‘rsatdi:
      </p>

      <Reveal>
        <div className="my-8 grid gap-3 font-sans sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <div key={p.t} className="rounded-xl border border-ink/10 bg-paper-2/60 p-5">
              <p className="font-display text-3xl font-bold text-gold/60">{i + 1}</p>
              <p className="mt-1 font-semibold text-ink">{p.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{p.d}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function LegacySection() {
  return (
    <Section id="meros" number="XVIII" title="Iyerogliflarning «joni» va Shampolyon merosi" lead="O‘n to‘rt asrlik sukutdan keyin fir’avnlar yana gapirdi.">
      <p>
        Kopt tilini chuqur bilgani tufayli Shampolyon kartushlardan tashqariga chiqib, iyerogliflarni to‘siqsiz va jadal o‘qiy boshladi. Ikki yil ichida u
        iyerogliflarning ko‘pchiligi uchun tovush qiymatini aniqladi. Ba’zi belgilar ikki, hatto uchta undoshning birikmasini bildirishini ham topdi. Bu
        kotiblarga tanlov imkonini berardi: so‘zni bir nechta oddiy belgi bilan yoki bir-ikkita ko‘p undoshli belgi bilan yozish mumkin edi.
      </p>
      <p>
        Shampolyon dastlabki natijalarini Fransiya Yozuvlar akademiyasining doimiy kotibi janob Dasyega maktubda yubordi. 1824-yilda, o‘ttiz to‘rt yoshida esa
        barcha yutuqlarini «Précis du système hiéroglyphique» («Iyeroglif tizimining qisqacha bayoni») kitobida e’lon qildi. O‘n to‘rt asrda birinchi marta
        fir’avnlar tarixini ularning o‘z kotiblari yozgan holda o‘qish mumkin bo‘ldi. Tilshunoslar uchun esa til va yozuvning uch ming yildan ortiq davrdagi
        rivojlanishini o‘rganish imkoniyati paydo bo‘ldi: iyerogliflarni miloddan avvalgi III mingyillikdan milodiy IV asrgacha kuzatib borish mumkin edi.
      </p>
      <p>
        Bir necha yil davomida siyosat va hasad Shampolyonning buyuk yutug‘i umume’tirof etilishiga xalaqit berdi. Tomas Yang uning eng achchiq tanqidchisi edi.
        Ba’zan Yang iyerogliflar asosan fonetik ekanini inkor qildi, ba’zan esa buni tan olib, bu xulosaga Shampolyondan oldin o‘zi kelganini, frantsuz esa
        faqat bo‘shliqlarni to‘ldirganini aytib nolidi. Yangning adovati ko‘p jihatdan Shampolyon uning hissasini tan olmagani bilan bog‘liq edi. Holbuki, to‘liq
        deshifrlashga aynan Yangning dastlabki yutug‘i turtki bergan bo‘lishi ehtimoldan xoli emas.
      </p>

      <Callout kind="life" title="manbaga havola">
        Guruh loyihasida bir talaba hamma tayyorgarlikni qiladi, ikkinchisi esa ishni yakunlab, taqdimotda yolg‘iz o‘zi gapiradi. Tanish holat? Ilm-fanda bu
        muammoni hal qilish uchun havola qoidasi bor: o‘zingizdan oldingilarning ishiga albatta havola berasiz. Shampolyon Yangni tilga olganida, ehtimol,
        o‘n yillik achchiq bahs bo‘lmasdi.
      </Callout>

      <p>
        1828-yil iyulida Shampolyon Misrga birinchi ekspeditsiyasiga jo‘nadi va u o‘n sakkiz oy davom etdi. Bu ilgari faqat chizmalarda ko‘rgan yozuvlarni o‘z
        ko‘zi bilan ko‘rish uchun ajoyib imkoniyat edi. O‘ttiz yil oldin Napoleon ekspeditsiyasi ibodatxonalardagi iyerogliflar ma’nosini taxmin qilib
        adashgan bo‘lsa, endi Shampolyon ularni harfma-harf o‘qib, to‘g‘ri talqin qila olardi.
      </p>
      <p>
        U Misrga o‘z vaqtida borgan edi. Uch yildan keyin, ekspeditsiya yozuvlari, chizmalari va tarjimalarini tartibga solib bo‘lgach, uni og‘ir insult
        yengdi. Butun umri davomida bo‘lgan hushdan ketishlar, ehtimol, jiddiyroq kasallikning alomati bo‘lgan va o‘ta berilib ishlash uni yanada
        og‘irlashtirgan. Shampolyon 1832-yil 4-martda, qirq bir yoshida vafot etdi.
      </p>

      <Lab title="Iyerogliflar qanday ochildi" hint="Kirxerdan Shampolyongacha — ikki asrlik yo‘l.">
        <StoryTimeline events={HIERO_STORY} />
      </Lab>
    </Section>
  );
}
