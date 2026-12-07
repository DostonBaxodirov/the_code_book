import { Cillies } from "@/components/interactive/Cillies";
import { CribAligner } from "@/components/interactive/CribAligner";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { UltraDilemma } from "@/components/interactive/UltraDilemma";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const JOURNEY: StoryEvent[] = [
  { date: "8-noyabr, 1931", title: "Verve, «Grand Hotel»", text: "Shmidt Enigma yo‘riqnomalarini fransuz agenti Reksga suratga olishga beradi. Fransuzlar ularni polyaklarga topshiradi.", tone: "good" },
  { date: "1932–1938", title: "Reyevski Enigmani o‘qiydi", text: "Zanjirlar, katalog, so‘ngra bombalar. Polsha deyarli olti yil davomida nemis xabarlarini o‘qiydi.", tone: "good" },
  { date: "Dekabr, 1938", title: "Beshta rotor", text: "Tartiblar soni 6 dan 60 taga oshadi. Kerakli bombalar narxi byuro byudjetidan o‘n besh barobar ko‘p.", tone: "bad" },
  { date: "Yanvar, 1939", title: "O‘nta kabel", text: "Kalitlar soni 159 kvintillionga yetadi. Shmidt ham aloqani uzgan. Ma’lumot oqimi to‘xtaydi.", tone: "bad" },
  { date: "27-aprel, 1939", title: "Gitler shartnomani bekor qiladi", text: "Germaniya Polsha bilan hujum qilmaslik shartnomasidan chiqadi. Bosqin — bir necha oylik masala.", tone: "bad" },
  { date: "30-iyun, 1939", title: "Langerning telegrammasi", text: "Langer fransuz va ingliz hamkasblarini Enigma bo‘yicha shoshilinch masalalar uchun Varshavaga taklif qiladi." },
  { date: "24-iyul, 1939", title: "Qora mato ostidagi sir", text: "Langer mehmonlarni xonaga olib kiradi va qora matoni tortib, Reyevski bombasini ko‘rsatadi. Ingliz va fransuzlar hayratda.", tone: "good" },
  { date: "16-avgust, 1939", title: "Enigma Londonga yetadi", text: "Polyak nusxalaridan biri diplomatik yukda Parijga, u yerdan dramaturg Sasha Gitri va aktrisa Ivonna Prentanning yuklari orasida La-Manshdan o‘tib Londonga yetkaziladi.", tone: "good" },
  { date: "1-sentabr, 1939", title: "Urush boshlanadi", text: "Gitler Polshaga bostirib kiradi. Ikkinchi jahon urushi boshlandi. Polyaklarning ishi esa endi xavfsiz qo‘llarda.", tone: "bad" },
];

export function WarsawSection() {
  return (
    <Section id="varshava" number="XIII" title="Varshavadagi sovg‘a" lead="Polsha o‘zi foydalana olmasa ham, kashfiyot yo‘qolib ketmasligi kerak edi.">
      <p>
        Enigmaning yangi «yengilmasligi» Polsha uchun og‘ir zarba bo‘ldi, chunki Enigma shunchaki aloqa vositasi emas, Gitlerning{" "}
        <Term def="«Yashin urushi» (nemischa Blitzkrieg): tank, piyoda, artilleriya va aviatsiyaning tezkor, kuchli, uyg‘unlashgan hujumi.">blitskrig</Term>{" "}
        strategiyasining yuragi edi. Blitskrig, ya’ni «yashin urushi», tezkor, kuchli va uyg‘unlashgan hujumni nazarda tutardi: katta tank diviziyalari
        bir-biri bilan, piyoda va artilleriya bilan bog‘lanishi kerak edi. Quruqlikdagi qo‘shinlarni sho‘ng‘iydigan «Shtuka» bombardimonchilari qo‘llab-quvvatlardi,
        bu esa front va aerodromlar o‘rtasida ishonchli va maxfiy aloqani talab qilardi. Blitskrig falsafasi: <strong>hujum tezligi — aloqa tezligi orqali</strong>.
      </p>
      <p>
        Polyaklar Enigmani ocha olmasa, nemis hujumini to‘xtatishga hech qanday umid yo‘q edi. Germaniya allaqachon Sudet o‘lkasini egallagan, 1939-yil
        27-aprelda Polsha bilan hujum qilmaslik shartnomasidan chiqqan edi. Gitlerning Polshaga qarshi nutqlari tobora shafqatsizlashardi. Langer qat’iy
        qaror qildi: Polsha bosib olinsa ham, uning kriptoanalitik yutuqlari yo‘qolmasligi kerak. Polsha Reyevskining ishidan foydalana olmasa, hech
        bo‘lmaganda ittifoqchilar uni davom ettira olsin. Balki ko‘proq mablag‘i bor Britaniya va Fransiya bomba g‘oyasini to‘liq ro‘yobga chiqarar.
      </p>
      <p>
        30-iyunda Langer fransuz va ingliz hamkasblariga telegramma yuborib, ularni Enigmaga oid shoshilinch masalalar uchun Varshavaga chaqirdi.
        24-iyulda ular nima kutayotganini bilmay byuro qarorgohiga yetib kelishdi. Langer ularni xonaga boshlab kirdi. U yerda qora mato bilan yopilgan
        narsa turardi. Langer matoni tortib, Reyevski bombalaridan birini ko‘rsatdi. Mehmonlar polyaklar necha yildan beri Enigmani ochib kelayotganini
        eshitib, hayratda qolishdi: polyaklar dunyodagi har qanday raqibidan o‘n yil oldinda edi. Ayniqsa fransuzlar hayron bo‘ldi, chunki polyaklarning
        ishi fransuz josusligi natijalariga asoslangan edi. Fransuzlar Shmidt ma’lumotlarini qadrsiz deb topshirgan, polyaklar esa aksini isbotlagan edi.
      </p>
      <p>
        So‘nggi ajablantirish sifatida Langer ingliz va fransuzlarga ikkita Enigma nusxasi va bombalar chizmalarini sovg‘a qildi. Ular diplomatik yukda
        Parijga yuborildi. 16-avgustda mashinalardan biri Londonga jo‘natildi. Portlarni kuzatayotgan nemis josuslarining shubhasini uyg‘otmaslik uchun
        u dramaturg <strong>Sasha Gitri</strong> va uning rafiqasi, aktrisa <strong>Ivonna Prentan</strong>ning yuklari orasida La-Manshdan o‘tkazildi.
        Ikki haftadan so‘ng, 1-sentabrda Gitler Polshaga bostirib kirdi va urush boshlandi.
      </p>

      <Lab title="Enigmaning Verveden Londongacha yo‘li" hint="1931–1939 yillar voqealarini ketma-ket ko‘rib chiqing.">
        <StoryTimeline events={JOURNEY} />
      </Lab>
    </Section>
  );
}

export function BletchleySection() {
  return (
    <Section id="bletchli" number="XIV" title="Bletchli-park" lead="Hech qachon g‘ag‘illamagan g‘ozlar.">
      <p>
        Polyaklar Enigma mukammal shifr emasligini isbotladi va ittifoqchilarga shifr buzishda matematiklarning qadrini ko‘rsatdi. Britaniyada 40-xonada
        doim tilshunoslar va qadimgi tillar mutaxassislari ustunlik qilgan edi. Endi xodimlar orasida matematik va olimlar ulushini oshirish uchun jiddiy
        harakat boshlandi. Ularni asosan «eski do‘stlar tarmog‘i» orqali yollashdi: 40-xonadagilar Oksford va Kembrijdagi o‘z kollejlariga murojaat qilishdi.
        Kembrijning Nyunxem va Girton kabi kollejlaridan ayol talabalarni yollaydigan «eski dugonalar tarmog‘i» ham bor edi.
      </p>
      <p>
        Yangi xodimlar Londondagi 40-xonaga emas, Bakingemshirdagi <strong>Bletchli-park</strong>ka — 40-xona o‘rnini egallayotgan yangi tashkilot,
        Hukumat kod va shifr maktabi (GC&amp;CS) qarorgohiga yuborildi. Bletchli ancha ko‘p xodimni sig‘dira olardi. Bu muhim edi, chunki urush boshlanishi
        bilan shifrlangan xabarlar toshqini kutilayotgan edi. Birinchi jahon urushida Germaniya oyiga ikki million so‘z uzatgan bo‘lsa, Ikkinchi jahon
        urushida radiolar ko‘payishi tufayli <strong>kuniga</strong> ikki million so‘z uzatilishi kutilardi.
      </p>
      <p>
        Bletchli-park markazida XIX asr moliyachisi ser Gerbert Leon qurdirgan katta Viktoriya davri qasri turardi. Kutubxonasi, ovqatlanish zali va bezakli
        bal zali bo‘lgan qasr butun faoliyatning ma’muriy markazi edi. GC&amp;CS direktori qo‘mondon Alastair Denniston birinchi qavatdagi kabinetidan
        bog‘larga qarardi, ammo tez orada bu manzarani ko‘plab baraklar — yog‘och kulbalar qurilishi buzdi. Har bir kulbada shifr buzishning alohida
        yo‘nalishi joylashgan edi. Dastlab Bletchlida atigi ikki yuz kishi ishlagan bo‘lsa, besh yil ichida qasr va kulbalarda{" "}
        <strong>yetti ming</strong> erkak va ayol ishlay boshladi.
      </p>

      <Callout kind="fact" title="«kapitan Ridlining ov guruhi»">
        1939-yil avgustida Britaniyaning yetakchi shifr buzuvchilari Bletchli-parkni yangi maktab uchun yaroqliligini tekshirgani borganda, mahalliy
        aholining shubhasini uyg‘otmaslik uchun o‘zlarini «kapitan Ridlining ov guruhi» deb tanishtirishgan. Cherchill keyinchalik Bletchli xodimlarini
        «oltin tuxum qo‘yadigan, lekin hech qachon g‘ag‘illamaydigan g‘ozlar» deb atagani aytiladi.
      </Callout>

      <p>
        1939-yil kuzida Bletchlidagi olimlar va matematiklar Enigma shifrining nozik jihatlarini o‘rganib, polyak usullarini tez o‘zlashtirdi. Bletchlida
        polyak byurosidan ko‘ra ko‘proq xodim va mablag‘ bor edi, shuning uchun ko‘proq rotor tanlovi va o‘n barobar qiyinlashgan Enigma bilan kurasha oldi.
        Har yigirma to‘rt soatda ingliz shifr buzuvchilari bir xil tartibni takrorlardi. Yarim tunda nemis operatorlari yangi kun kalitiga o‘tardi va
        kechagi barcha yutuqlar yaroqsiz bo‘lib qolardi. Yangi kun kalitini topish bir necha soat olardi, lekin topilishi bilan to‘planib qolgan nemis
        xabarlari ochila boshlardi.
      </p>
      <p>
        Kutilmagan zarba — qo‘mondon uchun bebaho qurol. Bletchli Enigmani ochsa, nemis rejalari shaffof bo‘lardi va inglizlar nemis oliy qo‘mondonligining
        fikrini o‘qiy olardi. Yaqinlashayotgan hujum haqida bilsa — yordam yuborar yoki chetlab o‘tardi. Nemislar o‘z zaif joylarini muhokama qilganini
        o‘qisa — hujumni o‘sha yerga qaratardi. 1940-yil aprelida Germaniya Daniya va Norvegiyaga bostirib kirganda Bletchli nemis operatsiyalarining batafsil
        manzarasini berdi. «Britaniya jangi» paytida esa bombardimonlar vaqti va joyini oldindan ogohlantirdi.
      </p>
      <p>
        Polyak usullarini o‘zlashtirgach, Bletchli kriptoanalitiklari Enigma kalitlarini topishning o‘z qisqa yo‘llarini o‘ylab topa boshladi. Masalan, ular
        nemis operatorlari ba’zan ko‘zga tashlanadigan xabar kalitlarini tanlashini payqashdi. Qoidaga ko‘ra, har bir xabar uchun uchta tasodifiy harf
        tanlanishi kerak edi. Ammo jang qizg‘inida charchagan operatorlar ba’zan klaviaturadagi yonma-yon uchta harfni, masalan, QWE yoki BNM ni tanlardi.
        Bunday oldindan aytib bo‘ladigan kalitlar{" "}
        <Term def="Bletchli jargonida — operatorning dangasaligi tufayli oldindan taxmin qilib bo‘ladigan xabar kaliti (klaviaturadagi qatorlar, takrorlanuvchi bosh harflar va h.k.).">«cilly»</Term> deb ataldi.
        Cillyning yana bir turi — bir xil kalitni qayta-qayta ishlatish, masalan, operator sevgilisining ismi bosh harflari. Shunday bosh harflardan biri —
        CIL — atamaning kelib chiqishiga sabab bo‘lgan bo‘lishi mumkin.
      </p>

      <Lab title="Tasodifiy kalit tanlay olasizmi?" hint="Xabar kaliti yozing va klaviaturada qayerda turganini ko‘ring. Bletchli ro‘yxatidagi kalitlarni ham bosib ko‘ring.">
        <Cillies />
      </Lab>

      <Callout kind="life" title="«123456» va «qwerty»">
        Har yili e’lon qilinadigan eng ommabop parollar ro‘yxatida «123456», «qwerty», «password» doim birinchi o‘rinlarda. Bu zamonaviy cilly! Parol
        buzuvchi dasturlar ham Bletchli kabi avval shu «dangasa» parollarni sinaydi. Inson tasodifiylikni yomon yaratadi — shuning uchun parol
        menejerlari va tasodifiy parol generatorlari bor.
      </Callout>

      <p>
        Enigmani «qiyin yo‘l» bilan buzishdan oldin cillylarni sinab ko‘rish odat tusiga kirdi va bu taxminlar ba’zan o‘zini oqlardi. Urush davomida Enigma
        takomillashib borgani sari kriptoanalitiklar bombalarni qayta loyihalashi va butunlay yangi strategiyalar o‘ylab topishi kerak edi. Ularning
        muvaffaqiyati sirlaridan biri — har bir kulbada matematiklar, olimlar, tilshunoslar, qadimgi tillar bilimdonlari, shaxmat grossmeysterlari va
        jumboq ishqibozlarining g‘aroyib aralashmasi edi. Yechilmas masala to‘g‘ri aqliy vositaga ega odamga yetib borguncha qo‘ldan-qo‘lga o‘tardi.
      </p>
    </Section>
  );
}

export function TuringSection() {
  return (
    <Section id="tyuring" number="XV" title="Alan Tyuring va kriblar" lead="Enigmaning eng katta zaifligini topgan va undan to‘liq foydalangan inson.">
      <p>
        Agar Bletchlida alohida tilga olinishi kerak bo‘lgan bitta shaxs bo‘lsa, bu matematik <strong>Alan Tyuring</strong>dir. U Enigmaning eng katta
        zaifligini aniqladi va undan ayovsiz foydalandi. Tyuring tufayli Enigmani eng og‘ir sharoitlarda ham ochish mumkin bo‘ldi.
      </p>
      <p>
        Urush boshlanishi bilan Tyuring Kembrij universitetidagi lavozimini tashlab, Bletchli shifr buzuvchilariga qo‘shildi. Ko‘p vaqtini Bletchlining
        «aql markazi»da — ser Gerbert Leonning sobiq olma, nok va olxo‘ri omborida o‘tkazardi. Bu yerda kriptoanalitiklar yangi muammolar ustida bosh
        qotirar yoki kelajakda paydo bo‘lishi mumkin bo‘lgan muammolarga oldindan tayyorlanardi. Tyuring nemislar xabar kalitlarini almashish tartibini
        o‘zgartirsa nima bo‘lishi haqida o‘ylardi. Bletchlining dastlabki yutuqlari Reyevskining ishiga, ya’ni xabar kaliti ikki marta shifrlanishiga
        tayanardi. Inglizlar nemislar bu takror xavfli ekanini tez orada payqab, uni bekor qilishini taxmin qilishardi. Shunda Bletchlining usullari bir
        zumda yaroqsiz bo‘lardi. Tyuringning vazifasi takrorlangan kalitga tayanmaydigan muqobil hujum yo‘lini topish edi.
      </p>
      <p>
        Haftalar o‘tib, Tyuring Bletchlida ochilgan xabarlarning ulkan kutubxonasi to‘planayotganini va ularning ko‘pi qat’iy qolipga ega ekanini payqadi.
        Eski xabarlarni o‘rganib, u yangi, hali ochilmagan xabar mazmunining bir qismini qachon va qayerdan yuborilganiga qarab oldindan aytish mumkin,
        degan xulosaga keldi. Masalan, nemislar har kuni ertalab soat 6 dan sal o‘tib shifrlangan ob-havo ma’lumotini yuborardi. Demak, 6:05 da ushlangan
        xabarda deyarli albatta <b>wetter</b> — nemischa «ob-havo» so‘zi bor. Harbiy tartib-qoidalar qat’iy bo‘lgani uchun Tyuring bu so‘z xabarning
        qayerida turishini ham taxmin qila olardi.
      </p>
      <p>
        Ochiq matnning bir qismini shifrmatnning bir qismiga bog‘lash mumkin bo‘lsa, bu juftlik{" "}
        <Term def="Shifrmatnning ma’lum bir joyiga to‘g‘ri keladi deb taxmin qilingan ochiq matn parchasi (masalan, «WETTER»). Bomba aynan krib asosida ishlaydi.">krib</Term> deb
        ataladi. Tyuring krib mashina sozlamasiga qattiq cheklovlar qo‘yishini isbotladi: uning yordamida xabar kalitiga, so‘ng kun kalitiga yaqinlashish
        mumkin edi. Baribir minglab rotor sozlamalarini tekshirib, qaysi biri cheklovlarga mos kelishini aniqlash kerak edi. Buning uchun Tyuring mashina
        loyihaladi va uni ham <strong>bomba</strong> deb atadi — Bletchliga Enigmaga qarshi kurashda yo‘l ochib bergan polyak mashinasi sharafiga.
      </p>
      <p>
        Hamkasbi Piter Xiltonning eslashicha, Tyuring shubhasiz daho edi, lekin yaqin, samimiy daho: g‘oyalarini tushuntirishga doim vaqt topar, tor
        mutaxassis emas edi — aniq fanlarning keng sohasini qamrab olardi. Ammo Bletchlidagi hamma narsa o‘ta maxfiy edi va tashqarida hech kim Tyuringning
        ajoyib yutug‘idan bexabar edi. Hatto ota-onasi ham o‘g‘li shifr buzuvchi ekanini, ayniqsa Britaniyaning eng kuchli kriptoanalitigi ekanini bilmasdi.
        Onasiga u qandaydir harbiy tadqiqot bilan shug‘ullanayotganini aytgan, xolos. Onasi esa bu ish o‘g‘lining sochini durustroq qilmaganidan afsuslanardi.
        Harbiylar bu «professor turidagi» odamlarning beparvoligiga ko‘nikishga majbur edi: Tyuring kamdan-kam soqol olar, tirnoqlari kir, kiyimlari
        g‘ijim bo‘lardi.
      </p>
      <p>
        1941-yil oxiriga kelib o‘n beshta bomba ishlardi: kriblarni sinab, rotor sozlamalarini tekshirib, kalitlarni ochib — har biri million to‘qish
        ignasidek shaqillab. Ish yaxshi ketsa, bomba Enigma kalitini bir soatda topardi. Bitta xabar uchun plata va rotorlar sozlamasi aniqlangach, kun
        kalitini topish oson edi, so‘ng o‘sha kuni yuborilgan barcha xabarlar ochilardi.
      </p>
      <p>
        Ammo bombalar ham shifr ochishni oddiy rasmiyatchilikka aylantirmadi. Bomba ishga tushishidan oldin ko‘p to‘siqlarni yengish kerak edi. Avvalo
        krib kerak edi. Katta kriptoanalitiklar operatorlarga krib berardi, lekin taxmin to‘g‘ri ekaniga kafolat yo‘q edi. To‘g‘ri bo‘lsa ham,{" "}
        <strong>noto‘g‘ri joyga</strong> qo‘yilgan bo‘lishi mumkin edi. Krib to‘g‘ri joydami — buni tekshirishning ajoyib usuli bor edi. Esingizdami,
        reflektor tufayli Enigma hech qachon harfni o‘ziga shifrlay olmaydi. Demak, krib va shifrmatnni bir-biriga nisbatan surib, hech bir harf o‘zi bilan
        juftlashmaydigan holatni qidirish kerak.
      </p>

      <Lab title="Kribni to‘g‘ri joyga qo‘ying" hint="Shifrmatn shu sahifa uchun haqiqiy Enigma modelida yaratilgan. Kriptoanalitik xabarning boshida ob-havo ma’lumoti borligini biladi, lekin aniq joyini bilmaydi. Kribni surib, «o‘ziga shifrlangan» harf qolmaydigan holatni toping.">
        <CribAligner />
      </Lab>

      <Callout kind="life" title="«Hurmatli mijoz!»">
        Bankdan keladigan SMS’lar «Hurmatli mijoz» bilan, rasmiy xatlar «Assalomu alaykum, hurmatli…» bilan boshlanadi. Bunday qolip so‘zlar — tayyor
        krib. Nemis harbiy xabarlari ham qat’iy shablonga ega edi: ob-havo ma’lumoti, «xabar qilinadigan hech narsa yo‘q» degan hisobotlar, unvon va
        lavozimlar. Tartib-intizom — armiyaning kuchi, lekin kriptografiyada u zaiflikka aylandi.
      </Callout>
    </Section>
  );
}

export function UltraSection() {
  return (
    <Section id="ultra" number="XVI" title="«Ultra» siri" lead="Dushman fikrini o‘qish — va buni unga sezdirmaslik.">
      <p>
        Nemis Enigmasini ochishdan olingan harbiy razvedka ma’lumotlari <strong>«Ultra»</strong> kod nomli operatsiyaning bir qismi edi. Ultra fayllarida
        italyan va yapon xabarlarining shifrdan ochilgan matnlari ham bor edi va ular ittifoqchilarga urushning barcha asosiy maydonlarida aniq ustunlik
        berdi. Shimoliy Afrikada Ultra nemis ta’minot yo‘llarini yo‘q qilishga yordam berdi va general Rommel qo‘shinlarining ahvoli haqida xabar berib
        turdi. Ultra Gretsiyaga nemis bosqini haqida ogohlantirdi va ingliz qo‘shinlari katta yo‘qotishlarsiz chekina oldi. 1943-yilda ittifoqchilar
        Sitsiliya va Italiyaga tushganda, 1944-yilda esa Yevropaga bostirib kirishda ham Ultra katta rol o‘ynadi: «D kuni»dan oldingi oylarda Bletchli
        Fransiya qirg‘og‘idagi nemis qo‘shinlarining batafsil manzarasini berdi.
      </p>
      <p>
        Eng muhimi, ma’lumotdan nemislarning shubhasini uyg‘otmaydigan tarzda foydalanish kerak edi. Ultra sirini saqlash uchun Cherchillning qo‘mondonlari
        turli ehtiyot choralarini ko‘rdi. Masalan, ochilgan xabarlar ko‘plab nemis suv osti kemalarining joyini ko‘rsatardi, lekin ularning hammasiga hujum
        qilish aqlsizlik bo‘lardi: ingliz hujumlarining kutilmaganda, tushuntirib bo‘lmaydigan darajada samarali bo‘lib qolishi Germaniyaga aloqasi
        o‘qilayotganini ko‘rsatardi. Shuning uchun ayrim koordinatalar dengizdagi qo‘mondonlarga berilmadi va ba’zi kemalar qochib qutuldi. Boshqalariga
        avval razvedka samolyoti yuborilib, bir necha soatdan keyin esminetsning yaqinlashishi «oqlanardi». Yoki ittifoqchilar suv osti kemasi ko‘ringani
        haqida soxta xabarlar yuborishardi.
      </p>

      <Lab title="Ultra dilemmasi" hint="Siz — Ultra ma’lumotlari uchun mas’ul ofitsersiz. Ko‘proq kema cho‘ktirish va sirni saqlash orasida muvozanat toping.">
        <UltraDilemma />
      </Lab>

      <p>
        Bletchli kriptoanalitiklaridan biri Styuart Milner-Barri keyinchalik shunday yozgan: uningcha, mumtoz davrlardan beri, ehtimol, hech qachon bir
        tomon ikkinchisining asosiy harbiy va dengiz razvedka ma’lumotlarini muntazam o‘qib turgan urush bo‘lmagan. Bletchli yutuqlari ittifoqchilar
        g‘alabasida hal qiluvchi omil bo‘lgan, degan fikr ham bor, garchi u bahsli bo‘lsa-da. Aniq narsa shuki, ingliz shifr buzuvchilari urushni sezilarli
        darajada qisqartirdi.
      </p>
      <p>
        Buni Atlantika jangini Ultrasiz tasavvur qilib ko‘rsa bo‘ladi. Kuchli nemis suv osti floti ko‘proq kema va yukni cho‘ktirgan bo‘lardi. Bu Amerika
        bilan hayotiy aloqaga putur yetkazar va ittifoqchilarni kuch va resurslarni yangi kemalar qurishga sarflashga majbur qilardi. Tarixchilar hisobicha,
        bu ittifoqchilar rejalarini bir necha oyga kechiktirib, «D kuni»ni kamida keyingi yilga surgan bo‘lardi — ikkala tomonda ham qo‘shimcha qurbonlar
        bilan.
      </p>

      <Callout kind="life" title="shaxmatdagi tosh yuz">
        Tajribali shaxmatchi raqibning tuzog‘ini ko‘rib qolsa, yuzida hech narsa sezdirmaydi va o‘yinni shunday davom ettiradiki, raqib «baribir
        qo‘lga tushmadi, omadi kelmadi» deb o‘ylaydi. Ultra ofitserlari ham shunday ish ko‘rgan: dushman har bir muvaffaqiyatsizlikni omadsizlik yoki
        josusdan ko‘rishi kerak edi — lekin hech qachon Enigma buzilganidan emas.
      </Callout>
    </Section>
  );
}

export function SilenceSection() {
  return (
    <Section id="sukut" number="XVII" title="O‘ttiz yillik sukut" lead="Urush tugadi, lekin Bletchlining siri saqlanib qoldi.">
      <p>
        Kriptoanaliz — yashirin faoliyat, shuning uchun Bletchli yutuqlari 1945-yildan keyin ham qat’iy sir saqlandi. Britaniya razvedka faoliyatini davom
        ettirmoqchi edi va imkoniyatlarini oshkor qilishni istamasdi. Aslida u minglab Enigma mashinalarini qo‘lga kiritib, sobiq mustamlakalariga
        tarqatgan edi. Ular shifrni nemislar o‘ylagandek xavfsiz deb ishonishardi. Inglizlar bu ishonchni yo‘qqa chiqarish uchun hech narsa qilmadi va
        keyingi yillarda ularning maxfiy yozishmalarini muntazam o‘qib turdi.
      </p>
      <p>
        Shu sababli Ultra yaratilishiga hissa qo‘shgan minglab erkak va ayollar hech qanday e’tirof olmadi. Ko‘pchilik fuqarolik hayotiga qaytdi —
        sir saqlashga qasamyod qilgan, urushdagi muhim rolini aytishga haqsiz. Oddiy janglarda qatnashganlar qahramonliklari haqida gapira olardi,
        ulardan kam bo‘lmagan aqliy janglarda qatnashganlar esa urushda nima qilganingiz, degan savollardan qochishga majbur edi. Gordon Uelchmanning
        eslashicha, Bletchlidagi yosh kriptoanalitiklardan biri sobiq maktab direktoridan qahrli xat olgan: front ortida o‘tirgani uchun maktabining
        sharmandasi deb atalgan.
      </p>
      <p>
        O‘ttiz yillik sukutdan keyin, 1970-yillar boshida Bletchli ustidagi maxfiylik pardasi ko‘tarildi. Ultra ma’lumotlarini tarqatishga mas’ul bo‘lgan
        kapitan F. U. Uinterbotem hukumatni tinmay ko‘ndirishga urindi: Hamdo‘stlik davlatlari Enigmadan foydalanishni to‘xtatgan, endi Britaniya uni
        buzganini yashirishdan foyda yo‘q. Razvedka xizmatlari istar-istamas rozi bo‘ldi va 1974-yil yozida Uinterbotemning <em>«The Ultra Secret»</em>{" "}
        kitobi chiqdi. Nihoyat Bletchli shifr buzuvchilari munosib e’tirofga ega bo‘ldi.
      </p>
      <p>
        Afsuski, Alan Tyuring buni ko‘rish uchun yetarlicha yashamadi. Urushdan oldinoq u kompyuterlar nazariyasining asoslarini yaratgan matematik daho
        edi. Bletchlida u Enigmadagi kamchiliklarni topishga, ehtimol, eng katta yagona hissani qo‘shdi. Urushdan keyin esa qahramon sifatida
        ulug‘lanish o‘rniga gomoseksualligi uchun ta’qibga uchradi. 1952-yilda uyini o‘g‘irlashganini politsiyaga xabar qilayotib, u soddalik bilan
        erkak kishi bilan munosabatda ekanini aytib qo‘ydi. O‘sha davr qonunlari bo‘yicha bu jinoyat hisoblanardi: uni sudlashdi, gazetalar sud jarayonini
        yoritdi va Tyuring omma oldida sharmanda qilindi.
      </p>
      <p>
        Hukumat uning maxfiy ishlarga ruxsatini bekor qildi va kompyuter yaratishga oid tadqiqotlarda ishlashni taqiqladi. Uni psixiatrga borishga va
        sog‘lig‘iga jiddiy zarar yetkazgan gormonal muolajaga majbur qilishdi. Keyingi ikki yil davomida u og‘ir depressiyaga tushdi. 1954-yil 7-iyunda,
        atigi qirq ikki yoshida, kriptoanalizning haqiqiy dahosi o‘z joniga qasd qildi.
      </p>

      <Callout kind="fact" title="kech qolgan e’tirof">
        2009-yilda Britaniya bosh vaziri Tyuringga nisbatan qilingan munosabat uchun rasman uzr so‘radi, 2013-yilda u vafotidan keyin qirollik avfiga
        sazovor bo‘ldi. 2021-yildan beri uning surati Angliya bankining 50 funtlik banknotida. Bugun informatikaning eng nufuzli mukofoti — Tyuring
        mukofoti, har bir kompyuter esa uning nazariy «Tyuring mashinasi»ning avlodi.
      </Callout>
    </Section>
  );
}
