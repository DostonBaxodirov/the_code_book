import { ColumnAligner } from "@/components/interactive/ColumnAligner";
import { DifferenceEngine } from "@/components/interactive/DifferenceEngine";
import { KasiskiExplorer } from "@/components/interactive/KasiskiExplorer";
import { RepeatAlignment } from "@/components/interactive/RepeatAlignment";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const BABBAGE_FACTS = [
  { t: "Spidometr", d: "Tezlikni o‘lchaydigan asbob." },
  { t: "Sigir haydagich", d: "Parovoz oldiga o‘rnatiladigan, relsdagi mollarni chetga suradigan moslama." },
  { t: "Daraxt halqalari", d: "Halqa qalinligi o‘sha yilgi ob-havoga bog‘liqligini, demak qadimgi iqlimni daraxtdan o‘qish mumkinligini birinchi tushungan." },
  { t: "O‘lim jadvallari", d: "Bugungi sug‘urta sohasining asosiy vositasi bo‘lgan statistik jadvallar tuzgan." },
];

export function Babbage() {
  return (
    <Section
      id="bebbij"
      number="V"
      title="Janob Bebbij"
      lead="Kompyuterning otasi va XIX asrning eng g‘aroyib shifr buzuvchisi."
    >
      <p>
        XIX asr kriptoanalizidagi eng qiziqarli siymo — <strong>Charlz Bebbij</strong>, zamonaviy kompyuterning
        loyihasini chizgan g‘alati ingliz dahosi. U 1791-yilda Londonning badavlat bankiri Benjamin Bebbij oilasida
        tug‘ilgan. Charlz otasining roziligisiz uylangach, oila boyligidan mahrum bo‘ldi. Shunda ham yetarli mablag‘i
        bor edi va u «sayyor olim» sifatida yashadi: qaysi muammo qiziqtirsa, o‘sha bilan shug‘ullandi.
      </p>

      <Reveal>
        <div className="my-8 grid gap-3 font-sans sm:grid-cols-2">
          {BABBAGE_FACTS.map((f) => (
            <div key={f.t} className="rounded-xl border border-ink/10 bg-paper-2/60 p-4">
              <p className="font-semibold text-crimson">{f.t}</p>
              <p className="mt-1 text-sm text-ink-soft">{f.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <p>
        Hayotidagi burilish 1821-yilda yuz berdi. Bebbij astronom Jon Gershel bilan birga matematik jadvallarni
        tekshirayotgan edi. Bunday jadvallar astronomiya, muhandislik va dengizda yo‘l topish hisob-kitoblarining
        asosi edi. Ulardagi xatolar soni ikkalasini dahshatga soldi. Dengizda kenglik va uzunlikni aniqlash uchun
        tuzilgan bitta jadvalning o‘zida mingdan ortiq xato bor edi. Ko‘plab kema halokatlari va muhandislik
        falokatlarida aynan noto‘g‘ri jadvallar ayblangan.
      </p>
      <p>
        Jadvallar qo‘lda hisoblanar, xatolar esa oddiy inson xatosi edi. Shunda Bebbijning ko‘nglidan bu hisoblarni
        bug‘ mashinasi bajarsa qaniydi, degan fikr o‘tadi. Shu tariqa ulkan loyiha boshlandi. 1823-yilda u yigirma
        besh mingta aniq detaldan iborat <strong>1-farqlar mashinasi</strong>ni loyihaladi. Uni hukumat puliga qurish
        rejalashtirilgan edi.
      </p>

      <Lab
        title="Farqlar mashinasi"
        hint="Mashina murakkab formulalarni ko‘paytirishsiz hisoblaydi: har bir g‘ildirak o‘ng tomondagi qo‘shnisining qiymatini o‘ziga qo‘shadi, xolos. Dastakni burab, jadval qanday o‘sishini kuzating."
      >
        <DifferenceEngine />
      </Lab>

      <p>
        Bebbij zo‘r ixtirochi edi, lekin boshlagan ishini oxiriga yetkazishni unchalik eplay olmasdi. O‘n yillik
        mehnatdan so‘ng u birinchi mashinani tashlab, butunlay yangi loyiha — 2-farqlar mashinasi ustida ish boshladi.
        Hukumat esa unga ishonchini yo‘qotdi va loyihadan voz kechdi. Shu paytgacha unga 17 470 funt sterling, ya’ni
        ikkita harbiy kema qurishga yetadigan pul sarflangan edi. Bebbij keyinchalik achchiq hazil bilan yozgan:
        inglizga kartoshka archiydigan mashina haqida gapirsangiz, uni imkonsiz deydi; ko‘z oldida kartoshka
        archib ko‘rsatsangiz, ananasni kesa olmaydi-ku, deb foydasiz deb topadi.
      </p>

      <Callout kind="fact" title="«ombor» va «tegirmon»">
        <p>
          Mablag‘ yetishmagani uchun 2-mashina ham qurilmay qoldi. Fojiasi shundaki, u <b>Analitik mashina</b> sari bir
          qadam edi. Analitik mashina faqat bitta turdagi jadvalni emas, berilgan ko‘rsatmalarga qarab turli
          masalalarni yechishi kerak edi. Unda «ombor» (xotira) va «tegirmon» (protsessor) bo‘lib, u qaror qabul qilishi
          va amallarni takrorlashi mumkin edi. Bugungi dasturchilar bularni <span className="font-mono">IF … THEN</span>{" "}
          va <span className="font-mono">LOOP</span> deb ataydi.
        </p>
      </Callout>

      <p>
        Bir asr o‘tib, Ikkinchi jahon urushida Bebbij g‘oyasining elektron shakllari kriptoanalizga ulkan ta’sir
        ko‘rsatadi. Lekin Bebbij o‘z hayotida ham shifr buzishga beqiyos hissa qo‘shdi:{" "}
        <strong>u Vijener shifrini buzdi</strong>. Bu IX asrda arab olimlari chastotalar tahlilini kashf etganidan
        beri kriptoanalizdagi eng katta yutuq edi. Bunga erishish uchun Bebbijga hech qanday mashina yoki murakkab
        hisob kerak bo‘lmadi, faqat o‘tkir zehn yetarli bo‘ldi.
      </p>
      <p>
        Shifrlarga qiziqish unda bolalikdan boshlangan. Katta bolalar shifrlar tuzar, kichkina Charlz esa bir-ikki
        so‘zni qo‘lga kiritsa, kalitni topib olardi. Shuning uchun ba’zan kaltak ham yegan. Lekin bu uni sovitmadi.
        Keyinchalik u tarjimai holida shifr ochishni eng maftunkor san’atlardan biri deb atagan.
      </p>
    </Section>
  );
}

export function Weakness() {
  return (
    <Section id="zaiflik" number="VI" title="Silliq qoyadagi darz" lead="Bebbijni shifr ustida ishlashga bir tish shifokori undadi.">
      <p>
        Ko‘pchilik kriptoanalitiklar Vijener shifrini buzishdan umidini uzgan edi. Bebbijni esa bristollik tish
        shifokori Jon Xoll Brok Tueyts bilan yozishma ilhomlantirdi. 1854-yilda Tueyts yangi shifr ixtiro qildim, deb
        e’lon qildi. Aslida bu Vijener shifrining aynan o‘zi edi. U ixtirosini patentlash niyatida San’atlar
        jamiyatining jurnaliga xat yozdi. Bir necha asr kechikkanidan esa bexabar edi. Bebbij ham jurnalga yozib, bu
        shifr juda eski ekanini va ko‘p kitoblarda bayon etilganini ko‘rsatdi. Tueyts esa uzr so‘rash o‘rniga Bebbijga
        shifrimni buzib ko‘ring, deb chaqiriq tashladi.
      </p>
      <p>
        Shifrning buzilishi yoki buzilmasligi uning yangi-eskiligiga hech qanday aloqasi yo‘q edi. Shunga qaramay,
        Bebbijning qiziqishi uyg‘ondi va u Vijener shifridan zaif nuqta qidira boshladi.
      </p>
      <p>
        Murakkab shifrni buzish tik qoyaga tirmashishga o‘xshaydi: kriptoanalitik oyog‘ini tirab olsa bo‘ladigan har
        qanday chuqurcha yoki darzni qidiradi. Monoalifboli shifrda bu tayanch — harflar chastotasi. Vijener shifrida
        esa chastotalar tekislangan, qoya birinchi qarashda butunlay silliq ko‘rinadi.
      </p>
      <p>
        Esingizda bo‘lsa, Vijener shifrining kuchi bir xil harfni har xil shifrlashida. Kalit to‘rt harfli bo‘lsa,
        ochiq matndagi har bir harf to‘rt xil usulda shifrlanishi mumkin. Butun so‘zlar ham shunday. Lekin muhim jihati
        bor: xabarda biror so‘z ko‘p marta uchrasa, uning faqat to‘rtta mumkin bo‘lgan shifrlangan ko‘rinishi bor.
        Demak, bu ko‘rinishlardan ba’zilari <strong>muqarrar ravishda takrorlanadi</strong>. Ikki takror orasidagi
        masofa kalit uzunligiga karrali bo‘lsa, kalit so‘zga yana aynan o‘sha joyidan «tushadi».
      </p>

      <Lab
        title="Takror qachon paydo bo‘ladi"
        hint="«bilan» so‘zi uch marta uchraydi. Har bir «bilan» ostida uning shifrlangan ko‘rinishi bor. Bir xil rangdagilar kalitning bir xil joyidan boshlab shifrlangan. Kalitni o‘zgartirib ko‘ring: 3, 4, 5 harfli kalitlarda takror qayerda paydo bo‘ladi?"
      >
        <RepeatAlignment />
      </Lab>

      <p>
        Bebbij aynan shu takrorlar o‘zi qidirgan tayanch nuqta ekanini tushundi. U har qanday kriptoanalitik
        bajara oladigan bir necha oddiy qadamni ishlab chiqdi. Shu qadamlar bilan shu paytgacha «ochilmas» bo‘lgan
        shifrni ochish mumkin edi.
      </p>

      <Callout kind="life" title="gilam qoqadigan qo‘shni">
        Qo‘shningiz oyning 3-, 10-, 24- va 31-kunlari gilam qoqdi, deylik. Oradagi masofalar: 7, 14, 7 kun. Hammasi
        7 ga bo‘linadi. Demak, uning jadvali haftalik va gilam har shanba qoqiladi. Qaysi kun ekanini so‘rab
        o‘tirishning hojati yo‘q, takrorlarning o‘zi siklni oshkor qildi. Bebbijning usuli ham aynan shunday: takrorlar
        orasidagi masofa kalitning «haftasi»ni, ya’ni uzunligini fosh qiladi.
      </Callout>
    </Section>
  );
}

export function KasiskiStep() {
  return (
    <Section id="kasiski" number="VII" title="1-qadam: kalit uzunligi" lead="Takrorlarni topamiz, masofalarni o‘lchaymiz, bo‘luvchilarni sanaymiz.">
      <p>
        Tasavvur qiling, biz Vijener shifri bilan shifrlangan xabarni ushlab oldik. Kalit so‘zni ham, xabar mazmunini
        ham bilmaymiz. Bebbijning birinchi qadami: shifrmatnda <strong>bir necha marta uchraydigan harflar
        ketma-ketligini</strong> qidirish.
      </p>
      <p>
        Bunday takror ikki sababdan paydo bo‘lishi mumkin. Ehtimoli kattarog‘i: ochiq matndagi bir xil harflar ketma-ketligi
        kalitning bir xil qismi bilan shifrlangan. Ikkinchi, ancha kam ehtimolli sabab: turli harflar kalitning turli
        qismlari bilan shifrlanib, tasodifan bir xil natija bergan. Uzun takrorlarni olsak, ikkinchi ehtimolni deyarli
        chetga surish mumkin. Shuning uchun biz faqat kamida to‘rt harfli takrorlarni hisobga olamiz.
      </p>
      <p>
        Har bir takror uchun oradagi masofa yozib olinadi, so‘ng uning{" "}
        <Term def="Sonni qoldiqsiz bo‘ladigan sonlar. Masalan, 12 ning bo‘luvchilari: 1, 2, 3, 4, 6, 12.">bo‘luvchilari</Term>{" "}
        aniqlanadi. Kalit uzunligi har bir masofaning bo‘luvchisi bo‘lishi kerak, chunki kalit oraliqda butun son marta
        aylangan. Bir harfli kalitni chetga surish mumkin: bunday shifr shunchaki Sezar shifri bo‘lardi.
      </p>

      <Lab
        title="Bebbij–Kasiski testi"
        hint="Jadvaldagi qatorni bossangiz, takror shifrmatnda ko‘rinadi. Pastki qatorda har bir son uchun nechta masofa unga bo‘linishi sanalgan. Barcha masofalarga mos keladigan eng katta sonni toping va kalit uzunligini tanlang."
      >
        <KasiskiExplorer />
      </Lab>

      <p>
        Bizning shifrmatnimizda barcha ishonchli takrorlar oralig‘i <strong>6 ga</strong> bo‘linadi. To‘g‘ri, ular
        2 ga ham, 3 ga ham bo‘linadi. Lekin kalit 2 yoki 3 harfli bo‘lganida, faqat 2 ga yoki faqat 3 ga bo‘linadigan
        masofalar ham uchrardi. Hamma narsa olti harfli kalitga mos keladi. Endi kalitni L1-L2-L3-L4-L5-L6 deb
        belgilaymiz va uning harflarini birma-bir topamiz.
      </p>
    </Section>
  );
}

export function ColumnsStep() {
  return (
    <Section id="ustunlar" number="VIII" title="2-qadam: kalit harflari" lead="Bitta qiyin polialifboli shifr o‘rniga — oltita oson monoalifboli shifr.">
      <p>
        Kalit olti harfli bo‘lsa, xabarning 1-, 7-, 13-, 19-… harflari kalitning birinchi harfi L1 bilan shifrlangan.
        L1 esa Vijener kvadratidagi bitta qatorni, ya’ni <strong>bitta shifr alifbosini</strong> belgilaydi. 2-, 8-, 14-…
        harflar L2 bilan, 3-, 9-, 15-… harflar L3 bilan va hokazo. Boshqacha aytganda, polialifboli shifr aslida oltita
        monoalifboli shifrdan iborat. Har biri xabarning oltidan bir qismiga javob beradi.{" "}
        <strong>Monoalifboli shifrlarni ochishni esa biz allaqachon bilamiz!</strong>
      </p>
      <p>
        Bundan ham osonroq: Vijener kvadratidagi har bir qator oddiy alifboning ma’lum qadamga surilgan ko‘rinishi.
        Demak, har bir ustunning chastotalar taqsimoti o‘zbek tilining odatdagi taqsimotiga o‘xshaydi, faqat yonga
        surilgan bo‘ladi. Siljishni topish uchun ikkala grafikning eng ko‘zga tashlanadigan belgilarini moslash kifoya.
        O‘zbek tilida bunday belgi tayyor: bir-biridan sakkiz harf narida turgan ikki ulkan cho‘qqi — <b>a</b> (≈14%)
        va <b>i</b> (≈13,5%). Ular go‘yo egizak minoralardek ko‘rinadi.
      </p>

      <Lab
        title="Ustunlarni ochish"
        hint="Har bir ustun uchun grafikni surib, sariq ustunlarni punktirli «andoza»ga moslang. Avvalo egizak cho‘qqilar — a va i ga e’tibor bering. To‘g‘ri siljish topilganda kalit harfi yashil bo‘ladi va pastdagi matnning tegishli harflari o‘qiladigan bo‘ladi."
      >
        <ColumnAligner />
      </Lab>

      <p>
        Kalit topilgach, shifrni teskari yo‘nalishda ochish qiyin emas: har bir shifr harfini kalit harfi
        boshlaydigan qatordan topib, ustun boshidagi harfga qaraymiz. Shu tariqa «ochib bo‘lmaydigan» shifr ochildi.
      </p>

      <Callout kind="uz" title="kalit so‘z haqida">
        Bizning mashqimizdagi kalit — <b>NODIRA</b>. Qo‘qon shoirasi Nodirabegim (1792–1842) Charlz Bebbij bilan deyarli
        tengdosh edi: Bebbij Londonda hisoblash mashinalarini loyihalayotgan yillarda Nodira Qo‘qonda o‘zbek va fors tillarida
        g‘azallar bitar, adabiy muhitga homiylik qilardi.
      </Callout>

      <Callout kind="fact" title="Bebbij va shoir">
        <p>
          Kitobdagi misolda kalit so‘z <b>EMILY</b> edi. Bu shoir Alfred Tennisonning rafiqasi Emili Selvudning ismi,
          ochilgan matn esa Tennisonning she’ridan parcha. Bu she’r tasodifan tanlanmagan. Statistikani jon-dilidan sevgan
          Bebbijni undagi «har lahzada bir odam o‘ladi, har lahzada bir odam tug‘iladi» degan satrlar bezovta qilgan.
        </p>
        <p>
          U shoirga xat yozib, agar shunday bo‘lsa, Yer aholisi hech qachon o‘zgarmas edi, deb e’tiroz bildirgan. Keyingi
          nashrda «har lahzada 1¹⁄₁₆ odam tug‘iladi» deb tuzatishni taklif qilgan. Aniq son satrga sig‘maydi, lekin she’r
          uchun shu ham yetarli, degan.
        </p>
      </Callout>

      <Callout kind="life" title="aralash kir">
        Olti oilaning kiri bitta ulkan uyumga aralashib ketdi, deylik. Hammasini birdan saralash qiyin. Lekin har bir
        kiyimga tartib bilan tikilgan yorliq bor: 1, 2, 3, 4, 5, 6, 1, 2, 3… Uyumni har oltinchi kiyim bo‘yicha oltiga
        ajratsangiz, har bir uyum bitta oilaniki bo‘ladi va uni tanish oson. Kasiski testi yorliqlar tartibini (kalit
        uzunligini) topadi. Ustunlarga ajratish esa aynan shu saralash.
      </Callout>
    </Section>
  );
}

export function Silence() {
  return (
    <Section id="sukut" number="IX" title="Nega Bebbij jim qoldi?" lead="Asrning eng katta kriptoanalitik kashfiyoti uzoq vaqt boshqa odamning nomi bilan yurdi.">
      <p>
        Bebbij Vijener shifrini, ehtimol, 1854-yilda, Tueyts bilan tortishuvdan ko‘p o‘tmay buzgan. Lekin kashfiyoti
        butunlay e’tibordan chetda qoldi, chunki u uni hech qachon e’lon qilmadi. Bu faqat XX asrda, olimlar Bebbijning
        qoralamalarini o‘rganib chiqqanida ma’lum bo‘ldi.
      </p>
      <p>
        Bu orada xuddi shu usulni Prussiya armiyasining iste’fodagi zobiti <strong>Fridrix Vilgelm Kasiski</strong>{" "}
        mustaqil ravishda kashf qildi. 1863-yilda u «Maxfiy yozuvlar va ularni ochish san’ati» kitobini nashr etdi.
        O‘shandan beri bu usul <strong>Kasiski testi</strong> deb ataladi, Bebbijning hissasi esa deyarli unutildi.
      </p>

      <Reveal>
        <div className="my-10 font-sans">
          <div className="relative h-24">
            <div className="absolute top-10 right-0 left-0 h-0.5 bg-ink/15" />
            <div className="absolute top-7 h-6 rounded bg-crimson/15" style={{ left: "0%", width: "30%" }} />
            <span className="absolute top-0 text-xs text-crimson" style={{ left: "0%" }}>
              Qrim urushi 1853–1856
            </span>
            <span className="absolute top-8 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-paper bg-ink" style={{ left: "10%" }} />
            <span className="absolute top-14 -translate-x-1/2 text-center text-xs" style={{ left: "10%" }}>
              <b>1854</b>
              <br />
              Bebbij
            </span>
            <span className="absolute top-8 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-paper bg-gold" style={{ left: "100%" }} />
            <span className="absolute top-14 -translate-x-full text-right text-xs" style={{ left: "100%" }}>
              <b>1863</b>
              <br />
              Kasiski
            </span>
            <span className="absolute top-3 -translate-x-1/2 rounded-full bg-ink px-3 py-1 text-xs text-paper" style={{ left: "55%" }}>
              9 yillik ustunlik
            </span>
          </div>
        </div>
      </Reveal>

      <p>
        Bebbij nega shunday muhim kashfiyotni oshkor qilmadi? Uning ishlarni oxiriga yetkazmaslik va kashfiyotlarini
        e’lon qilmaslik odati bo‘lgan. Bu ham shunday holatlardan biri bo‘lishi mumkin. Biroq boshqa izoh ham bor.
        Kashfiyot Qrim urushi boshlanganidan ko‘p o‘tmay qilingan. Bir nazariyaga ko‘ra, bu inglizlarga rus raqiblari
        ustidan aniq ustunlik bergan. Britaniya harbiylari Bebbijdan ishini sir saqlashni talab qilgan bo‘lishi juda
        mumkin. Shunda ular butun dunyodan to‘qqiz yil oldinda bo‘lishardi.
      </p>
      <p>
        Agar shunday bo‘lsa, bu milliy xavfsizlik yo‘lida shifr ochish yutuqlarini yashirishning uzoq an’anasiga mos
        keladi. Bu an’ana XX asrda ham davom etdi.
      </p>

      <Callout kind="life" title="nol kun zaifliklari">
        Bugun ham shunday. Dasturdagi hali hech kim bilmaydigan zaiflik «nol kun zaifligi» deb ataladi. Uni topgan
        razvedka xizmatlari ba’zan e’lon qilish o‘rniga sir saqlab, o‘z maqsadlari uchun ishlatadi. Bebbijning sukuti
        ham, ehtimol, shunday «nol kun» bo‘lgandir.
      </Callout>
    </Section>
  );
}
