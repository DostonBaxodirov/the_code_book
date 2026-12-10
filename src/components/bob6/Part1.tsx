import { DailyCrypto } from "@/components/interactive/DailyCrypto";
import { InvitationRoute } from "@/components/interactive/InvitationRoute";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function InfoAgeSection() {
  return (
    <Section id="axborot-asri" number="I" title="Simli dunyo: axborot asri" lead="Shifr — axborot asrining qulfi va kaliti.">
      <p className="dropcap">
        Raqamli axborot almashinuvi jamiyatimizning ajralmas qismiga aylandi. Har kuni o‘n millionlab elektron xatlar jo‘natiladi, Internet raqamli bozorning
        poydevoriga aylandi, onlayn savdo gurkirab o‘smoqda. Pul ham kibermakonda oqadi: hisob-kitoblarga ko‘ra, har kuni dunyo yalpi ichki mahsulotining yarmiga teng
        mablag‘ banklararo{" "}
        <Term def="Society for Worldwide Interbank Financial Telecommunications — banklar o‘rtasida to‘lov buyruqlarini uzatadigan xalqaro tarmoq.">SWIFT</Term>{" "}
        tarmog‘i orqali o‘tadi. Kitob muallifining bashoratiga ko‘ra, demokratik davlatlar onlayn ovoz berishni joriy qiladi, hukumatlar soliq deklaratsiyasi kabi
        xizmatlarni Internetga ko‘chiradi. Axborot asri boshlandi — biz «simli» dunyoda yashayapmiz.
      </p>
      <p>
        Bu asrning muvaffaqiyati bitta narsaga bog‘liq: axborotni dunyo bo‘ylab harakatlanayotganda himoya qila olishimizga. Bu esa kriptografiyaning kuchiga
        tayanadi. Shifrlashni axborot asrining <strong>qulf va kalitlari</strong> deb tasavvur qilish mumkin. Ikki ming yil davomida shifr faqat hukumatlar va
        harbiylar uchun muhim edi. Bugun u biznesga xizmat qiladi, ertaga esa oddiy odamlar o‘z shaxsiy hayotini himoya qilish uchun unga tayanadi.
      </p>
      <p>
        Baxtimizga, axborot asri endigina qanot yozayotgan paytda qo‘limizda favqulodda kuchli shifrlar bor. Ochiq kalitli kriptografiya, ayniqsa RSA, shifr
        yaratuvchilarga buzuvchilar ustidan aniq ustunlik berdi. N yetarlicha katta bo‘lsa, Eva p va q ni topishga aql bovar qilmaydigan vaqt sarflaydi — demak, RSA
        amalda buzib bo‘lmaydi. Eng muhimi, ochiq kalitli kriptografiya kalit taqsimlash muammosidan xoli. Qisqasi, RSA eng qimmatli ma’lumotlarimiz uchun deyarli
        buzilmas qulflarni kafolatlaydi.
      </p>

      <Lab title="Bir kunlik shifrlar" hint="Kun chizig‘idagi qulflarni bosing: oddiy kunda shifr qayerlarda ishlaydi? «Eva nimani ko‘radi?» belgisini yoqib ham ko‘ring.">
        <DailyCrypto />
      </Lab>

      <p>
        Lekin har qanday texnologiya kabi shifrlashning ham qorong‘i tomoni bor. U qonunga bo‘ysunuvchi fuqarolarning yozishmalarini himoya qilgani kabi jinoyatchilar
        va terrorchilarnikini ham himoya qiladi. Politsiya bugun uyushgan jinoyatchilik va terrorizmga qarshi dalil to‘plash uchun telefonlarni tinglaydi — lekin
        jinoyatchilar buzib bo‘lmas shifrlardan foydalansa, bu usul befoyda bo‘lib qoladi.
      </p>
      <p>
        Yigirma birinchi asrda kriptografiyaning asosiy muammosi shunday: jamiyat va biznesga axborot asrining afzalliklaridan foydalanish uchun shifrlash imkonini
        berib, jinoyatchilarga uni suiiste’mol qilib, jazodan qochishga yo‘l qo‘ymaslik yo‘lini topish. Bu masala atrofida qizg‘in bahs ketmoqda va uning katta qismi
        bir amerikalik kriptografning hikoyasidan ilhomlangan. Uning kuchli shifrni hammaga yetkazishga urinishlari AQSh xavfsizlik mutaxassislarini qo‘rquvga soldi,
        milliardlab dollarlik Milliy xavfsizlik agentligining samaradorligiga tahdid soldi va uning o‘zini katta tergov hamda sud hay’ati surishtiruvining ob’ektiga
        aylantirdi. Bu odamning ismi — <strong>Fil Zimmermann</strong>.
      </p>

      <Callout kind="fact" title="ikki Zimmermann">
        3-bobda nemis vaziri Artur Tsimmermanning telegrammasi Amerikani Birinchi jahon urushiga tortgani haqida o‘qigan edik. Bu bobning qahramoni Fil Zimmermann
        u bilan qarindosh emas — nemischa va inglizcha yozilishi bir xil familiya, xolos. Lekin tasodif ramziy: birinchisi shifrni yetarlicha himoya qilolmagani uchun
        tarixga kirdi, ikkinchisi — shifrni hammaga ulashgani uchun.
      </Callout>
    </Section>
  );
}

export function ZimmermannSection() {
  return (
    <Section id="zimmermann" number="II" title="Fil Zimmermann: qarmoq va to‘r" lead="Raqamli asrda kriptografiya — siyosiy kuch haqida.">
      <p>
        1980-yillarning oxirida uzoq yillardan beri siyosiy faol bo‘lib kelgan Zimmermann e’tiborini raqamli inqilob va shifrlash zarurligiga qaratdi. Uning fikricha,
        kriptografiya ilgari kundalik hayotga aloqasi yo‘q, kam odam biladigan fan edi va asosan harbiy va diplomatik aloqada ishlatilardi. Axborot asrida esa u
        siyosiy kuch haqida — xususan, hukumat bilan xalq o‘rtasidagi kuchlar muvozanati haqida bo‘lib qoldi. Zimmermann uchun kriptografiya shaxsiy hayot daxlsizligi,
        so‘z, matbuot va uyushmalar erkinligi, asossiz tintuvdan himoyalanish va oddiygina «tinch qo‘yilish» huquqi bilan bog‘liq edi.
      </p>
      <p>Zimmermannning ta’kidlashicha, an’anaviy va raqamli aloqa o‘rtasida xavfsizlik uchun juda muhim farq bor. Uning fikrini qisqacha shunday bayon qilish mumkin:</p>

      <Reveal>
        <blockquote className="my-10 border-l-4 border-gold/60 pl-5 font-display text-xl leading-relaxed text-ink italic">
          Ilgari hukumat oddiy fuqaroning shaxsiy hayotiga aralashmoqchi bo‘lsa, ancha mehnat qilishi kerak edi: xatni ushlab, bug‘da ochib o‘qish yoki telefon
          suhbatini tinglab, yozib olish. Bu baliqni bittalab, qarmoq bilan tutishga o‘xshaydi — katta miqyosda buning iloji yo‘q. Elektron xatni esa osongina, avtomatik
          ravishda va bildirmay ushlab, kalit so‘zlar bo‘yicha saralash mumkin. Bu — butun dengizga to‘r tashlash.
          <span className="mt-3 block font-sans text-sm text-ink-soft not-italic">— Fil Zimmermannning fikri, qayta hikoya</span>
        </blockquote>
      </Reveal>

      <p>
        Zimmermann xavotiri shunda ediki, elektron pochta qog‘oz xatni asta-sekin siqib chiqarib, tez orada yangilik emas, hamma uchun odatiy narsaga aylanadi. Qog‘oz
        xatni kuzatish uchun minglab odam kerak bo‘lsa, elektron xatni kuzatish uchun bitta dastur kifoya. Bunday to‘r demokratiya salomatligiga ham miqdor, ham sifat
        jihatidan ta’sir qiladi — xuddi Oruellning «1984» romanidagi Katta Og‘a kabi.
      </p>

      <Callout kind="term" title="qarmoq va to‘r">
        Kuzatuvni ikki xil tasavvur qilish mumkin. <b>Maqsadli kuzatuv</b> («qarmoq») — aniq bir gumondor tinglanadi; bu qimmat va sekin, shuning uchun o‘z-o‘zidan
        cheklangan. <b>Ommaviy kuzatuv</b> («to‘r») — hamma xabarlar yig‘ilib, kompyuter tomonidan saralanadi. Zimmermann va uning tarafdorlari aynan ikkinchisidan
        qo‘rqqan.
      </Callout>
    </Section>
  );
}

export function InvitationSection() {
  return (
    <Section id="taklifnoma" number="III" title="Alisaning tug‘ilgan kuni" lead="Qog‘oz xatni ushlash — uch kunlik mashaqqat, elektron xatni — bir soniya.">
      <p>
        Oddiy va raqamli pochta o‘rtasidagi farqni bir misol bilan ko‘raylik. Alisa tug‘ilgan kuniga do‘stlarini taklif qilmoqchi. Taklif qilinmagan Eva esa bazm
        qachon va qayerda bo‘lishini bilmoqchi. Agar Alisa taklifnomalarni oddiy pochta orqali yuborsa, Evaga ulardan birini qo‘lga kiritish juda qiyin. Avvalo, Eva
        Alisa qaysi pochta qutisidan foydalanganini bilmaydi — u shahardagi istalgan qutiga tashlashi mumkin edi. Evaning yagona umidi — Alisaning do‘stlaridan
        birining manzilini aniqlab, mahalliy saralash bo‘limiga yashirincha kirish. Keyin u har bir xatni qo‘lda tekshirishi kerak. Alisaning xatini topsa, uni bug‘da
        ochib o‘qiydi va shubha uyg‘otmaslik uchun avvalgi holiga qaytaradi.
      </p>
      <p>
        Alisa taklifnomalarni elektron pochta orqali yuborsa, Evaning ishi ancha osonlashadi. Xatlar Alisaning kompyuteridan mahalliy serverga — Internetga kirish
        nuqtasiga boradi. Eva yetarlicha uddaburon bo‘lsa, uyidan chiqmasdan shu serverga kirib olishi mumkin. Taklifnomalarda Alisaning elektron manzili bor, demak,
        shu manzilni qidiradigan elektron filtr qo‘yish hech gap emas. Topilgan xatda ochiladigan konvert yo‘q — uni darhol o‘qish mumkin. Keyin xatni hech qanday iz
        qoldirmay yo‘liga qo‘yib yuborish mumkin. Alisa hech narsadan bexabar qoladi. Lekin Evani Alisaning xatlarini o‘qishdan to‘xtatishning yo‘li bor —{" "}
        <strong>shifrlash</strong>.
      </p>

      <Lab title="Taklifnoma yo‘li" hint="Avval qog‘oz xatni, keyin e-mailni yuboring va Eva kundaligidagi vaqtni solishtiring. So‘ng «PGP bilan shifrlaydi» belgisini yoqib, yana urinib ko‘ring.">
        <InvitationRoute />
      </Lab>

      <p>
        Dunyo bo‘ylab har kuni yuboriladigan elektron xatlarning aksariyati ushlab qolinishi mumkin, chunki ko‘pchilik shifrlashdan foydalanmaydi. Zimmermannning
        fikricha, kriptograflar shifrlashni ommalashtirish va shu orqali shaxsiy hayotni himoya qilishga majbur. U ogohlantirgan: kelajakdagi biror hukumat kuzatuv
        uchun moslashtirilgan texnologik infratuzilmani meros qilib olishi mumkin. Unda siyosiy muxoliflarning har bir qadami, har bir to‘lov, har bir xat va
        qo‘ng‘iroqni kuzatish, ovozni avtomatik tanib, matnga aylantirish mumkin bo‘ladi. Zimmermannning chaqirig‘i shunday edi: kriptografiya josuslar va harbiylar
        soyasidan chiqib, quyosh nuri ostiga — hammamizning qo‘limizga o‘tadigan vaqt keldi.
      </p>

      <Callout kind="life" title="ochiq otkritka">
        Shifrlanmagan elektron xat — konvertdagi xat emas, balki ochiq otkritka. Uni pochtachi ham, saralovchi ham, yo‘ldagi har qanday odam ham o‘qiy oladi. Bugun
        ko‘pchilik messenjerlar va pochta xizmatlari xatlarni avtomatik shifrlaydi — lekin bu 1990-yillarda hech kimning xayoliga kelmagan.
      </Callout>
    </Section>
  );
}

export function PgpSection() {
  return (
    <Section id="pgp" number="IV" title="Hamma uchun RSA" lead="«Ancha yaxshi maxfiylik» — radiodagi oziq-ovqat do‘konidan olingan nom.">
      <p>
        Nazariy jihatdan RSA 1977-yilda ixtiro qilinganda Katta Og‘a ssenariysiga qarshi davo bo‘lgandi: har kim o‘z ochiq va yopiq kalitini yaratib, mutlaqo xavfsiz
        xabar yubora olardi. Amalda esa jiddiy muammo bor edi: RSA shifrlash juda katta hisoblash quvvatini talab qilardi. Shuning uchun 1980-yillarda RSA ni faqat
        hukumatlar, harbiylar va yirik kompaniyalarning kuchli kompyuterlari «ko‘tara» olardi. Tabiiyki, RSA ni tijoratlashtirish uchun tuzilgan RSA Data Security
        kompaniyasi ham o‘z mahsulotlarini aynan shu bozorlar uchun yaratdi.
      </p>
      <p>
        Zimmermann esa RSA beradigan maxfiylikka hamma loyiq deb hisoblardi va kuchini ommaviy RSA mahsulotini yaratishga qaratdi. U kompyuter fanlaridagi bilimiga
        tayanib, oddiy shaxsiy kompyuterni ortiqcha yuklamaydigan, tejamkor va samarali dastur yaratmoqchi edi. Bundan tashqari, foydalanuvchi kriptografiya mutaxassisi
        bo‘lishi shart emas edi — dastur juda qulay bo‘lishi kerak edi. Loyihani u <strong>Pretty Good Privacy</strong>, qisqacha <strong>PGP</strong> deb atadi. Bu
        «Ancha yaxshi maxfiylik» yoki «Durustgina maxfiylik» degani.
      </p>

      <Callout kind="fact" title="nom qayerdan olingan">
        Nom Zimmermannning sevimli radioko‘rsatuvlaridan biri — Garrison Keylorning «A Prairie Home Companion» dasturining homiysi bo‘lgan xayoliy «Ralph’s Pretty
        Good Grocery» («Ralfning durustgina oziq-ovqat do‘koni») dan ilhomlangan. Dunyodagi eng mashhur shifrlash dasturlaridan biri kamtarona hazil nom bilan tug‘ildi:
        «mukammal» emas, shunchaki «ancha yaxshi».
      </Callout>

      <p>
        1980-yillar oxirida Koloradoning Boulder shahridagi uyida ishlagan Zimmermann asta-sekin o‘z shifrlash dasturini yig‘di. Uning asosiy maqsadi RSA ni
        tezlashtirish edi. Odatda Alisa Bobga RSA bilan xat yubormoqchi bo‘lsa, uning ochiq kalitini topib, xatga RSA ning bir tomonlama funksiyasini qo‘llaydi. Bob
        esa yopiq kaliti bilan funksiyani ortga qaytaradi. Ikkala jarayon ham juda ko‘p matematik amallarni talab qiladi: xat uzun bo‘lsa, shaxsiy kompyuterda bir
        necha daqiqa ketishi mumkin. Alisa kuniga yuzta xat yuborsa, har biriga bir necha daqiqa sarflay olmaydi.
      </p>
    </Section>
  );
}
