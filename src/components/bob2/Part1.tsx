import { AlbertiCipher } from "@/components/interactive/AlbertiCipher";
import { FlatteningFrequencies } from "@/components/interactive/FlatteningFrequencies";
import { Telegraph } from "@/components/interactive/Telegraph";
import { VigenereSquare } from "@/components/interactive/VigenereSquare";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Intro() {
  return (
    <Section
      id="kirish"
      number="I"
      title="Albertining ikki alifbosi"
      lead="Meri Styuartning fojiasidan keyin navbat kriptograflarga keldi: chastotalar tahlilini aldaydigan shifr kerak edi."
    >
      <p className="dropcap">
        Asrlar davomida oddiy{" "}
        <Term def="Butun xabar uchun bitta shifr alifbosi ishlatiladigan almashtirish shifri. Har bir harf doim bir xil belgiga aylanadi.">
          monoalifboli almashtirish
        </Term>{" "}
        shifri sirni saqlash uchun yetarli edi. Keyin avval arab dunyosida, so‘ng Yevropada chastotalar tahlili
        kashf etildi va bu shifrning kuchi yo‘qqa chiqdi. Shotlandiya qirolichasi Merining qatli buni butun dunyoga
        ko‘rsatdi: shifr yaratuvchilar bilan buzuvchilar o‘rtasidagi bellashuvda endi{" "}
        <strong>buzuvchilar ustun</strong> edi. Shifrlangan xat yuborgan har kim mohir dushman uni o‘qib qo‘yishi
        mumkinligiga tayyor turishi kerak edi.
      </p>
      <p>
        Endi yangi, kuchliroq shifr o‘ylab topish kriptograflar zimmasiga tushdi. Bunday shifr faqat XVI asr
        oxirida paydo bo‘ladi, lekin uning ildizlari XV asr Florensiyasiga, bir ajoyib inson —{" "}
        <strong>Leon Battista Alberti</strong>ga borib taqaladi.
      </p>
      <p>
        Alberti 1404-yilda tug‘ilgan va Uyg‘onish davrining eng yorqin siymolaridan biri bo‘lgan: rassom,
        bastakor, shoir va faylasuf. U perspektivani birinchi bo‘lib ilmiy tahlil qilgan, uy pashshasi haqida
        risola, hatto o‘z itiga marsiya ham yozgan. Ko‘pchilik uni me’mor sifatida biladi: Rimdagi birinchi Trevi
        favvorasini u loyihalagan, me’morchilik haqidagi birinchi bosma kitob ham uning qalamiga mansub.
      </p>
      <p>
        1460-yillarning birida Alberti Vatikan bog‘larida sayr qilib yurganida do‘sti, papa kotibi Leonardo Dato
        bilan uchrashib qoldi. Suhbat kriptografiyaga burildi va bu tasodifiy gap Albertini shifrlar haqida
        insho yozishga undadi. Unda u o‘sha davr uchun yangi g‘oyani ilgari surdi:{" "}
        <strong>bitta emas, ikki yoki undan ortiq shifr alifbosini olib, xabarni shifrlash davomida ular orasida
        almashib turish</strong>.
      </p>

      <Lab
        title="Albertining ikki alifbosi"
        hint="Toq o‘rindagi harflar 1-alifbo (yashil), juft o‘rindagilari 2-alifbo (sariq) bilan shifrlanadi. Takrorlanuvchi harflar qanday o‘zgarishini kuzating, keyin «Bitta alifbo» rejimi bilan solishtiring."
      >
        <AlbertiCipher />
      </Lab>

      <p>
        Albertining usulida ochiq matndagi bir xil harf shifrmatnda <strong>har xil</strong> harfga aylanishi
        mumkin. Aksincha ham bo‘ladi: shifrmatndagi bitta harf bir joyda bir harfni, boshqa joyda butunlay boshqa
        harfni anglatadi. Chastotalar tahlili aynan «bir harf — bir belgi» qoidasiga tayanardi. Endi bu qoida
        buzildi.
      </p>

      <Callout kind="life" title="ikki xil kiyimdagi tanish">
        Tanishingizni olomon ichidan uning kiyimiga qarab topasiz, deylik. Agar u bir kuni qizil, ertasiga ko‘k
        ko‘ylakda yursa, uni topish qiyinlashadi. Albertining shifrida ham har bir harf navbatma-navbat ikki xil
        «kiyim» kiyadi. Kriptoanalitik «eng ko‘p uchraydigan belgi — demak, a» deb o‘ylasa, adashadi.
      </Callout>

      <p>
        Alberti eng muhim qadamni tashladi, ammo g‘oyasini to‘liq tizimga aylantirmadi. Bu ishni bir asrdan
        keyin bir fransuz diplomati oxiriga yetkazdi.
      </p>
    </Section>
  );
}

export function Vigenere() {
  return (
    <Section id="vijener" number="II" title="Vijener kvadrati" lead="Bitta yoki ikkita emas — yigirma oltita alifbo.">
      <p>
        <strong>Blez de Vijener</strong> 1523-yilda tug‘ilgan fransuz diplomati edi. Yigirma olti yoshida u Rimga
        ikki yillik diplomatik vazifa bilan yuborildi va o‘sha yerda Albertining asarlari bilan tanishdi. Avvaliga
        kriptografiya unga faqat ish uchun kerak edi. O‘ttiz to‘qqiz yoshida esa Vijener yetarlicha mablag‘
        to‘plaganiga ishonch hosil qilib, xizmatni tark etdi va butunlay ilmga berildi. Albertining g‘oyasini puxta
        o‘ylangan, kuchli shifrga aynan shu paytda aylantirdi. Bu shifr bugun uning nomi bilan —{" "}
        <strong>Vijener shifri</strong> deb ataladi.
      </p>
      <p>
        Shifrning kuchi shundaki, u bitta yoki ikkita emas, <strong>26 ta</strong> turli shifr alifbosidan
        foydalanadi. Avval «Vijener kvadrati» chiziladi: tepada oddiy alifbo, uning ostida esa 26 qator. Har bir
        qator oldingisidan bir harfga surilgan alifbo, ya’ni birinchi qator — 1 qadamli Sezar shifri, ikkinchisi —
        2 qadamli va hokazo.
      </p>
      <p>
        Agar butun xabarni bitta qator bilan shifrlasak, bu oddiy Sezar shifri bo‘lib qoladi. Uni ochish oson.
        Vijener esa har bir harfni <strong>boshqa qator</strong> bilan shifrlashni taklif qildi. Qabul qiluvchi
        qaysi harf qaysi qator bilan shifrlanganini bilishi kerak. Buning uchun ikki tomon oldindan{" "}
        <Term def="Vijener shifrida qatorlarni almashish tartibini belgilovchi so‘z. U xabar ustiga qayta-qayta yoziladi.">
          kalit so‘z
        </Term>{" "}
        kelishib oladi. Kalit so‘z xabar ustiga qayta-qayta yoziladi va har bir harfning qatorini ko‘rsatadi.
      </p>

      <Lab
        title="Vijener kvadrati"
        hint="Kalit so‘zning harfi qatorni, ochiq matn harfi ustunni tanlaydi. Shifr harfi ularning kesishmasida. Harfma-harf yurib chiqing, keyin «Natijani ochib ko‘rish» bilan teskari jarayonni sinang."
      >
        <VigenereSquare />
      </Lab>

      <Callout kind="term" title="polialifboli shifr">
        <p>
          Bitta xabar ichida bir nechta shifr alifbosi navbat bilan ishlatiladigan shifr. Vijener shifri —
          polialifboli shifrning eng mashhur namunasi. Undan oldingi barcha oddiy almashtirish shifrlari esa{" "}
          <b>monoalifboli</b> edi: bitta xabar — bitta alifbo.
        </p>
      </Callout>

      <Callout kind="life" title="navbatchilik jadvali">
        Mahallada qorovullar jadval bo‘yicha navbat bilan turadi: Ali, Vali, G‘ani, Ali, Vali, G‘ani… O‘g‘ri bitta
        qorovulning odatlarini o‘rganib olsa ham, bugun kim navbatda ekanini bilmaguncha foydasi yo‘q. Jadvalni
        biladigan esa adashmaydi. Vijener shifrida kalit so‘z — aynan shu jadval, har bir harf esa navbatdagi
        «qorovul»: qaysi alifbo ishlashini belgilaydi.
      </Callout>
    </Section>
  );
}

export function Strength() {
  return (
    <Section id="kuch" number="III" title="Nega uni ochib bo‘lmasdi" lead="Chastotalar tahlili — boshi berk ko‘chada.">
      <p>
        Chastotalar tahlilini qo‘llayotgan kriptoanalitik odatda shifrmatnda eng ko‘p uchraydigan harfni topadi va
        uni tildagi eng ko‘p uchraydigan harf deb faraz qiladi. Vijener shifrida bu usul ishlamaydi: shifrmatndagi
        eng ko‘p harf aslida bir nechta turli harfning niqobi bo‘lishi mumkin. Ochiq matndagi bitta harf esa, masalan
        «tonggacha»dagi qo‘sh «g», shifrmatnda ikki xil harfga aylanadi.
      </p>

      <Lab
        title="Chastotalar qanday tekislanadi"
        hint="Kalit 1 harfli bo‘lsa — bu oddiy Sezar shifri: o‘zbek tilidagi «a» va «i» cho‘qqilari shunchaki surilib qoladi. Kalitni uzaytirib boring va cho‘qqilar qanday «erib» ketishini kuzating."
      >
        <FlatteningFrequencies />
      </Lab>

      <p>
        Vijener shifri chastotalar tahliliga chidamli bo‘lishdan tashqari, juda ko‘p kalitga ega. Kalit sifatida
        lug‘atdagi istalgan so‘zni, so‘zlar birikmasini, hatto o‘ylab topilgan so‘zni ham olish mumkin. Barcha
        kalitlarni birma-bir sinab chiqish amalda imkonsiz edi.
      </p>

      <Reveal>
        <div className="my-10 grid overflow-hidden rounded-2xl border border-ink/10 font-sans sm:grid-cols-2">
          <div className="bg-paper-2/70 p-6">
            <p className="text-xs tracking-[0.2em] text-ink-soft uppercase">Monoalifboli</p>
            <p className="mt-2 font-display text-2xl font-bold">Bitta xabar — bitta alifbo</p>
            <p className="mt-2 text-sm text-ink-soft">
              «a» doim bir xil belgiga aylanadi. Chastotalar jadvali niqob ostida ham o‘z shaklini saqlaydi.
            </p>
            <p className="mt-3 font-mono text-sm text-crimson">a → D, a → D, a → D</p>
          </div>
          <div className="bg-lab p-6 text-slate-200">
            <p className="text-xs tracking-[0.2em] text-neon/80 uppercase">Polialifboli</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">Bitta xabar — ko‘p alifbo</p>
            <p className="mt-2 text-sm text-slate-400">
              «a» kalitdagi o‘rniga qarab har safar boshqa harfga aylanadi. Chastotalar tekislanib ketadi.
            </p>
            <p className="mt-3 font-mono text-sm text-neon">a → O, a → L, a → T, a → I</p>
          </div>
        </div>
      </Reveal>

      <p>
        Vijener o‘z ishini 1586-yilda «Maxfiy yozuv haqida risola»da e’lon qildi. Ba’zilar eski shifrlarni ishlatishda
        davom etdi, ammo XVII–XVIII asrlarda Vijener shifri tobora keng tarqaldi. XIX asrda telegraf paydo bo‘lgach esa,
        u to‘satdan ishbilarmonlar orasida ham ommalashib ketdi.
      </p>
    </Section>
  );
}

export function TelegraphSection() {
  return (
    <Section
      id="telegraf"
      number="IV"
      title="Telegraf va «ochilmas shifr»"
      lead="Xabar endi soatlab emas, daqiqalarda yetib boradi. Lekin yo‘lda uni yana bir odam o‘qiydi."
    >
      <p>
        Telegraf aloqani tubdan o‘zgartirdi. Shaharlar sim bilan bog‘landi va savdo xabarlari bir necha daqiqada
        manzilga yetadigan bo‘ldi. Ammo telegramma yuborish uchun uni{" "}
        <Term def="Elektr toki uzun va qisqa impulslar bilan harf va raqamlarni uzatish usuli: nuqta (·) va tire (–) kombinatsiyalari.">
          Morze alifbosi
        </Term>
        ga o‘girib simga uzatadigan telegrafchiga berish kerak edi. Qabul qiluvchi tomonda ham boshqa telegrafchi
        signalni qayta harflarga aylantirardi. Demak, eng maxfiy savdo sirlari kamida ikki begona odamning ko‘zidan
        o‘tardi.
      </p>
      <p>
        Muhim savdo xabarlarini himoya qilishning eng ishonchli yo‘li polialifboli Vijener shifri edi. Uni buzib
        bo‘lmaydi deb hisoblashar va <strong>le chiffre indéchiffrable</strong> — «ochib bo‘lmaydigan shifr» deb
        atashardi. Hech bo‘lmasa bir muddat, kriptograflar kriptoanalitiklardan aniq oldinda edi.
      </p>

      <Lab
        title="Telegraf liniyasi"
        hint="Telegrammani yuboring va telegrafchining daftariga qarang. So‘ng «Vijener bilan shifrlash»ni yoqib, qaytadan yuboring. Xohlasangiz, Morze signalini ovoz bilan ham eshitishingiz mumkin."
      >
        <Telegraph />
      </Lab>

      <Callout kind="life" title="bugungi telegrafchilar">
        Bugun telegrafchilar yo‘q, lekin muammo o‘sha-o‘sha. Xabaringiz telefon operatori, internet provayderi va
        messenjer serverlari orqali o‘tadi. Ular «oxiridan oxirigacha» shifrlanmasa, yo‘ldagi har bir bo‘g‘in
        nazariy jihatdan ularni o‘qiy oladi. XIX asr savdogarlari Vijenerga murojaat qilgan bo‘lsa, biz bugun
        zamonaviy shifrlashga tayanamiz. G‘oya esa bir xil: kalit faqat ikki uchida bo‘lishi kerak.
      </Callout>
    </Section>
  );
}
