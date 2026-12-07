import Link from "next/link";
import { AgonyColumn } from "@/components/interactive/AgonyColumn";
import { Pinpricks } from "@/components/interactive/Pinpricks";
import { StickFigureCipher } from "@/components/interactive/StickFigureCipher";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Newspapers() {
  return (
    <Section
      id="gazeta"
      number="X"
      title="Gazetadagi sevgi maktublari"
      lead="Shifrlar saroy va bozordan oddiy odamlar hayotiga ko‘chdi."
    >
      <p>
        Telegraf savdogarlarning shifrlarga qiziqishini oshirdi va oddiy odamlarni ham bu sohaga jalb qildi. Odamlar
        shaxsiy, nozik xabarlarini himoya qilish kerakligini tushuna boshladi. Kerak bo‘lsa, telegrammani shifrlashga
        ham tayyor edilar, garchi bu xabarni yuborishni uzaytirib, narxini oshirsa ham.
      </p>
      <p>
        Odamlar shifrlashga ko‘nikkach, bu mahoratni turli yo‘llar bilan ishlata boshladilar. Viktoriya davri
        Angliyasida yosh oshiqlarga his-tuyg‘ularini ochiq izhor qilish taqiqlangan edi. Ota-onalar ushlab olib o‘qishi
        mumkinligi sababli hatto xat ham yozisha olmasdilar. Shunda oshiqlar gazetalarning shaxsiy e’lonlar bo‘limi
        orqali bir-biriga shifrlangan xabarlar yubora boshladi. Bu bo‘limlar{" "}
        <Term def="Viktoriya davri gazetalarining shaxsiy e’lonlar bo‘limi (inglizcha «agony columns»). Unda ko‘pincha shifrlangan sevgi maktublari chop etilardi.">
          «iztirob ustunlari»
        </Term>{" "}
        deb nom oldi.
      </p>
      <p>
        Bu e’lonlar shifr buzuvchilarning ham qiziqishini uyg‘otdi. Ular gazetani varaqlab, ehtirosli xabarlarni ochishga
        urinishardi. Bebbij ham, uning do‘sti ser <strong>Charlz Uitston</strong> ham bu mashg‘ulotni yaxshi ko‘rgan.
        Bir safar Uitston gazetadagi oksfordlik bir talabaning e’lonini ochdi. Talaba sevgilisiga birga qochib ketishni
        taklif qilayotgan edi. Bir necha kundan so‘ng Uitston xuddi o‘sha shifrda o‘z e’lonini berib, juftlikni bunday
        o‘ylamay qilingan isyonkor qadamdan qaytarishga urindi. Ko‘p o‘tmay uchinchi xabar chiqdi, bu safar shifrsiz,
        qizning o‘zidan: «Aziz Charli, boshqa yozma. Shifrimiz fosh bo‘ldi».
      </p>

      <Lab
        title="Iztirob ustuni"
        hint="E’lonlar Sezar shifrida yozilgan. Siljishni o‘zgartirib, to‘g‘ri kalitni toping. Uitston ham taxminan shunday ish ko‘rgan."
      >
        <AgonyColumn />
      </Lab>

      <p>
        Odamlarning kriptografiyaga yaqinligining yana bir belgisi — <strong>igna teshikchali shifr</strong>. Qadimgi yunon
        tarixchisi Eney Taktik oddiy ko‘rinadigan matndagi ayrim harflar ostiga igna bilan mayda teshikchalar ochishni
        taklif qilgan. Shu harflar ketma-ket o‘qilsa, maxfiy xabar chiqadi. Oradagi odam sahifaga tikilib qarasa ham, bu
        mayda teshikchalarni sezmaydi.
      </p>
      <p>
        Ikki ming yil o‘tib, ingliz xat yozuvchilari aynan shu usulni qo‘lladi, lekin sir saqlash uchun emas, pochta
        haqini tejash uchun. XIX asr o‘rtasidagi pochta islohotigacha xat yuborish har yuz mil uchun taxminan bir
        shilling turardi. Ko‘pchilikning bunga qurbi yetmasdi. Gazetalarni esa tekinga jo‘natish mumkin edi. Tejamkor
        viktoriyaliklar gazetaning birinchi sahifasiga igna bilan xabar «yozib», uni bir tiyin ham to‘lamay pochta orqali
        yuborardi.
      </p>

      <Lab title="Teshikchali gazeta" hint="Gazetani chiroqqa tutib ko‘ring: teshikchalar orqali yorug‘lik o‘tadi.">
        <Pinpricks />
      </Lab>

      <Callout kind="life" title="«bir marta qo‘ng‘iroq qilib qo‘y»">
        Viktoriyaliklarning hiylasi bizga ham tanish. Pulli SMS o‘rniga «yetib borsam, bir marta qo‘ng‘iroq qilib,
        o‘chirib qo‘yaman» deb kelishib olganmisiz? Bu ham bepul kanal orqali yashirin xabar yuborish: qo‘ng‘iroqning
        o‘zi xabar, uning narxi esa nol. Gazetadagi teshikchalar aynan shunday «missed call» edi.
      </Callout>
    </Section>
  );
}

export function Literature() {
  return (
    <Section id="adabiyot" number="XI" title="Shifrlar adabiyotda" lead="Jyul Vern, Konan Doyl va Edgar Po: shifr — eng yaxshi syujet.">
      <p>
        Jamiyatning kriptografiyaga qiziqishi ortgani sari shifrlar XIX asr adabiyotiga ham kirib keldi.{" "}
        <strong>Jyul Vern</strong>ning «Yer markaziga sayohat» romanida run belgilari bilan to‘ldirilgan qadimiy qo‘lyozmaning
        ochilishi butun sarguzashtni boshlab beradi. Belgilar almashtirish shifri bo‘lib, ochilganda lotincha matn chiqadi.
        Bu matn ham faqat harflar teskari tartibda o‘qilgandagina ma’noga ega bo‘ladi: unda jasur sayyoh qaysi vulqon
        kraterdan, qachon tushsa, Yer markaziga yetib borishi aytiladi. 1885-yilda Vern «Matias Sandorf» romanida ham
        syujetni shifr atrofiga qurdi.
      </p>
      <p>
        Britaniyada esa shifrli hikoyalarning eng zo‘r ustasi ser <strong>Artur Konan Doyl</strong> edi. Sherlok Xolms
        kriptografiyada mohir bo‘lgani ajablanarli emas. Doktor Uotsonga aytishicha, u bir yuz oltmishta turli shifrni
        tahlil qilgan kichik bir monografiya muallifi ekan. Xolmsning eng mashhur shifr ochishi «Raqsga tushayotgan
        odamchalar» hikoyasida tasvirlangan. U yerda shifr chiziqcha odamchalardan iborat bo‘lib, har bir holat alohida
        harfni bildiradi.
      </p>

      <Lab
        title="Odamchalar shifri"
        hint="Bu shifrni biz o‘zimiz o‘ylab topdik: chap qo‘l, o‘ng qo‘l va oyoqlarning uch xil holati 27 ta kombinatsiya beradi, alifboga esa 26 tasi yetadi. Xabar yozing va odamchalar qanday «raqsga tushishini» kuzating."
      >
        <StickFigureCipher />
      </Lab>

      <Callout kind="term" title="bu ham monoalifboli shifr">
        Odamchalar qanchalik g‘aroyib ko‘rinmasin, bu oddiy almashtirish shifri: har bir harfga doim bitta holat mos keladi.
        Xolms ham uni chastotalar tahlili bilan ochadi. Eng ko‘p uchraydigan odamcha, ehtimol, eng ko‘p uchraydigan harfdir.
      </Callout>

      <p>
        Atlantika okeanining narigi sohilida <strong>Edgar Allan Po</strong> ham kriptoanalizga qiziqib qoldi.
        Filadelfiyadagi haftalik nashrda u o‘quvchilarga chaqiriq tashladi: har qanday monoalifboli almashtirish shifrini
        ochib beraman, dedi. Yuzlab o‘quvchi o‘z shifrmatnini yubordi va Po hammasini muvaffaqiyatli ochdi. Buning uchun
        chastotalar tahlilidan boshqa narsa kerak emas edi, lekin o‘quvchilar hayratda qoldi. Bir muxlisi uni hatto
        tarixdagi eng mohir kriptograf deb atadi.
      </p>
      <p>
        1843-yilda Po bu qiziqishdan foydalanib, shifrlar haqida hikoya yozdi. Professional kriptograflar uni shu mavzudagi
        eng yaxshi badiiy asar deb tan oladi. <strong>«Oltin qo‘ng‘iz»</strong>da Uilyam Legran g‘alati qo‘ng‘izni topib,
        uni yerda yotgan qog‘oz parchasi bilan ushlab oladi. Kechqurun u qo‘ng‘izning rasmini o‘sha qog‘ozga chizadi va
        to‘g‘riligini tekshirish uchun olov yorug‘iga tutadi. Olov taftidan qog‘ozda ko‘rinmas siyohda yozilgan belgilar
        paydo bo‘ladi. Legran bu belgilar mashhur qaroqchi kapitan Kiddning xazinasiga yo‘l ko‘rsatuvchi shifr ekaniga
        amin bo‘ladi. Hikoyaning qolgan qismi chastotalar tahlilining ajoyib namoyishi bo‘lib, oxirida xazina topiladi.
      </p>

      <Reveal>
        <Link
          href="/bob/1#evolyutsiya"
          className="my-8 flex items-center justify-between gap-4 rounded-xl border border-gold/40 bg-amber-50/60 px-5 py-4 font-sans transition hover:border-crimson/40 hover:shadow-md"
        >
          <span>
            <span className="block text-xs font-semibold tracking-wider text-ink-soft uppercase">1-bobga qaytish</span>
            <span className="mt-0.5 block text-ink">Legran olovda ko‘rgan ko‘rinmas siyohni 1-bobdagi tajribada o‘zingiz «qizdirib» ko‘ring</span>
          </span>
          <span className="text-2xl text-crimson">→</span>
        </Link>
      </Reveal>

      <p>
        «Oltin qo‘ng‘iz» — sof to‘qima. Lekin XIX asrda unga juda o‘xshash haqiqiy voqea ham bo‘lgan: Yovvoyi G‘arb
        sarguzashtlari, katta boylik orttirgan kovboy, ko‘milgan xazina va uning joyini ko‘rsatuvchi sirli shifrlangan
        varaqlar.
      </p>
    </Section>
  );
}
