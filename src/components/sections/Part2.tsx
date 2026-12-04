import { BruteForce } from "@/components/interactive/BruteForce";
import { CaesarWheel } from "@/components/interactive/CaesarWheel";
import { KeyAlgorithmFlow } from "@/components/interactive/KeyAlgorithmFlow";
import { KeywordCipher } from "@/components/interactive/KeywordCipher";
import { PairCipher } from "@/components/interactive/PairCipher";
import { Permutations } from "@/components/interactive/Permutations";
import { RailFence } from "@/components/interactive/RailFence";
import { Scytale } from "@/components/interactive/Scytale";
import { SecretWritingTree } from "@/components/interactive/SecretWritingTree";
import { TranspVsSubst } from "@/components/interactive/TranspVsSubst";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Cryptography() {
  return (
    <Section
      id="kriptografiya"
      number="III"
      title="Kriptografiya: ma’noni yashirish san’ati"
      lead="Xabarni yashirish shart emas — uni tushunib bo‘lmaydigan qilish kifoya."
    >
      <p>
        Shu sababli steganografiya bilan yonma-yon{" "}
        <Term def="Yunoncha kryptos — «yashirin». Xabarning borligini emas, ma’nosini yashirish san’ati.">
          kriptografiya
        </Term>{" "}
        ham rivojlandi. Uning maqsadi — xabarning borligini emas, <strong>ma’nosini</strong>{" "}
        yashirish. Bu jarayon shifrlash deb ataladi. Xabar jo‘natuvchi va qabul qiluvchi oldindan
        kelishib olgan qoida bo‘yicha chalkashtiriladi. Qabul qiluvchi shu qoidani teskari tartibda
        qo‘llab, xabarni tiklaydi. Dushman esa xabarni ushlab olsa ham, qoidani bilmasa, undan hech
        narsa tushunmaydi.
      </p>

      <Callout kind="life" title="kundalik misolida">
        <b>Steganografiya</b> — kundaligingizni matras ostiga yashirish. <b>Kriptografiya</b> —
        kundalikni stol ustida qoldirish, lekin uni faqat siz tushunadigan «tilda» yozish. Eng ishonchli
        yo‘l — ikkalasini birga qo‘llash. Meri Styuart aynan shunday qilgan — buni keyinroq ko‘ramiz.
      </Callout>

      <Lab title="Maxfiy yozuv daraxti" hint="Maxfiy yozuv qanday tarmoqlarga bo‘linadi? Har bir tugunni bosib ko‘ring.">
        <SecretWritingTree />
      </Lab>

      <h3>Transpozitsiya: harflar raqsi</h3>
      <p>
        Kriptografiya ikki asosiy tarmoqqa bo‘linadi: transpozitsiya va almashtirish.{" "}
        <Term def="Harflarning o‘zi o‘zgarmaydi, faqat ularning o‘rni almashtiriladi — anagramma kabi.">
          Transpozitsiyada
        </Term>{" "}
        harflar shunchaki qayta joylashtiriladi, natijada anagramma hosil bo‘ladi. Juda qisqa xabar
        uchun bu usul ishonchsiz: uchta harfni atigi oltita usulda joylashtirish mumkin. Lekin harflar
        ko‘paygan sari variantlar soni portlashdek o‘sadi — bir necha o‘nta harfdan iborat oddiy jumla
        uchun ham barcha joylashuvlarni tekshirish butun insoniyatga koinot umridan ko‘p vaqt oladi.
      </p>

      <Lab title="Anagrammalar portlashi" hint="Harflar sonini oshirib, variantlar qanday o‘sishini kuzating.">
        <Permutations />
      </Lab>

      <Callout kind="fact" title="kartalar dastasi">
        52 ta o‘yin kartasini yaxshilab aralashtirsangiz, hosil bo‘lgan tartib, ehtimol, butun insoniyat
        tarixida hech qachon bo‘lmagan: 52! ≈ 8 × 10⁶⁷ — bu Yer sayyorasidagi barcha atomlar sonidan
        ham ko‘p.
      </Callout>

      <p>
        Biroq bu yerda tuzoq bor. Agar harflar hech qanday tizimsiz, tasodifiy aralashtirilsa, xabarni
        dushman ham, qabul qiluvchining o‘zi ham tiklay olmaydi. Transpozitsiya ishlashi uchun harflar
        oldindan kelishilgan, sodda, lekin sir tutilgan qoida asosida joylashtirilishi kerak. Masalan,
        «panjara» (ingl. <em>rail fence</em>) shifrida xabar harflari navbatma-navbat ikki qatorga
        yoziladi, so‘ng pastki qator yuqori qator ortidan qo‘shiladi.
      </p>

      <Lab title="Panjara shifri" hint="O‘z xabaringizni yozing va bosqichma-bosqich shifrlang.">
        <RailFence />
      </Lab>

      <h3>Spartaliklarning skitalasi</h3>
      <p>
        Transpozitsiyaning yana bir ko‘rinishi — tarixdagi birinchi harbiy shifrlash qurilmasi,
        miloddan avvalgi V asrga oid spartaliklarning <strong>skitalasi</strong>. Bu — atrofiga charm
        yoki pergament tasma o‘raladigan yog‘och tayoq. Jo‘natuvchi xabarni tayoq bo‘ylab yozadi, so‘ng
        tasmani yechadi — endi unda ma’nosiz harflar qatori qoladi. Chopar ba’zan tasmani kamar qilib
        taqib, harflarni ichki tomonga yashirgan — bu qo‘shimcha steganografik hiyla edi. Xabarni
        o‘qish uchun qabul qiluvchi tasmani <em>xuddi shunday yo‘g‘onlikdagi</em> tayoqqa o‘raydi.
      </p>
      <p>
        Miloddan avvalgi 404-yilda spartalik sarkarda Lisandr huzuriga Forsdan yo‘lga chiqqan beshta
        choparning yagona tirik qolgani — yarador va holdan toygan holda yetib keldi. U kamarini
        Lisandrga uzatdi. Lisandr uni o‘z skitalasiga o‘rab, fors satrapi Farnabaz unga hujum qilmoqchi
        ekanini bildi. Oldindan tayyorlangan Lisandr hujumni muvaffaqiyatli qaytardi.
      </p>

      <Lab title="Skitala" hint="Tayoq yo‘g‘onligini o‘zgartiring. Qachon tasmadagi harflar ma’noli xabarga aylanadi?">
        <Scytale />
      </Lab>
    </Section>
  );
}

export function Substitution() {
  return (
    <Section
      id="almashtirish"
      number="IV"
      title="Almashtirish shifri: harflar niqob taqadi"
      lead="Harf o‘z joyida qoladi, lekin boshqa qiyofaga kiradi."
    >
      <p>
        Transpozitsiyaning muqobili —{" "}
        <Term def="Har bir harf o‘z joyida qoladi, lekin boshqa harf, son yoki belgi bilan almashtiriladi.">
          almashtirish
        </Term>
        . Bu usulning eng qadimgi tavsiflaridan biri milodiy IV asrda hind olimi Vatsyayana yozgan,
        ammo ancha qadimgi qo‘lyozmalarga asoslangan «Kamasutra» asarida uchraydi. Unda o‘rganish
        tavsiya etilgan 64 ta san’at sanab o‘tilgan: pazandachilik, kiyinish, atir tayyorlash, shuningdek
        shaxmat, kitob muqovalash va duradgorlik. Ro‘yxatdagi 45-san’at — maxfiy yozuv. Tavsiya
        etilgan usullardan biri: alifbo harflarini tasodifiy juftlarga ajratib, xabardagi har bir
        harfni o‘z jufti bilan almashtirish.
      </p>

      <Lab title="Juft harflar shifri" hint="Harflar juft-juft bog‘langan. Xabar yozing — har bir harf o‘z jufti bilan almashadi.">
        <PairCipher />
      </Lab>

      <p>
        Bu — almashtirish shifri: <Term def="Shifrlashdan oldingi asl xabar. Odatda kichik harflarda yoziladi.">ochiq matndagi</Term>{" "}
        har bir harf boshqa harf bilan almashtirilib,{" "}
        <Term def="Shifrlangandan keyingi, begona uchun ma’nosiz ko‘rinadigan xabar. Odatda KATTA harflarda yoziladi.">
          shifrmatn
        </Term>{" "}
        hosil qilinadi. Shunday qilib, ikki usul bir-birini to‘ldiradi:{" "}
        <strong>transpozitsiyada</strong> harf o‘z «shaxsini» saqlab, joyini o‘zgartiradi;{" "}
        <strong>almashtirishda</strong> esa joyini saqlab, «shaxsini» o‘zgartiradi.
      </p>

      <Lab title="Bir so‘z — ikki usul" wide={false}>
        <TranspVsSubst />
      </Lab>

      <Callout kind="term" title="Ochiq matn va shifrmatn">
        Kriptograflarning odati bo‘yicha <b>ochiq matn</b> kichik harflarda (<code>salom</code>),{" "}
        <b>shifrmatn</b> esa KATTA harflarda (<code>VDORP</code>) yoziladi. Xuddi shunday,{" "}
        <b>ochiq alifbo</b> — asl harflar qatori, <b>shifr alifbosi</b> — ularning o‘rniga qo‘yiladigan
        harflar qatori. Bu sahifada ham shu qoidaga amal qilamiz.
      </Callout>

      <h3>Yuliy Sezarning shifri</h3>
      <p>
        Almashtirishning harbiy maqsadda qo‘llanilishi haqidagi ilk hujjatli ma’lumot Yuliy Sezarga
        tegishli. U qamalda qolgan Tsitseronga rim harflari yunon harflari bilan almashtirilgan xat
        yuborgan — xat nayzaga bog‘lanib, lager devori ortiga uloqtirilgan. Rim tarixchisi Svetoniyning
        yozishicha, Sezar yana bir usuldan muntazam foydalangan:{" "}
        <strong>har bir harfni alifboda undan uch pozitsiya keyingi harf</strong> bilan almashtirgan.
      </p>
      <p>
        Ochiq alifbo ustiga shifr alifbosi qo‘yilsa, u uch pozitsiyaga siljigani ko‘rinadi. Shuning uchun
        bu usul <strong>Sezar siljitish shifri</strong> yoki oddiygina Sezar shifri deb ataladi.{" "}
        <Term def="Har bir harf boshqa harf yoki belgi bilan almashtiriladigan har qanday kriptografik usul.">
          Shifr
        </Term>{" "}
        so‘zi esa har bir harf boshqa harf yoki belgi bilan almashtiriladigan har qanday usulni anglatadi.
      </p>

      <Lab title="Sezar diski" hint="Ichki diskni aylantiring (siljish) va xabar yozing. Tashqi halqa — ochiq alifbo, ichki halqa — shifr alifbosi.">
        <CaesarWheel />
      </Lab>

      <Callout kind="life" title="Sezar shifri atrofimizda">
        <p>
          Bolaligingizda do‘stingiz bilan «har bir harf o‘rniga alifboda keyingisini yozamiz» deb
          kelishganmisiz? Bu — Sezar shifrining 1 qadamli varianti!
        </p>
        <p>
          Internet forumlarida esa hanuzgacha <b>ROT13</b> ishlatiladi — 13 qadamlik Sezar shifri. Kino
          syujetini «spoyler»dan yashirish uchun qulay: ikki marta qo‘llansa, matn asl holiga qaytadi
          (13 + 13 = 26).
        </p>
      </Callout>
    </Section>
  );
}

export function KeySection() {
  return (
    <Section
      id="kalit"
      number="V"
      title="Algoritm, kalit va kalit so‘z"
      lead="Qulf qanday ishlashini hamma bilishi mumkin — sir faqat kalitda."
    >
      <p>
        Svetoniy faqat uch qadamli siljishni tilga oladi, lekin 1 dan 25 gacha istalgan siljish bilan
        25 xil shifr yasash mumkin. Agar shifr alifbosini faqat siljitish bilan cheklamay, ochiq
        alifboning <em>istalgan</em> qayta joylashuvi bo‘lishiga ruxsat bersak, turli shifrlar soni
        aqlga sig‘maydigan darajaga yetadi: 26! ≈ <strong>4 × 10²⁶</strong>.
      </p>
      <p>
        Har bir shifrni ikki qismga ajratib tushunish mumkin:{" "}
        <Term def="Umumiy shifrlash usuli, retsepti. Masalan: «har bir harfni shifr alifbosidagi harf bilan almashtir».">
          algoritm
        </Term>{" "}
        — umumiy shifrlash usuli, va{" "}
        <Term def="Aniq bir shifrlashning tafsilotlarini belgilovchi sir. Masalan, Sezar shifrida — siljish soni.">
          kalit
        </Term>{" "}
        — aniq bir shifrlashning tafsilotlarini belgilovchi sir. Bizning misolda algoritm: «ochiq
        alifbodagi har bir harfni shifr alifbosidagi harf bilan almashtir». Kalit esa: «aynan qaysi shifr
        alifbosi ishlatiladi».
      </p>

      <Lab title="Algoritm + kalit" hint="Ali Boburga xabar yuboradi. Ayg‘oqchi algoritmni biladi, lekin kalitni bilmaydi.">
        <KeyAlgorithmFlow />
      </Lab>

      <p>
        Ushlab olingan xabarni o‘rganayotgan dushman algoritmni taxmin qilishi mumkin, ammo aniq kalitni
        bilmaydi. Kalit jo‘natuvchi va qabul qiluvchi o‘rtasida qattiq sir tutilsa, dushman xabarni ocha
        olmaydi. Kalitning algoritmdan muhimroq ekani — kriptografiyaning abadiy tamoyili. Uni 1883-yilda
        gollandiyalik tilshunos Ogyust Kerkxofs «Harbiy kriptografiya» kitobida aniq ifodalagan:{" "}
        <strong>
          kriptotizimning xavfsizligi algoritmning sirligiga emas, faqat kalitning sirligiga tayanishi
          kerak.
        </strong>
      </p>

      <Callout kind="life" title="Kerkxofs tamoyili hayotda">
        Uyingiz eshigidagi qulf qanday ishlashini istalgan chilangar biladi — ishlab chiqaruvchi buni sir
        tutmaydi. Lekin <b>sizning kalitingiz</b> noyob. Xuddi shunday, bugun banklar va messenjerlarda
        ishlatiladigan AES kabi shifrlash algoritmlari butun dunyoga ochiq e’lon qilingan, ularni minglab
        mutaxassislar tekshirib chiqqan. Xavfsizlik faqat kalitga bog‘liq.
      </Callout>

      <h3>Kalitlar qancha ko‘p bo‘lsa, shuncha yaxshi</h3>
      <p>
        Kalitni sir tutishdan tashqari, xavfsiz tizimda mumkin bo‘lgan kalitlar soni ham juda katta bo‘lishi
        kerak. Sezar shifri bu jihatdan zaif: atigi 25 ta kalit. Dushman algoritm Sezar shifri ekanini
        taxmin qilsa, 25 ta variantni sinab chiqishi kifoya. Umumiy almashtirishda esa kalitlar soni 4 ×
        10²⁶ ga yetadi. Har soniyada bitta kalitni tekshiradigan odamga ularning hammasini ko‘rib chiqish
        uchun koinot umridan taxminan milliard marta ko‘p vaqt kerak bo‘ladi. Barcha kalitlarni birma-bir
        sinash{" "}
        <Term def="Ingl. brute-force attack. Hech qanday aql ishlatmay, barcha mumkin bo‘lgan kalitlarni birma-bir sinab ko‘rish.">
          to‘liq saralash hujumi
        </Term>{" "}
        deb ataladi.
      </p>

      <Lab title="To‘liq saralash hujumi" hint="Sezar shifrini barcha kalitlar bilan sinab ko‘ring, so‘ng kalitlar fazolarini taqqoslang.">
        <BruteForce />
      </Lab>

      <Callout kind="life" title="velosiped qulfi va PIN-kod">
        Velosipeddagi 3 raqamli qulfda atigi 1000 ta kombinatsiya bor — sabrli o‘g‘ri ularning hammasini
        yarim soatda aylantirib chiqadi. Shuning uchun telefoningiz bir necha marta noto‘g‘ri PIN-koddan
        so‘ng o‘zini vaqtincha qulflaydi: to‘liq saralashga imkon bermaslik uchun.
      </Callout>

      <p>
        Demak, umumiy almashtirish shifri ikki muhim fazilatga ega: kalitni (26 harfning yangi tartibini)
        aytish va eslab qolish oson, ammo uni saralab topish deyarli imkonsiz.
      </p>

      <h3>Kalit so‘z</h3>
      <p>
        Kalitni yanada soddalashtirish mumkin — agar kalitlar sonining ozgina kamayishiga rozi bo‘lsak.
        Alifboni tasodifiy aralashtirish o‘rniga jo‘natuvchi{" "}
        <Term def="Shifr alifbosini yasash uchun yodlab olinadigan so‘z yoki ibora. Takroriy harflar tashlab yuboriladi.">
          kalit so‘z
        </Term>{" "}
        yoki ibora tanlaydi. Bo‘sh joylar va takrorlanuvchi harflar olib tashlanadi, hosil bo‘lgan qator shifr
        alifbosining boshiga yoziladi, qolgan harflar esa alifbo tartibida davom ettiriladi.
      </p>

      <Lab title="Kalit so‘zdan shifr alifbosi" hint="Kalit so‘zni o‘zgartiring — shifr alifbosi qanday qayta tuzilishini kuzating.">
        <KeywordCipher />
      </Lab>

      <p>
        Bu usulning afzalligi — kalit so‘zni yodlab olish oson. Agar shifr alifbosi qog‘ozga yozib qo‘yilsa,
        dushman uni qo‘lga kiritib, barcha xabarlarni o‘qishi mumkin. Yodda saqlangan kalitni esa o‘g‘irlash
        ancha qiyin.
      </p>

      <Callout kind="life" title="parol saqlash">
        Parolni monitor chetiga yopishtirilgan qog‘ozga yozib qo‘yish — shifr alifbosini cho‘ntakda olib
        yurish bilan barobar. Eslab qolish oson, ammo begonalar taxmin qila olmaydigan ibora tanlash — ming
        yillik maslahat.
      </Callout>

      <p>
        Shu fazilatlari tufayli almashtirish shifri birinchi ming yillik davomida hukmronlik qildi va
        ko‘pchilik uni buzib bo‘lmaydi, deb hisoblardi. Ammo bir kun shifr buzuvchilar barcha kalitlarni
        sinamasdan, <strong>qisqa yo‘l</strong> topishdi — milliardlab yillar o‘rniga bir necha daqiqa.
        Bu kashfiyot Sharqda, til, statistika va diniy ilm kesishgan joyda tug‘ildi.
      </p>
    </Section>
  );
}
