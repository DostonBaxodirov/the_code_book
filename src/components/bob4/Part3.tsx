import { PictureVsSound } from "@/components/interactive/PictureVsSound";
import { RosettaStone } from "@/components/interactive/RosettaStone";
import { ScriptLifespan } from "@/components/interactive/ScriptLifespan";
import { YoungTable } from "@/components/interactive/YoungTable";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const COMPARE = [
  { k: "Matn hajmi", navajo: "To‘xtovsiz radio oqimi", ancient: "Ba’zan bir necha loy taxtacha" },
  { k: "Kontekst", navajo: "Jang, joy, vaqt ma’lum", ancient: "Ko‘pincha mutlaqo noma’lum" },
  { k: "Tirik so‘zlovchilar", navajo: "Bor — lekin dushman tomonida emas", ancient: "Yo‘q, til o‘lgan" },
  { k: "Shifrlovchi", navajo: "Bor: ataylab yashiradi", ancient: "Yo‘q: hech kim yashirmagan" },
  { k: "Maqsad", navajo: "Adovat — dushmanni yengish", ancient: "Qiziquvchanlik — ajdodlarni tushunish" },
];

export function AncientSection() {
  return (
    <Section id="qadimgi" number="XI" title="Yo‘qolgan tillar: shifrlovchisiz shifrlar" lead="Navaxo kodi va qadimgi yozuvlar orasida g‘aroyib o‘xshashlik bor.">
      <p>
        Navaxo kodining muvaffaqiyati oddiy bir haqiqatga asoslangan edi: bir odamning ona tili uni bilmagan odam uchun mutlaqo ma’nosiz. Yapon
        kriptoanalitiklari duch kelgan vazifa ko‘p jihatdan unutilgan tilni — ehtimol, allaqachon yo‘q bo‘lib ketgan yozuvda bitilgan matnni — o‘qishga
        urinayotgan arxeologlarning vazifasiga o‘xshaydi.
      </p>
      <p>
        Aslida arxeologning ishi bundan ham og‘irroq. Yaponlarda tahlil qilish uchun navaxocha so‘zlarning to‘xtovsiz oqimi bor edi. Arxeolog qo‘lida esa
        ba’zan bir nechta loy taxtachadan boshqa narsa bo‘lmaydi. Bundan tashqari, harbiy kod buzuvchilar odatda xabarning konteksti va taxminiy mazmunini
        bilishadi. Qadimgi matn ustida ishlayotgan olim esa ko‘pincha unda nima haqida gap ketayotganini ham bilmaydi.
      </p>

      <Reveal>
        <div className="my-8 overflow-x-auto rounded-xl border border-ink/10 bg-paper-2/60 font-sans">
          <table className="w-full min-w-[30rem] text-sm">
            <thead>
              <tr className="text-left text-xs tracking-wider text-ink-soft uppercase">
                <th className="p-3 font-semibold" />
                <th className="p-3 font-semibold">Navaxo kodi (yaponlar uchun)</th>
                <th className="p-3 font-semibold">Qadimgi yozuv (arxeolog uchun)</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((r) => (
                <tr key={r.k} className="border-t border-ink/10">
                  <td className="p-3 font-semibold text-crimson">{r.k}</td>
                  <td className="p-3 text-ink">{r.navajo}</td>
                  <td className="p-3 text-ink">{r.ancient}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <p>
        Qadimgi matnlarni o‘qish umidsiz ishdek tuyuladi, lekin ko‘plab olimlar butun umrini shunga bag‘ishlagan. Ularni ajdodlarimiz yozganlarini
        tushunish, ularning so‘zlarini o‘qib, fikrlari va hayotiga nazar tashlash istagi harakatga keltiradi. «Shifrlarni ochish tarixi» kitobining muallifi
        Moris Poupning fikricha, yozuvlarni ochish ilm-fandagi eng jozibali yutuqlar sirasiga kiradi: noma’lum yozuvda, ayniqsa, uzoq o‘tmishdan qolganida,
        o‘ziga xos sehr bor va uning sirini birinchi ochgan odam shon-shuhratga erishadi.
      </p>
      <p>
        Qadimgi yozuvlarni ochish shifr yaratuvchilar va buzuvchilar o‘rtasidagi abadiy kurashning bir qismi emas. Bu yerda kod buzuvchilar — arxeologlar bor,
        lekin kod yaratuvchilar yo‘q. Qadimgi kotib matnning ma’nosini hech kimdan yashirmoqchi bo‘lmagan. Shuning uchun bobning qolgan qismi — Misr
        iyerogliflarining ochilishi — kitobning asosiy mavzusidan biroz chetga chiqishdir.
      </p>
      <p>
        Shunga qaramay, arxeologik deshifrlashning tamoyillari harbiy kriptoanalizdagi bilan deyarli bir xil. Ko‘plab harbiy kod buzuvchilarni qadimgi
        yozuvlar sirini ochish qiziqtirgani ham bejiz emas. Bu harbiy ishdan farqli o‘laroq, sof aqliy jumboq. Boshqacha aytganda, uning ortida adovat emas,
        qiziquvchanlik turadi. Misr iyerogliflarining ochilishi esa barcha deshifrlashlar ichida eng mashhuri va, ehtimol, eng romantigidir.
      </p>

      <Callout kind="uz" title="O‘rxun-Enasoy bitiklari">
        Bizning tarixda ham o‘z «iyerogliflarimiz» bor. Mo‘g‘ulistondagi O‘rxun daryosi bo‘yida topilgan qadimgi turkiy run yozuvli toshlarni uzoq vaqt hech
        kim o‘qiy olmagan. 1893-yilda daniyalik tilshunos Vilgelm Tomsen ularni ochdi. Unga Kul tegin bitiktoshidagi xitoycha yozuv ham, takrorlanuvchi
        so‘z va nomlar ham yordam bergan. Bugun bu yodgorliklar turkiy xalqlar, shu jumladan, o‘zbek tili tarixining eng qadimgi manbalaridan biri.
      </Callout>
    </Section>
  );
}

export function ScriptsSection() {
  return (
    <Section id="misr" number="XII" title="Uch yozuv va ularning o‘limi" lead="Uch ming yil ishlatilgan yozuv bir avlod ichida unutildi.">
      <p>
        Eng qadimgi iyerogliflar miloddan avvalgi 3000-yilga borib taqaladi va bu bezakli yozuv keyingi uch yarim ming yil davomida ishlatildi. Iyerogliflarning
        murakkab belgilari ulug‘vor ibodatxona devorlari uchun juda mos edi — yunoncha <em>hieroglyphica</em> so‘zi «muqaddas o‘ymakorlik» degani. Lekin
        kundalik hisob-kitoblar uchun ular juda murakkab edi.
      </p>
      <p>
        Shuning uchun iyerogliflar bilan yonma-yon{" "}
        <Term def="Iyerogliflarning qog‘oz (papirus) ustida tez yozish uchun soddalashtirilgan shakli.">ieratika</Term> rivojlandi. Bu kundalik yozuvda har bir
        iyeroglif tezroq va osonroq yoziladigan soddalashtirilgan belgi bilan almashtirilgan edi. Taxminan miloddan avvalgi 600-yilda ieratikaning o‘rnini
        yanada soddaroq yozuv —{" "}
        <Term def="Yunoncha demotika — «xalqona». Qadimgi Misrning eng sodda, kundalik yozuvi.">demotika</Term> egalladi. Uning nomi yunoncha «xalqona»
        so‘zidan olingan, chunki u diniy emas, dunyoviy maqsadlarda ishlatilardi. Iyerogliflar, ieratika va demotika aslida bitta yozuv — ularni bir yozuvning
        turli shriftlari deyish ham mumkin.
      </p>
      <p>
        Uchala yozuv ham <strong>fonetik</strong>: belgilar asosan ingliz yoki o‘zbek alifbosidagi harflar kabi alohida tovushlarni bildiradi. Uch ming yildan
        ortiq vaqt davomida qadimgi misrliklar bu yozuvlardan hayotning barcha sohalarida foydalanishdi. So‘ng milodiy IV asr oxirida, bir avlod ichida, ular
        yo‘q bo‘lib ketdi. Sanasi aniq bo‘lgan oxirgi namunalar Fila orolida topilgan: ibodatxonadagi iyeroglif yozuv 394-yilda o‘yilgan, devorga tirnab
        yozilgan demotik matn esa 450-yilga oid.
      </p>
      <p>
        Misr yozuvlarining yo‘qolishiga xristianlikning tarqalishi sabab bo‘ldi. Cherkov Misrning butparastlik o‘tmishi bilan har qanday aloqani uzish uchun
        ularni taqiqladi. Qadimgi yozuvlar o‘rnini{" "}
        <Term def="Qadimgi Misr tilining so‘nggi bosqichi va uning yozuvi: 24 ta yunon harfi va demotikadan olingan 6 ta belgi.">kopt</Term> yozuvi egalladi:
        yunon alifbosining 24 harfi va yunon tilida yo‘q Misr tovushlari uchun demotikadan olingan 6 ta belgi. Kopt yozuvi shu qadar to‘liq hukmronlik qildiki,
        iyerogliflar, ieratika va demotikani o‘qish qobiliyati butunlay yo‘qoldi.
      </p>
      <p>
        Qadimgi Misr tili esa hali tirik edi va <strong>kopt tili</strong>ga aylandi. Lekin XI asrga kelib arab tilining tarqalishi bilan kopt tili ham,
        uning yozuvi ham kundalik hayotdan siqib chiqarildi. Misrning qadimgi saltanatlari bilan bog‘lovchi oxirgi til ipi uzildi. Fir’avnlar haqidagi
        rivoyatlarni o‘qish uchun zarur bilim yo‘qoldi.
      </p>

      <Lab title="Yozuvlar umri" hint="Shkalani suring yoki sanalardan birini bosing. Pushti fon — iyerogliflarni hech kim o‘qiy olmagan davr.">
        <ScriptLifespan />
      </Lab>

      <Callout kind="uz" title="bir asrda uch alifbo">
        O‘zbekistonda XX asrning o‘zida yozuv uch marta almashdi: arab yozuvidan 1920-yillar oxirida lotinga, 1940-yilda kirillga, 1993-yilda esa yana lotinga
        o‘tildi. Bugun ko‘p yoshlar bobolari yozgan eski kitoblarni o‘qiy olmaydi — til o‘sha, lekin yozuv boshqa. Misrda bu jarayon oxirigacha yetib bordi:
        avval yozuv, keyin til ham almashdi va o‘n to‘rt asr davomida qadimgi matnlarni hech kim o‘qiy olmadi.
      </Callout>
    </Section>
  );
}

export function KircherSection() {
  return (
    <Section id="kirxer" number="XIII" title="Kirxerning sehrli tarjimalari" lead="Noto‘g‘ri taxmin, obro‘li olim aytgani uchun, ikki asr hukm surdi.">
      <p>
        Iyerogliflarga qiziqish XVI asr oxirida yana uyg‘ondi. Rim papasi <strong>Sikst V</strong> shaharni yangi xiyobonlar tarmog‘i asosida qayta qurdi va
        har bir chorrahaga Misrdan keltirilgan obelisklarni o‘rnatdi. Olimlar ulardagi iyerogliflarni o‘qishga urinishdi. Ammo ularga bitta noto‘g‘ri faraz
        xalaqit berdi: hech kim iyerogliflar tovushlarni bildirishi mumkinligini tan olishni istamadi. Hamma ularni{" "}
        <Term def="Butun so‘z yoki g‘oyani bildiradigan rasm-belgi. Masalan, quyosh rasmi «quyosh» so‘zini anglatadi.">semagramma</Term>lar, ya’ni rasmli
        yozuv deb hisoblardi. Tovushni bildiradigan belgi —{" "}
        <Term def="Tovushni bildiradigan belgi. O‘zbek alifbosidagi harflar fonogrammalardir.">fonogramma</Term> haqida esa hech kim o‘ylamadi.
      </p>
      <p>
        1652-yilda nemis iyezuit rohibi <strong>Afanasiy Kirxer</strong> «Œdipus ægyptiacus» nomli talqinlar lug‘atini nashr etdi va uning yordamida
        g‘aroyib «tarjimalar» qildi. Bugun bilamizki, bir nechta iyeroglif shunchaki fir’avn <strong>Apriy</strong>ning ismini bildiradi. Kirxer esa ularni
        ilohiy Osirisning ne’matlari, muqaddas marosimlar va ruhlar zanjiri, Nil daryosining in’omlari haqidagi uzun va sirli jumla deb o‘qigan.
      </p>

      <Lab title="Rasmmi yoki tovush?" hint="Bitta kartushni ikki xil usulda o‘qib ko‘ring. Kirxer har bir belgiga rasm sifatida qaraydi, Shampolyon esa tovush sifatida.">
        <PictureVsSound />
      </Lab>

      <p>
        Bugun Kirxerning tarjimalari kulgili tuyuladi, lekin ular boshqa tadqiqotchilarga juda katta ta’sir ko‘rsatgan. Kirxer oddiy misrshunos emas edi. U
        kriptografiya haqida kitob yozgan, musiqali favvora qurgan, kinoning ajdodi — «sehrli fonar»ni ixtiro qilgan va Vezuviy vulqoni krateriga tushib,
        «vulqonshunoslikning otasi» unvonini olgan edi. Bu iyezuit rohib o‘z davrining eng hurmatli olimi hisoblanardi. Shuning uchun uning g‘oyalari
        misrshunoslarning ko‘p avlodlariga ta’sir qildi.
      </p>

      <Callout kind="life" title="mashhur odam aytdi — demak, to‘g‘ri?">
        Ijtimoiy tarmoqda millionlab obunachisi bor bloger biror «mo‘jizaviy» dori yoki parhez haqida gapirsa, ko‘pchilik tekshirmasdan ishonadi. Bloger
        boshqa sohada haqiqatan ham muvaffaqiyatli bo‘lishi mumkin, lekin bu uning har bir gapi to‘g‘ri degani emas. Kirxer ham shunday edi: vulqon, optika
        va musiqada buyuk, lekin iyerogliflarda adashgan. Uning obro‘si esa xatoni ikki asrga cho‘zdi.
      </Callout>
    </Section>
  );
}

export function RosettaSection() {
  return (
    <Section id="rozetta" number="XIV" title="Rozetta toshi: tarixdagi eng mashhur krib" lead="Bir xil matn — uch xil yozuvda.">
      <p>
        Kirxerdan bir yarim asr o‘tib, 1798-yil yozida qadimgi Misr yodgorliklari yana diqqat markaziga tushdi. <strong>Napoleon Bonapart</strong> bosqinchi
        armiyasi ortidan tarixchilar, olimlar va rassomlar guruhini yubordi. Askarlar bu olimlarni masxara qilib «pekines kuchuklari» deb atashardi, lekin ular
        ajoyib ish qilishdi: ko‘rgan hamma narsani xaritaga tushirishdi, chizishdi, ko‘chirishdi, o‘lchashdi va qayd etishdi.
      </p>
      <p>
        1799-yilda frantsuz olimlari arxeologiya tarixidagi eng mashhur toshga duch kelishdi. Uni Nil deltasidagi <strong>Rozetta</strong> (Rashid) shahrida,
        Jyulyen qal’asida turgan askarlar topgan edi. Askarlarga qal’ani kengaytirish uchun qadimgi devorni buzish topshirilgan edi. Devorga g‘aroyib yozuvli
        tosh qorishtirib qurilgan ekan: unda bir xil matn uch marta — <strong>yunon tilida, demotikada va iyerogliflarda</strong> o‘yilgan edi.
      </p>
      <p>
        Rozetta toshi 3-bobdagi{" "}
        <Term def="Shifrmatnning ma’lum bir qismiga to‘g‘ri keladi deb taxmin qilingan ochiq matn parchasi. Bletchli-parkda Enigmani buzishda ishlatilgan.">krib</Term>
        larga o‘xshardi. Bletchli-park kod buzuvchilari kriblar yordamida Enigmani ochgan edi. Bu yerda bemalol o‘qiladigan yunoncha matn ochiq matn vazifasini
        o‘tardi, demotik va iyeroglif matnlar esa shifrmatn edi. Tosh qadimgi Misr belgilari sirini ochish kaliti bo‘lishi mumkin edi.
      </p>
      <p>
        Olimlar toshning ahamiyatini darhol tushunishdi va uni Qohiradagi Milliy institutga yuborishdi. Ammo jiddiy tadqiqot boshlanmasidan oldin frantsuz
        armiyasi ingliz qo‘shinlari oldida yengilish arafasida ekani ma’lum bo‘ldi. Frantsuzlar toshni Qohiradan nisbatan xavfsizroq Iskandariyaga olib
        ketishdi. Taqdirning kinoyasini qarangki, taslim bo‘lish shartnomasining XVI moddasiga ko‘ra Iskandariyadagi barcha qadimiy buyumlar inglizlarga,
        Qohiradagilar esa Fransiyaga berildi. 1802-yilda bebaho qora tosh (bo‘yi taxminan 1,2 metr, og‘irligi 700 kilogrammdan ortiq) Portsmutga jo‘natildi va
        o‘sha yili Britaniya muzeyiga joylashtirildi. U hozir ham o‘sha yerda.
      </p>

      <Lab title="Rozetta toshi" hint="Toshning qismlarini bosing. Iyeroglif qismidagi yonib-o‘chayotgan oval halqalar — kartushlar. Ularni bosib, yunoncha matnda qaysi so‘zga to‘g‘ri kelishini ko‘ring.">
        <RosettaStone />
      </Lab>

      <p>
        Yunoncha matn tarjima qilingach, toshda miloddan avvalgi 196-yilda Misr ruhoniylarining umumiy kengashi chiqargan farmon yozilgani aniqlandi. Unda
        fir’avn <strong>Ptolemey</strong> Misr xalqiga ko‘rsatgan yaxshiliklar va buning evaziga ruhoniylar unga ko‘rsatgan izzat-ikromlar sanab o‘tilgan.
        Masalan, butun mamlakat ibodatxonalarida har yili besh kun davomida Ptolemey sharafiga bayram o‘tkazilishi va unda gulchambarlar taqilib, qurbonliklar
        qilinishi aytilgan.
      </p>
      <p>Agar qolgan ikki yozuvda ham aynan shu farmon bo‘lsa, demotika va iyerogliflarni o‘qish oson bo‘lib tuyulardi. Lekin uchta jiddiy to‘siq bor edi.</p>
      <ol className="my-6 list-decimal space-y-3 pl-6">
        <li>
          <strong>Shikastlar.</strong> Yunoncha matnning 54 qatoridan oxirgi 26 tasi shikastlangan. Demotikaning 32 qatoridan birinchi 14 tasining boshi buzilgan.
          Iyeroglif qismi eng yomon ahvolda: qatorlarning yarmi butunlay yo‘q, qolgan 14 tasi ham chala.
        </li>
        <li>
          <strong>Tovushlar noma’lum.</strong> Ikkala Misr yozuvi ham kamida sakkiz asrdan beri hech kim gapirmaydigan qadimgi Misr tilini ifodalaydi. Yunoncha
          so‘zlarga mos Misr belgilarini topish mumkin edi, lekin bu so‘zlar qanday talaffuz qilinganini bilib bo‘lmasdi. Talaffuzni bilmay turib esa belgilarning
          tovush qiymatini aniqlash imkonsiz edi.
        </li>
        <li>
          <strong>Kirxerning merosi.</strong> Olimlar hamon Misr yozuvini tovushlar emas, butun g‘oyalarni bildiruvchi semagrammalar deb o‘ylashardi. Shuning
          uchun iyerogliflarni fonetik o‘qishga urinish ko‘pchilikning xayoliga ham kelmasdi.
        </li>
      </ol>

      <Callout kind="life" title="tarjima dasturlari">
        Onlayn tarjimon inglizcha gapni qanday qilib o‘zbekchaga o‘giradi? Zamonaviy tizimlar millionlab «Rozetta toshlari»dan o‘rganadi: bir xil matnning turli
        tillardagi nusxalaridan — xalqaro tashkilotlar hujjatlari, ko‘p tilli saytlar, tarjima qilingan kitoblardan. Qaysi so‘z qaysi so‘zga mos kelishini
        dastur xuddi Rozetta toshidagi kabi solishtirib topadi. Shuning uchun parallel matnlar kam bo‘lgan tillarda tarjima sifati ham pastroq.
      </Callout>
    </Section>
  );
}

export function YoungSection() {
  return (
    <Section id="yang" number="XV" title="«Fenomen» Yang va kartush" lead="Tovushlarni birinchi bo‘lib topdi — lekin o‘ziga ishonmadi.">
      <p>
        Iyerogliflar rasmli yozuv degan xurofotga birinchilardan bo‘lib shubha qilgan olim ingliz vunderkindi va ensiklopedist <strong>Tomas Yang</strong>{" "}
        edi. U 1773-yilda Somersetdagi Milverton shahrida tug‘ilgan va ikki yoshida bemalol o‘qiy olgan. O‘n to‘rt yoshida yunon, lotin, frantsuz, italyan,
        ibroniy, xaldey, suriya, samariy, arab, fors, turk va efiop tillarini o‘rgangan edi. Kembrijdagi Emmanuel kollejida uning iqtidori «Fenomen Yang»
        laqabini keltirdi.
      </p>
      <p>
        Kembrijda u tibbiyotni o‘qidi, lekin aytishlaricha, uni bemorlar emas, faqat kasalliklar qiziqtirardi. Asta-sekin u davolashdan ko‘ra ilmiy
        tadqiqotga ko‘proq berildi. Inson ko‘zi qanday ishlashini tushuntirish uchun bir qator ajoyib tajribalar o‘tkazdi. Ranglarni idrok etish uch xil
        retseptor bilan bog‘liqligini, ularning har biri uchta asosiy rangdan biriga sezgir ekanini aniqladi. Optikaga qiziqishi uni fizikaga olib keldi:
        yorug‘likning to‘lqin nazariyasi haqida mumtoz maqola yozdi, suv ko‘tarilishlari uchun yangi tushuntirish berdi, «energiya» tushunchasiga rasmiy ta’rif
        berdi va elastiklik haqida muhim ishlar e’lon qildi. Yangning aqli shu qadar tez qiziqib qolardiki, u bir masalani oxiriga yetkazmay turib, boshqasiga
        o‘tib ketardi.
      </p>

      <Callout kind="life" title="yigirmata ochiq tab">
        Brauzerda yigirmata tab ochiq, uchta onlayn kurs boshlangan-u, birortasi tugamagan — tanish holatmi? Yang ham shunday edi, faqat uning «tablari»
        optika, tibbiyot, fizika va qadimgi tillar edi. Hamma narsaga qiziqish ajoyib fazilat. Lekin ba’zan buyuk kashfiyot bitta masalada oxirigacha
        o‘tirishni talab qiladi.
      </Callout>

      <p>
        Yang Rozetta toshi haqida eshitgach, bu jumboq unga tinchlik bermadi. 1814-yil yozida u har yilgidek dengiz bo‘yidagi Uorting kurortiga ta’tilga ketdi
        va o‘zi bilan uchala yozuvning nusxasini oldi. Uning kashfiyoti oval halqa ichiga olingan bir guruh iyerogliflarga e’tibor qaratganida yuz berdi. Bu
        halqa <Term def="Fir’avn yoki malikaning ismi yozilgan oval halqa. Fransuzcha cartouche — «patron, gilza» so‘zidan.">kartush</Term> deb ataladi.
      </p>
      <p>
        Yang bu iyerogliflar juda muhim narsani bildirgani uchun halqaga olingan, deb taxmin qildi. Ehtimol, bu fir’avn Ptolemeyning ismi edi — chunki
        yunoncha matnda Ptolemaios ismi tilga olingan. Agar shunday bo‘lsa, Yang mos iyerogliflarning tovushini aniqlay olardi: fir’avnning ismi qaysi tilda
        bo‘lmasin, taxminan bir xil talaffuz qilinadi.
      </p>
      <p>
        Ptolemey kartushi Rozetta toshida olti marta uchraydi: ba’zan oddiy, ba’zan esa uzunroq, bezakli shaklda. Yang uzun shakl — unvonlar qo‘shilgan ism deb
        hisoblab, oddiy shakldagi belgilarga e’tibor qaratdi va har bir iyeroglif uchun tovush taxmin qildi. U buni bilmasa ham, belgilarning ko‘pchiligiga
        to‘g‘ri tovush qiymatini topgan edi. Omadi ham kelgan edi: birinchi ikki iyeroglif ustma-ust joylashgan bo‘lib, Yang ularni to‘g‘ri tartibda o‘qigan.
        Kotiblar bo‘sh joy qoldirmaslik va chiroyli ko‘rinish uchun ba’zan belgilarni ustma-ust yoki hatto teskari tartibda yozishgan. Keyin Yang Karnak
        ibodatxonasidan ko‘chirilgan yozuvda Ptolemeylar sulolasidan bo‘lgan malika <strong>Berenika</strong>ning ismini topdi va o‘sha usulni qo‘lladi.
      </p>

      <Lab title="Yangning jadvali" hint="Ikki kartushda Yang taxmin qilgan tovushlarni haqiqiy qiymatlar bilan solishtiring. Belgini yoki jadval qatorini bosing.">
        <YoungTable />
      </Lab>

      <p>
        Ikki kartushdagi iyerogliflarning yarmini Yang mutlaqo to‘g‘ri aniqlagan, yana chorakini qisman to‘g‘ri topgan edi. U malika va ma’budalar ismidan
        keyin qo‘yiladigan ayollik belgisini ham to‘g‘ri aniqladi. Ikkala kartushda ham bir xil belgining «i» deb o‘qilishi uning to‘g‘ri yo‘lda ekanini
        ko‘rsatishi va ishni davom ettirishga ishonch berishi kerak edi. Ammo ish birdan to‘xtadi.
      </p>
      <p>
        Aftidan, Yang Kirxerning iyerogliflar ramziy degan nazariyasini juda hurmat qilgan va uni buzishga jur’at etmagan. U o‘zining fonetik kashfiyotlarini
        shunday izohladi: Ptolemeylar Iskandar Zulqarnaynning sarkardasi Lagdan tarqalgan, ya’ni ular chet elliklar edi. Iyerogliflarning an’anaviy
        ro‘yxatida ularning ismlari uchun tayyor belgi bo‘lmagani sababli, ular tovushlar bilan harflab yozilgan bo‘lishi kerak. Yang buni Yevropada endigina
        o‘rganila boshlagan xitoy yozuviga qiyosladi: xitoylar ham chet el ismlarini yozganda belgilarni ma’nosi uchun emas, tovushi uchun ishlatib, maxsus
        belgi bilan ajratib qo‘yishadi.
      </p>
      <p>
        Yang o‘z yutuqlarini «bir necha bo‘sh soatning ermagi» deb atadi. U iyerogliflarga qiziqishni yo‘qotdi va ishini 1819-yilda «Britannika
        ensiklopediyasi»ning qo‘shimcha jildi uchun yozgan maqolasida yakunladi.
      </p>
    </Section>
  );
}
