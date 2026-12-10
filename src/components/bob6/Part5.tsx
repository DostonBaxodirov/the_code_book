import { LweToy } from "@/components/interactive/LweToy";
import { PhotonDistance } from "@/components/interactive/PhotonDistance";
import { QuantumKeyBB84 } from "@/components/interactive/QuantumKeyBB84";
import { UnbreakableGraveyard } from "@/components/interactive/UnbreakableGraveyard";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function GoldenAgeSection() {
  return (
    <Section id="oltin-asr" number="XV" title="Kriptografiyaning oltin asri?" lead="Koinot yoshidan 12 million marta ko‘p — lekin tarix boshqacha saboq beradi.">
      <p className="dropcap">
        Ochiq kalitli kriptografiyaning ixtiro qilinishi va kuchli shifrlash atrofidagi siyosiy bahs bizni bugungi kunga olib keladi. Ko‘rinib turibdiki, axborot
        urushida shifr yaratuvchilar yutmoqda. Fil Zimmermannning fikricha, biz kriptografiyaning oltin asrida yashayapmiz: endi zamonaviy kriptografiyada ma’lum
        bo‘lgan barcha kriptoanaliz usullari yeta olmaydigan shifrlarni yaratish mumkin, va u shunday bo‘lib qoladi, deb hisoblaydi.
      </p>
      <p>
        Bu fikrni hatto NSA rahbari o‘rinbosari Uilyam Krouell ham qo‘llab-quvvatlagan. Uning hisobiga ko‘ra, dunyodagi barcha shaxsiy kompyuterlar — taxminan 260
        million kompyuter — PGP bilan shifrlangan bitta xabar ustida ishlasa, uni ochish uchun o‘rtacha koinot yoshidan taxminan <strong>12 million</strong> marta
        ko‘p vaqt kerak bo‘ladi.
      </p>
      <p>
        Ammo o‘tmish tajribasi shuni ko‘rsatadiki, har bir «buzib bo‘lmaydigan» shifr ertami-kechmi kriptoanalizga taslim bo‘lgan. Vijener shifri «le chiffre
        indéchiffrable» — buzib bo‘lmas shifr deb atalgan, lekin Bebbij uni buzdi. Enigma yengilmas hisoblangan, toki polyaklar uning zaif tomonlarini ochib
        bermaguncha. Xo‘sh, kriptoanalitiklar yangi kashfiyot arafasidami yoki Zimmermann haqmi?
      </p>

      <Lab title="«Buzib bo‘lmaydi» deganlar qabristoni" hint="Har bir qabr toshini bosing: shifr nimaga ishongan, kim va qanday buzgan. Pastdagi chiziqlar har bir shifr qancha «yashaganini» ko‘rsatadi.">
        <UnbreakableGraveyard />
      </Lab>

      <p>
        Har qanday texnologiyaning kelajagini bashorat qilish xatarli ish, shifrlar bilan esa ayniqsa. Bu yerda nafaqat kelajakda qanday kashfiyotlar bo‘lishini, balki
        hozir qanday kashfiyotlar borligini ham taxmin qilishga to‘g‘ri keladi. Jeyms Ellis va GCHQ hikoyasi bizni ogohlantiradi: hukumat sirlari pardasi ortida
        allaqachon ajoyib yutuqlar yashiringan bo‘lishi mumkin.
      </p>
    </Section>
  );
}

export function QuantumSection() {
  return (
    <Section id="kvant" number="XVI" title="Kvant kriptografiya" lead="Tinglashning o‘zi iz qoldiradigan aloqa.">
      <p>
        RSA buzilgan taqdirda ham xavfsiz shifrlashga umid bor. 1984-yilda Nyu-Yorkdagi IBM ning Tomas Uotson laboratoriyasi tadqiqotchisi <strong>Charlz Bennet</strong>{" "}
        mutlaqo buzib bo‘lmaydigan shifrlash tizimi — <strong>kvant kriptografiya</strong> g‘oyasini ishlab chiqdi. Kvant kriptografiya kvant fizikasiga — koinot eng
        tub darajada qanday ishlashini tushuntiradigan nazariyaga asoslanadi. Bennet g‘oyasi kvant fizikasining{" "}
        <Term def="Geyzenberg (1927): mikrodunyoda ob’ektni mutlaq aniq o‘lchab bo‘lmaydi, chunki o‘lchashning o‘zi ob’ektni o‘zgartiradi.">noaniqlik prinsipi</Term>{" "}
        deb ataladigan jihatiga tayanadi: biror narsani mukammal aniqlikda o‘lchash mumkin emas, chunki o‘lchash jarayonining o‘zi o‘lchanayotgan ob’ektni o‘zgartiradi.
      </p>
      <p>
        Masalan, qo‘limning uzunligini o‘lchash uchun uni ko‘rishim kerak, demak, menga yorug‘lik manbai — quyosh yoki lampochka kerak. Yorug‘lik to‘lqinlari qo‘limga
        tushib, ko‘zimga qaytadi, lekin bu yerda ikki muammo bor. Birinchidan, yorug‘lik to‘lqin uzunligi har qanday o‘lchash aniqligini cheklaydi. Ikkinchidan,
        yorug‘lik to‘lqinlarining zarbasi qo‘limni biroz o‘zgartiradi — xuddi qoyaga urilayotgan dengiz to‘lqinlari kabi. Dengiz to‘lqinlaridan farqli o‘laroq,
        yorug‘likning ta’siri juda kichik va kundalik hayotda sezilmaydi. Boltni yuqori aniqlikda o‘lchayotgan muhandis noaniqlik prinsipiga yetib borishidan ancha
        oldin o‘lchov asbobining sifatiga duch keladi. Lekin mikrodunyoda — proton va elektronlar darajasida — noaniqlik prinsipi jiddiy muammoga aylanadi: o‘lchash
        xatosi o‘lchanayotgan ob’ektning o‘zi bilan barobar bo‘lib qolishi mumkin. Yorug‘lik zarbasi kuzatilayotgan zarrachani sezilarli darajada o‘zgartirib yuboradi.
      </p>
      <p>
        Bennet xabarlarni shunday kichik elementar zarrachalar bilan yuborishni o‘ylab topdiki, Eva ularni ushlab qolishga yoki o‘lchashga urinsa, noto‘g‘ri o‘lchaydi va
        ularni o‘zgartirib yuboradi. Qisqasi, Eva aloqani aniq ushlab qola olmaydi, urinsa ham, uning ta’siri Alisa va Bobga sezilib qoladi. Ular tinglanayotganini
        bilib, yozishmani to‘xtatadi.
      </p>
      <p>
        Siz shunday savol berishingiz mumkin: Eva noaniqlik prinsipi tufayli xabarni o‘qiy olmasa, Bob uni qanday o‘qiydi? U ham noaniqlik prinsipiga duch kelmaydimi?
        Yechim shunday: Bob olgan narsasini tasdiqlash uchun Alisaga sirli javob xabarini yuboradi. Alisa o‘zi nima yuborganini bilgani uchun, bu ikkinchi xabar Alisa
        va Bob o‘rtasidagi har qanday noaniqlikni yo‘qotadi, Evani esa qorong‘ilikda qoldiradi. Bu ikki tomonlama almashuv oxirida Alisa va Bob mutlaqo xavfsiz
        aloqaga ega bo‘ladi.
      </p>

      <Callout kind="term" title="foton va qutblanish (kitobdan tashqari)">
        Bennet va uning hamkasbi Jil Brassar taklif qilgan BB84 usulida zarracha — yorug‘lik zarrasi, <b>foton</b>. Har bir foton muayyan yo‘nalishda «tebranadi»: tik
        (↕), yotiq (↔) yoki qiya (⤢, ⤡). Bob uni ikki xil filtrdan biri bilan o‘lchaydi: «+» filtr tik va yotiqni, «×» filtr ikki qiyani ajrata oladi. Filtr mos
        kelsa — natija aniq. Mos kelmasa — natija tanga tashlagandek tasodifiy, foton esa o‘zgarib ketadi. Eva qaysi filtrni tanlashni bilmaydi va xatosi iz
        qoldiradi.
      </Callout>

      <Lab title="BB84: fotonlar bilan kalit" hint="Avval «Bitta foton va filtr» rejimida foton bilan filtrni tanlab, bir necha marta yuboring. Keyin «Kalit yaratish» rejimida 24 ta fotonni qadamma-qadam kuzating — avval Evasiz, so‘ng Eva bilan.">
        <QuantumKeyBB84 />
      </Lab>

      <Callout kind="life" title="pechat qilingan konvert">
        Kvant kriptografiyani har qanday ochishda yirtiladigan, qayta yopib bo‘lmaydigan konvertga o‘xshatish mumkin. Eva xatni o‘qishga muvaffaq bo‘lsa ham, Bob
        konvertning yirtilganini albatta ko‘radi va bu kalitdan foydalanmaydi. Faqat farqi shundaki, kvant «konverti» qog‘ozga emas, fizika qonunlariga tayanadi.
      </Callout>
    </Section>
  );
}

export function DistanceSection() {
  return (
    <Section id="masofa" number="XVII" title="Fotonlar qancha uzoqqa boradi?" lead="30 santimetrdan qit’alararo aloqagacha.">
      <p>
        Kvant kriptografiya g‘oyasi bema’nidek tuyuladi, lekin 1988-yilda Bennet ikki kompyuter o‘rtasida 30 santimetrcha masofada xavfsiz aloqani muvaffaqiyatli
        namoyish etdi. Uzoq masofadagi xabarlar muammoli, chunki xabarni alohida zarrachalar olib boradi va ular qanchalik uzoq yo‘l bosib o‘tsa, shunchalik ko‘p
        buziladi. Shuning uchun Bennet tajribasidan beri asosiy vazifa — foydali masofalarda ishlaydigan kvant kriptografik tizim qurish edi. 1995-yilda Shveytsariyadagi
        Jeneva universiteti tadqiqotchilari kvant kriptografiyani Jenevadan Nyon shahrigacha — 23 kilometrdan sal ko‘proq masofada amalga oshirishdi.
      </p>
      <p>
        Xavfsizlik mutaxassislari kvant kriptografiya qachon amaliy texnologiyaga aylanishi haqida bosh qotira boshladi. Kitob yozilgan paytda undan hech qanday
        afzallik yo‘q edi, chunki RSA allaqachon amalda buzib bo‘lmas shifrlash berardi. Lekin biror kodbuzar RSA da kamchilik topsa, kvant kriptografiya zaruratga
        aylanadi. Shunday qilib, poyga boshlandi. Shveytsariya tajribasi bir shahar ichidagi moliya muassasalari o‘rtasida xavfsiz aloqa tizimini qurish mumkinligini
        ko‘rsatdi. Muallifning yozishicha, Oq uy bilan Pentagon o‘rtasida kvant kriptografik aloqa qurish allaqachon mumkin — balki u allaqachon bordir.
      </p>

      <Lab title="Optik toladagi fotonlar" hint="Masofani o‘zgartiring va yo‘lda nechta foton yo‘qolishini kuzating. Pastdagi yillarni bosib, tarixiy tajribalarga o‘ting.">
        <PhotonDistance />
      </Lab>

      <Callout kind="fact" title="kitobdan tashqari">
        Muammo shunchaki muhandislikda emas. Oddiy internetda kuchsizlangan signal kuchaytirgich bilan tiklanadi. Kvant signalni esa kuchaytirib bo‘lmaydi: 1982-yilda
        isbotlangan «klonlash taqiqi» teoremasiga ko‘ra, noma’lum kvant holatining aniq nusxasini olish mumkin emas. Shuning uchun olimlar ikki yo‘ldan borishdi:
        ishonchli oraliq stansiyalar zanjiri (masalan, 2017-yilda ochilgan Pekin — Shanxay liniyasi, 2000 km dan ortiq) va havosiz kosmos orqali sun’iy yo‘ldosh. 2016-yilda
        uchirilgan «Mitsius» yo‘ldoshi 2017–2018-yillarda 1200 km masofada kvant kalit taqsimladi va Xitoy bilan Avstriya o‘rtasida kvant himoyali videoqo‘ng‘iroqqa
        yordam berdi.
      </Callout>
    </Section>
  );
}

export function EndOfWarSection() {
  return (
    <Section id="oxiri" number="XVIII" title="Kodlar urushining oxiri?" lead="Amalda emas, mutlaqo buzib bo‘lmaydigan shifr.">
      <p>
        Kvant kriptografiya shifr yaratuvchilar va buzuvchilar o‘rtasidagi jangning oxirini belgilaydi — g‘olib shifr yaratuvchilar bo‘ladi, chunki kvant
        kriptografiya haqiqatan buzib bo‘lmaydigan shifrlash tizimi. Bu da’vo, ayniqsa, avvalgi shunga o‘xshash da’volar fonida bo‘rttirilgandek tuyulishi mumkin.
        Ikki ming yil davomida turli davrlarda kriptograflar monoalfavit shifrni, ko‘palfavitli shifrni va Enigma kabi mashina shifrlarini buzib bo‘lmaydi, deb
        hisoblagan. Har safar ular yanglishgan, chunki ularning da’vosi faqat bir narsaga asoslangan edi: shifrning murakkabligi tarixning ma’lum bir lahzasida
        kriptoanalitiklarning zakovati va texnologiyasidan ustun edi. Ortga qarab, kriptoanalitiklar har bir shifrni buzish yo‘lini yoki uni buzadigan texnologiyani
        muqarrar ravishda topishini ko‘ramiz.
      </p>

      <Reveal>
        <div className="my-10 grid gap-4 font-sans sm:grid-cols-2">
          <div className="rounded-xl border border-ink/10 bg-paper-2/60 p-5">
            <p className="text-xs font-semibold tracking-wider text-ink-soft uppercase">Amalda buzib bo‘lmaydi</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">RSA, PGP, AES</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Buzish uchun bugungi texnologiyaga koinot yoshidan ko‘p vaqt kerak. Lekin kelajakda yangi matematik usul yoki yangi turdagi kompyuter paydo bo‘lsa —
              kafolat yo‘q.
            </p>
          </div>
          <div className="rounded-xl border border-crimson/30 bg-rose-50/60 p-5">
            <p className="text-xs font-semibold tracking-wider text-crimson uppercase">Mutlaqo buzib bo‘lmaydi</p>
            <p className="mt-1 font-display text-xl font-bold text-ink">Kvant kriptografiya</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Xavfsizlik hisoblash qiyinligiga emas, fizika qonuniga tayanadi. Uni buzish kvant nazariyasining o‘zi xato ekanini anglatadi.
            </p>
          </div>
        </div>
      </Reveal>

      <p>
        Biroq kvant kriptografiya xavfsizligi haqidagi da’vo avvalgi barcha da’volardan sifat jihatidan farq qiladi. Kvant kriptografiya shunchaki amalda emas,
        mutlaqo buzib bo‘lmaydi. Fizika tarixidagi eng muvaffaqiyatli nazariya — kvant nazariyasi — Evaning Alisa va Bob o‘rtasidagi aloqani aniq ushlab qolishini
        imkonsiz qiladi. Eva hatto ushlashga urinsa ham, Alisa va Bob bundan ogoh bo‘ladi. Agar kvant kriptografiya bilan himoyalangan xabar qachondir ochilsa, bu kvant
        nazariyasining xatoligini anglatadi va fiziklar uchun halokatli oqibatlarga olib keladi — ular koinot eng tub darajada qanday ishlashi haqidagi tushunchalarini
        qayta ko‘rib chiqishga majbur bo‘ladi.
      </p>
      <p>
        Agar kvant kriptografiya tizimlari uzoq masofalarda ishlaydigan qilib qurilsa, shifrlar evolyutsiyasi to‘xtaydi. Maxfiylik izlash nihoyasiga yetadi.
        Hukumatlar, harbiylar, biznes va jamoatchilik uchun xavfsiz aloqani kafolatlaydigan texnologiya paydo bo‘ladi. Faqat bitta savol qoladi: hukumatlar bizga bu
        texnologiyadan foydalanishga ruxsat beradimi?
      </p>

      <Callout kind="fact" title="kitobdan tashqari: kvant ham mukammal emas">
        Nazariya mukammal bo‘lsa ham, amaliy qurilmalar odamlar qo‘lida yasaladi. 2010-yillarda tadqiqotchilar ba’zi tijoriy kvant tizimlarini fotondetektorlarni kuchli
        lazer bilan «ko‘r qilish» kabi hiylalar orqali aldab ko‘rsatishdi. Fizika buzilmadi — buzilgani asbob edi. Bu Enigma hikoyasini eslatadi: shifrning o‘zi kuchli
        edi, operatorlar xatosi esa uni zaif qilgan.
      </Callout>
    </Section>
  );
}

export function PostQuantumSection() {
  return (
    <Section id="postkvant" number="XIX" title="Kitobdan keyin: postkvant kriptografiya" lead="Kvant fizikasi nafaqat himoya qiladi, balki RSA ni ham buzishi mumkin.">
      <p>
        Bu bo‘lim to‘liq kitobdan tashqari. Kitob yozilganidan beri kvant fizikasining yana bir yuzi ko‘rindi. 1994-yilda matematik <strong>Piter Shor</strong> kvant
        kompyuter katta sonlarni tez ko‘paytuvchilarga ajrata olishini isbotladi.{" "}
        <Term def="Kvant kompyuterda katta sonni tub ko‘paytuvchilarga va diskret logarifmni tez topadigan algoritm (1994). RSA va Diffi–Hellman ga tahdid soladi.">Shor algoritmi</Term>{" "}
        ishlaydigan yetarlicha katta kvant kompyuter qurilsa, RSA ham, Diffi–Hellman kalit almashuvi ham — ya’ni 5-bobdagi barcha ochiq kalitli tizimlar — bir zumda
        yiqiladi. Bugungi kvant kompyuterlar bunga hali juda kichik va xatoga moyil, lekin mutaxassislar buni vaqt masalasi deb biladi.
      </p>
      <p>
        Xavf hozirdanoq bor. Razvedka idoralari bugun shifrlangan xabarlarni yig‘ib saqlab qo‘yishi va o‘n-yigirma yildan keyin kvant kompyuter bilan ochishi mumkin.
        Bu tahdid «hozir yig‘, keyin och» (harvest now, decrypt later) deb ataladi. Shuning uchun yangi shifrlar kvant kompyuter paydo bo‘lishidan ancha oldin kerak.
      </p>
      <p>
        Yechim ikki xil. Birinchisi — yuqorida ko‘rgan kvant kriptografiya: maxsus uskuna va optik tola talab qiladi. Ikkinchisi —{" "}
        <strong>postkvant kriptografiya</strong>: oddiy kompyuterlarda ishlaydigan, lekin kvant kompyuter ham yecha olmaydigan matematik muammolarga asoslangan yangi
        shifrlar. 2016-yilda AQSh Standartlar instituti (NIST) butun dunyo kriptograflari o‘rtasida tanlov e’lon qildi va 2024-yil avgustida birinchi uchta standartni
        e’lon qildi. Ulardan eng muhimi — kalit kelishish uchun <strong>ML-KEM</strong> (avvalgi nomi Kyber).
      </p>

      <Reveal>
        <div className="my-8 grid gap-3 font-sans sm:grid-cols-3">
          {[
            { t: "ML-KEM", d: "Kalit kelishish (Kyber). Panjara (shovqinli tenglamalar) muammosiga asoslangan." },
            { t: "ML-DSA", d: "Raqamli imzo (Dilithium). Bu ham panjara muammosiga asoslangan." },
            { t: "SLH-DSA", d: "Raqamli imzo (SPHINCS+). Faqat xesh funksiyalarga tayanadi — zaxira yo‘li." },
          ].map((x) => (
            <div key={x.t} className="rounded-xl border border-ink/10 bg-paper-2/60 p-4">
              <p className="font-mono text-lg font-bold text-crimson">{x.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{x.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <p>
        ML-KEM ning g‘oyasi qiziq tarzda 5-bobdagi Jeyms Ellisni eslatadi. Ellis xabarni shovqin ostiga yashirishni o‘ylagan edi. Panjara kriptografiyasida esa
        shovqin tenglamalarga qo‘shiladi. Shovqinsiz tenglamalar sistemasini maktab o‘quvchisi ham yechadi. Har bir tenglamaga ozgina «xato» qo‘shilsa, yuzlab
        noma’lumli sistema hech qanday ma’lum usul bilan — kvant kompyuterda ham — yechilmaydigan jumboqqa aylanadi. Yopiq kalit egasi esa shovqinni chetlab o‘tib,
        xabarni bemalol ochadi.
      </p>

      <Lab title="Shovqinli tenglamalar (LWE)" hint="Qadamlarni ketma-ket bosing: Alisa kalit yaratadi, Bob bitta bitni shifrlaydi, Alisa uni halqada ochadi, Eva esa tenglamalarni yechishga urinadi. «Shovqin qo‘shilsin» belgisini olib tashlab, Evaning muvaffaqiyatini solishtiring.">
        <LweToy />
      </Lab>

      <Callout kind="life" title="siz allaqachon foydalanyapsiz">
        2023–2024-yillarda Signal messenjeri, Apple iMessage va Chrome brauzeri kalit kelishishda klassik usul bilan birga postkvant ML-KEM (yoki uning avvalgi
        varianti Kyber) ni ham qo‘llay boshladi. Bu yana Zimmermannning gibrid g‘oyasiga o‘xshaydi: ikki xil himoya birga — biri buzilsa ham, ikkinchisi saqlab
        qoladi. Ehtimol, ushbu sahifani ochganingizda ham brauzeringiz kvantga chidamli kalit kelishgandir.
      </Callout>
    </Section>
  );
}
