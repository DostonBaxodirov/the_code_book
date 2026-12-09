import { NoiseChannel } from "@/components/interactive/NoiseChannel";
import { PaintExchange } from "@/components/interactive/PaintExchange";
import { TwoTracks } from "@/components/interactive/TwoTracks";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function EllisSection() {
  return (
    <Section id="ellis" number="XVI" title="Maxfiy tarix: Jeyms Ellis" lead="Tarix kitoblarini qayta yozishga to‘g‘ri keldi.">
      <p className="dropcap">
        Yigirma yildan ko‘proq vaqt davomida Diffi, Hellman va Merkle ochiq kalitli kriptografiya g‘oyasining mualliflari, Rivest, Shamir va Adleman esa uning eng
        go‘zal amaliy ko‘rinishi — RSA ning ixtirochilari sifatida butun dunyoga tanildi. Ammo keyinroq e’lon qilingan bir xabar tarix kitoblarini qayta yozishga
        majbur qildi. Britaniya hukumatining ma’lum qilishicha, ochiq kalitli kriptografiya aslida Cheltenxemdagi{" "}
        <Term def="Government Communications Headquarters — Britaniya hukumat aloqa shtab-kvartirasi. Elektron razvedka va aloqa xavfsizligi bilan shug‘ullanadi.">GCHQ</Term>{" "}
        da ixtiro qilingan. Bu o‘ta maxfiy muassasa urushdan keyin Bletchli-park qoldiqlaridan tashkil topgan edi. Bu — ajoyib zakovat, nomsiz qahramonlar va
        o‘nlab yillar davom etgan hukumat sukuti haqidagi hikoya.
      </p>
      <p>
        1965-yil 1-aprelda <strong>Jeyms Ellis</strong> Cheltenxemga ko‘chib, yangi tashkil etilgan aloqa-elektronika xavfsizligi guruhi — CESG ga ishga kirdi. Bu
        GCHQ ning Britaniya aloqasi xavfsizligini ta’minlaydigan maxsus bo‘limi edi. 1969-yil boshida harbiylar mamlakatning yetakchi hukumat kriptograflaridan biriga
        aylangan Ellisdan kalit taqsimlash muammosini o‘rganishni so‘rashdi. U milliy xavfsizlik bilan shug‘ullangani uchun butun umri davomida sir saqlashga qasamyod
        qilgan edi. Xotini va bolalari uning GCHQ da ishlashini bilishardi, lekin uning kashfiyotlari haqida ham, mamlakatning eng zabardast shifr yaratuvchilaridan
        biri ekani haqida ham tasavvurga ega emasdi.
      </p>
      <p>
        Ellisning eng katta fazilatlaridan biri bilimining kengligi edi. U qo‘liga tushgan har qanday ilmiy jurnalni o‘qir va hech narsani tashlab yubormasdi.
        GCHQ xodimlari xavfsizlik nuqtai nazaridan har kech stolini tozalab, hamma narsani qulflanadigan shkafga solishi kerak edi — Ellisning shkaflari esa eng
        g‘aroyib nashrlar bilan liq to‘la edi. U «kripto-guru» degan nom qozongan: boshqa tadqiqotchilar yechib bo‘lmaydigan masalaga duch kelsa, uning eshigini
        taqillatishardi. Ehtimol, aynan shu obro‘ tufayli kalit taqsimlash masalasi unga topshirilgan.
      </p>
      <p>
        Ellis muammoga hujumni o‘z «xazina»sini — ilmiy maqolalarini titkilashdan boshladi. Ko‘p yillar o‘tib u kalit taqsimlash kriptografiyaning muqarrar qismi
        emasligini anglagan lahzani yozib qoldirdi. Hammasi muallifi noma’lum, urush davridagi Bell Telephone hisobotidan boshlangan. Unda telefon so‘zlashuvini himoya
        qilishning ajoyib usuli taklif qilingan edi: qabul qiluvchi liniyaga <strong>shovqin</strong> qo‘shib, yuboruvchining nutqini ko‘mib yuboradi. Shovqinni o‘zi
        qo‘shgani va uni bilgani uchun keyin ayirib tashlay oladi. Amaliy kamchiliklari tufayli bu tizim ishlatilmagan, lekin unda muhim bir xususiyat bor edi: oddiy
        shifrlashdan farqli o‘laroq, bu yerda shifrlashda <em>qabul qiluvchining o‘zi</em> ishtirok etadi.
      </p>
      <p>
        <Term def="Aloqaga xalaqit beradigan har qanday signal. Odatda tabiat hodisalaridan kelib chiqadi va butunlay tasodifiy bo‘ladi.">Shovqin</Term> — aloqaga
        xalaqit beradigan har qanday signalning texnik nomi. Odatda u tabiiy hodisalardan kelib chiqadi va eng yoqimsiz xususiyati — butunlay tasodifiy bo‘lishi.
        Shuning uchun uni xabardan ajratish juda qiyin. Radio tizimi yaxshi qurilgan bo‘lsa, shovqin past va xabar aniq eshitiladi. Shovqin kuchli bo‘lib, xabarni
        bosib ketsa, uni tiklashning iloji yo‘q. Ellis qabul qiluvchi — Alisa — o‘lchab olingan shovqinni ataylab yaratib, Bob bilan bog‘lovchi kanalga qo‘shishini
        taklif qildi. Bob xabar yuboradi; Eva liniyani tinglasa, shovqin ostida qolgan xabarni o‘qiy olmaydi. Shovqinni olib tashlab, xabarni o‘qiy oladigan yagona
        odam — Alisa, chunki shovqinni aynan u qo‘shgan. Ellis xavfsizlikka hech qanday kalit almashmasdan erishilganini tushundi: kalit — shovqinning o‘zi, va uni
        faqat Alisa bilishi kifoya.
      </p>

      <Lab title="Qabul qiluvchining shovqini" hint="Bob «HA» so‘zining bitlarini yuboradi. Shovqin kuchini oshiring va Eva liniyadan nima o‘qishini kuzating. Alisa esa o‘z shovqinini bilgani uchun uni shunchaki ayirib tashlaydi.">
        <NoiseChannel />
      </Lab>

      <p>
        Ellis o‘z fikrlash yo‘lini hujjatda shunday bayon qilgan (qayta hikoya): navbatdagi savol o‘z-o‘zidan tug‘ildi — buni oddiy shifrlash bilan qilsa bo‘ladimi?
        Oldindan hech qanday kalit almashmasdan, qonuniy qabul qiluvchi o‘qiy oladigan xavfsiz xabar yaratish mumkinmi? Bu savol unga bir kecha to‘shakda yotganda
        kelgan va nazariy imkoniyatni isbotlash atigi bir necha daqiqa olgan. Ellisning so‘zlari bilan aytganda, aqlga sig‘maydigan narsa aslida mumkin bo‘lib chiqdi.
      </p>
      <p>
        Uning qo‘lida <Term def="Biror narsa mavjud ekanini (mumkinligini) isbotlaydigan, lekin uni qanday topish yoki qurishni ko‘rsatmaydigan teorema.">mavjudlik teoremasi</Term>{" "}
        bor edi. Bunday teorema muayyan g‘oya amalga oshishi mumkinligini ko‘rsatadi, lekin tafsilotlar bilan qiziqmaydi. Shu paytgacha kalit taqsimlash muammosining
        yechimini izlash pichanzor ichidan igna qidirishga o‘xshardi — balki igna u yerda umuman yo‘qdir. Mavjudlik teoremasi tufayli Ellis igna pichan ichida
        qayerdadir borligini aniq bilardi.
      </p>
      <p>
        Ellisning g‘oyalari Diffi, Hellman va Merklenikiga juda o‘xshash edi, faqat u ulardan bir necha yil oldinda edi. Biroq Britaniya hukumati xodimi bo‘lgani va
        sir saqlashga qasamyod qilgani uchun bu ishdan hech kim xabardor bo‘lmadi. 1969-yil oxiriga kelib Ellis Stenford uchligi 1975-yilda duch keladigan berk
        ko‘chaga yetib keldi. U ochiq kalitli kriptografiya (o‘zi uni «maxfiy bo‘lmagan shifrlash» deb atagan) mumkinligini isbotlagan, ochiq va yopiq kalitlar
        tushunchasini ishlab chiqqan edi. U qabul qiluvchi maxsus ma’lumotga ega bo‘lsagina ortga qaytadigan maxsus bir tomonlama funksiya kerakligini ham bilardi.
        Afsuski, Ellis matematik emas edi. U bir nechta funksiyalarni sinab ko‘rdi, lekin tez orada yolg‘iz o‘zi oldinga siljiy olmasligini tushundi. Keyingi uch
        yil davomida GCHQ ning eng yorqin aqllari Ellis talablariga javob beradigan funksiyani izlashdi — natija bo‘lmadi.
      </p>

      <Callout kind="life" title="shovqinni bekor qiluvchi quloqchinlar">
        Zamonaviy simsiz quloqchinlardagi «shovqinni bekor qilish» rejimi Ellisni ilhomlantirgan g‘oyaga juda yaqin. Kichik mikrofon tashqi shovqinni o‘lchaydi,
        quloqchin esa unga teskari to‘lqin qo‘shib, uni yo‘q qiladi. Avtobus guvillab tursa ham siz musiqani toza eshitasiz: shovqinni bilgan qurilma uni
        «ayirib» tashlaydi. Ellisning Alisasi ham xuddi shunday qilardi — faqat shovqinni u ataylab o‘zi yaratardi.
      </Callout>
    </Section>
  );
}

export function CocksSection() {
  return (
    <Section id="koks" number="XVII" title="Klifford Koks: yarim soatlik kashfiyot" lead="Muammo qanchalik qiyinligini bilmagani unga yordam berdi.">
      <p>
        1973-yil sentabrida jamoaga yangi matematik qo‘shildi. <strong>Klifford Koks</strong> yaqinda Kembrij universitetini bitirgan edi. U matematikaning eng «sof»
        sohalaridan biri — sonlar nazariyasiga ixtisoslashgan edi. GCHQ ga kelganda u shifrlash va harbiy-diplomatik aloqaning sirli olami haqida juda kam bilardi,
        shuning uchun unga murabbiy — <strong>Nik Patterson</strong> biriktirildi. U Koksni kriptograf sifatidagi dastlabki haftalarida yo‘naltirib turdi.
      </p>
      <p>
        Taxminan olti haftadan keyin Patterson Koksga «juda g‘alati bir g‘oya» haqida gapirib berdi. U Ellisning ochiq kalitli kriptografiya nazariyasini tushuntirdi
        va hali hech kim kerakli matematik funksiyani topa olmaganini aytdi. Patterson buni Koks yechadi deb emas, shunchaki bu o‘sha paytdagi eng qiziqarli kriptografik
        g‘oya bo‘lgani uchun aytgan edi. Ammo Koks o‘sha kuniyoq ishga kirishdi. Uning eslashicha, o‘sha kuni maxsus ish bo‘lmagan va u shu g‘oya haqida o‘ylab
        ko‘rishga qaror qilgan. Sonlar nazariyasi bilan shug‘ullangani uchun bir tomonlama funksiyalar — qilish mumkin, lekin ortga qaytarib bo‘lmaydigan narsalar —
        haqida o‘ylash unga tabiiy edi. Tub sonlar va ko‘paytuvchilarga ajratish tabiiy nomzod bo‘lib, uning boshlang‘ich nuqtasiga aylandi.
      </p>
      <p>
        Koks keyinchalik RSA deb ataladigan asimmetrik shifrni shakllantira boshlagan edi. Rivest, Shamir va Adleman o‘z formulasini 1977-yilda kashf etishdi — Kembrijni
        yangi bitirgan yigit esa to‘rt yil oldin aynan shu fikrlash yo‘lini bosib o‘tayotgan edi. Koksning aytishicha, boshidan oxirigacha bu yarim soatdan ortiq vaqt
        olmagan. U o‘zidan ancha mamnun bo‘lgan: menga masala berishdi, men uni yechdim, xolos.
      </p>
      <p>
        Koks kashfiyotining ahamiyatini to‘liq anglamadi. U GCHQ ning eng yorqin aqllari uch yildan beri bu masala ustida bosh qotirayotganini ham, asrning eng muhim
        kriptografik yutuqlaridan birini qo‘lga kiritganini ham bilmasdi. Ehtimol, aynan shu soddalik uning muvaffaqiyatiga sabab bo‘lgandir: u masalaga ehtiyotkorlik
        bilan emas, o‘ziga ishonch bilan yondashdi. Koks kashfiyotini murabbiyiga aytdi va rahbariyatga Patterson xabar berdi. Koks hali tortinchoq yangi xodim edi,
        Patterson esa masalaning mohiyatini to‘liq tushunar va muqarrar ravishda tug‘iladigan texnik savollarga javob bera olardi. Tez orada notanish odamlar «mo‘jizakor
        bola»ning oldiga kelib, uni tabriklay boshlashdi. Ulardan biri — o‘z orzusini haqiqatga aylantirgan odam bilan tanishishga oshiqqan Jeyms Ellis edi. Koks
        hamon yutug‘ining ko‘lamini anglamagani uchun bu uchrashuv unda katta taassurot qoldirmagan va bugun u Ellis qanday munosabat bildirganini eslay olmaydi.
      </p>
      <p>
        Koksning g‘oyasi GCHQ ning eng qudratli sirlaridan biri bo‘lsa-da, u o‘z davridan oldinda edi. Ochiq kalitli shifrlash simmetrik shifrlashdan ancha ko‘p hisoblash
        quvvatini talab qiladi. 1970-yillar boshidagi kompyuterlar esa hali ancha sodda bo‘lib, buni maqbul vaqt ichida bajara olmasdi. Shuning uchun GCHQ ochiq kalitli
        kriptografiyadan foydalana olmadi. Koks va Ellis imkonsiz tuyulgan narsa mumkinligini isbotlashdi, lekin hech kim mumkin bo‘lgan narsani amaliy qilish yo‘lini
        topa olmadi.
      </p>

      <Callout kind="fact" title="kitobdan tashqari">
        Fanda shunga o‘xshash mashhur voqea bor. 1939-yilda talaba Jorj Dantsig ma’ruzaga kechikib keldi va doskadagi ikki masalani uy vazifasi deb yozib oldi. Bir
        necha kundan keyin u «odatdagidan qiyinroq» vazifani topshirdi. Ma’lum bo‘lishicha, bu statistikadagi mashhur yechilmagan masalalar ekan. Koks kabi, u ham
        masala «yechib bo‘lmaydigan» ekanini bilmagani uchun uni bemalol yechgan.
      </Callout>
    </Section>
  );
}

export function WilliamsonSection() {
  return (
    <Section id="uilyamson" number="XVIII" title="Malkolm Uilyamson va kalit almashuvi" lead="Xato izlab, yangi kashfiyot topdi.">
      <p>
        Keyingi yil — 1974-yil boshida Koks ochiq kalitli kriptografiya bo‘yicha ishini GCHQ ga yaqinda kriptograf bo‘lib kelgan <strong>Malkolm Uilyamson</strong>ga
        tushuntirdi. Ular eski do‘stlar edi. Ikkalasi ham Manchester grammatika maktabida o‘qigan, uning shiori — lotincha <em>Sapere aude</em>, ya’ni «Dono bo‘lishga
        jur’at et». 1968-yilda, hali maktabda o‘qib yurganlarida, ikkalasi Sovet Ittifoqida o‘tgan Xalqaro matematika olimpiadasida Britaniya nomidan qatnashgan. Keyin
        birga Kembrijda o‘qishdi, so‘ng bir necha yilga yo‘llari ajraldi va endi GCHQ da yana uchrashishdi. Ular o‘n bir yoshdan beri matematik g‘oyalar almashib
        kelishardi, lekin Koksning ochiq kalit haqidagi g‘oyasi Uilyamson eshitgan eng hayratlanarli fikr edi. U avvaliga bunga umuman ishonmagan: bunday qilish juda
        g‘alati tuyulgani uchun shubhalangan.
      </p>
      <p>
        Uilyamson Koks xato qilganini va ochiq kalitli kriptografiya aslida mavjud emasligini isbotlashga kirishdi. U matematikani titkilab, yashirin nuqson izladi.
        Ochiq kalitli kriptografiya haqiqat bo‘lishi uchun juda yaxshi ko‘rinardi va Uilyamson xatoni topishga shunchalik qat’iy edi, masalani uyiga olib ketdi. GCHQ
        xodimlariga ishni uyga olib ketish taqiqlangan — ular qiladigan hamma narsa maxfiy, uy esa josuslikdan himoyalanmagan. Ammo masala Uilyamsonning miyasiga
        o‘rnashib olgan edi. U qoidani buzib, ishni uyiga olib ketdi va besh soat davomida xato izladi. Uning aytishicha, u mag‘lub bo‘ldi — buning o‘rniga kalit
        taqsimlash muammosining yana bir yechimini topdi. Bu usul bugun <strong>Diffi–Hellman–Merkle kalit almashuvi</strong> deb ataladi, chunki amerikaliklar uni
        mustaqil ravishda va ochiq tarzda kashf etishgan.
      </p>

      <Lab title="Bo‘yoq bilan kalit almashish" hint="Kitobda bu usul faqat nomi bilan tilga olinadi. Bu yerda uning g‘oyasi ko‘rsatilgan: Alisa va Bob ochiq kanal orqali faqat aralashmalarni almashib, oxirida bir xil «kalit»ga ega bo‘lishadi. Bo‘yoqlar bilan sinab ko‘rgach, xuddi shu ishni mod 23 soat arifmetikasida bajaring.">
        <PaintExchange />
      </Lab>

      <p>
        1975-yilga kelib Jeyms Ellis, Klifford Koks va Malkolm Uilyamson ochiq kalitli kriptografiyaning barcha asosiy jihatlarini kashf etib bo‘lishgan edi — lekin
        uchalasi ham jim turishga majbur edi. Keyingi uch yil ichida ular o‘z kashfiyotlari Diffi, Hellman, Merkle, Rivest, Shamir va Adleman tomonidan qayta kashf
        etilishini chetdan kuzatib turishdi. Ilmiy matbuot Stenford va MIT dagi yutuqlar haqida yozdi va o‘z ishini jurnallarda chop etishga ruxsat berilgan
        tadqiqotchilar kriptograflar orasida mashhur bo‘lib ketdi. Koksning munosabati havas qilarli darajada vazmin: bu sohaga odamlar tan olinish uchun kelmaydi.
        Uilyamson ham xotirjam: «Mayli, shunday ekan», degan va hayotini davom ettirgan.
      </p>

      <Callout kind="uz" title="olimpiadachilar">
        Uilyamson va Koks maktab o‘quvchisi sifatida Xalqaro matematika olimpiadasida qatnashgan. O‘zbekiston o‘quvchilari ham har yili shu olimpiadada bellashib,
        medallar olib kelmoqda. Bugun olimpiada masalasi ustida bosh qotirayotgan o‘quvchilardan biri ertaga qaysidir mamlakatning raqamli xavfsizligini
        himoya qiladigan algoritmni ixtiro qilishi mumkin — balki, Koks kabi, yarim soatda.
      </Callout>
    </Section>
  );
}

export function RecognitionSection() {
  return (
    <Section id="etirof" number="XIX" title="Kech kelgan e’tirof" lead="Ba’zi qahramonlarning nomi faqat ular ketgandan keyin aytiladi.">
      <p>
        GCHQ ochiq kalitli kriptografiyani birinchi bo‘lib kashf etgan bo‘lsa ham, bu uni qayta kashf etgan akademik olimlarning yutug‘ini kamsitmaydi. Ochiq kalitli
        shifrlash salohiyatini birinchi bo‘lib aynan olimlar anglashdi va uni amaliyotga joriy qilishdi. Qolaversa, GCHQ o‘z ishini hech qachon oshkor qilmasligi va
        bugun biz raqamli inqilob deb ataydigan narsaga imkon bergan protokolni to‘sib qo‘yishi ham mumkin edi. Va nihoyat, amerikalik olimlarning kashfiyoti GCHQ
        dan butunlay mustaqil va intellektual jihatdan unga teng edi.
      </p>
      <p>
        Akademik muhit maxfiy tadqiqotlar olamidan butunlay ajratilgan: olimlar maxfiy olamda yashiringan vositalar va bilimlardan foydalana olmaydi. Hukumat
        tadqiqotchilari esa ilmiy adabiyotni doim o‘qiy oladi. Bu axborot oqimini bir tomonlama funksiyaga o‘xshatish mumkin: axborot bir tomonga bemalol oqadi,
        teskari tomonga esa uni yuborish taqiqlangan.
      </p>
      <p>
        GCHQ kabi muassasalardagi maxfiylik darajasini oshirib ko‘rsatish qiyin. Olimlar RSA ni e’lon qilganda ham GCHQ jim turdi. 1980-yillar oxirida RSA keng
        qo‘llanila boshlaganda ham u ochiq kalitli kriptografiyani o‘zi ixtiro qilganini tan olishdan bosh tortdi.
      </p>
      <p>
        Nihoyat, Ellisning dastlabki kashfiyotidan yigirma sakkiz yil o‘tib, GCHQ sukutni buzdi. 1997-yilda Klifford Koks RSA bo‘yicha keng ilmiy jamoatchilikni
        qiziqtiradigan va xavfsizlikka tahdid solmaydigan muhim ishni yakunladi. U Sirensesterdagi matematika va uning tatbiqlari instituti konferensiyasida ma’ruza
        qilmoqchi edi. Zal kriptografiya mutaxassislari bilan to‘la bo‘lishi kutilardi. Ularning ba’zilari — xavfsizlik olamining yuqori martabali vakillari — RSA ning
        faqat bir jihati haqida gapiradigan Koks aslida uning nomsiz ixtirochisi ekani haqidagi mish-mishlarni eshitgan edi. Kimdir «RSA ni siz ixtiro qilganmisiz?»
        degan noqulay savol berishi mumkin edi. GCHQ siyosatiga ko‘ra, Koks bunday holda o‘z rolini inkor etishi, ya’ni mutlaqo zararsiz masalada yolg‘on gapirishi
        kerak edi. Vaziyat bema’ni edi va GCHQ siyosatni o‘zgartirish vaqti kelganiga qaror qildi. Koksga ma’ruzasini GCHQ ning ochiq kalitli kriptografiyaga qo‘shgan
        hissasi haqidagi qisqa tarix bilan boshlashga ruxsat berildi.
      </p>
      <p>
        1997-yil 18-dekabrda Koks ma’ruza qildi. Qariyb o‘ttiz yillik sukutdan keyin Ellis, Koks va Uilyamson munosib e’tirofga sazovor bo‘lishdi. Afsuski, Jeyms
        Ellis bundan atigi bir oy oldin — 1997-yil 25-noyabrda, yetmish uch yoshida vafot etgan edi. Ellis hayotligida xizmatlari tan olinmagan britaniyalik shifr
        ustalari qatoriga qo‘shildi. Charlz Bebbijning Vijener shifrini buzgani u hayotligida oshkor qilinmadi — ehtimol, bu Qrimdagi ingliz qo‘shinlari uchun juda
        qimmatli bo‘lgani uchun — va shon-sharaf Fridrix Kasiskiga nasib etdi. Alan Tyuringning urushdagi hissasi ham beqiyos edi, lekin davlat siri uning Enigma
        ustidagi ishini oshkor qilishga yo‘l qo‘ymadi.
      </p>

      <Lab title="Ikki yo‘l: sir va ochiq dunyo" hint="Yillarni surib, GCHQ va ochiq ilmiy dunyoda nima sodir bo‘lganini kuzating. 1997-yilgacha jamoatchilik GCHQ dagi kashfiyotlardan bexabar — ularni ko‘rish uchun «maxfiy papka»ga qarashingiz kerak.">
        <TwoTracks />
      </Lab>

      <p>
        Ellis 1987-yilda yozgan va keyinchalik maxfiylikdan chiqarilgan hujjatda ochiq kalitli kriptografiyaga qo‘shgan hissasini qayd etgan va kriptografik ish
        doimo o‘ralgan sir haqida ham fikr bildirgan. Uning fikrini qisqacha shunday ifodalash mumkin:
      </p>
      <Reveal>
        <blockquote className="my-8 border-l-4 border-gold/60 pl-5 font-display text-xl leading-relaxed text-ink italic">
          Kriptografiya — juda g‘alati fan. Ko‘pchilik olimlar ishini birinchi bo‘lib chop etishga intiladi, chunki ish tarqalgandagina qadrini topadi.
          Kriptografiyaning qadri esa, aksincha, raqib biladigan narsani imkon qadar kamaytirganda to‘liq namoyon bo‘ladi. Shuning uchun kriptograflar yopiq
          davralarda ishlaydi va ularning sirlari faqat yashirishdan boshqa foyda qolmaganidan keyin, tarixiy haqiqat uchungina ochiladi.
          <span className="mt-3 block font-sans text-sm text-ink-soft not-italic">— Jeyms Ellis fikrining qayta hikoyasi</span>
        </blockquote>
      </Reveal>

      <Callout kind="uz" title="oldingi boblardan tanish manzara">
        Bu bobda uchinchi marta bir xil voqea takrorlandi. 2-bobda Bebbij Vijener shifrini buzdi, lekin shon-sharaf Kasiskiga nasib etdi. 3-bobda Tyuring va Bletchli
        jamoasi urushni qisqartirdi, ammo o‘nlab yillar bu haqda gapira olmadi. Endi Ellis, Koks va Uilyamson. Shifr olamida eng katta g‘alabalar ko‘pincha eng chuqur
        yashiriladi.
      </Callout>
    </Section>
  );
}
