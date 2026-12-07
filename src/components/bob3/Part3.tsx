import Link from "next/link";
import { BombeSearch } from "@/components/interactive/BombeSearch";
import { FiveRotors } from "@/components/interactive/FiveRotors";
import { MessageKeyFlow } from "@/components/interactive/MessageKeyFlow";
import { RejewskiChains } from "@/components/interactive/RejewskiChains";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function SchmidtSection() {
  return (
    <Section id="shmidt" number="VIII" title="Xoin: Hans-Tilo Shmidt" lead="Enigmaga qarshi birinchi qadamni matematik emas, xafa bo‘lgan bir nemis tashladi.">
      <p>
        Birinchi jahon urushidan keyin ham 40-xonadagi ingliz kriptoanalitiklari nemis aloqasini kuzatishda davom etdi. 1926-yilda ular mutlaqo tushunib
        bo‘lmaydigan xabarlarni ushlay boshladi. Enigma ishga tushgan edi. Mashinalar ko‘paygan sari 40-xonaning ma’lumot to‘plash imkoniyati keskin
        kamaydi. Amerikaliklar va fransuzlar ham Enigma bilan kurashib ko‘rdi, lekin ular ham muvaffaqiyatsizlikka uchrab, tez orada umidini uzdi. Endi
        dunyodagi eng xavfsiz aloqa Germaniyada edi.
      </p>
      <p>
        Ittifoqchi kriptoanalitiklarning bunchalik tez taslim bo‘lishi o‘n yil oldingi qat’iyatiga mutlaqo zid edi. Urush paytida mag‘lubiyat xavfi ostida
        ular kechayu kunduz ishlagan. Ko‘rinishidan, asosiy harakatlantiruvchi kuch qo‘rquv edi. Urushdan keyin esa ittifoqchilar hech kimdan qo‘rqmasdi:
        Germaniya mag‘lub va zaif, ular esa hukmron edi. Shu bois shifr buzishga ishtiyoq ham so‘ndi.
      </p>
      <p>
        Ammo bitta davlat bunday xotirjamlikka yo‘l qo‘ya olmasdi. Birinchi jahon urushidan keyin <strong>Polsha</strong> yana mustaqil davlat bo‘ldi,
        lekin yangi qo‘lga kiritilgan suverenitetidan xavotirda edi. Sharqda kommunizmni yoyishga intilgan Rossiya, g‘arbda urushdan keyin Polshaga
        berilgan yerlarni qaytarib olmoqchi bo‘lgan Germaniya turardi. Ikki dushman orasida qolgan polyaklar razvedka ma’lumotiga juda muhtoj edi va yangi
        shifr byurosi — <strong>Biuro Szyfrów</strong>ni tuzdi. Ehtiyoj ixtironing onasi bo‘lsa, xavf-xatar kriptoanalizning onasi bo‘lsa kerak.
      </p>
      <p>
        Nemis xabarlarini ochish kapitan <strong>Maksimilian Chenjki</strong>ga topshirildi. Uning qo‘lida harbiy Enigma yo‘q edi va mashina ichidagi
        simlarni bilmay turib, nemis armiyasi xabarlarini ochishga hech qanday imkoni yo‘q edi. U shunchalik tushkunlikka tushdiki, bir safar hatto
        folbin yollab, shifrmatndan ma’no topishga urindi. Tabiiyki, folbin hech narsa topa olmadi. Enigmani buzish yo‘lidagi birinchi qadamni esa
        boshqa bir odam — o‘z yurtidan ranjigan nemis <strong>Hans-Tilo Shmidt</strong> tashladi.
      </p>
      <p>
        Shmidt 1888-yilda Berlinda taniqli professor va aristokrat ayol oilasida ikkinchi o‘g‘il bo‘lib tug‘ilgan. U harbiy yo‘lni tanlab, Birinchi jahon
        urushida qatnashdi, lekin Versal shartnomasi bo‘yicha armiya qisqartirilganda xizmatda qoldirilmadi. Keyin tadbirkorlikda omadini sinab ko‘rdi,
        ammo urushdan keyingi inqiroz va giperinflyatsiya tufayli sovun fabrikasi yopilib, oilasi qashshoqlikka tushdi.
      </p>
      <p>
        Muvaffaqiyatsizlik alamini akasi <strong>Rudolf</strong>ning muvaffaqiyati yana ham kuchaytirdi. Rudolf urushdan keyin armiyada qoldi, martaba
        pog‘onalaridan ko‘tarilib, aloqa qo‘shinlari shtab boshlig‘i bo‘ldi. Aynan u armiyada Enigmadan foydalanishga rasmiy ruxsat bergan edi. Biznesi
        qulagach, Hans-Tilo akasidan yordam so‘rashga majbur bo‘ldi va Rudolf uni Berlindagi <strong>Chiffrierstelle</strong>ga — Germaniyaning shifrlangan
        aloqasini boshqaradigan idoraga ishga joylashtirdi. Bu o‘ta maxfiy muassasa Enigmaning qo‘mondonlik markazi edi.
      </p>
      <p>
        Hans-Tilo oilasini hayot arzonroq bo‘lgan Bavariyada qoldirib, qimmat Berlinda yolg‘iz yashardi: kambag‘al, yolg‘iz, «mukammal» akasiga hasad
        qilib, uni rad etgan davlatdan ranjib. Natija muqarrar edi. Enigma sirlarini chet davlatlarga sotib, u ham pul topishi, ham qasos olishi mumkin edi.
      </p>
      <p>
        1931-yil 8-noyabrda Shmidt Belgiyaning Verve shahridagi «Grand Hotel»da <strong>«Reks»</strong> taxallusli fransuz maxfiy agenti bilan
        uchrashdi. 10 000 marka evaziga (bugungi pulda o‘n minglab dollar) u Reksga ikkita hujjatni suratga olishga ruxsat berdi. Bular Enigmadan
        foydalanish va uni kalitlar bilan sozlash bo‘yicha yo‘riqnomalar edi. Ularda rotorlar ichidagi simlar to‘g‘ridan-to‘g‘ri yozilmagan, lekin ularni
        aniqlash uchun kerakli ma’lumot bor edi.
      </p>
      <p>
        Shmidtning xiyonati tufayli ittifoqchilar nemis harbiy Enigmasining aniq nusxasini yasashi mumkin bo‘ldi. Ammo bu xabarlarni ochish uchun yetarli
        emas edi. Shifrning kuchi mashinani emas, uning <strong>boshlang‘ich sozlamasini — kalitni</strong> sir saqlashga tayanadi. Nemislarning ichki
        yo‘riqnomasida ham shunday deyilgan edi: tizim xavfsizligini baholashda dushman mashinaga ega deb hisoblanadi.
      </p>

      <Callout kind="term" title="Kerkxofs tamoyili yana">
        1-bobda tanishgan qoida: tizimning xavfsizligi algoritmning emas, <em>kalitning</em> sirligiga tayanishi kerak. Nemislar buni yaxshi bilardi:
        Enigmaning tuzilishi fosh bo‘lsa ham, 10 kvadrillion kalit uni himoya qiladi, deb hisoblashardi. Bugungi bank kartangiz ham shunday: karta va
        bankomat qanday ishlashi sir emas, sir — faqat sizning PIN-kodingiz.
      </Callout>

      <Reveal>
        <Link href="/bob/1#kalit" className="my-8 flex items-center justify-between gap-4 rounded-xl border border-gold/40 bg-amber-50/60 px-5 py-4 font-sans transition hover:border-crimson/40 hover:shadow-md">
          <span>
            <span className="block text-xs font-semibold tracking-wider text-ink-soft uppercase">1-bobga qaytish</span>
            <span className="mt-0.5 block text-ink">Algoritm va kalit farqi — 1-bobdagi tajribada</span>
          </span>
          <span className="text-2xl text-crimson">→</span>
        </Link>
      </Reveal>

      <p>
        Fransuz maxfiy xizmati o‘z vazifasini a’lo darajada bajardi: Shmidtdek josus topdi va simlarni aniqlash mumkin bo‘lgan hujjatlarni qo‘lga kiritdi.
        Fransuz kriptoanalitiklari esa bu ma’lumotdan foydalanishni istamadi ham, uddalay olmadi ham. Ularning <em>Bureau du Chiffre</em>si harbiy
        Enigmaning nusxasini yasashga ham urinmadi, chunki keyingi bosqich — aniq xabarning kalitini topish — imkonsiz deb hisoblardi.
      </p>
      <p>
        O‘n yil oldin Fransiya Polsha bilan harbiy hamkorlik shartnomasi imzolagan edi. Polyaklar Enigmaga oid har qanday ma’lumotga qiziqishini aytgan
        edi. Shartnomaga ko‘ra fransuzlar Shmidt hujjatlarining suratlarini ittifoqchilariga shunchaki topshirib, «umidsiz» vazifani Biuro Szyfrówga
        qoldirishdi. Byuro hujjatlar faqat boshlang‘ich nuqta ekanini tushunardi, lekin fransuzlardan farqli o‘laroq, ularni bosqin qo‘rquvi oldinga
        undardi. Polyaklar Enigma kalitini topishning qisqa yo‘li albatta bor, yetarlicha mehnat, zukkolik va aql sarflansa, uni topish mumkin, deb
        o‘zlarini ishontirishdi.
      </p>
    </Section>
  );
}

export function DayKeySection() {
  return (
    <Section id="kun-kaliti" number="IX" title="Kun kaliti va xabar kaliti" lead="Nemislarning aqlli ehtiyot chorasi — va undagi kichik darz.">
      <p>
        Shmidtning hujjatlari rotorlar simlaridan tashqari, nemis kod kitoblarining tuzilishini ham batafsil tushuntirardi. Har oy Enigma operatorlari
        yangi kod kitobi olardi. Unda har bir kun uchun qaysi kalit ishlatilishi ko‘rsatilgan edi. Masalan, oyning birinchi kuni uchun{" "}
        <Term def="Kod kitobida bir kun uchun belgilangan sozlama: plata ulanishlari, rotorlar tartibi va rotorlar holati.">kun kaliti</Term> shunday bo‘lishi mumkin:
      </p>
      <div className="my-6 rounded-xl border border-ink/15 bg-paper-2/60 p-5 font-mono text-sm text-ink">
        <p>1. Plata: A/L – P/R – T/D – B/W – K/F – O/Y</p>
        <p>2. Rotorlar tartibi: 2 – 3 – 1</p>
        <p>3. Rotorlar holati: Q – C – W</p>
      </div>
      <p>
        Operator A va L ni kabel bilan ulaydi, xuddi shunday P va R, T va D, B va W, K va F, O va Y ni. Keyin birinchi uyachaga 2-rotorni, ikkinchisiga
        3-rotorni, uchinchisiga 1-rotorni qo‘yadi. Har bir rotorning chetida alifbo o‘yilgan: operator ularni yuqoriga Q, C va W harflari qaraydigan
        qilib buradi.
      </p>
      <p>
        Kun bo‘yi barcha xabarlarni shu kun kaliti bilan shifrlash mumkin edi. Bu ancha xavfsiz, lekin bitta kalit bilan yuzlab xabar shifrlansa, dushman
        qo‘lida tahlil uchun ko‘p material to‘planadi. Oddiy shifrlarda ham shunday: bir necha sahifa shifrmatnni chastotalar tahlili bilan ochish ikki
        gapni ochishdan ancha oson.
      </p>
      <p>
        Shuning uchun nemislar aqlli qadam tashladi: kun kaliti faqat har bir xabar uchun yangi{" "}
        <Term def="Har bir xabar uchun operator tasodifan tanlaydigan uch harfli rotorlar holati. U kun kaliti bilan shifrlanib, xabar boshida yuboriladi.">xabar kaliti</Term>ni
        yuborish uchun ishlatildi. Xabar kalitida plata va rotorlar tartibi kun kalitidagidek, faqat rotorlar holati boshqacha. Operator avval mashinani
        kun kaliti bo‘yicha (masalan, QCW) sozlaydi, keyin o‘zi yangi holat tanlaydi, masalan PGH. Uni kun kaliti bilan shifrlaydi — ishonch uchun{" "}
        <strong>ikki marta</strong>: PGHPGH. Rotorlar har harfdan keyin aylangani uchun ikki PGH har xil shifrlanadi. So‘ng operator rotorlarni PGH holatiga
        burib, asosiy xabarni shifrlaydi.
      </p>

      <Lab title="Kun kaliti → xabar kaliti → xabar" hint="Qadamma-qadam o‘ting. Xabar kalitini o‘zgartiring yoki tasodifiy tanlang — barcha shifrlar haqiqiy Enigma modeli bilan hisoblanadi.">
        <MessageKeyFlow />
      </Lab>

      <p>
        Agar xabar kalitlari bo‘lmaganida, kun bo‘yi minglab xabarlar, millionlab harflar bitta kalit bilan shifrlangan bo‘lardi. Endi esa kun kaliti
        faqat xabar kalitlarini shifrlaydi: kuniga ming xabar yuborilsa ham, bu atigi olti ming harf. Har bir xabar kaliti tasodifiy tanlanadi va faqat
        bitta xabar — bir necha yuz harf uchun ishlatiladi.
      </p>

      <Callout kind="life" title="internet-bank va «sessiya kaliti»">
        Siz bankning saytiga kirganingizda brauzeringiz ham xuddi shunday ishlaydi. Avval ikki tomon doimiy, ishonchli usul bilan har bir tashrif uchun
        yangi tasodifiy <em>sessiya kaliti</em>ni kelishib oladi. Keyin barcha ma’lumot shu bir martalik kalit bilan shifrlanadi. Enigma operatorlarining
        «kun kaliti → xabar kaliti» tartibi bugungi internet xavfsizligining bobosi.
      </Callout>
    </Section>
  );
}

export function RejewskiSection() {
  return (
    <Section id="reyevski" number="X" title="Reyevski zanjirlari" lead="Takror — xavfsizlikning dushmani. Andoza esa kriptoanalitikning do‘sti.">
      <p>
        Birinchi qarashda tizim yengilmasdek edi, lekin polyak kriptoanalitiklari cho‘chimadi. Byuro kriptografiya kursi tashkil qilib, yigirma nafar
        matematikni taklif qildi va ularning har biridan sir saqlash qasamyodi olindi. Hammasi <strong>Poznan</strong> universitetidan edi. Bu universitet
        Polshadagi eng nufuzli oliygoh emas edi, lekin uning bir afzalligi bor edi: u 1918-yilgacha Germaniya tarkibida bo‘lgan g‘arbiy hududda joylashgan,
        shuning uchun bu matematiklar nemis tilini yaxshi bilardi.
      </p>
      <p>
        Yigirma kishidan uchtasi shifr ochishda qobiliyat ko‘rsatib, byuroga ishga olindi. Ularning eng iste’dodlisi{" "}
        <strong>Marian Reyevski</strong> edi: yigirma uch yoshli, kamtar yigit, ilgari sug‘urta sohasida ishlash uchun statistika o‘qigan.
      </p>
      <p>
        Reyevskining strategiyasi oddiy haqiqatga tayanardi: <strong>takror — xavfsizlikning dushmani</strong>. Takror andozalarni keltirib chiqaradi,
        kriptoanalitiklar esa andozalar bilan oziqlanadi. Enigmadagi eng ko‘zga tashlanadigan takror — har bir xabar boshida ikki marta shifrlangan xabar
        kaliti. Nemislar buni radio shovqini yoki operator xatosidan saqlanish uchun talab qilgan edi. Ular bu talab mashina xavfsizligini xavf ostiga
        qo‘yishini oldindan ko‘rmagan.
      </p>
      <p>
        Har kuni Reyevski yangi ushlangan xabarlar to‘plamini olardi. Ularning barchasi bitta kun kaliti bilan shifrlangan olti harf — takrorlangan xabar
        kaliti bilan boshlanardi. Har bir xabarda <strong>1- va 4-harf</strong> bir xil harfning (xabar kalitining birinchi harfining) shifri, 2- va 5-harf
        ikkinchi harfning, 3- va 6-harf uchinchi harfning shifri. Ular har xil chiqadi, chunki orada rotor uch qadam aylangan.
      </p>
      <p>
        Masalan, xabar <span className="font-mono">LOKRGM</span> bilan boshlansa, L va R bog‘liq: noma’lum boshlang‘ich holat noma’lum harfni L ga
        aylantirgan, uch qadam keyingi holat esa o‘sha harfni R ga. Bu cheklov noma’lumlarga to‘la va juda noaniqdek ko‘rinadi, lekin L va R kun kaliti
        orqali chambarchas bog‘langanini ko‘rsatadi. Har bir yangi xabar yangi bog‘lanish beradi. Reyevski ularni jadvalga yozib bordi. Kun davomida
        xabarlar yetarli bo‘lsa, jadval alifboning barcha 26 harfi uchun to‘ladi.
      </p>
      <p>
        Reyevski kun kalitini ham, xabar kalitlarini ham bilmasdi, lekin ular aynan shu jadvalni hosil qilganini bilardi. Kun kaliti boshqacha bo‘lganida,
        jadval ham butunlay boshqacha bo‘lardi. U jadvaldan andoza qidira boshladi va oxiri harflar <strong>zanjirlari</strong>ga e’tibor qaratdi: yuqori
        qatordagi A pastda qaysi harfga bog‘langan — masalan, D ga; endi yuqoridan D ni topamiz, u H ga bog‘langan; H esa W ga… va hokazo, toki A ga
        qaytguncha. Zanjir yopildi. Qolgan harflardan yangi zanjirlar tuziladi va har birining{" "}
        <Term def="Zanjirdagi harflar soni (siklning uzunligi). Reyevski aynan shu sonlar plata sozlamasiga bog‘liq emasligini payqadi.">bo‘g‘inlari soni</Term>{" "}
        yoziladi.
      </p>

      <Lab
        title="Reyevskining jadvali"
        hint="Bu xabar boshlari kitobdagi kun kaliti va tasodifiy xabar kalitlari bilan haqiqiy Enigma modelida hisoblangan. Xabarlar qo‘shib, jadvalni to‘ldiring, zanjirlarni toping. Keyin platani o‘zgartirib ko‘ring."
      >
        <RejewskiChains />
      </Lab>

      <Callout kind="life" title="«Yashirin Qorbobo» o‘yini">
        Yangi yil oldidan sinfda hamma qog‘ozdan bitta ism tortadi va o‘sha odamga sovg‘a tayyorlaydi. Kim kimga sovg‘a berishini ketma-ket kuzatsangiz —
        Ali → Laylo → Sardor → Ali — yopiq doiralar hosil bo‘ladi. Endi hamma qatnashchilarga taxalluslar bersangiz ham (bu plata!), doiralarning ichidagi
        ismlar o‘zgaradi, lekin nechta doira borligi va har birida necha kishi borligi o‘zgarmaydi. Reyevskining kashfiyoti aynan shu edi.
      </Callout>
    </Section>
  );
}

export function CatalogSection() {
  return (
    <Section id="katalog" number="XI" title="Barmoq izlari katalogi" lead="Masalani yuz milliard marta osonlashtirgan bitta g‘oya.">
      <p>
        Reyevski zanjirlar har kuni o‘zgarishini payqadi: ba’zan qisqa zanjirlar ko‘p, ba’zan uzunlari oz. Zanjirlar kun kalitining — plata, rotorlar tartibi
        va holatining murakkab natijasi edi. Ammo 10 kvadrillion kun kalitidan qaysi biri aynan shu zanjirlarni beradi? Variantlar haddan tashqari ko‘p edi.
      </p>
      <p>
        Shu yerda Reyevskining xayoliga chuqur fikr keldi. Plata ham, rotorlar ham zanjirlarga ta’sir qiladi, lekin ularning hissasini ma’lum darajada
        ajratish mumkin. Zanjirlarning bitta xususiyati butunlay rotorlarga bog‘liq va platadan mutlaqo mustaqil:{" "}
        <strong>zanjirlardagi bo‘g‘inlar soni</strong>. Platadagi bir kabelni boshqa juftga ko‘chirsangiz, zanjirlardagi ayrim harflar almashadi, lekin har bir
        zanjirning uzunligi o‘zgarmaydi. Yuqoridagi laboratoriyada buni o‘zingiz ko‘rdingiz.
      </p>
      <p>
        Rotorlar sozlamalari soni — 6 ta tartib × 17 576 ta holat = <strong>105 456</strong>. Demak, Reyevski 10 kvadrillion kun kaliti o‘rniga ancha
        oddiyroq savol bilan shug‘ullansa bo‘ladi: 105 456 ta rotor sozlamasidan qaysi biri shu zanjir uzunliklarini beradi? Bu son hali ham katta, lekin
        kun kalitlari sonidan taxminan yuz milliard marta kichik. Vazifa yuz milliard marta osonlashdi va inson kuchi yetadigan darajaga tushdi.
      </p>
      <p>
        Shmidtning josusligi tufayli Reyevskida Enigma nusxalari bor edi. Uning jamoasi 105 456 ta sozlamaning har birini tekshirib, har biri beradigan
        zanjir uzunliklarini katalogga yozib chiqdi. Bu zerikarli ish butun bir yil davom etdi. Katalog tayyor bo‘lgach, Reyevski Enigmani ocha boshladi.
      </p>
      <p>
        Endi har kuni u xabar boshlaridagi olti harfdan jadval tuzib, zanjirlarni va ularning uzunliklarini topardi. Masalan: 1–4 harflardan oltita
        zanjir (11, 11, 1, 1, 1, 1 bo‘g‘inli), 2–5 dan sakkizta, 3–6 dan to‘rtta. Keyin katalogdan aynan shunday zanjirlar beradigan yozuvni topardi va rotorlar sozlamasini darhol bilib
        olardi. Zanjirlar aslida <Term def="Zanjir uzunliklari to‘plami. U faqat rotorlar sozlamasiga bog‘liq, shuning uchun katalogdan sozlamani topish mumkin.">barmoq izlari</Term> edi:
        Reyevski jinoyat joyida barmoq izini topib, uni ma’lumotlar bazasi orqali gumondor bilan solishtiradigan detektivdek ishladi.
      </p>
      <p>
        Plata sozlamasi hali noma’lum edi, lekin uni topish nisbatan oson bo‘ldi. Reyevski nusxa mashinadagi rotorlarni topilgan holatga qo‘yib, platadagi
        barcha kabellarni olib tashlardi va shifrmatnni yozardi. Asosan ma’nosiz harflar chiqardi, lekin ba’zan tanish so‘zlarga o‘xshash parchalar paydo
        bo‘lardi. Masalan, «ANKUNFT» (yetib kelish) o‘rniga «AMKUNFT» chiqsa, demak, M va N kabel bilan ulangan. Shunday parchalarni tahlil qilib, qolgan
        juftlar ham topilardi. Plata va rotorlar sozlamasi aniqlangach, Reyevskida to‘liq kun kaliti bo‘lardi va u o‘sha kuni yuborilgan istalgan xabarni
        ochishi mumkin edi.
      </p>

      <Callout kind="fact" title="uch omil">
        Polyaklarning muvaffaqiyatini uchta omil bilan izohlash mumkin: <b>qo‘rquv, matematika va josuslik</b>. Bosqin qo‘rquvi bo‘lmaganida, Enigmaning
        yengilmasligi ularni ruhan sindirgan bo‘lardi. Matematika bo‘lmaganida, zanjirlarni tahlil qilib bo‘lmasdi. «Ashe» laqabli Shmidt va uning
        hujjatlari bo‘lmaganida, rotorlar simlari noma’lum qolar va tahlilni boshlashning iloji bo‘lmasdi. Reyevskining o‘zi Ashe hujjatlarini osmondan
        tushgan mannaga qiyoslagan.
      </Callout>

      <p>
        Reyevskining kashfiyotidan keyin nemis aloqasi shaffof bo‘ldi. Polsha Germaniya bilan urushmayotgan edi, lekin bosqin xavfi bor edi, shuning uchun
        Enigmani yengish katta yengillik keltirdi. 1934-yilda <strong>German Gyoring</strong> Varshavaga tashrif buyurdi. U va boshqa nemis mulozimlari
        Biuro Szyfrów idorasi yonidagi Noma’lum askar qabriga gulchambar qo‘yayotganda, Reyevski derazadan ularga qarab turardi: ularning eng maxfiy
        yozishmalarini o‘qiy olishini bilib.
      </p>
    </Section>
  );
}

export function BombeSection() {
  return (
    <Section id="bomba" number="XII" title="Bombalar va Langerning siri" lead="Mexanik shifrlashga javob — mexanik shifr buzish.">
      <p>
        Nemislar xabar yuborish tartibiga kichik o‘zgartirish kiritganda ham Reyevski javob topdi. Eski katalog yaroqsiz bo‘lib qoldi. Uni qaytadan yozish
        o‘rniga, Reyevski katalog tuzish jarayonini mexanizatsiyalashtirdi: to‘g‘ri rotor holatini avtomatik qidiradigan mashina yaratdi. Bu Enigmaning
        moslashtirilgan ko‘rinishi bo‘lib, 17 576 ta holatni tez-tez tekshirib, mos kelganida to‘xtardi. Oltita rotor tartibi bo‘lgani uchun oltita shunday
        mashina parallel ishlashi kerak edi. Birgalikda ular bir metrga yaqin balandlikdagi qurilma bo‘lib, kun kalitini taxminan ikki soatda topardi.
      </p>
      <p>
        Bu qurilmalar <Term def="Enigma sozlamalarini avtomatik tekshiradigan elektromexanik mashina. Avval Reyevski, keyin Tyuring o‘z bombalarini yaratgan.">bombalar</Term> deb
        ataldi. Ehtimol, sozlamalarni tekshirayotganda chiqaradigan tiqillashi uchun. Boshqa rivoyatga ko‘ra, Reyevskiga g‘oya kafeda yarim shar shaklidagi
        «bomba» muzqaymog‘ini yeb o‘tirganida kelgan. Bombalar shifr ochishni mexanizatsiyalashtirdi. Bu shifrlashni mexanizatsiyalashtirgan Enigmaga
        tabiiy javob edi.
      </p>

      <Lab title="Bombalarni ishga tushiring" hint="Oltita bomba — har bir rotor tartibi uchun bittadan. Ular 17 576 ta holatning har birida zanjir uzunliklarini hisoblab, bugungi «barmoq izi» bilan solishtiradi. Hisob haqiqatda brauzeringizda bajariladi.">
        <BombeSearch />
      </Lab>

      <p>
        1930-yillarning ko‘p qismida Reyevski va hamkasblari kun kalitlarini topish uchun tinimsiz ishladi: bombalarning mexanik nosozliklarini tuzatish,
        tugamaydigan shifrlangan xabarlar oqimi bilan kurashish. Ammo ular bilmagan narsa bor edi: bu mehnatning katta qismi aslida keraksiz edi. Byuro
        boshlig‘i mayor <strong>Gvido Langer</strong>ning stolida Enigma kun kalitlari allaqachon yotardi.
      </p>
      <p>
        Langer fransuzlar orqali Shmidtdan ma’lumot olishda davom etardi. Nemis josusi 1931-yildagi ikki hujjat bilan to‘xtamadi: yana yetti yil davomida u
        Reks bilan yigirma marta uchrashdi, ko‘pincha xilvat tog‘ kulbalarida. Har safar u bir yoki bir nechta kod kitobini topshirardi — har biri bir oylik
        kun kalitlari. Jami <strong>o‘ttiz sakkiz oylik</strong> kalit. Bu kalitlar Reyevskini ulkan mehnatdan qutqarar, bombalarga hojat qoldirmasdi.
        Ammo zukko Langer Reyevskiga kalitlar haqida aytmaslikka qaror qildi. U urush boshlansa, Shmidt maxfiy uchrashuvlarga kela olmasligini bilardi.
        Shunda Reyevski o‘zi uddalashi kerak bo‘ladi. Shuning uchun tinchlik paytidayoq mustaqil ishlashni mashq qilsin, deb o‘yladi.
      </p>

      <Callout kind="life" title="javoblar kitobini yashirgan ustoz">
        Matematika ustozingiz masalalar to‘plamining oxiridagi javoblar sahifasini yirtib olib qo‘ygan, deylik. Siz uni qattiqqo‘l deb o‘ylaysiz. Lekin
        imtihonda javoblar kitobi bo‘lmaydi — u sizni aynan o‘sha kunga tayyorlayapti. Langer ham Reyevskiga «javoblar»ni bermadi, chunki urush kuni
        ular baribir bo‘lmasligini bilardi.
      </Callout>

      <p>
        Reyevskining imkoniyatlari 1938-yil dekabrida chegaraga yetdi: nemis kriptograflari Enigma xavfsizligini oshirdi. Operatorlarga ikkita yangi rotor
        berildi. Endi rotorlar tartibi beshta rotordan istalgan uchtasidan tuzilishi mumkin edi. Ilgari uchta rotor (1, 2, 3) va ularni joylashtirishning
        oltita usuli bo‘lsa, endi 4 va 5-rotorlar qo‘shilib, tartiblar soni <strong>oltmish</strong>taga yetdi.
      </p>

      <Lab title="Beshtadan uchtasi" hint="Rotorlarni bosib tanlang va ikki davrni solishtiring. Yashil — eski 6 ta tartib, binafsha — yangi 54 tasi.">
        <FiveRotors />
      </Lab>

      <p>
        Reyevskining birinchi vazifasi ikki yangi rotorning ichki simlarini aniqlash edi. Undan ham yomoni, endi o‘n barobar ko‘p bomba kerak edi — har bir
        tartib uchun bittadan. Bunday bombalar batareyasini qurish narxi byuroning butun yillik uskunalar byudjetidan o‘n besh barobar ko‘p edi. Keyingi
        oyda ahvol yanada og‘irlashdi: plata kabellari oltitadan <strong>o‘ntaga</strong> ko‘paydi. Rotorlarga kirishdan oldin 12 emas, 20 ta harf
        almashadigan bo‘ldi. Kalitlar soni taxminan <strong>159 kvintillion</strong>ga (1,59 × 10²⁰) yetdi.
      </p>
      <p>
        1938-yilda polyaklarning ushlash va ochish ishlari cho‘qqida edi, lekin 1939-yil boshiga kelib yangi rotorlar va qo‘shimcha kabellar ma’lumot
        oqimini to‘xtatdi. Reyevski Enigma ochilmas shifr emasligini isbotlagan edi, lekin barcha rotor sozlamalarini tekshirish uchun mablag‘ bo‘lmasa,
        kun kalitini topib bo‘lmasdi. Shunday og‘ir paytda Langer Shmidt kalitlarini berishni o‘ylashi mumkin edi, ammo kalitlar endi kelmayotgan edi:
        yangi rotorlar joriy etilishidan sal oldin Shmidt Reks bilan aloqani uzgan edi. Yetti yil davomida u polyak zukkoligi tufayli keraksiz bo‘lgan
        kalitlarni bergan edi. Endi kalitlar eng kerakli paytda yo‘q edi.
      </p>
    </Section>
  );
}
