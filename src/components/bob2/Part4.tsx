import { BealeStory } from "@/components/interactive/BealeStory";
import { BealeTreasure } from "@/components/interactive/BealeTreasure";
import { BookCipher } from "@/components/interactive/BookCipher";
import { DeclarationDecoder } from "@/components/interactive/DeclarationDecoder";
import { Stylometry } from "@/components/interactive/Stylometry";
import { TheoryCards } from "@/components/interactive/TheoryCards";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Beale() {
  return (
    <Section
      id="beyl"
      number="XII"
      title="Beyl xazinasi"
      lead="Linchberg mehmonxonasi, qulflangan temir quti va 20 million dollarlik jumboq."
    >
      <p>
        Beyl shifrlari haqida bilganlarimizning deyarli hammasi, jumladan shifrlangan varaqlarning o‘zi ham, 1885-yilda
        chop etilgan bitta risolada jamlangan. Risola bor-yo‘g‘i yigirma uch sahifadan iborat, lekin u necha avlod
        kriptoanalitiklarni boshi qotirib, yuzlab xazina izlovchilarni o‘ziga rom etgan.
      </p>
      <p>
        Voqea risoladan oltmish besh yil oldin, Virjiniya shtatining Linchberg shahridagi Vashington mehmonxonasida
        boshlanadi. Mehmonxona egasi <strong>Robert Morris</strong> mehribon, halol va tadbirkor inson sifatida hurmat
        qozongan edi. 1820-yil yanvarida shaharga <strong>Tomas J. Beyl</strong> ismli notanish otliq kirib keladi.
        Morrisning xotirlashicha, u olti futga yaqin bo‘yli, qop-qora ko‘zli va sochli, kuchli gavdali, qorachadan
        kelgan odam bo‘lgan. Beyl butun qishni mehmonxonada o‘tkazadi, hammaning, ayniqsa xonimlarning mehrini qozonadi.
        Lekin o‘zi, oilasi va bu yerga nima uchun kelgani haqida lom-mim demaydi.
      </p>

      <Lab
        title="Beyl voqeasi"
        hint="Yillarni bosib yoki «Keyingi» tugmasi bilan voqeani qadam-baqadam kuzating. 1845-yilda temir quti ochiladi."
      >
        <BealeStory />
      </Lab>

      <p>
        Qutidagi izohda Beyl butun haqiqatni yozgan edi. 1817-yil aprelida u yigirma to‘qqiz hamrohi bilan Amerika bo‘ylab
        safarga chiqadi. G‘arb dashtlaridagi ovga boy yerlardan o‘tib, qishni Santa-Fe shaharchasida o‘tkazadi. Martda
        ular shimolga, ulkan bizon podasi izidan yo‘lga chiqadi. Bir kuni Santa-Fedan 250–300 mil shimoldagi kichik
        jarlikda tunab qolishganida, sheriklardan biri tosh yorig‘ida oltinga o‘xshash narsani ko‘rib qoladi. Bu chindan
        ham oltin bo‘lib chiqadi.
      </p>
      <p>
        Mahalliy qabila yordamida ular o‘n sakkiz oy davomida konni qazib, ko‘p oltin va yaqin atrofdan topilgan kumush
        to‘playdi. So‘ng boylikni xavfsiz joyga — Virjiniyaga olib borib, maxfiy joyga ko‘mishga qaror qilishadi. 1820-yilda
        Beyl aynan shu ish bilan Linchbergga kelgan va Morris bilan tanishgan. Keyingi safar unga yana bir topshiriq
        berilgan: sheriklar boshiga biror kulfat tushsa, ularning ulushi qarindoshlariga yetib borishi uchun{" "}
        <strong>ishonchli bir odam</strong> topish. Beyl tanlovi Morrisga tushadi.
      </p>
      <p>
        Uch varaqning har birida sonlar qatori bor edi: birinchisida xazinaning joyi, ikkinchisida tarkibi, uchinchisida esa
        ulush olishi kerak bo‘lgan qarindoshlar ro‘yxati. Morris izohni o‘qiganida Beylni oxirgi marta ko‘rganiga yigirma
        uch yil bo‘lgan edi. Beyl va sheriklari halok bo‘lgan deb hisoblagan Morris xazinani topib, qarindoshlarga
        bo‘lib berishni o‘z burchi deb bildi. Lekin va’da qilingan kalitsiz shifrni noldan ochishga majbur edi. Bu vazifa
        uni keyingi yigirma yil davomida qiynadi va muvaffaqiyatsizlik bilan tugadi.
      </p>
      <p>
        1862-yilda, saksonga to‘rt yoshida, Morris umrining oxiri yaqinlashganini sezib, sirni bir do‘stiga aytdi. Bu
        odamning kimligi hamon noma’lum. Bilganimiz shuki, 1885-yilda risolani aynan u yozgan. Muallif ismini yashirish
        sababini o‘zi tushuntirgan: aks holda uni butun mamlakatdan savollar bilan xat yog‘dirib, vaqtini butunlay
        olishlaridan qo‘rqqan. Shu sababli u risolani hurmatli mahalliy odam, okrug yo‘l nazoratchisi Jeyms B. Uord orqali
        nashr ettirgan.
      </p>
    </Section>
  );
}

export function BookCipherSection() {
  return (
    <Section id="kitob-shifri" number="XIII" title="Kitob shifri" lead="Kalit — butun bir kitob. Har bir son — so‘zning tartib raqami.">
      <p>
        Risola muallifi faqat voqeani yetkazib qolmay, ikkinchi Beyl shifrini ochishga ham erishgan. Uchala varaq ham sonlardan
        iborat edi va muallif har bir son bitta harfni bildiradi, deb faraz qildi. Lekin sonlar alifbodagi harflar sonidan
        ancha katta edi. Demak, bitta harfni bir nechta son ifodalaydi. Bunday shifrlardan biri{" "}
        <Term def="Kalit sifatida kitob yoki istalgan matn olinadigan shifr. Har bir so‘z tartib raqami bilan belgilanadi, son esa o‘sha so‘zning bosh harfini bildiradi.">
          kitob shifri
        </Term>
        : unda kalit — kitob yoki istalgan boshqa matn.
      </p>
      <p>
        Avval kalit matndagi har bir so‘z tartib bilan raqamlanadi. So‘ng har bir son o‘sha so‘zning bosh harfi o‘rniga
        ishlatiladi. Ko‘p uchraydigan harflar bilan boshlanadigan so‘zlar ko‘p bo‘lgani uchun, ular ko‘p «niqob»ga ega
        bo‘ladi. Kalit matni bo‘lgan qabul qiluvchi uchun xabarni ochish juda oson. Faqat shifrmatnni ushlab olgan uchinchi
        shaxs esa avval kalit matnni topishi shart.
      </p>

      <Lab
        title="Kitob shifri"
        hint="Kalit matn — bizon ovi haqidagi qisqa insho (o‘zimiz yozdik). Xabar yozing: har bir harf uchun shu harf bilan boshlanadigan so‘zlardan birining raqami olinadi. Songa sichqonchani olib borsangiz, so‘z matnda yonadi. «Ochish» rejimida teskari jarayonni sinang."
      >
        <BookCipher />
      </Lab>

      <p>
        Muallif qo‘liga tushgan har bir kitobni raqamlab, sonlarni qo‘lyozma bilan solishtirib chiqdi. Uzoq vaqt hech narsa
        chiqmadi, nihoyat <strong>AQSh Mustaqillik deklaratsiyasi</strong> varaqlardan birining kaliti bo‘lib chiqdi.
        Ikkinchi varaqning birinchi soni — 115. Deklaratsiyaning 115-so‘zi esa «instituted», demak birinchi harf — «i».
        Ikkinchi son 73, 73-so‘z «hold», demak — «h». Va hokazo.
      </p>

      <Lab
        title="2-Beyl shifrini ochamiz"
        hint="Quyida deklaratsiyaning dastlabki uch xatboshisi, har o‘ninchi so‘z raqamlangan. Varaqning birinchi 21 ta sonini birma-bir ochamiz."
      >
        <DeclarationDecoder />
      </Lab>

      <p>
        Ochilgan matnda Beyl yozadi: Bedford okrugida, Byuforddan taxminan to‘rt mil narida, yer ostidan olti fut
        chuqurlikdagi xandaq yoki yerto‘laga 3-varaqda nomlari keltirilgan sheriklarning umumiy mulkini yashirdim. Birinchi
        ko‘mma 1819-yil noyabrida qo‘yilgan: 1014 funt oltin va 3812 funt kumush. Ikkinchisi 1821-yil dekabrida: 1907 funt oltin,
        1288 funt kumush, shuningdek tashishni osonlashtirish uchun Sent-Luisda kumushga almashtirilgan, 13 ming dollarlik
        qimmatbaho toshlar. Hammasi temir qopqoqli temir qozonlarga joylangan, yerto‘la tosh bilan qoplangan. Aniq joy
        1-varaqda ko‘rsatilgan.
      </p>

      <Lab title="Xazina qanchalik katta?" hint="Funtlarni kilogrammga aylantirib, quymalar bilan tasavvur qilamiz.">
        <BealeTreasure />
      </Lab>

      <Callout kind="fact" title="bitta harfdagi xato">
        Shifrmatnda ba’zi xatolar ham bor. Masalan, «four miles» (to‘rt mil) so‘zlaridagi «u» harfi uchun 95-so‘z
        ishlatilgan. Lekin deklaratsiyaning 95-so‘zi «inalienable», ya’ni «i» bilan boshlanadi. Bu Beylning
        e’tiborsizligi bo‘lishi mumkin. Yoki uning qo‘lidagi nusxada bu so‘z «unalienable» deb yozilgan bo‘lishi mumkin:
        XIX asr boshidagi ba’zi nusxalarda shunday uchraydi.
      </Callout>

      <Callout kind="life" title="bir xil nashr shart">
        Ikki do‘st kitob shifri bilan yozishmoqchi bo‘lsa, ularda kitobning <b>aynan bir xil nashri</b> bo‘lishi kerak.
        Boshqa nashrda bitta so‘z qo‘shilsa yoki tushib qolsa, undan keyingi barcha raqamlar siljiydi va xabar ma’nosiz
        harflarga aylanadi. «Unalienable» va «inalienable» farqi aynan shuni ko‘rsatadi.
      </Callout>
    </Section>
  );
}

export function Mystery() {
  return (
    <Section id="sir" number="XIV" title="Hamon yechilmagan sir" lead="Ikki varaq, yuz yildan ortiq urinish va hanuz birorta ham ishonchli yechim yo‘q.">
      <p>
        Xazina qanchalik qimmat ekanini bilgach, muallif qolgan ikki varaqqa, ayniqsa xazina joyini ko‘rsatadigan birinchi
        varaqqa tobora ko‘p vaqt sarfladi. Lekin barcha urinishlari behuda ketdi va shifrlar unga faqat g‘am keltirdi.
        Risolada u bu mashg‘ulot tufayli to‘kin hayotdan qashshoqlikka tushganini, himoya qilishi kerak bo‘lgan oilasini
        qiynaganini tan oladi. Vasvasadan qutulishning eng yaxshi yo‘li — hammasini oshkor qilish, deb qaror qiladi.
      </p>
      <p>
        Shunday qilib, shifrlar 1885-yilda e’lon qilindi. Ombordagi yong‘in risolalarning ko‘pini kuydirib yubordi. Saqlanib
        qolganlari esa Linchbergda katta shov-shuvga sabab bo‘ldi. Eng ashaddiy xazina izlovchilar orasida aka-uka Jorj va
        Kleyton Hartlar bor edi. Ular yillar davomida qolgan ikki shifr ustida bosh qotirib, ba’zan yechimni topdik deb
        o‘zlarini aldashdi.
      </p>

      <Callout kind="term" title="«umid tuzog‘i»">
        Noto‘g‘ri usul ba’zan ma’nosiz harflar dengizida bir-ikkita jozibali so‘z hosil qiladi. Shunda kriptoanalitik qolgan
        ma’nosiz qismni oqlash uchun turli bahonalar to‘qiy boshlaydi. Chetdan qaragan odam uchun bu shunchaki orzu. Xazina
        dardiga mubtalo odam uchun esa hammasi mantiqiy ko‘rinadi. Hartlar shunday «yechim»lardan biriga ishonib, bir
        joyni dinamit bilan portlatishgan, ammo hosil bo‘lgan chuqurdan oltin chiqmagan. Kleyton 1912-yilda taslim bo‘lgan,
        Jorj esa 1952-yilgacha izlanishda davom etgan.
      </Callout>

      <p>
        Professional kriptoanalitiklar ham bu yo‘lga kirgan. Birinchi jahon urushi oxirida AQSh shifr byurosini (Amerika
        «Qora xonasi»ni) asos solgan <strong>Gerbert Yardli</strong> Beyl shifrlariga qiziqqan. XX asrning birinchi yarmida
        Amerika kriptoanalizining yetakchisi <strong>Uilyam Fridman</strong> ham ular bilan shug‘ullangan va shifrlarni
        o‘quv dasturiga kiritgan. Rafiqasining aytishicha, Fridman ularni beparvo o‘quvchini tuzoqqa ilintirish uchun
        ataylab o‘ylab topilgan iblisona hiyla deb hisoblagan. Kompyuter kriptoanalizining kashshoflaridan biri{" "}
        <strong>Karl Xammer</strong>ning fikricha, Beyl shifrlari mamlakatdagi eng kuchli kriptoanalitik aqllarning kamida
        o‘n foizini band qilgan. Biroq bu mehnat behuda emas: hatto boshi berk ko‘chaga olib kirgan yo‘llar ham kompyuter
        tadqiqotlarini rivojlantirib, o‘z xarajatini oqlagan.
      </p>
      <p>
        Hayron qolarli: Bebbij va Kasiski Vijener shifrini buzgan, ya’ni shifr buzuvchilar ustun bo‘lgan bir paytda, Beyl
        qanday qilib bunchalik mustahkam shifr yarata oldi? Javob shuki, Beyl shifrlari kriptografga katta ustunlik
        beradigan sharoitda yaratilgan. Xabarlar bir martalik edi va boshqa xatlar bilan aloqasi yo‘q edi. Bunday qimmatli
        xazina uchun Beyl birinchi va uchinchi varaq kaliti sifatida <strong>maxsus matn</strong> yozishi mumkin edi. Bu
        matn, aytaylik, bizon ovi haqidagi yagona nusxadagi ikki ming so‘zlik shaxsiy insho bo‘lishi mumkin. Shunda
        chop etilgan biror kitobda uni topib bo‘lmaydi. Kalit Sent-Luisdagi do‘stda qolgan. Agar o‘sha do‘st uni yo‘qotgan yoki
        yo‘q qilgan bo‘lsa, shifrlar hech qachon ochilmasligi mumkin.
      </p>
      <p>
        Bitta xabar uchun maxsus kalit matn yaratish chop etilgan kitobdan ancha xavfsiz. Lekin buning uchun vaqt kerak va
        kalitni qabul qiluvchiga yetkazish lozim. Kundalik aloqada bu amalga oshmaydi. Beylning esa vaqti bor edi: kalitni
        shoshilmay yozib, Sent-Luisdan o‘tayotganda do‘stiga topshirib, uni kelajakda kerak paytda jo‘natish mumkin edi.
      </p>

      <Lab title="Sirning to‘rt talqini" hint="Har bir kartochkani bosib, uning ortidagi dalillarni o‘qing.">
        <TheoryCards />
      </Lab>

      <p>
        Uydirma nazariyasining eng jiddiy tarafdori — kriptograf <strong>Lui Krux</strong>. U risola muallifiga tegishli
        so‘zlarni va Beylga tegishli maktublarni matn tahlilidan o‘tkazdi. «The», «of» va «and» bilan boshlanadigan gaplar
        ulushini, har bir gapdagi vergul va nuqtali vergullarning o‘rtacha sonini, inkor shakllar, ergash gaplar kabi uslub
        belgilarini solishtirdi. Taqqoslash uchun yana uchta XIX asr virginiyalik muallifning matnlari olindi. Beylniki va
        muallifniki bir-biriga eng o‘xshash chiqdi. Demak, ikkalasini bir odam yozgan va muallif butun voqeani o‘ylab topgan
        bo‘lishi mumkin.
      </p>

      <Lab
        title="Uslub tahlili"
        hint="Kruxning usulini soddalashtirib ko‘ramiz: uchta matnni gap uzunligi, vergullar, bog‘lovchi bilan boshlanuvchi gaplar va so‘z uzunligi bo‘yicha solishtiramiz. Matnlar namuna uchun o‘zimiz yozdik."
      >
        <Stylometry />
      </Lab>

      <Callout kind="life" title="o‘qituvchining ko‘zi">
        Tajribali o‘qituvchi insho ostidagi ismga qaramay ham uni kim yozganini taxmin qila oladi: kimdir uzun-uzun gaplar
        tuzadi, kimdir har jumlani «va» bilan boshlaydi, kimdir vergulni ayamaydi. Bugun plagiat tekshiruvchi dasturlar va
        sud ekspertlari ham shu g‘oyadan foydalanadi. Bu fan <b>stilometriya</b> deb ataladi.
      </Callout>

      <p>
        Boshqa tomondan, Tomas Beyl haqiqatan yashaganini tasdiqlovchi tarixiy izlanishlar ham bor. Mahalliy tarixchi Piter
        Vimeyster to‘plagan dalillar shunga ishora qiladi. Shuning uchun Beyl shifrlari hamon kriptoanalitiklar va xazina
        izlovchilarni o‘ziga tortib keladi.
      </p>

      <Reveal>
        <blockquote className="quote my-10 text-lg">
          Risola muallifining achchiq tajribadan tug‘ilgan maslahati: bu jumboqqa faqat asosiy ishingizdan ortgan vaqtni
          bering. Oila manfaatini sarobga qurbon qilmang. Lekin kun ishi tugab, issiq o‘choq yonida o‘tirganingizda unga bir
          oz vaqt ajratish hech kimga zarar qilmaydi, balki mukofot ham keltirar.
        </blockquote>
      </Reveal>
    </Section>
  );
}
