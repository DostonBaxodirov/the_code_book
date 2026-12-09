import { DoublePadlock } from "@/components/interactive/DoublePadlock";
import { PublicPadlock } from "@/components/interactive/PublicPadlock";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function DiffieSection() {
  return (
    <Section id="diffi" number="V" title="Uitfild Diffi: birinchi kiberpank" lead="Internet hali tug‘ilmasdan, u internetdagi maxfiylik haqida qayg‘urardi.">
      <p>
        <strong>Uitfild Diffi</strong> o‘z avlodining eng ishtiyoqli kriptograflaridan biri. Uni birinchi marta ko‘rgan odam ziddiyatli manzarani ko‘radi.
        Qimmatbaho kostyum 1990-yillarning ko‘p qismida u Amerikaning yirik kompyuter kompaniyalaridan birida — Sun Microsystems da yuqori lavozimli muhandis
        bo‘lib ishlaganini eslatadi. Ammo yelkasigacha tushgan sochlari va uzun oq soqoli uning qalbi hamon 1960-yillarda qolganini sezdiradi. U ko‘p vaqtini
        kompyuter qarshisida o‘tkazadi, lekin Hindistondagi biror ashramda ham o‘zini xuddi shunday erkin his qiladigandek ko‘rinadi.
      </p>
      <p>
        Diffi 1944-yilda tug‘ilib, bolaligining ko‘p qismini Nyu-Yorkning Kvins tumanida o‘tkazdi. Bolaligidanoq matematikaga mehr qo‘ydi: matematik jadvallar
        kitobidan tortib jiddiy oliy matematika darsliklarigacha o‘qirdi. Keyin Massachusets texnologiya institutida (MIT) matematika bo‘yicha tahsil oldi va 1965-yilda
        bitirdi. So‘ng kompyuter xavfsizligiga oid turli ishlarda ishladi. 1970-yillar boshiga kelib u hukumat yoki yirik korporatsiyalarga qaram bo‘lmagan, kam sonli
        chinakam mustaqil xavfsizlik mutaxassislaridan biriga aylandi. Bugungi nuqtai nazardan qaraganda, u birinchi{" "}
        <Term def="Inglizcha cypherpunk. Kriptografiyani shaxsiy erkinlik va maxfiylikni himoya qilish quroli deb biladigan mustaqil fikrli dasturchi yoki kriptograf.">kiberpank</Term>{" "}
        edi.
      </p>
      <p>
        Diffini ayniqsa kalit taqsimlash muammosi qiziqtirardi. Kim uni hal qilsa, tarixga eng buyuk kriptograflardan biri bo‘lib kirishini u yaxshi tushunardi.
        Uning «Kriptografiyaning ambitsiyali nazariyasi uchun muammolar» deb nomlangan maxsus daftarida bu masala eng muhim o‘rinda turardi.
      </p>
      <p>
        Diffining ishtiyoqi ortida kelajakdagi «simlar bilan bog‘langan dunyo» haqidagi tasavvuri ham bor edi. 1960-yillarda AQSh Mudofaa vazirligi ilg‘or tadqiqotlar
        agentligi — <strong>ARPA</strong>ni moliyalashtira boshladi. Uning eng muhim loyihalaridan biri harbiy kompyuterlarni katta masofalar orqali bir-biriga
        ulash edi. ARPANet asta-sekin kengayib, 1982-yilda <strong>Internet</strong>ni tug‘dirdi. 1980-yillar oxirida unga oddiy foydalanuvchilar ham ulana boshladi
        va shundan keyin foydalanuvchilar soni portlashdek o‘sdi.
      </p>
      <p>
        ARPANet hali go‘dak bo‘lgan paytdayoq Diffi raqamli inqilob kelishini oldindan ko‘ra bildi. Bir kun kelib oddiy odamlarning ham o‘z kompyuteri bo‘ladi va ular
        telefon liniyalari orqali bir-biriga ulanadi. Agar odamlar kompyuter orqali xat almashsa, Diffining fikricha, ular o‘z maxfiyligini kafolatlash uchun xatlarni
        shifrlash huquqiga ega bo‘lishi kerak. Ammo shifrlash uchun kalit almashish zarur. Hukumatlar va yirik korporatsiyalar kalit taqsimlashni zo‘rg‘a
        uddalayotgan bo‘lsa, oddiy odamlar uchun bu umuman imkonsiz bo‘ladi — demak, ular maxfiylik huquqidan amalda mahrum bo‘ladi.
      </p>
      <p>
        Diffi internetda tanishgan ikki notanish odamni tasavvur qildi: ular bir-biriga qanday qilib shifrlangan xat yuboradi? Yoki internetda biror narsa sotib
        olmoqchi bo‘lgan odamni: u karta ma’lumotlarini faqat do‘kon o‘qiy oladigan qilib qanday yuboradi? Ikkala holatda ham tomonlar umumiy kalitga muhtojdek
        tuyulardi. Tasodifiy tanishuvlar va xatlar soni esa son-sanoqsiz bo‘ladi — kalit tarqatish amalda imkonsizga aylanadi. Diffi bu muammo jamiyatni raqamli
        maxfiylikdan mahrum qilishidan qo‘rqib, unga yechim topish bilan ovora bo‘lib qoldi.
      </p>

      <Callout kind="life" title="onlayn xarid">
        Onlayn do‘kondan buyurtma berib, karta ma’lumotlarini kiritasiz. Siz bu do‘kon bilan hech qachon uchrashmagansiz, hech qanday kalit almashmagansiz. Shunga
        qaramay, ma’lumot shifrlangan holda yo‘lga chiqadi va uni yo‘lda hech kim o‘qiy olmaydi. Brauzerdagi kichik qulf belgisi aynan shuni anglatadi. Diffi 1970-yillar
        boshidayoq aynan shu manzarani tasavvur qilib, uni qanday amalga oshirish haqida bosh qotirgan.
      </Callout>
    </Section>
  );
}

export function HellmanSection() {
  return (
    <Section id="hellman" number="VI" title="Diffi, Hellman va Merkle" lead="Faqat «ahmoq»largina yuzinchi g‘oyadan ham ilhomlanadi.">
      <p>
        1974-yilda hali ham mustaqil kriptograf bo‘lgan Diffi IBM ning Tomas Uotson laboratoriyasiga ma’ruza qilish uchun taklif qilindi. U kalit taqsimlash
        muammosiga qarshi turli strategiyalar haqida gapirdi, lekin g‘oyalari juda xom edi va tinglovchilar yechim topilishiga shubha bilan qarashdi. Yagona ijobiy
        javobni IBM ning yetakchi kriptograflaridan biri <strong>Alan Konxeym</strong> berdi. U yaqinda laboratoriyaga boshqa bir ma’ruzachi kelib, aynan kalit
        taqsimlash haqida gapirganini aytdi. Bu Kaliforniyadagi Stenford universiteti professori <strong>Martin Hellman</strong> edi.
      </p>
      <p>
        O‘sha kuni kechqurun Diffi mashinasiga o‘tirdi va o‘z «kasalligi»ga sherik yagona odam bilan uchrashish uchun g‘arbiy sohilga — qariyb 5000 kilometrlik
        yo‘lga chiqdi. Diffi va Hellman ittifoqi kriptografiya tarixidagi eng samarali hamkorliklardan biriga aylanadi.
      </p>
      <p>
        Martin Hellman 1945-yilda Nyu-Yorkning Bronks tumanidagi yahudiylar mahallasida tug‘ilgan. To‘rt yoshida oilasi asosan irlandiyalik katoliklar yashaydigan
        mahallaga ko‘chib o‘tdi. Hellmanning aytishicha, bu uning hayotga qarashini butunlay o‘zgartirgan: bolalar uni haqoratlab, kaltaklashardi. Avvaliga u boshqa
        bolalardek bo‘lishni, archa va yangi yil sovg‘alarini xohlagan. Keyin hammadek bo‘la olmasligini tushunib, o‘zini himoya qilish uchun teskari qoidani
        tanlagan: «Kim ham hammaga o‘xshashni xohlardi?» Hellman shifrlarga qiziqishini aynan shu boshqalardan farq qilish istagi bilan bog‘laydi.
      </p>
      <p>
        Hamkasblari uni kriptografiya bilan shug‘ullanishdan qaytarishgan: milliardlab dollarlik byudjetga ega <Term def="National Security Agency — AQSh Milliy xavfsizlik agentligi. Elektron razvedka va shifrlar bilan shug‘ullanadi.">NSA</Term>{" "}
        bilan raqobatlashib bo‘ladimi? NSA bilmagan narsani topish imkonsizdek, topilgan taqdirda ham uni darhol maxfiy deb e’lon qilishadi.
      </p>
      <p>
        1974-yil sentabrida Hellmanga kutilmagan qo‘ng‘iroq bo‘ldi. U Diffi haqida hech narsa eshitmagan edi, lekin istar-istamas o‘sha kuni tushdan keyin yarim
        soatlik uchrashuvga rozi bo‘ldi. Uchrashuv oxirida Hellman Diffi umrida ko‘rgan eng bilimdon odam ekanini tushundi. Bu tuyg‘u o‘zaro edi. Hellman xotiniga
        bolalarga qarashni va’da qilgani uchun Diffini uyiga taklif qildi: ular birga kechki ovqat qilishdi va mehmon yarim tunda ketdi. Ularning fe’l-atvori juda
        farq qilardi — Diffi ancha erkin, «kontrmadaniyat» odami edi — lekin bu farq oxir-oqibat bir-birini to‘ldirdi. Yolg‘iz ishlashdan charchagan Hellman uchun
        bu toza havodek edi.
      </p>
      <p>
        Hellmanda Diffini tadqiqotchi sifatida ishga olishga mablag‘ yo‘q edi, shuning uchun Diffi aspirant sifatida o‘qishga yozildi. Ikkalasi kalitlarni uzoq
        masofalarga jismonan tashishga muqobil yo‘l izlashga kirishdi. Tez orada ularga <strong>Ralf Merkle</strong> qo‘shildi. U avvalgi ilmiy guruhini tark
        etgan edi: u yerdagi professor kalit taqsimlash muammosini hal qilish haqidagi «amalga oshmas orzu»ga xayrixoh emas edi.
      </p>

      <Reveal>
        <blockquote className="my-10 border-l-4 border-gold/60 pl-5 font-display text-xl leading-relaxed text-ink italic">
          Hellmanning fikri, qisqacha: birinchi g‘oya keladi — hayajonlanasan, u barbod bo‘ladi. Ikkinchisi ham. To‘qson to‘qqizinchisi ham. Yuzinchi g‘oyadan
          hayajonlanish uchun ahmoq bo‘lish kerak — lekin natija aynan yuzinchisida kelishi mumkin. Ralf ham xuddi biz kabi «ahmoq» bo‘lishga tayyor edi.
          <span className="mt-3 block font-sans text-sm text-ink-soft not-italic">— Hellmanning so‘zlari, qayta hikoya. Uning xulosasi: «God rewards fools» — «Xudo ahmoqlarni mukofotlaydi».</span>
        </blockquote>
      </Reveal>

      <Callout kind="uz" title="«Sabr tagi — sariq oltin»">
        O‘zbek maqolida sabrning oxiri oltin deyiladi. Hellmanning «ahmoqlar» haqidagi gapi bu maqolning olimlarcha talqini. Faqat bitta farqi bor: shunchaki kutib
        o‘tirish yetmaydi. Har bir yangi urinishga birinchisidek ishtiyoq bilan kirishish kerak — hatto oldingi to‘qson to‘qqiztasi barbod bo‘lgan bo‘lsa ham.
      </Callout>
    </Section>
  );
}

export function PadlockSection() {
  return (
    <Section id="alisa" number="VII" title="Alisa, Bob, Eva va ikki qulfli quti" lead="Sir almashish uchun avval sir almashish kerak — shunday emasmi?">
      <p>
        Kalit taqsimlash muammosi — klassik berk ko‘cha. Ikki kishi telefonda maxfiy xabar almashmoqchi bo‘lsa, yuboruvchi uni shifrlashi kerak. Shifrlash uchun
        kalit kerak, kalitning o‘zi esa sir — demak, avval sirli kalitni qabul qiluvchiga yetkazish muammosi paydo bo‘ladi. Qisqasi, ikki kishi sir (shifrlangan
        xabar) almashishdan oldin <em>allaqachon</em> umumiy sirga (kalitga) ega bo‘lishi kerak.
      </p>
      <p>
        Bu muammo haqida o‘ylaganda kriptografiyada an’anaga aylangan uchta qahramondan foydalanish qulay: <strong>Alisa</strong>, <strong>Bob</strong> va{" "}
        <strong>Eva</strong>. Odatda Alisa Bobga xabar yubormoqchi bo‘ladi (yoki aksincha), Eva esa ularni tinglashga urinadi. Alisa har bir xabarni alohida kalit
        bilan shifrlaydi va har safar kalitni Bobga xavfsiz yetkazishi kerak. Ular har hafta uchrashib, keyingi yetti kunga yetadigan kalitlarni almashishi
        mumkin — bu xavfsiz, lekin noqulay: ulardan biri kasal bo‘lib qolsa, tizim ishlamay qoladi. Yoki kuryer yollashlari mumkin — bu qimmatroq va kamroq xavfsiz.
        Har ikki holatda ham kalitni yetkazish muqarrardek tuyuladi. Ikki ming yil davomida bu kriptografiyaning aksiomasi — isbot talab qilmaydigan haqiqat deb
        hisoblangan.
      </p>
      <p>
        Endi quyidagi manzarani tasavvur qiling. Alisa va Bob shunday mamlakatda yashaydiki, u yerda pochta xodimlari himoyalanmagan har qanday xatni o‘qib chiqadi.
        Alisa Bobga juda shaxsiy xat yubormoqchi. U xatni temir qutiga soladi va qulflaydi, kalitni esa o‘zida qoldiradi. Quti Bobga yetib boradi, lekin u ocholmaydi
        — kaliti yo‘q. Kalitni boshqa qulflangan qutida yuborish ham foyda bermaydi: ikkinchi qutining kaliti ham Bobda yo‘q. Yagona chora — Alisa kalit nusxasini
        oldindan, qahvaxonada uchrashganda Bobga berib qo‘yishi. Ya’ni yana o‘sha eski muammo.
      </p>
      <p>
        Endi boshqa manzara. Alisa yana xatni qutiga solib, qulflab, Bobga jo‘natadi. Quti yetib kelgach, Bob <em>o‘zining</em> qulfini ham osadi va qutini Alisaga
        qaytaradi. Endi qutida ikkita qulf bor. Alisa o‘z qulfini yechib, qutini yana Bobga yuboradi. Va mana asosiy farq: Bob endi qutini ocha oladi, chunki unda
        faqat uning o‘z qulfi qoldi. Bu kichik hikoyaning ahamiyati juda katta: maxfiy xabarni kalit almashmasdan ham xavfsiz yetkazish mumkin ekan!
      </p>
      <p>
        Shifrlash tilida: Alisa xabarni o‘z kaliti bilan shifrlaydi, Bob ustidan o‘z kaliti bilan yana shifrlaydi, Alisa o‘z shifrini olib tashlaydi, Bob esa
        o‘zinikini olib tashlab, xabarni o‘qiydi. Lekin bu yerda bir to‘siq bor — <strong>tartib</strong>. Odatda shifrlash va ochishda «oxirgi kiyilgan — birinchi
        yechiladi» qoidasi bajarilishi kerak. Ertalab avval paypoq, keyin oyoq kiyim kiyamiz; kechqurun avval oyoq kiyimni yechamiz — paypoqni oyoq kiyimdan oldin
        yechib bo‘lmaydi. Qulflar istalgan tartibda osilib-yechilaveradi, ko‘pchilik shifrlar esa bunga yo‘l qo‘ymaydi.
      </p>

      <Lab title="Ikki qulfli quti" hint="Avval qulflar bilan to‘rt qadamni bajaring. Keyin xuddi shu yo‘lni ikki almashtirish shifri bilan, so‘ng ikki siljitish shifri bilan sinang. Eva pochtadan o‘tgan har bir narsani ko‘rib turadi.">
        <DoublePadlock />
      </Lab>

      <p>
        Ikki qulfli quti haqiqiy kriptografiyada ishlamaydi. Lekin u Diffi va Hellmanni kalit taqsimlash muammosini aylanib o‘tishning amaliy yo‘lini izlashga
        ilhomlantirdi.
      </p>

      <Callout kind="life" title="qishki kiyim">
        Qishda avval ko‘ylak, keyin sviter, eng ustidan palto kiyasiz. Uyga qaytganda tartib teskari: palto, sviter, ko‘ylak. Sviterni paltoni yechmasdan tortib
        olishga urinib ko‘ring-chi! Ko‘pchilik shifrlar kiyimga o‘xshaydi — ularni kiyilgan tartibning teskarisida yechish kerak. Qulflar esa kiyimga emas, osma
        bezaklarga o‘xshaydi: qaysi birini avval taqqan bo‘lsangiz ham, istaganingizni yechib olaverasiz.
      </Callout>
    </Section>
  );
}

export function AsymmetricSection() {
  return (
    <Section id="asimmetrik" number="VIII" title="Diffi g‘oyasi: asimmetrik kalit" lead="Yopish uchun bitta kalit, ochish uchun boshqasi.">
      <p>
        1975-yilda Diffining xayoliga chinakam ajoyib fikr keldi. U bu fikr qanday chaqnab, keyin deyarli yo‘qolib qolganini hanuz eslaydi: zinadan pastga kola
        olgani tushayotib, nima haqda o‘ylayotganini unutib qo‘ygan. Qiziq bir narsa haqida o‘ylayotganini eslasa-da, nima ekanini eslay olmagan. Keyin fikr
        adrenalin to‘lqini bilan qaytgan va u kriptografiyadagi ishida ilk bor chinakam qimmatli narsa kashf etganini his qilgan. Shu paytgacha topgan hamma narsasi
        unga oddiy texnik mayda-chuydadek tuyulgan.
      </p>
      <p>
        Bu tush payti edi va u xotini Meri qaytishini bir necha soat kutishiga to‘g‘ri keldi. Meri eslaydi: Uit eshik oldida g‘alati qiyofada kutib turgan, uni
        o‘tirishga undab, katta kashfiyot qilganini va buni birinchi bo‘lib o‘zi qilganini aytgan. Merining aytishicha, o‘sha lahzada dunyo to‘xtab qolgandek, o‘zini
        Gollivud filmida yashayotgandek his qilgan.
      </p>
      <p>
        Diffi yangi turdagi shifrni — <strong>asimmetrik kalit</strong>li shifrni o‘ylab topgan edi. Shu paytgacha bu kitobda tasvirlangan barcha shifrlar{" "}
        <Term def="Shifrlash va ochish uchun bir xil kalit ishlatiladigan shifr. Ochish — shifrlashning teskari amali.">simmetrik</Term> edi: ochish jarayoni
        shifrlashning shunchaki teskarisi. Masalan, Enigma xabarni ma’lum kalit sozlamasida shifrlaydi, qabul qiluvchi esa xuddi shunday mashinani xuddi shu
        sozlamaga qo‘yib ochadi. Yuboruvchi ham, qabul qiluvchi ham bir xil bilimga ega — ularning munosabati simmetrik.
      </p>
      <p>
        Asimmetrik tizimda esa, nomidan ko‘rinib turibdiki, shifrlash kaliti va ochish kaliti bir xil emas. Alisa shifrlash kalitini bilsa, xabarni shifrlay oladi,
        lekin ocha olmaydi. Ochish uchun unga boshqa — ochish kaliti kerak. Asimmetrik shifrni alohida qiladigan narsa aynan shu farq.
      </p>
      <p>
        Agar bunday shifr haqiqatan topilsa, Alisa o‘zi uchun ikkita kalit yaratadi: shifrlash kaliti va ochish kaliti. Kompyuterda bu ikkita har xil son bo‘ladi.
        Ochish kalitini Alisa sir saqlaydi — shuning uchun uni <strong>yopiq</strong> (shaxsiy) kalit deyishadi. Shifrlash kalitini esa hammaga e’lon qiladi — u{" "}
        <strong>ochiq kalit</strong> deb ataladi. Bob Alisaga xabar yubormoqchi bo‘lsa, telefon kitobiga o‘xshash ma’lumotnomadan uning ochiq kalitini topadi, xabarni
        shifrlaydi va yuboradi. Alisa uni o‘z yopiq kaliti bilan ochadi. Charli yoki Don ham Alisaga yozmoqchi bo‘lsa, xuddi shu ochiq kalitdan foydalanadi — va har
        safar faqat Alisa xabarni ocha oladi.
      </p>
      <p>
        Bu tizim kalit taqsimlash muammosini butunlay chetlab o‘tadi. Alisa ochiq kalitni Bobga yashirincha yetkazishi shart emas — aksincha, u kalitini iloji
        boricha keng tarqatishni xohlaydi. Butun dunyo, jumladan, Eva ham bu kalitni bilsa ham, xabarni hech kim ocha olmaydi, chunki ochiq kalit ochishga yordam
        bermaydi. Hatto Bobning o‘zi ham Alisaning ochiq kaliti bilan shifrlagan xabarini qayta ocha olmaydi!
      </p>
      <p>
        Qulflar tilida: istalgan odam ochiq qulfni chiq etib yopa oladi, lekin uni faqat kaliti bor odam ochadi. Alisa qulf va kalit yasaydi, kalitni o‘zida
        saqlaydi, qulfning esa minglab nusxasini dunyoning barcha pochta bo‘limlariga tarqatadi. Bob pochtaga borib «Alisa qulfi»ni so‘raydi va qutini qulflaydi.
        Endi uni Bob ham, boshqa hech kim ham ocholmaydi — faqat Alisa.
      </p>

      <Lab title="Alisaning qulflari pochtada" hint="Yuboruvchini tanlang, pochtadan «Alisa qulfi»ni olib qutini yoping va jo‘nating. Yo‘lda Eva qutini ochishga urinadi. Qulflagandan keyin qutini o‘zingiz ochib ko‘rishga ham urinib ko‘ring.">
        <PublicPadlock />
      </Lab>

      <p>
        Diffi asimmetrik shifrning umumiy g‘oyasini topgan edi, lekin uning aniq namunasi yo‘q edi. Shunga qaramay, g‘oyaning o‘zi inqilobiy edi. Endi Diffi talablariga
        javob beradigan, haqiqatan ishlaydigan asimmetrik shifrni topish kerak edi.
      </p>

      <Callout kind="life" title="uydagi pochta qutisi">
        Ko‘p qavatli uy yo‘lagidagi pochta qutisini eslang. Uning tirqishidan istalgan odam xat tashlay oladi — buning uchun hech qanday sir bilish shart emas. Qutini
        esa faqat kaliti bor xonadon egasi ochadi. Tirqish — ochiq kalit, qutining kaliti — yopiq kalit. Xat tashlagan qo‘shningiz ham uni qaytarib ololmaydi.
      </Callout>
    </Section>
  );
}
