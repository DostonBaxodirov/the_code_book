import { BinaryXor } from "@/components/interactive/BinaryXor";
import { ColossusCounter } from "@/components/interactive/ColossusCounter";
import { CourierNetwork } from "@/components/interactive/CourierNetwork";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const COMPUTER_STORY: StoryEvent[] = [
  { date: "1943", title: "Colossus", text: "Bletchli-parkda birinchi dasturlanadigan elektron mashina ishga tushadi. Urushdan keyin u yo‘q qilinadi va o‘nlab yillar sir bo‘lib qoladi.", tone: "good" },
  { date: "1945", title: "ENIAC", text: "Pensilvaniyada 18 000 lampali ENIAC quriladi: soniyasiga 5000 ta hisob. Uzoq yillar uni birinchi kompyuter deb hisoblashadi." },
  { date: "1947", title: "Tranzistor", text: "AT&T Bell laboratoriyasida tranzistor ixtiro qilinadi — katta va qimmat elektron lampaning arzon o‘rinbosari.", tone: "good" },
  { date: "1951", title: "Buyurtma bo‘yicha kompyuter", text: "Ferranti kabi kompaniyalar kompyuterlarni buyurtma asosida yasay boshlaydi: tijorat hisoblash davri." },
  { date: "1953", title: "IBM", text: "IBM o‘zining birinchi kompyuterini chiqaradi." },
  { date: "1957", title: "Fortran", text: "Oddiy odamlar ham dastur yoza oladigan Fortran tili paydo bo‘ladi." },
  { date: "1959", title: "Integral sxema", text: "Ko‘plab elementlarni bitta kichik plastinkaga joylash mumkin bo‘ladi — hisoblashning yangi davri boshlanadi.", tone: "good" },
  { date: "1960-yillar", title: "Kompyuter ofisga kiradi", text: "Kompyuterlar kuchliroq va arzonroq bo‘ladi. Banklar va kompaniyalar pul o‘tkazmalari va muzokaralarni shifrlay boshlaydi." },
  { date: "1970-yillar", title: "Kalit muammosi", text: "Shifrlash ko‘paygan sari kalitlarni yetkazish chinakam boshog‘riqqa aylanadi.", tone: "bad" },
];

export function ColossusSection() {
  return (
    <Section id="colossus" number="I" title="Colossus: dasturlanadigan birinchi mashina" lead="Bletchli-parkda Enigmadan ham qiyinroq shifrga qarshi yangi turdagi mashina tug‘ildi.">
      <p className="dropcap">
        Ikkinchi jahon urushida inglizlar nemis shifrlovchilaridan ustun keldi. Buning asosiy sababi — Bletchli-parkdagi erkak va ayollar polyaklar boshlagan ishni
        davom ettirib, dunyodagi ilk kod buzish texnikasini yaratgani edi. Enigmani ochgan Tyuring <em>bombalari</em>dan tashqari, ular yana bir mashina qurishdi.
        U <strong>Colossus</strong> deb ataldi va bundan ham mustahkamroq nemis shifri — <strong>Lorents shifri</strong>ga qarshi ishlatildi. XX asrning ikkinchi
        yarmida kriptografiya qaysi yo‘ldan borishini aynan shu ikkinchi mashina belgilab berdi.
      </p>
      <p>
        Lorents shifri Gitler va uning generallari o‘rtasidagi aloqani himoya qilardi. Shifrlash Lorenz SZ40 mashinasida bajarilardi. U Enigmaga o‘xshash ishlardi,
        lekin ancha murakkab edi. Shunga qaramay, Bletchlidagi ikki kod buzuvchi — <strong>Jon Tiltman</strong> va <strong>Bill Tatt</strong> — nemislar bu shifrdan
        foydalanish usulida zaif nuqta topishdi. Shu tufayli Gitlerning xabarlarini o‘qish imkoni tug‘ildi.
      </p>
      <p>
        Lorentsni buzish uchun qidirish, solishtirish, statistik tahlil va puxta mulohaza kerak edi. Bombalar esa bitta aniq vazifani juda tez bajarardi, xolos —
        Lorentsning nozik tomonlariga moslasha olmasdi. Xabarlarni qo‘lda ochishga haftalar ketardi va javob tayyor bo‘lganda ular eskirib qolardi. Shunda
        Bletchli matematigi <strong>Maks Nyumen</strong> Tyuring g‘oyalariga tayanib, turli masalalarga o‘zini moslay oladigan mashina loyihasini chizdi. Bugun biz
        buni <Term def="Bajaradigan ishini qayta qurmasdan, faqat ko‘rsatmalarni (dasturni) almashtirib o‘zgartirsa bo‘ladigan mashina.">dasturlanadigan kompyuter</Term>{" "}
        deymiz.
      </p>
      <p>
        Bletchli rahbarlari bunday mashinani qurib bo‘lmaydi, deb loyihani javonga qo‘yishdi. Baxtimizga, muhokamada qatnashgan muhandis{" "}
        <strong>Tommi Flauers</strong> shubhalarga quloq solmadi va ishga kirishdi. U o‘n oy davomida Nyumenning chizmasini haqiqiy mashinaga aylantirdi va
        1943-yil 8-dekabrda Colossusni Bletchli-parkka topshirdi. Unda 1500 ta <Term def="Elektr toki oqimini boshqaradigan shisha lampa. Mexanik rele kalitlaridan ko‘p marta tez ishlaydi, lekin katta va issiq bo‘ladi.">elektron lampa</Term>{" "}
        bor edi — bombalardagi sust elektromexanik relelardan ancha tez. Lekin tezlikdan ham muhimi, Colossusni <em>dasturlash</em> mumkin edi. Aynan shu xususiyat
        uni zamonaviy raqamli kompyuterning ajdodiga aylantirdi.
      </p>

      <Lab
        title="Colossus qanday sanagan?"
        hint="Soddalashtirilgan model. Shifrmatn bitlari g‘ildirakning 41 ta mumkin bo‘lgan boshlang‘ich holati bilan birma-bir solishtiriladi. Noto‘g‘ri holatda mosliklar taxminan yarmini tashkil qiladi, to‘g‘ri holatda esa — sezilarli ko‘proq. Uzunlikni o‘zgartirib, statistika qachon «gapira» boshlashini kuzating."
      >
        <ColossusCounter />
      </Lab>

      <p>
        Bletchlidagi boshqa hamma narsa kabi Colossus ham urushdan keyin yo‘q qilindi. Unda ishlaganlarga bu haqda gapirish taqiqlandi. Tommi Flauersga chizmalarni
        yo‘q qilish buyurilganda, u ularni itoatkorlik bilan qozonxonaga olib tushib, yoqib yubordi. Dunyodagi birinchi kompyuterning chizmalari abadiy yo‘qoldi.
        1945-yilda Pensilvaniya universitetidan <strong>J. Presper Ekkert</strong> va <strong>Jon Mochli</strong> <strong>ENIAC</strong>ni qurib bitkazishdi: 18 000
        lampa, soniyasiga 5000 ta hisob. O‘nlab yillar davomida «barcha kompyuterlarning onasi» Colossus emas, ENIAC deb hisoblandi.
      </p>

      <Callout kind="life" title="kalkulyator va smartfon">
        Oddiy kalkulyator faqat hisoblaydi: undan xarita yoki musiqa so‘rab bo‘lmaydi. Smartfon esa bitta qurilma bo‘lsa ham, yangi ilova o‘rnatsangiz, yangi ish
        bajaradi. Bomba kalkulyatorga o‘xshardi: Enigma kalitini qidirish uchun yasalgan va boshqa narsaga yaramas edi. Colossus esa smartfonga yaqinroq edi: unga
        boshqa «dastur» berib, boshqa masalani hal qildirish mumkin edi.
      </Callout>

      <Callout kind="fact" title="kitobdan tashqari">
        Lorents xabarlari teleprinter orqali yuborilardi: har bir harf beshta «teshik bor / teshik yo‘q» belgisiga aylantirilib, mashina yaratgan kalit oqimi bilan
        aralashtirilardi. 1941-yil avgustida nemis aloqachisi uzun xabarni bir xil sozlama bilan ikki marta yubordi — ikkinchisida ba’zi so‘zlarni qisqartirib.
        Tiltman ikkala matnni ham, kalit oqimini ham tiklab oldi. Bill Tatt esa faqat shu kalit oqimiga qarab, mashinani hech qachon ko‘rmagan holda uning ichki
        tuzilishini aniqladi. Colossusning takomillashgan ikkinchi nusxasi 1944-yil iyun boshida — Normandiyaga desantdan bir necha kun oldin ishga tushdi.
      </Callout>
    </Section>
  );
}

export function BinarySection() {
  return (
    <Section id="bitlar" number="II" title="Kompyuter qanday shifrlaydi" lead="Mashina qila oladigan ishni kompyuter ham qiladi — faqat cheksiz murakkab, juda tez va raqamlar bilan.">
      <p>
        Urushdan keyin kod buzuvchilar kompyuterlardan har xil shifrlarni ochishda foydalanishni davom ettirdi. Endi ular dasturlanadigan mashinaning tezligi va
        moslashuvchanligi yordamida barcha mumkin bo‘lgan kalitlarni birma-bir sinab chiqishi mumkin edi. Ko‘p o‘tmay shifr yaratuvchilar ham javob qaytardi: ular
        kompyuter kuchidan tobora murakkab shifrlar yaratishda foydalana boshladi. Qisqasi, urushdan keyingi kurashda kompyuter hal qiluvchi qurolga aylandi.
      </p>
      <p>
        Kompyuterda shifrlash ko‘p jihatdan an’anaviy usullarga o‘xshaydi. Enigma kabi mexanik shifrlardan u faqat uchta muhim jihati bilan farq qiladi.
      </p>
      <ol className="my-6 list-decimal space-y-3 pl-6">
        <li>
          <strong>Murakkablik.</strong> Mexanik mashina amalda yasash mumkin bo‘lgan narsa bilan cheklangan. Kompyuter esa xayoliy, juda murakkab mashinaga taqlid
          qila oladi: masalan, yuzta rotor — ba’zilari soat mili bo‘ylab, ba’zilari teskari aylanadi, ba’zilari har o‘ninchi harfdan keyin yo‘qoladi, boshqalari
          tobora tezlashadi. Bunday mashinani temirdan yasab bo‘lmaydi, lekin uning kompyuterdagi nusxasi juda mustahkam shifr beradi.
        </li>
        <li>
          <strong>Tezlik.</strong> Elektron sxemalar mexanik rotorlardan beqiyos tez ishlaydi. Enigmaga taqlid qiluvchi dastur uzun xabarni bir lahzada shifrlaydi,
          undan ancha murakkab shifr esa maqbul vaqt ichida bajariladi.
        </li>
        <li>
          <strong>Harflar emas, raqamlar.</strong> Kompyuter faqat ikkilik sonlar bilan ishlaydi — birlar va nollar ketma-ketligi. Ularni{" "}
          <Term def="Ikkilik raqam (binary digit) — 0 yoki 1. Kompyuterdagi har qanday ma’lumot shunday raqamlar ketma-ketligidir.">bit</Term> deyishadi. Shuning
          uchun shifrlashdan oldin har qanday xabar bitlarga aylantirilishi kerak.
        </li>
      </ol>
      <p>
        Harflarni bitlarga aylantirish uchun turli kelishuvlar bor. Ulardan eng mashhuri —{" "}
        <Term def="American Standard Code for Information Interchange — axborot almashish uchun Amerika standart kodi. Har bir belgiga 7 bitli son mos qo‘yadi.">ASCII</Term>{" "}
        («aski» deb o‘qiladi). U har bir harfga 7 xonali ikkilik son beradi. Xuddi Morze alifbosi har bir harfga nuqta va chiziqlarning o‘ziga xos ketma-ketligini
        bergani kabi. Yetti bitni 2⁷ = 128 xil usulda joylashtirish mumkin, shuning uchun ASCII 128 ta belgini farqlay oladi: katta va kichik harflar (masalan,
        a = 1100001), tinish belgilari (! = 0100001) va boshqa belgilar (&amp; = 0100110) uchun joy yetadi.
      </p>
      <p>
        Xabar bitlarga aylangach, shifrlash odatdagidek davom etadi. Kitobdagi misolni olaylik: <strong>HELLO</strong> so‘zini oddiy almashtirish shifrining
        kompyuterdagi ko‘rinishi bilan shifrlaymiz. Kalit — ASCII ga o‘girilgan <strong>DAVID</strong> so‘zi. Xabarning har bir biti kalitning mos biti bilan
        «qo‘shiladi»: bitlar bir xil bo‘lsa, natija 0, har xil bo‘lsa — 1. Natijada 35 bitli bitta qator chiqadi. Qabul qiluvchi xuddi shu kalit bilan amalni
        takrorlaydi, asl bitlarni tiklaydi va ularni ASCII orqali yana HELLO ga aylantiradi.
      </p>

      <Lab title="ASCII va XOR" hint="Xabar va kalit yozing. Har bir ustunda yuqorida xabar bitlari, o‘rtada kalit bitlari, pastda natija. Bitning ustiga sichqonchani olib borsangiz, qaysi qoida ishlagani yonib turadi. Keyin «Ochish» rejimiga o‘tib, o‘sha kalit xabarni qaytarishini tekshiring.">
        <BinaryXor />
      </Lab>

      <Callout kind="term" title="XOR">
        Kitobdagi «qo‘shish» qoidasini dasturchilar <strong>XOR</strong> (inglizcha <em>exclusive or</em> — «istisno qiluvchi yoki») deb atashadi: «yo u, yo bu,
        lekin ikkalasi birga emas». Uning ajoyib xossasi bor: bir xil kalit bilan ikki marta XOR qilsangiz, boshlang‘ich son qaytadi. Shuning uchun shifrlash va
        ochish — bitta amal.
      </Callout>

      <Callout kind="uz" title="«o‘» harfi ASCII da yo‘q">
        ASCII jadvali ingliz alifbosi uchun tuzilgan. Unda o‘zbek lotin alifbosidagi «o‘» va «g‘» uchun alohida belgi yo‘q, kirill «ў» va «ғ» esa umuman yo‘q.
        Shuning uchun bugungi telefonlar va kompyuterlar yuz minglab belgini qamrab oladigan kengroq <strong>Unicode</strong> jadvalidan foydalanadi. Siz Telegramda
        «Assalomu alaykum» deb yozganingizda ham u avval raqamlarga aylanadi, so‘ng shifrlanib, yo‘lga chiqadi.
      </Callout>
    </Section>
  );
}

export function ComputersSection() {
  return (
    <Section id="kompyuterlar" number="III" title="Kompyuter hammaga yetib boradi" lead="Hukumat mashinasi ofis mashinasiga aylandi — u bilan birga eski muammo yangi kuch bilan qaytdi.">
      <p>
        Dastlab kompyuterda shifrlash faqat kompyuteri borlarga — ya’ni hukumat va harbiylarga — nasib etardi. Ammo bir qator ilmiy va muhandislik kashfiyotlari
        kompyuterni ham, kompyuterda shifrlashni ham kengroq doiraga olib chiqdi. 1960-yillarda kompyuterlar kuchliroq va bir vaqtning o‘zida arzonroq bo‘ldi.
        Kompaniyalar ularni sotib olib, pul o‘tkazmalari yoki nozik savdo muzokaralari kabi muhim yozishmalarni shifrlay boshladi.
      </p>
      <p>
        Lekin kompyuter sotib olgan kompaniyalar va ular o‘rtasidagi shifrlangan yozishmalar ko‘paygan sari, kriptograflar katta muammoga duch keldi. Bu muammo{" "}
        <strong>kalit taqsimlash</strong> deb ataladi.
      </p>

      <Lab title="Kompyuterlar yo‘li" hint="Nuqtalarni bosib, Colossusdan ofis kompyuterlarigacha bo‘lgan yo‘lni kuzating.">
        <StoryTimeline events={COMPUTER_STORY} />
      </Lab>

      <Callout kind="life" title="cho‘ntakdagi Colossus">
        Colossus bir xonani egallab, soniyasiga bir necha ming belgini o‘qigan. Bugun cho‘ntagingizdagi oddiy smartfon soniyasiga milliardlab amal bajaradi — ya’ni
        Colossusdan millionlab marta tezroq. Uni dasturlash uchun lampa va kabellarni almashtirish ham shart emas: ilova do‘konidan bitta tugmani bossangiz bo‘ldi.
      </Callout>
    </Section>
  );
}

export function KeyDistributionSection() {
  return (
    <Section id="kalit" number="IV" title="Kalit taqsimlash muammosi" lead="Eng mustahkam shifr ham kalit begona qo‘lga tushsa, bir pul.">
      <p>
        Tasavvur qiling: bank mijoziga telefon liniyasi orqali maxfiy ma’lumot yubormoqchi, lekin simni kimdir tinglayotgan bo‘lishidan xavotirda. Bank kalit
        tanlaydi — eslatib o‘tamiz, kalit xabarni aralashtirishning aniq retseptini belgilaydi — va maxsus dastur bilan xabarni shifrlaydi. Mijoz uni ochishi
        uchun kompyuterida xuddi shu dastur bo‘lishi bilan birga, qaysi kalit ishlatilganini ham bilishi kerak.
      </p>
      <p>
        Bank mijozga kalitni qanday yetkazadi? Telefon orqali aytib bo‘lmaydi — liniyani kimdir tinglayotgan bo‘lishi mumkin-ku. Eng ishonchli yo‘l — kalitni
        shaxsan qo‘lga topshirish, lekin bu juda ko‘p vaqt oladi. Kamroq xavfsiz, ammo qulayroq yo‘l — kuryer yuborish. 1970-yillarda banklar aynan shunday qilishdi:
        sinchiklab tekshirilgan, eng ishonchli xodimlar qulflangan portfellar bilan dunyo bo‘ylab yugurib, kelgusi hafta bankdan xabar oladigan har bir kishiga
        kalitlarni shaxsan yetkazib berishardi. Tarmoqlar kengaygan, xabarlar va kalitlar ko‘paygan sari bu tizim chinakam logistik dahshatga aylandi, xarajatlar
        esa ko‘tarib bo‘lmas darajaga yetdi.
      </p>
      <p>
        Bu muammo kriptografiyani butun tarix davomida qiynab kelgan. Ikkinchi jahon urushida nemis qo‘mondonligi har oy kunlik kalitlar kitobini barcha Enigma
        operatorlariga tarqatishi kerak edi — bu ulkan logistik vazifa edi. Bazadan uzoq vaqt uzoqda yuradigan suv osti kemalari ham qandaydir yo‘l bilan yangi
        kalitlarni olib turishi lozim edi. Undan ham oldinroq Vijener shifridan foydalanuvchilar kalit so‘zni yuboruvchidan qabul qiluvchiga yetkazish yo‘lini
        izlashgan. Shifr nazariyada qanchalik mustahkam bo‘lmasin, amalda kalit taqsimlash uni zaiflashtirib qo‘yishi mumkin.
      </p>
      <p>
        Kalit taqsimlash arzimas masaladek tuyulishi mumkin, lekin urushdan keyingi kriptograflar uchun u asosiy muammoga aylandi. Ikki tomon xavfsiz yozishmoqchi
        bo‘lsa, kalitni yetkazish uchun uchinchi tomonga ishonishga majbur edi. Xavfsizlik zanjirining eng zaif halqasi aynan shu edi.
      </p>

      <Lab title="Kalit tashuvchilar" hint="Mijozlar sonini oshirib, kalitlar va kuryer safarlari qanday ko‘payishini kuzating. «Hamma ↔ hamma» rejimida har bir juftlik o‘z kalitiga muhtoj. Eva bitta kuryerni ushlasa nima bo‘lishini ham sinab ko‘ring.">
        <CourierNetwork />
      </Lab>

      <p>
        Ko‘pchilik bu muammoni hal qilib bo‘lmaydi, deb hisoblardi. Ammo 1970-yillar o‘rtasida bir guruh «telba» olimlar barcha kutilmalarga zid ravishda ajoyib
        yechim topishdi. Ular har qanday mantiqqa zid tuyulgan shifrlash tizimini o‘ylab topishdi. Kompyuterlar shifrlarni qo‘llash usulini butunlay o‘zgartirgan
        bo‘lsa-da, XX asr kriptografiyasidagi eng katta inqilob kalit taqsimlash muammosini yengish usuli bo‘ldi. Bu kashfiyot ikki ming yildan ko‘proq oldin
        monoalifboli shifr ixtiro qilinganidan beri kriptografiyadagi eng buyuk yutuq hisoblanadi.
      </p>

      <Callout kind="life" title="Wi-Fi paroli">
        Kafedagi Wi-Fi parolini ko‘pincha devorga yozib qo‘yishadi. Mijozlarning har biriga parolni yashirincha pichirlab aytish noqulay — shuning uchun «maxfiy»
        kalit hammaga ochiq bo‘lib qoladi. Uyda ham shunday: mehmon kelsa, parolni aytasiz, mehmon esa uni do‘stiga aytadi… Kalitni ko‘p odamga tarqatishning eng
        oson yo‘li — uning sir bo‘lishidan voz kechish. Kriptograflar esa ikkalasini birga xohlashardi: ham hammaga yetkazish, ham sir saqlash.
      </Callout>
    </Section>
  );
}
