import { CryptanalysisPuzzle } from "@/components/interactive/CryptanalysisPuzzle";
import { FrequencyChart } from "@/components/interactive/FrequencyChart";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const KINDI_STEPS = [
  {
    t: "Namuna matnni sanang",
    d: "Shifrlangan xabar qaysi tilda ekanini bilsangiz, o‘sha tildagi bir varaqcha oddiy matnni oling va har bir harf necha marta uchrashini sanang. Eng ko‘p uchraganini «birinchi», keyingisini «ikkinchi» deb belgilang.",
  },
  {
    t: "Shifrmatnni sanang",
    d: "Shifrmatndagi belgilarni ham xuddi shunday sanab, uchrash soni bo‘yicha tartiblang.",
  },
  {
    t: "Mos qo‘ying",
    d: "Shifrmatnda eng ko‘p uchragan belgini «birinchi» harf bilan, ikkinchisini «ikkinchi» harf bilan almashtiring — va shu tariqa davom eting.",
  },
];

export function Arabs() {
  return (
    <Section
      id="arablar"
      number="VI"
      title="Arab kriptoanalitiklari"
      lead="Bag‘dod, IX asr: harflarni sanash g‘oyasi ming yillik shifrlarni yiqitdi."
    >
      <p>
        VII asrda vujudga kelgan islom tez orada ulkan hududga yoyildi, 750-yilda esa Abbosiylar
        xalifaligi bilan islom sivilizatsiyasining <strong>oltin davri</strong> boshlandi. Abbosiylar
        bosqinchilikdan ko‘ra tartibli va farovon davlat qurishga e’tibor berishdi: savdo va hunarmandchilik
        gulladi, ilm-fan rivojlandi. «Algebra», «alkali», «zenit» kabi atamalar arab tilidan kirib kelgani
        — shu davr merosining yorqin izi.
      </p>
      <p>
        Bunday davlatni boshqarish uchun ishonchli aloqa kerak edi. Amaldorlar nafaqat davlat sirlarini,
        balki soliq hujjatlarini ham shifrlashgan; kotiblar uchun yozilgan qo‘llanmalarda kriptografiyaga
        maxsus boblar ajratilgan. Ular asosan{" "}
        <Term def="Butun xabar uchun bitta shifr alifbosi (harflar, belgilar yoki ikkalasi aralash) ishlatiladigan almashtirish shifri.">
          monoalifboli almashtirish shifri
        </Term>{" "}
        ishlatishgan — shu paytgacha ko‘rgan barcha almashtirish shifrlarimiz shu turkumga kiradi.
      </p>
      <p>
        Lekin arab olimlarining asl xizmati boshqa edi: ular shifrlarni yaratibgina qolmay, ularni{" "}
        <strong>buzishni</strong> ham o‘rganishdi. Boshqacha aytganda, ular{" "}
        <Term def="Kalitni bilmasdan turib shifrlangan xabarni ochish ilmi. Bu bilan shug‘ullanuvchi — kriptoanalitik.">
          kriptoanaliz
        </Term>{" "}
        ilmini ixtiro qilishdi. Kriptograf yangi shifrlash usulini o‘ylab topsa, kriptoanalitik uning zaif
        joyini qidiradi.
      </p>

      <Callout kind="life" title="qulf ustasi va qulf ochuvchi">
        Kriptograf — qulf yasovchi usta, kriptoanalitik — kalitsiz qulf ochuvchi usta. Bugun banklar va
        texnologiya kompaniyalari maxsus «oq xakerlar»ni yollab, o‘z tizimlarini buzib ko‘rishni so‘rashadi —
        zaiflikni dushmandan oldin topish uchun.
      </Callout>

      <h3>Nega aynan Bag‘dodda?</h3>
      <p>
        Kriptoanaliz paydo bo‘lishi uchun jamiyat matematika, statistika va tilshunoslikda yuqori darajaga
        chiqqan bo‘lishi kerak edi. Islom ilm olishni har bir musulmonning burchi deb bilardi, Abbosiylar
        farovonligi esa olimlarga vaqt va mablag‘ berardi. Misr, Bobil, Hind, Xitoy, fors, yunon va boshqa
        xalqlarning kitoblari arab tiliga tarjima qilindi. 815-yilda xalifa al-Ma’mun Bag‘dodda{" "}
        <strong>Bayt ul-Hikma</strong> — «Hikmat uyi» deb nomlangan kutubxona va tarjima markazini tashkil
        etdi.
      </p>

      <Callout kind="uz" title="al-Xorazmiy">
        Bayt ul-Hikmaning eng mashhur olimlaridan biri — xorazmlik <b>Muhammad ibn Muso al-Xorazmiy</b>.
        Uning kitobi nomidagi «al-jabr» so‘zidan «algebra» atamasi kelib chiqqan, ismining lotincha
        talaffuzi esa «algoritm» so‘ziga aylangan. Ya’ni shifrlashning asosiy tushunchalaridan biri —
        «algoritm» so‘zining ildizi bizning yurtimizga borib taqaladi. Pastdagi amaliy mashg‘ulotda ham
        uning ismi yashiringan!
      </Callout>

      <p>
        Hal qiluvchi turtki kutilmagan joydan — diniy ilmdan keldi. Basra, Kufa va Bag‘doddagi olimlar
        Qur’on oyatlarining nozil bo‘lish tartibini aniqlash uchun ulardagi so‘zlarning chastotasini
        sanashgan, hadislarning haqiqiyligini tekshirish uchun esa so‘z va gap tuzilishini tahlil qilishgan.
        Tahlil so‘zlardan harflarga tushganda, ular muhim narsani payqashdi:{" "}
        <strong>ba’zi harflar boshqalariga qaraganda ancha ko‘p uchraydi</strong>. Arab tilida «alif» va
        «lom» eng ko‘p uchraydi (qisman «al-» artikli tufayli), «jim» esa ulardan taxminan o‘n barobar kam.
      </p>

      <h3>Al-Kindiy va chastotalar tahlili</h3>
      <p>
        Bu kuzatuvni shifr buzish quroliga aylantirgan usulning ma’lum bo‘lgan eng qadimgi tavsifi IX asr
        olimi <strong>Abu Yusuf Ya’qub ibn Ishoq al-Kindiy</strong>ga tegishli. «Arablar faylasufi» deb nom
        olgan bu olim tibbiyot, astronomiya, matematika, tilshunoslik va musiqaga oid 290 ta kitob yozgan.
        Uning kriptografik xabarlarni ochish haqidagi risolasi faqat 1987-yilda Istanbuldagi Sulaymoniya
        arxivida qayta topilgan. Usulning mohiyati uch qadamdan iborat (erkin bayon):
      </p>

      <Reveal>
        <ol className="my-8 grid gap-4 font-sans sm:grid-cols-3">
          {KINDI_STEPS.map((s, i) => (
            <li key={s.t} className="relative rounded-xl border border-gold/30 bg-paper-2/60 p-5">
              <span className="absolute -top-4 left-5 flex h-8 w-8 items-center justify-center rounded-full bg-crimson font-display text-lg font-bold text-paper">
                {i + 1}
              </span>
              <p className="mt-2 font-semibold text-ink">{s.t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <p>
        Ingliz tilida eng ko‘p uchraydigan harf — <b>e</b>, keyin <b>t</b> va <b>a</b>; o‘zbek tilida esa
        peshqadamlar — <b>a</b> va <b>i</b>. Agar shifrmatnda biror belgi boshqalardan ko‘p uchrasa, u katta
        ehtimol bilan shu harflardan birining «niqobi». Bu usul{" "}
        <Term def="Shifrmatndagi belgilarning uchrash tezligini tilning odatiy harf chastotalari bilan solishtirib, shifrni ochish usuli.">
          chastotalar tahlili
        </Term>{" "}
        deb ataladi va u milliardlab kalitlarni tekshirishni keraksiz qilib qo‘yadi.
      </p>

      <Lab title="Harflar chastotasi" hint="O‘zbek va ingliz tillaridagi harflar chastotasini solishtiring yoki o‘z matningizni tahlil qiling.">
        <FrequencyChart />
      </Lab>

      <Callout kind="life" title="chastotalar atrofimizda">
        <p>
          Televizordagi harf topish o‘yinlarida tajribali ishtirokchilar hech qachon «j» yoki «q» dan
          boshlamaydi — avval eng ko‘p uchraydigan harflarni aytishadi.
        </p>
        <p>
          Morze alifbosida eng ko‘p uchraydigan ingliz harfi <b>E</b> eng qisqa signal — bitta nuqta bilan
          belgilangan. «Scrabble» o‘yinida esa kam uchraydigan harflar ko‘proq ochko beradi. Bularning
          barchasi — al-Kindiy kuzatuvining kundalik hayotdagi aksi.
        </p>
      </Callout>

      <h3>Usulning chegaralari</h3>
      <p>
        Al-Kindiy retseptini ko‘r-ko‘rona qo‘llab bo‘lmaydi: chastotalar jadvali — bu o‘rtacha qiymat.
        «Zarafshonda zangori zebralar zavq bilan zig‘ir yeydi» kabi g‘alati jumla odatiy chastotalarga
        umuman bo‘ysunmaydi. Odatda yuz harfdan qisqa matnlarni ochish juda qiyin; uzun matnlar esa
        standartga yaqinroq bo‘ladi — lekin har doim ham emas.
      </p>

      <Callout kind="fact" title="«e»siz roman">
        1969-yilda fransuz yozuvchisi Jorj Perek «e» harfi qatnashgan birorta ham so‘z ishlatmasdan ikki yuz
        sahifalik «La Disparition» romanini yozgan. Ingliz yozuvchisi Gilbert Adeyr uni yana «e»siz ingliz
        tiliga tarjima qilgan («A Void»). Bunday matnlar <b>lipogramma</b> deb ataladi. Shifrlangan
        lipogramma oldida sodda chastotalar tahlili adashib qoladi: eng ko‘p uchrashi kerak bo‘lgan harf
        umuman yo‘q!
      </Callout>
    </Section>
  );
}

export function Practice() {
  return (
    <Section
      id="amaliyot"
      number="VII"
      title="Amaliyot: shifrmatnni buzamiz"
      lead="Al-Kindiy usulini o‘zbekcha shifrmatnda sinab ko‘ramiz."
    >
      <p>
        Chastotalar tahlili faqat hisob-kitob emas: unga mantiq bilan birga ziyraklik, intuitsiya va jasur
        taxminlar ham kerak. Kitob muallifi bu jarayonni inglizcha namunada bosqichma-bosqich ko‘rsatadi.
        Biz esa o‘zbek tiliga moslashtirilgan <strong>o‘z mashg‘ulotimizni</strong> tayyorladik.
      </p>
      <p>
        Vaziyat: quyidagi xabar ushlab olindi. U o‘zbek tilida va monoalifboli almashtirish shifri bilan
        shifrlangan, lekin kalit noma’lum. Barcha kalitlarni sinash imkonsiz — demak, chastotalar tahliliga
        murojaat qilamiz. Shifrmatn harflari KATTA, siz topgan ochiq harflar kichik harflar bilan
        ko‘rsatiladi. Mustaqil urinib ko‘ring yoki «Kriptoanalitik qadamlari»dan foydalaning.
      </p>

      <Lab
        title="Shifrmatnni buzish"
        hint="Belgini bosing va klaviaturada uning o‘rniga turishi mumkin bo‘lgan harfni yozing. Qiyin bo‘lsa — qadamlarni birin-ketin oching."
      >
        <CryptanalysisPuzzle />
      </Lab>

      <p>
        Mashg‘ulot asosiy saboqni yaqqol ko‘rsatadi: <strong>har bir harfning o‘z «xarakteri» bor</strong> —
        qanchalik ko‘p uchrashi, qaysi harflar bilan qo‘shni bo‘lishni yoqtirishi, qaysi so‘z va
        qo‘shimchalarda kelishi. Monoalifboli almashtirish bu xarakterni yashira olmaydi — u faqat harfga
        niqob kiydiradi.
      </p>

      <Callout kind="fact" title="bo‘sh joylar xoinlik qiladi">
        «U» kabi bir harfli so‘zlar va so‘zlar orasidagi bo‘sh joylar kriptoanalitikka katta yordam beradi.
        Shuning uchun tajribali kriptograflar shifrlashdan oldin barcha bo‘sh joylarni olib tashlashadi.
        Ammo bu ham chastotalar tahlilidan qutqarmaydi — u faqat ishni biroz sekinlashtiradi.
      </Callout>
    </Section>
  );
}
