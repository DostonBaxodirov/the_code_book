import { FactorRace } from "@/components/interactive/FactorRace";
import { Rsa129 } from "@/components/interactive/Rsa129";
import { RsaToy } from "@/components/interactive/RsaToy";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const TRIO = [
  { name: "Ron Rivest", role: "G‘oyalar ovchisi", d: "Kompyutershunos. Har bir yangi maqolani kuzatib borar va g‘aroyib g‘oyalarni kutilmagan joylarda qo‘llardi." },
  { name: "Adi Shamir", role: "Yashin aql", d: "Kompyutershunos. Chalkashliklar ichidan masalaning o‘zagini tez ko‘rardi va o‘zi ham ko‘plab g‘oya taklif qilardi." },
  { name: "Leonard Adleman", role: "Qattiqqo‘l tanqidchi", d: "Matematik. Sabr va qat’iylik bilan sheriklarining g‘oyalaridagi xatolarni topib, ularni bekor ishdan asrardi." },
];

export function RsaStorySection() {
  return (
    <Section id="rsa" number="XII" title="Rivest, Shamir, Adleman" lead="Bir yil davomida ikki kishi g‘oya topdi, uchinchisi ularni yo‘qqa chiqardi.">
      <p>
        <strong>Leonard Adleman</strong> keyinchalik shunday eslaydi: u <strong>Ron Rivest</strong>ning xonasiga kirganda, Rivest qo‘lida maqola tutib, «Stenforddagi
        yigitlar» haqida hayajon bilan gapira boshlagan. Adleman esa boshqa narsa haqida gaplashmoqchi bo‘lgan: kriptografiya tarixidan bexabar edi va bu mavzu uni
        mutlaqo qiziqtirmasdi.
      </p>
      <p>
        Rivestni hayajonga solgan maqola Diffi va Hellmanniki edi — unda asimmetrik shifr g‘oyasi bayon qilingan. Oxiri Rivest bu muammoda qiziq matematika borligiga
        Adlemanni ishontirdi va ular asimmetrik shifr talablariga mos keladigan bir tomonlama funksiyani izlashga ahd qilishdi. Izlanishga <strong>Adi Shamir</strong>{" "}
        ham qo‘shildi. Uchalasi MIT kompyuter fanlari laboratoriyasining sakkizinchi qavatida ishlardi.
      </p>

      <Reveal>
        <div className="my-8 grid gap-3 font-sans sm:grid-cols-3">
          {TRIO.map((t) => (
            <div key={t.name} className="rounded-xl border border-ink/10 bg-paper-2/60 p-4">
              <p className="font-display text-lg font-bold text-ink">{t.name}</p>
              <p className="text-xs font-semibold tracking-wider text-crimson uppercase">{t.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <p>
        Uchlik mukammal jamoa bo‘ldi. Rivest asimmetrik shifr uchun birin-ketin g‘aroyib nomzodlar taklif qilardi, lekin ularning har birida qandaydir nuqson bor edi.
        Shamir ham doimiy ravishda g‘oya topardi va ular ham muqarrar ravishda nuqsonli chiqardi. Adleman esa bu nuqsonlarni topib, jamoani yolg‘on izlardan
        qaytarardi. Rivest va Shamir bir yil davomida yangi g‘oyalar o‘ylab topdi, Adleman esa bir yil davomida ularni «otib tushirdi». Uchlik umidini yo‘qota
        boshladi. Ular bu uzluksiz muvaffaqiyatsizliklar ham izlanishning zarur qismi ekanini bilmasdi: har bir rad etilgan g‘oya ularni hosilsiz matematik yerlardan
        uzoqlashtirib, unumdorroq tuproq sari yo‘naltirardi. Va nihoyat, mehnatlari mukofotlandi.
      </p>
      <p>
        1977-yil aprelida uchalasi Pasxa bayramini bir talabanikida o‘tkazib, yarim tunda uylariga tarqalishdi. Uxlay olmagan Rivest divanda yotib, matematika
        darsligini o‘qirdi. U haftalardan beri bosh qotirayotgan savol haqida yana o‘ylay boshladi: asimmetrik shifr qurish mumkinmi? Faqat maxsus ma’lumotga ega
        odam ortga qaytara oladigan bir tomonlama funksiya bormi? Birdan tuman tarqala boshladi. Rivest tunni g‘oyasini rasmiylashtirish bilan o‘tkazdi va tong
        otguncha deyarli to‘liq ilmiy maqola yozib bo‘ldi. Kashfiyot uniki edi, lekin u Shamir va Adleman bilan bir yillik hamkorlikdan o‘sib chiqqan va ularsiz
        bo‘lmasdi. Rivest mualliflarni alifbo tartibida yozdi: Adleman, Rivest, Shamir.
      </p>
      <p>
        Ertasi kuni ertalab Rivest maqolani Adlemanga berdi. Adleman odatdagidek uni titkilab, xato qidirdi — lekin bu safar hech narsa topmadi. Uning yagona e’tirozi
        mualliflar ro‘yxatiga edi: Adleman bu Rivestning ixtirosi, uning ismi kerak emas, dedi. Rivest ko‘nmadi. Ular Adleman bir kecha o‘ylab ko‘rishiga kelishishdi.
        Ertasiga Adleman uchinchi muallif bo‘lishni taklif qildi — u bu maqola hayotidagi eng zerikarli maqola bo‘ladi, deb o‘ylagan edi. Adleman bundan ortiq
        adashishi mumkin emas edi. Tizim ARS emas, <strong>RSA</strong> (Rivest, Shamir, Adleman) deb ataldi va zamonaviy kriptografiyadagi eng ta’sirli shifrga
        aylandi.
      </p>

      <Callout kind="life" title="guruh loyihasi">
        Universitetdagi guruh loyihasida ham shunday rollar bo‘ladi: biri g‘oyalar yog‘dirib turadi, biri ularni tezda tartibga soladi, yana biri «bu ishlamaydi,
        chunki…» deb e’tiroz bildiradi. Tanqidchini ko‘pincha yoqtirishmaydi, lekin RSA tarixi ko‘rsatadiki, aynan u jamoani bir yil davomida yolg‘on yo‘llardan
        asragan. Adlemansiz Rivestning tungi g‘oyasi ham shunchalik puxta bo‘lmasdi.
      </Callout>
    </Section>
  );
}

export function PrimesSection() {
  return (
    <Section id="tub-sonlar" number="XIII" title="N = p × q: tub sonlar qulfi" lead="Ko‘paytirish — bir soniya, ortga qaytarish — bir umr.">
      <p>Rivestning g‘oyasini ko‘rishdan oldin, olimlar nimani izlayotganini yana bir bor eslaylik:</p>
      <ol className="my-6 list-decimal space-y-2 pl-6">
        <li>
          Alisa <strong>ochiq kalit</strong> yaratib, uni e’lon qilishi kerak — Bob va boshqalar u bilan Alisaga xabar shifrlaydi. Ochiq kalit bir tomonlama funksiya
          bo‘lgani uchun uni ortga qaytarib, Alisaning xabarlarini ochish amalda imkonsiz bo‘lishi kerak.
        </li>
        <li>
          Lekin Alisaning o‘zi xabarlarni ochishi kerak. Demak, unda <strong>yopiq kalit</strong> — ochiq kalit ta’sirini ortga qaytaradigan maxsus ma’lumot bo‘lishi
          lozim. Shunda Alisa, faqat Alisa, o‘ziga yuborilgan xabarlarni ocha oladi.
        </li>
      </ol>
      <p>
        Rivestning asimmetrik shifri markazida bobning boshida ko‘rgan modul funksiyalariga o‘xshash bir tomonlama funksiya turadi. Xabar — aslida son — funksiyaga
        kiritiladi va natija, yana bir son, shifrmatn bo‘ladi. Funksiyaning to‘liq ko‘rinishini keyingi bo‘limda ko‘ramiz. Hozir uning bir qismiga — oddiygina{" "}
        <strong>N</strong> deb ataladigan songa to‘xtalamiz. Aynan N bu funksiyani muayyan sharoitda ortga qaytariladigan va shuning uchun asimmetrik shifr uchun ideal
        qiladi.
      </p>
      <p>
        N — funksiyaning moslashuvchan qismi: har kim o‘z N ini tanlab, funksiyani o‘ziga moslashtiradi. O‘z N ini tanlash uchun Alisa ikkita{" "}
        <Term def="Faqat 1 ga va o‘ziga qoldiqsiz bo‘linadigan son: 2, 3, 5, 7, 11, 13, …">tub son</Term> — p va q ni olib, ularni ko‘paytiradi. Tub son 1 ga va
        o‘ziga bo‘linadi, boshqa hech qanday songa qoldiqsiz bo‘linmaydi. 7 — tub son, 13 ham tub. 8 esa tub emas: u 2 ga ham, 4 ga ham bo‘linadi.
      </p>
      <p>
        Alisa, masalan, p = 17 159 va q = 10 247 ni tanlashi mumkin. Ko‘paytmasi N = 17 159 × 10 247 = 175 828 273. Bu son Alisaning ochiq kalitiga aylanadi: u uni
        tashrif qog‘oziga yozishi, internetga joylashi yoki boshqalarning N lari bilan birga ochiq kalitlar ma’lumotnomasida e’lon qilishi mumkin. Bob Alisaga
        yozmoqchi bo‘lsa, uning N ini topadi va hammaga ma’lum bo‘lgan umumiy funksiyaga qo‘yadi. Endi Bobda Alisa uchun moslashtirilgan bir tomonlama funksiya bor.
        U xabarni shu funksiyaga kiritadi, natijani yozib oladi va Alisaga yuboradi.
      </p>
      <p>
        Xabar xavfsiz: uni bir tomonlama funksiya bilan shifrlangani uchun ortga qaytarish ta’rifga ko‘ra juda qiyin. Xo‘sh, Alisa uni qanday ochadi? Rivest
        funksiyani shunday tuzganki, uni N ni hosil qilgan ikki tub son — p va q ni biladigan odam ortga qaytara oladi. Alisa dunyoga N = 175 828 273 ekanini aytdi,
        lekin p va q ni oshkor qilmadi. Shunday qilib, <strong>N — ochiq kalit</strong>, <strong>p va q — yopiq kalit</strong>.
      </p>
      <p>
        Endi muhim savol: hamma N ni bilsa, undan p va q ni topib bo‘lmaydimi? Axir N aynan p va q dan yasalgan-ku! Ma’lum bo‘lishicha, N yetarlicha katta bo‘lsa,
        undan p va q ni topish amalda imkonsiz. RSA ning eng go‘zal jihati ham shu: tub sonlarni ko‘paytirishning o‘zi bir tomonlama funksiya. Ikki tub son, masalan,
        9 419 va 1 933 ni kalkulyatorda bir necha soniyada ko‘paytirib, 18 206 927 ni olasiz. Lekin sizga 18 206 927 ni berib, ko‘paytuvchilarini so‘rashsa, bu ancha
        uzoq cho‘ziladi. Ishonmasangiz, 1 709 023 ni sinab ko‘ring: muallifning hisobiga ko‘ra, kalkulyator bilan bunga tushdan keyingi deyarli butun vaqtingiz ketadi.
      </p>

      <Lab title="Ko‘paytirish va ajratish poygasi" hint="Chapda ikki tub sonni tanlab ko‘paytiring, o‘ngda esa sonni ko‘paytuvchilarga ajrating: kompyuter 2, 3, 5, 7, … ga birma-bir bo‘lib chiqadi. Pastda — haqiqiy kalitlar o‘lchamida nima bo‘lishi.">
        <FactorRace />
      </Lab>

      <p>
        RSA qanchalik xavfsiz ekanini bilish uchun N ni ajratish qanchalik qiyinligini ko‘rish kerak — Eva aynan shuni qilib, p va q ni topishi lozim. Yuqori
        xavfsizlik uchun juda katta tub sonlar tanlanadi, masalan, 10⁶⁵ atrofida (1 dan keyin oltmish beshta nol). Unda N taxminan 10⁶⁵ × 10⁶⁵ = 10¹³⁰ bo‘ladi.
        Kompyuter ikki tub sonni bir soniyada ko‘paytiradi, lekin Eva jarayonni ortga qaytarib, p va q ni topmoqchi bo‘lsa, bu beqiyos uzoq davom etadi. Xavfsizlik
        mutaxassisi Simson Garfinkel hisobiga ko‘ra, 1990-yillarning 100 MGs li Intel Pentium kompyuteri (8 MB xotira bilan) 10¹³⁰ kattalikdagi sonni taxminan ellik
        yilda ajratardi.
      </p>
      <p>
        Kriptograflar biroz shubhakor bo‘lishadi va eng yomon holatlarni ham hisobga olishadi — masalan, shifrlarini buzish uchun butun dunyo til biriktirsa-chi?
        Garfinkel 1995-yilda sotilgan yuz million shaxsiy kompyuter birlashsa nima bo‘lishini ham hisobladi: 10¹³⁰ kattalikdagi son taxminan o‘n besh soniyada ajraladi.
        Shuning uchun chinakam xavfsizlik uchun bundan ham katta tub sonlar ishlatiladi. Muhim bank operatsiyalarida N odatda kamida 10³⁰⁸ bo‘ladi. Yuz million
        kompyuter birgalikda bunday shifrni buzishga ming yildan ortiq vaqt sarflaydi. Yetarlicha katta p va q bilan RSA ni yorib bo‘lmaydi.
      </p>
      <p>
        Yagona «lekin» shuki, kelajakda kimdir N ni tez ajratish usulini topishi mumkin. O‘n yildan keyinmi yoki ertagami — shunday usul topilsa, RSA yaroqsiz bo‘lib
        qoladi. Ammo matematiklar ikki ming yildan beri qisqa yo‘l izlab, topa olmagan. Ko‘pchilik ajratish tabiatan qiyin masala, uni tezlashtirishni qandaydir
        matematik qonun taqiqlaydi, deb hisoblaydi. Agar ular haq bo‘lsa, RSA yaqin kelajakda xavfsiz qoladi.
      </p>
      <p>
        RSA ning ulkan afzalligi — u an’anaviy shifrlar va kalit almashish bilan bog‘liq barcha muammolardan xalos qiladi. Alisa endi kalitni Bobga xavfsiz yetkazish
        yoki Eva uni ushlab qolishi haqida qayg‘urmaydi. Ochiq kalitni kim ko‘rsa ko‘raversin — qancha ko‘p bo‘lsa, shuncha yaxshi, chunki u faqat shifrlashga yordam
        beradi, ochishga emas. Sir bo‘lib qolishi kerak bo‘lgan yagona narsa — yopiq kalit, va Alisa uni doim yonida olib yuradi.
      </p>

      <Callout kind="fact" title="kitobdan tashqari">
        Bugun RSA kalitlari odatda 2048 bitli bo‘ladi — bu taxminan 617 xonali N demak. Kitobda aytilgan «yagona lekin» esa hanuz kun tartibida: oddiy kompyuterlar
        uchun ajratishning tez usuli topilmagan, lekin yetarlicha katta kvant kompyuter buni uddalashi mumkinligi nazariy jihatdan isbotlangan. Shu sababli bugun
        kriptograflar kvant kompyuterlarga ham bardosh beradigan yangi ochiq kalitli shifrlarga o‘tishni boshlagan.
      </Callout>
    </Section>
  );
}

export function RsaInsideSection() {
  return (
    <Section id="rsa-ichida" number="XIV" title="RSA ichkaridan" lead="Kitob ilovasidagi misol: Bob Alisaga «X» — o‘pich yuboradi.">
      <p>
        Kitob ilovasida RSA ning matematikasi kichik sonlar bilan qadam-baqadam ko‘rsatilgan. Uni o‘z so‘zlarimiz bilan takrorlaymiz — haqiqiy kalitlarda sonlar
        ulkan bo‘ladi, lekin amallar aynan shunday.
      </p>
      <ol className="my-6 list-decimal space-y-3 pl-6">
        <li>
          Alisa ikki tub son tanlaydi: <strong>p = 17</strong>, <strong>q = 11</strong>. Ularni sir saqlaydi.
        </li>
        <li>
          Ko‘paytiradi: <strong>N = 187</strong>. Yana bir son tanlaydi: <strong>e = 7</strong>. (e va (p − 1) × (q − 1) umumiy bo‘luvchiga ega bo‘lmasligi kerak — bu
          texnik shart.)
        </li>
        <li>
          N va e ni telefon kitobiga o‘xshash ma’lumotnomada e’lon qiladi — bu <strong>ochiq kalit</strong>. e boshqalar bilan bir xil bo‘lishi ham mumkin, lekin N har
          kimda boshqacha, chunki u har kimning o‘z p va q sidan yasaladi.
        </li>
        <li>
          Xabar avval songa aylantiriladi. Bob Alisaga «o‘pich» — bitta <strong>X</strong> harfini yubormoqchi. ASCII da X = 1011000, o‘nlik sanoqda{" "}
          <strong>M = 88</strong>.
        </li>
        <li>
          Shifrlash formulasi: <strong>C = Mᵉ (mod N)</strong>, ya’ni C = 88⁷ (mod 187). Kalkulyator ekraniga bunday katta son sig‘maydi, lekin hiyla bor: 7 = 4 + 2 + 1,
          shuning uchun 88¹ = 88, 88² = 7 744 ≡ 77, 88⁴ ≡ 132 (mod 187) ni alohida hisoblab, ko‘paytiramiz: 88 × 77 × 132 = 894 432 ≡ <strong>11</strong> (mod 187).
          Bob Alisaga C = 11 ni yuboradi.
        </li>
        <li>
          Modul arifmetikasidagi darajaga oshirish bir tomonlama funksiya, shuning uchun C = 11 dan M ni topish juda qiyin. Eva xabarni ocholmaydi.
        </li>
        <li>
          Alisa esa p va q ni biladi. U maxsus son — <strong>yopiq kalit d</strong> ni hisoblaydi: e × d ≡ 1 (mod (p − 1) × (q − 1)), ya’ni 7 × d ≡ 1 (mod 160). Bundan{" "}
          <strong>d = 23</strong>. (d ni topish oson emasdek tuyuladi, lekin Evklid algoritmi buni tez bajaradi.)
        </li>
        <li>
          Ochish formulasi: <strong>M = Cᵈ (mod N)</strong> = 11²³ (mod 187) = 11 × 121 × 55 × 154 (mod 187) = <strong>88</strong> — ASCII da X.
        </li>
      </ol>

      <Lab title="RSA ustaxonasi" hint="Alisaning p va q sini tanlang, e ni belgilang — d avtomatik hisoblanadi. Keyin Bob sifatida harf yoki qisqa so‘z shifrlang va Alisa qanday ochishini kuzating. Oxirida Eva bo‘lib N ni ajratib ko‘ring.">
        <RsaToy />
      </Lab>

      <p>
        Rivest, Shamir va Adleman maxsus bir tomonlama funksiya yaratishdi: uni faqat imtiyozli ma’lumotga — p va q qiymatlariga ega odam ortga qaytara oladi. Har bir
        funksiya p va q tanlovi orqali shaxsiylashtiriladi. Bir muhim izoh: yuqoridagi misolda xabar harfma-harf shifrlandi — bu amalda kalit almashishni talab
        qilmaydigan oddiy monoalifboli almashtirishga aylanadi. Haqiqiy tizimlarda esa ancha katta bit bloklari shifrlanadi va chastotalar tahlili ishlamaydi.
      </p>

      <Callout kind="term" title="ochiq va yopiq">
        <p>
          <strong>Ochiq kalit</strong> — (N, e). Uni hamma biladi va u faqat shifrlashga yaraydi.
        </p>
        <p>
          <strong>Yopiq kalit</strong> — d (va uni hisoblashga imkon beradigan p, q). Uni faqat Alisa biladi va u xabarni ochadi.
        </p>
      </Callout>
    </Section>
  );
}

export function GardnerSection() {
  return (
    <Section id="gardner" number="XV" title="Gardnerning chaqirig‘i" lead="Millionlab yil kerak bo‘ladi, deyishgandi — o‘n yetti yil yetdi.">
      <p>
        RSA birinchi marta 1977-yil avgustida e’lon qilindi. <strong>Martin Gardner</strong> «Scientific American» jurnalidagi «Matematik o‘yinlar» ruknida buzish uchun
        millionlab yil kerak bo‘ladigan yangi turdagi shifr haqida maqola yozdi. Ochiq kalitli kriptografiya qanday ishlashini tushuntirgach, u o‘quvchilarga chaqiriq
        tashladi: shifrmatnni va uni shifrlashda ishlatilgan ochiq kalitni — 129 xonali N ni chop etdi. Vazifa — N ni p va q ga ajratib, ular yordamida xabarni ochish.
        Mukofot — 100 dollar.
      </p>
      <p>
        Gardnerda RSA ning barcha tafsilotlarini tushuntirishga joy yo‘q edi. Shuning uchun u o‘quvchilardan MIT kompyuter fanlari laboratoriyasiga xat yozib, yangi
        tayyorlangan texnik hisobotni so‘rashni taklif qildi. Rivest, Shamir va Adleman uch ming so‘rov kelganidan hayratga tushishdi. Lekin darhol javob berishmadi:
        g‘oyani ommaga tarqatish patent olishga xalaqit berishidan xavotirda edilar. Patent masalasi hal bo‘lgach, uchlik bayram uyushtirdi: professor va talabalar
        pitsa yeb, «Scientific American» o‘quvchilari uchun konvertlarga hisobot joylashdi.
      </p>
      <p>
        Gardner chaqirig‘iga kelsak, shifr o‘n yetti yildan keyin buzildi. 1994-yil 26-aprelda olti yuz ko‘ngillidan iborat jamoa N ning ko‘paytuvchilarini e’lon
        qildi. Ular yordamida xabar ochildi: raqamlar ketma-ketligi harflarga aylantirilgach, «The magic words are squeamish ossifrage» degan gap chiqdi. Ajratish ishi
        Avstraliya, Britaniya, AQSh va Venesuela kabi bir-biridan uzoq mamlakatlardagi ko‘ngillilar o‘rtasida bo‘lib berildi. Ular ish stantsiyalari, katta EHM lar
        va superkompyuterlarining bo‘sh vaqtidan foydalanib, har biri masalaning kichik bir bo‘lagini yechdi. Amalda dunyo bo‘ylab kompyuterlar tarmog‘i birlashib,
        bir vaqtda Gardner chaqirig‘i ustida ishladi.
      </p>
      <p>
        Bunday ulkan parallel kuchni hisobga olsak ham, ba’zi o‘quvchilar RSA bunchalik tez buzilganidan hayron bo‘lishi mumkin. Lekin Gardner nisbatan kichik N —
        taxminan 10¹²⁹ dan foydalangan edi. Bugun muhim ma’lumotni himoya qilish uchun ancha katta N tanlanadi. Endi xabarni shunday katta N bilan shifrlash odatiy
        holki, uni buzish uchun sayyoradagi barcha kompyuterlarga koinot yoshidan ham ko‘proq vaqt kerak bo‘ladi.
      </p>

      <Lab title="129 xonali chaqiriq" hint="Bu yerda Gardner chop etgan haqiqiy sonlar. Vaqtni yurgizing, ko‘ngillilar ishni tugatgach, brauzeringiz p × q = N ekanini tekshiradi, yopiq kalit d ni hisoblaydi va asl xabarni ochadi — hammasi shu sahifaning o‘zida, haqiqiy matematika bilan.">
        <Rsa129 />
      </Lab>

      <Callout kind="life" title="ko‘ngillilar kompyuteri">
        RSA-129 ni buzgan g‘oya bugun ham yashaydi. Masalan, Folding@home loyihasida dunyo bo‘ylab millionlab odamlar kompyuterining bo‘sh vaqtini oqsillar
        shaklini hisoblashga beradi, GIMPS loyihasi esa shu yo‘l bilan eng katta ma’lum tub sonlarni topib kelmoqda. Sizning noutbukingiz tunda uxlab yotganda ham
        kimningdir ulkan masalasining kichik bir bo‘lagini yechishi mumkin.
      </Callout>
    </Section>
  );
}
