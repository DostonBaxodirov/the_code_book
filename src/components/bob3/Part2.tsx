import Link from "next/link";
import { CipherDisc } from "@/components/interactive/CipherDisc";
import { EnigmaMachine } from "@/components/interactive/EnigmaMachine";
import { KeySpace } from "@/components/interactive/KeySpace";
import { MiniEnigma } from "@/components/interactive/MiniEnigma";
import { RotorOdometer } from "@/components/interactive/RotorOdometer";
import { Scrambler6 } from "@/components/interactive/Scrambler6";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function CipherDiscSection() {
  return (
    <Section id="disk" number="IV" title="Albertining shifr diski" lead="Qalam va qog‘oz o‘rniga — mexanizm.">
      <p>
        Birinchi jahon urushi shifr buzuvchilarning ketma-ket g‘alabalari bilan o‘tdi va Tsimmerman telegrammasi bu g‘alabalarning cho‘qqisi bo‘ldi.
        XIX asrda Vijener shifri buzilgandan beri shifr buzuvchilar ustun edi. Urushdan keyingi yillarda yangi, xavfsiz shifrlash tizimlarini topish uchun
        jiddiy harakat boshlandi. Kriptograflar texnologiyaga yuzlandi: qalam va qog‘ozdagi shifrlar o‘rniga ular{" "}
        <strong>maxfiylikni mexanizatsiyalash</strong>ga e’tibor qaratdi.
      </p>
      <p>
        Eng birinchi, garchi juda oddiy bo‘lsa-da, kriptografik mashina — XV asrda italiyalik me’mor <strong>Leon Alberti</strong> ixtiro qilgan{" "}
        <Term def="Ikki konsentrik disk: tashqisida ochiq alifbo, ichkisida shifr alifbosi. Disklarni bir-biriga nisbatan burib, siljish (kalit) tanlanadi.">shifr diski</Term>.
        Ha, 2-bobda tanishgan o‘sha Alberti — polialifboli shifrning otalaridan biri. U biri ikkinchisidan sal kattaroq ikkita mis disk olib, ikkalasining
        chetiga alifboni yozdi. Kichigini kattasining ustiga qo‘yib, o‘rtasidan igna bilan mahkamladi. Disklarni alohida-alohida aylantirish mumkin edi,
        demak, ikki alifboning o‘zaro holatini o‘zgartirib, xabarni oddiy Sezar siljishi bilan shifrlash mumkin bo‘ldi.
      </p>
      <p>
        Masalan, bitta siljish uchun tashqi <b>a</b> ichki <b>B</b> ro‘parasiga qo‘yiladi. Tashqi disk — ochiq alifbo, ichki disk — shifr alifbosi.
        Ochiq matndagi har bir harf tashqi diskdan topiladi va uning ro‘parasidagi ichki harf yoziladi. Disk juda oddiy qurilma, lekin u shifrlashni
        osonlashtiradi va besh asr davomida ishlatildi — hatto Amerika fuqarolar urushida ham.
      </p>
      <p>
        Alberti diskni murakkabroq usulda ishlatishni ham taklif qilgan: xabar o‘rtasida disk holatini o‘zgartirish. Shunda monoalifboli emas, polialifboli
        shifr hosil bo‘ladi. Masalan, <b>goodbye</b> so‘zini <b>LEON</b> kalit so‘zi bilan shifrlash uchun avval tashqi <b>a</b> ichki <b>L</b> ga
        to‘g‘rilanadi va <b>g</b> shifrlanadi. Keyin disk <b>E</b> ga buriladi va <b>o</b> shifrlanadi, so‘ng <b>O</b>, <b>N</b>, yana <b>L</b> va hokazo.
      </p>

      <Lab title="Alberti diski" hint="Avval Sezar rejimida diskni aylantirib ko‘ring. Keyin «Alberti» rejimida «Shifrlash» tugmasini bosing: disk har bir harfdan oldin kalit so‘z bo‘yicha buriladi.">
        <CipherDisc />
      </Lab>

      <p>
        Aslida Alberti o‘z ismini kalit qilib, <strong>Vijener shifri</strong> bilan shifrladi. Disk Vijener kvadratiga qaraganda ishni tezlashtiradi va
        xatolarni kamaytiradi. Eng muhimi — shifrlash davomida diskning «aralashtirish» usuli o‘zgarib turadi. Bu shifrni murakkablashtiradi, lekin
        buzib bo‘lmaydigan qilmaydi: bu Vijener shifrining mexanik ko‘rinishi, xolos, Vijener shifrini esa Bebbij va Kasiski allaqachon buzgan. Ammo
        Albertidan besh yuz yil o‘tib, uning diskining ancha murakkab «qayta tug‘ilishi» oldingilaridan ko‘p karra qiyinroq shifrlarning yangi avlodini
        boshlab berdi.
      </p>

      <Reveal>
        <Link href="/bob/2#vijener" className="my-8 flex items-center justify-between gap-4 rounded-xl border border-gold/40 bg-amber-50/60 px-5 py-4 font-sans transition hover:border-crimson/40 hover:shadow-md">
          <span>
            <span className="block text-xs font-semibold tracking-wider text-ink-soft uppercase">2-bobga qaytish</span>
            <span className="mt-0.5 block text-ink">Disk aslida Vijener kvadratining bitta qatorini tanlaydi — kvadratni yana bir bor ko‘rib chiqing</span>
          </span>
          <span className="text-2xl text-crimson">→</span>
        </Link>
      </Reveal>

      <Callout kind="life" title="bolalar jurnalidagi shifr g‘ildiragi">
        Ko‘p bolalar jurnallari va o‘yinchoq to‘plamlarida kartondan yasalgan «maxfiy agent g‘ildiragi» bo‘ladi: ikki doira, o‘rtasida mixcha. Bu aynan
        Albertining diski! Bolalar uni Sezar shifri uchun ishlatadi. Agar har bir harfdan keyin g‘ildirakni do‘stingiz bilan kelishilgan so‘z bo‘yicha
        bursangiz, beixtiyor Vijener shifrini qo‘llagan bo‘lasiz.
      </Callout>
    </Section>
  );
}

export function EnigmaSection() {
  return (
    <Section id="enigma" number="V" title="Sherbius va «Enigma»" lead="Albertining diski elektr bilan qayta tug‘iladi.">
      <p>
        1918-yilda nemis ixtirochisi <strong>Artur Sherbius</strong> va uning yaqin do‘sti Rixard Ritter «Scherbius & Ritter» firmasiga asos solishdi.
        Bu turbinalardan tortib isitiladigan yostiqlargacha har narsa bilan shug‘ullanadigan izlanuvchan muhandislik firmasi edi. Sherbius ilmiy ishlar va
        yangi ishlanmalarga mas’ul bo‘lib, doim yangi imkoniyat izlardi. Uning sevimli loyihalaridan biri — Birinchi jahon urushidagi yaroqsiz shifrlash
        tizimlari o‘rniga XX asr texnologiyasiga asoslangan shifrlash usulini yaratish edi.
      </p>
      <p>
        Gannover va Myunxenda elektrotexnikani o‘rgangan Sherbius mohiyatan Albertining shifr diskining elektr ko‘rinishi bo‘lgan qurilma yaratdi. U uni{" "}
        <strong>«Enigma»</strong> (yunoncha «jumboq») deb atadi. Bu ixtiro tarixdagi eng dahshatli shifrlash tizimiga aylanadi.
      </p>
      <p>
        Enigma ko‘plab aqlli qismlardan iborat murakkab mashina edi. Lekin uni qismlarga ajratib, bosqichma-bosqich qayta yig‘sak, asosiy tamoyillari
        tushunarli bo‘ladi. Eng oddiy ko‘rinishida u simlar bilan ulangan uchta qismdan iborat: ochiq harfni kiritish uchun{" "}
        <strong>klaviatura</strong>, har bir ochiq harfni shifr harfiga aylantiradigan{" "}
        <Term def="Ichi simlar bilan to‘la qalin disk (rotor). Har bir kirish nuqtasini boshqa chiqish nuqtasiga ulaydi, ya’ni shifr alifbosini belgilaydi.">skrembler</Term> va
        shifr harfini ko‘rsatadigan <strong>chiroqlar paneli</strong>. Operator harf tugmasini bosadi, elektr toki skrembler orqali o‘tib, narigi tomondagi
        tegishli chiroqni yoqadi.
      </p>
      <p>
        Mashinaning eng muhim qismi — skrembler: ichi simlar bilan to‘la qalin disk. Simlar diskka bir tomondan kirib, ichida burilib-buralib, ikkinchi
        tomondan chiqadi. Soddalik uchun alifboda atigi olti harf bor deb tasavvur qiling. Simlar <b>a</b> ni <b>B</b> ga, <b>b</b> ni <b>A</b> ga,{" "}
        <b>c</b> ni <b>D</b> ga ulasa va hokazo — bunday skrembler bitta shifr alifbosini belgilaydi, ya’ni oddiy monoalifboli almashtirish shifrini
        amalga oshiradi.
      </p>
      <p>
        Sherbiusning asosiy g‘oyasi esa boshqa edi: har bir harf shifrlangandan keyin skrembler <strong>avtomatik ravishda bir qadam aylanadi</strong>{" "}
        (olti harfli modelda aylananing oltidan biriga, haqiqiy mashinada yigirma oltidan biriga). Shunda keyingi harf boshqa shifr alifbosi bilan
        shifrlanadi. Bir xil harfni ketma-ket bossangiz ham, har safar boshqa chiroq yonadi.
      </p>

      <Lab title="Aylanuvchi skrembler" hint="Klaviaturadagi harflarni bosing. Avval skremblerni qo‘zg‘almas qilib sinang, keyin aylanadigan rejimda «b» ni olti marta bosing.">
        <Scrambler6 />
      </Lab>

      <p>
        Aylanuvchi skrembler aslida <strong>oltita shifr alifbosini</strong> navbat bilan ishlatadi, ya’ni polialifboli shifr hosil qiladi. Lekin bu ko‘rinishda
        bitta aniq zaiflik bor: olti harfdan keyin skrembler boshlang‘ich holatga qaytadi va shifrlash andozasi takrorlana boshlaydi. Kriptograflar
        takrordan qochadi — 2-bobda ko‘rganimizdek, takror shifrmatnda tartib va tuzilma hosil qiladi, bu esa zaif shifr belgisi.
      </p>
    </Section>
  );
}

export function RotorsSection() {
  return (
    <Section id="rotorlar" number="VI" title="Rotorlar va reflektor" lead="Spidometr kabi aylanadigan disklar va signalni ortga qaytaruvchi oyna.">
      <p>
        Takror muammosini yengillashtirish uchun ikkinchi skrembler qo‘shiladi. Birinchi skrembler har harfdan keyin bir qadam aylanadi, ikkinchisi esa
        ko‘pincha qimirlamaydi. U faqat birinchisi to‘liq bir aylanib chiqqandan keyin bir qadam suriladi. Birinchi skremblerda tishcha bor deb tasavvur
        qiling: tishcha ma’lum nuqtaga yetgandagina ikkinchi skremblerni bir pog‘ona oldinga turtadi.
      </p>
      <p>
        Bu avtomobilning <strong>spidometri</strong>ga o‘xshaydi: yuz metrlarni ko‘rsatuvchi g‘ildirak tez aylanadi va 9 dan keyin 0 ga o‘tganda kilometr
        g‘ildiragini bir raqamga suradi. Ikki skremblerli olti harfli mashinada andoza 6 × 6 = 36 harfdan keyingina takrorlanadi. To‘liq 26 harfli
        alifboda esa 26 × 26 = 676 ta shifr alifbosi hosil bo‘ladi. Skremblerlar ko‘pincha{" "}
        <Term def="Enigmaning aylanuvchi disklari (skremblerlar). Har bir rotor ichidagi simlar o‘ziga xos shifr alifbosini beradi.">rotorlar</Term> deb ham ataladi.
      </p>

      <Lab title="Rotorlar spidometri" hint="Alifbo va rotorlar sonini tanlang. «Avto (tez)» rejimi rotorlar boshlang‘ich holatga qaytguncha nechta harf kerakligini ko‘rsatadi.">
        <RotorOdometer />
      </Lab>

      <Callout kind="life" title="gaz va elektr hisoblagichi">
        Uyingizdagi eski gaz yoki elektr hisoblagichiga qarang: raqamli g‘ildirakchalar aynan Enigma rotorlari kabi ishlaydi. O‘ngdagi g‘ildirakcha
        tinmay aylanadi, chapdagilari esa faqat o‘ng qo‘shnisi to‘liq aylanib chiqqanda bir qadam suriladi. Besh g‘ildirakli hisoblagich 00000 ga qaytishi
        uchun 100 000 birlik kerak. Enigmaning uchta rotori 26 × 26 × 26 = 17 576 harfdan keyin boshlang‘ich holatga qaytadi.
      </Callout>

      <p>
        Sherbiusning standart mashinasida murakkablik uchun <strong>uchinchi rotor</strong> ham bor edi: 26 × 26 × 26 = 17 576 ta turli holat. Bundan
        tashqari, u <Term def="Aylanmaydigan disk. Rotorlardan kelgan signalni boshqa yo‘l bilan ortga — yana rotorlar orqali — qaytaradi. U tufayli shifrlash va ochish bir xil amal bo‘ladi.">reflektor</Term> qo‘shdi.
        Reflektor ham ichida simlari bor diskka o‘xshaydi, lekin u aylanmaydi va simlar bir tomondan kirib, o‘sha tomondan qaytib chiqadi. Operator harfni
        bosganda signal uchala rotordan o‘tib reflektorga yetadi, reflektor esa uni boshqa yo‘l bilan yana o‘sha uchta rotor orqali qaytaradi va signal
        chiroqlar paneliga boradi.
      </p>
      <p>
        Birinchi qarashda reflektor keraksizdek tuyuladi: u qo‘zg‘almas, demak, shifr alifbolari sonini oshirmaydi. Uning foydasi mashinadan qanday
        foydalanilganini ko‘rganda ma’lum bo‘ladi.
      </p>

      <Lab title="Uch rotor va reflektor" hint="Harf bosing va signal yo‘lini kuzating: sariq — oldinga, yashil — reflektordan qaytish. Keyin «Shu holatda … bosib ko‘rish» tugmasi bilan teskari yo‘lni tekshiring. Plata kabelini ham ulab ko‘ring.">
        <MiniEnigma />
      </Lab>

      <p>
        Yuboruvchi shifrlashdan oldin rotorlarni biror <strong>boshlang‘ich holatga</strong> buradi. 17 576 ta holat bor, ya’ni 17 576 ta boshlang‘ich nuqta.
        Boshlang‘ich holat xabar qanday shifrlanishini belgilaydi — boshqacha aytganda, u <strong>kalit</strong> vazifasini bajaradi. Kalitlar odatda{" "}
        <Term def="Har bir kun uchun mashina sozlamalari (kalitlar) yozilgan kitobcha. Tarmoqdagi barcha operatorlarga tarqatiladi.">kod kitobi</Term>da
        yoziladi: unda har bir kun uchun kalit bor va u aloqa tarmog‘idagi har bir operatorga beriladi. Kuniga bitta kalit yetarli bo‘lgani uchun 28 ta
        kalitli kitobchani to‘rt haftada bir marta tarqatish kifoya edi.
      </p>
      <p>
        Xabarni ochish uchun qabul qiluvchida ham Enigma va shu kod kitobi bo‘lishi kerak. U mashinasini kitob bo‘yicha sozlaydi, shifrmatnni harfma-harf
        yozadi va chiroqlarda ochiq matn yonadi. Ya’ni yuboruvchi ochiq matnni yozib shifrmatn oladi, qabul qiluvchi shifrmatnni yozib ochiq matn oladi:
        shifrlash va ochish — <strong>ko‘zgudagi aksdek bir xil jarayon</strong>. Bu qulaylik reflektor tufayli: <b>b</b> ni bossangiz <b>D</b> yonsa,
        xuddi shu holatda <b>d</b> ni bossangiz <b>B</b> yonadi.
      </p>

      <Callout kind="fact" title="reflektorning yashirin narxi">
        Reflektor signalni doim <em>boshqa</em> yo‘l bilan qaytaradi, shuning uchun Enigma hech qachon harfni o‘ziga shifrlay olmaydi: <b>a</b> hech
        qachon <b>A</b> bo‘lmaydi. Qulay xususiyat bo‘lib ko‘rinadigan bu cheklov keyinchalik ingliz shifr buzuvchilarining qo‘lidagi eng o‘tkir quroldan
        biriga aylanadi.
      </Callout>
    </Section>
  );
}

export function KeysSection() {
  return (
    <Section id="kalitlar" number="VII" title="10 kvadrillion kalit" lead="Almashtiriladigan rotorlar va kabelli plata kalitlar sonini astronomik darajaga yetkazdi.">
      <p>
        Kalit va kod kitobi hech qachon dushman qo‘liga tushmasligi kerak. Dushman Enigma mashinasini qo‘lga kiritishi mumkin, lekin boshlang‘ich
        sozlamalarni bilmasa, ushlangan xabarni oson ocha olmaydi. Kod kitobisiz u barcha 17 576 ta holatni birma-bir sinashi kerak: mashinani biror
        holatga qo‘yib, shifrmatnning bir qismini yozadi va natija ma’noli chiqadimi, yo‘qmi — tekshiradi. Har daqiqada bitta holatni tekshirib, kechayu
        kunduz ishlasa, hammasini ko‘rib chiqish ikki haftaga yaqin vaqt oladi. O‘nta odam ishlasa — bir kunda tugatadi. Sherbius bu himoyani kuchaytirishga
        qaror qildi.
      </p>
      <p>
        Ko‘proq rotor qo‘shish mumkin edi (har biri kalitlar sonini 26 barobar oshiradi), lekin mashina kattalashib ketardi. Buning o‘rniga u ikkita
        yangilik kiritdi. Birinchisi — rotorlarni <strong>olinadigan va almashtiriladigan</strong> qildi. Masalan, birinchi rotorni uchinchi o‘ringa,
        uchinchisini birinchi o‘ringa qo‘yish mumkin. Uchta rotorni oltita usulda joylashtirish mumkin, demak, kalitlar soni yana olti barobar oshdi.
      </p>
      <p>
        Ikkinchisi — klaviatura bilan birinchi rotor orasiga{" "}
        <Term def="Klaviatura va rotorlar orasidagi rozetkalar paneli (Steckerbrett). Kabel bilan ulangan ikki harf rotorlarga kirishdan oldin o‘rin almashadi.">kommutatsiya platasi</Term>{" "}
        qo‘yildi. Platadagi rozetkalarga kabel ulab, ayrim harflarni rotorlarga kirishdan oldin o‘zaro almashtirish mumkin. Masalan, <b>a</b> va <b>b</b>{" "}
        rozetkalari ulansa, <b>b</b> ni bosganda signal ilgari <b>a</b> yurgan yo‘ldan yuradi va aksincha. Operatorda oltita kabel bor edi: oltita juft harf
        almashadi, qolgan o‘n to‘rtta harf o‘z joyida qoladi. Plata sozlamasi ham kalitning bir qismi bo‘lib, kod kitobida yozilardi.
      </p>
      <p>Endi kalitlar sonini hisoblaymiz:</p>
      <ul className="my-6 space-y-2 font-serif text-[1.07rem] leading-relaxed text-ink">
        <li>
          • <b>Rotorlar holati:</b> har biri 26 holatda — 26 × 26 × 26 = <b>17 576</b>;
        </li>
        <li>
          • <b>Rotorlar tartibi:</b> 123, 132, 213, 231, 312, 321 — <b>6</b>;
        </li>
        <li>
          • <b>Plata:</b> 26 harfdan 6 juftni tanlash usullari — <b>100 391 791 500</b>;
        </li>
        <li>
          • <b>Jami:</b> 17 576 × 6 × 100 391 791 500 ≈ <b>10 000 000 000 000 000</b> (10 kvadrillion).
        </li>
      </ul>

      <Lab title="Kalitlar kalkulyatori" hint="Kabellar sonini o‘zgartiring va rotorlar to‘plamini almashtiring. Har bir omil umumiy songa qancha hissa qo‘shishini kuzating.">
        <KeySpace />
      </Lab>

      <p>
        Yuboruvchi va qabul qiluvchi plata ulanishlari, rotorlar tartibi va ularning holatini — ya’ni kalitni — bilsa, xabarlarni bemalol shifrlaydi va
        ochadi. Kalitni bilmagan dushman esa 10 kvadrillion kalitning har birini tekshirishi kerak. Har daqiqada bitta sozlamani tekshiradigan sabrli
        kriptoanalitikka buning uchun koinot yoshidan ham ko‘p vaqt kerak bo‘lardi. (Biz <em>halqa sozlamasi</em> deb ataluvchi yana bir qismni hisobga
        olmadik — u bilan kalitlar yana ham ko‘p.)
      </p>
      <p>
        Kalitlarning eng katta qismini plata beradi. Unda nega rotorlar kerak? Gap shundaki, platani yolg‘iz o‘zi oddiy monoalifboli shifr bo‘lardi: u
        bir nechta harfni almashtiradi, xolos, va shifrlash boshlangach bu almashinuvlar o‘zgarmaydi. Bunday shifrmatnni chastotalar tahlili bilan ochish
        mumkin. Rotorlar kamroq kalit beradi, lekin ular tinmay o‘zgarib turadi, shuning uchun shifrmatnni chastotalar tahlili bilan ochib bo‘lmaydi.
        Ikkalasini birlashtirib, Sherbius mashinasini chastotalar tahlilidan himoya qildi va unga juda katta kalitlar sonini berdi.
      </p>

      <Lab title="Enigma simulyatori" hint="Bu haqiqiy «Enigma I» modeli: tarixiy I–V rotorlar va «B» reflektori. Xabar yozing, keyin natijani boshlang‘ich holatdan qayta yozib, ochiq matn qaytishini ko‘ring. Kompyuter klaviaturasi ham ishlaydi (avval mashinani bosing).">
        <EnigmaMachine />
      </Lab>

      <p>
        Sherbius birinchi patentini 1918-yilda oldi. Uning mashinasi atigi 34 × 28 × 15 santimetrli ixcham qutiga joylashgan, lekin 12 kilogrammga yaqin
        og‘ir edi. Sherbius o‘z mashinasini yengilmas deb hisoblardi. Birinchi jahon urushidagi muvaffaqiyatsizliklar xotirasi nemis harbiylarini hamon
        qiynayotgani uchun u tez orada ularni Enigmani qabul qilishga ko‘ndirdi. 1925-yilda ommaviy ishlab chiqarish boshlandi, keyingi yili mashinalar
        armiya xizmatiga kirdi. Keyinchalik ularni hukumat va temir yo‘l kabi davlat tashkilotlari ham ishlatdi.
      </p>
      <p>
        Keyingi yigirma yilda nemis harbiylari <strong>o‘ttiz mingdan ortiq</strong> Enigma sotib oldi. Ikkinchi jahon urushi boshlanganda Germaniya
        harbiy aloqasi tengsiz darajada himoyalangan edi. Ba’zan Enigma fashistlar g‘alabasida hal qiluvchi rol o‘ynaydigandek tuyulardi, lekin oxir-oqibat
        u Gitlerning halokatiga hissa qo‘shdi. Sherbius buni ko‘rmadi: 1929-yilda u otlar qo‘shilgan aravani boshqarib ketayotib, devorga urilib ketdi va
        13-may kuni olgan jarohatlaridan vafot etdi.
      </p>
    </Section>
  );
}
