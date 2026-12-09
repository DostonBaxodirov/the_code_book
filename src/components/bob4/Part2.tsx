import { CodeWordFrequency } from "@/components/interactive/CodeWordFrequency";
import { FriendOrFoe } from "@/components/interactive/FriendOrFoe";
import { OneWordSentence } from "@/components/interactive/OneWordSentence";
import { SpeedRace } from "@/components/interactive/SpeedRace";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const NAVAJO_STORY: StoryEvent[] = [
  { date: "1942 boshi", title: "Jonstonning namoyishi", text: "Kemp-Elliottda ikki navaxo oltita xabarni bexato uzatadi. Dengiz piyodalari tajriba loyihasini tasdiqlaydi.", tone: "good" },
  { date: "1942 bahori", title: "Birinchi 29 kishi", text: "Pyorl-Xarbordan to‘rt oy o‘tmay, 29 navaxo sakkiz haftalik kursda lug‘at va alifboni yod oladi." },
  { date: "7-avgust, 1942", title: "Gvadalkanal", text: "Birinchi kod so‘zlovchilar desant bilan qirg‘oqqa tushadi. Dastlab chalkashlik bo‘ladi, so‘ng ular mashina bilan poygada g‘olib chiqadi.", tone: "good" },
  { date: "1942 oxiri", title: "Yana 83 kishi", text: "Kod so‘zlovchilarning shuhrati tarqaladi. Ular dengiz piyodalarining barcha olti diviziyasida xizmat qiladi.", tone: "good" },
  { date: "1944", title: "Saypan", text: "O‘z artilleriyasi o‘qqa tutayotgan batalyonni faqat navaxocha xabar qutqaradi: uni soxtalashtirib bo‘lmaydi.", tone: "good" },
  { date: "1945", title: "Ivo-Dzima", text: "Jangning birinchi kunlarida sakkiz yuzdan ortiq navaxocha xabar yuboriladi — birortasi ham xatosiz.", tone: "good" },
  { date: "1945 — 1968", title: "Sukut", text: "Kod maxfiy bo‘lib qoladi. Kod so‘zlovchilarga o‘z ishi haqida gapirish taqiqlanadi, ularning hissasi unutiladi.", tone: "bad" },
  { date: "1968 — 1969", title: "Sir ochiladi", text: "1968-yilda navaxo kodi maxfiylikdan chiqariladi. Keyingi yili kod so‘zlovchilar birinchi marta yig‘ilishadi.", tone: "good" },
  { date: "1982", title: "Milliy kun", text: "AQSh hukumati 14-avgustni Milliy navaxo kod so‘zlovchilari kuni deb e’lon qiladi.", tone: "good" },
];

export function TrainingSection() {
  return (
    <Section id="sinov" number="VI" title="Xotiradagi kod" lead="Kod kitobi yo‘q — demak, o‘g‘irlanadigan narsa ham yo‘q.">
      <p>
        Sakkiz hafta ichida o‘quvchi kod so‘zlovchilar butun lug‘at va alifboni yod olishdi. Bu juda muhim edi: dushman qo‘liga tushishi mumkin bo‘lgan kod
        kitoblariga ehtiyoj qolmadi. Navaxolar uchun hammasini yodda saqlash qiyin emas edi. Ularning tili an’anaviy ravishda yozuvsiz bo‘lgan, shuning uchun
        xalq rivoyatlari va oila tarixini yod bilish odatiy hol edi. O‘quvchilardan biri <strong>Uilyam Makkeyb</strong> buni shunday izohlagan: navaxolarda
        qo‘shiq ham, duo ham — hammasi xotirada saqlanadi, ular shunday tarbiyalangan.
      </p>
      <p>
        O‘qish oxirida navaxolar sinovdan o‘tkazildi. Yuboruvchilar bir qator xabarlarni inglizchadan navaxochaga o‘girib uzatishdi, qabul qiluvchilar esa
        ularni lug‘at va alifbo yordamida yana inglizchaga o‘girishdi. Natija so‘zma-so‘z to‘g‘ri chiqdi.
      </p>
      <p>
        Tizimning mustahkamligini tekshirish uchun uzatishlar yozuvi dengiz floti razvedkasiga berildi. Bu eng qiyin yapon shifri — Purpleni ochgan bo‘lim edi.
        Uch hafta davomida jon kuydirib ishlagandan keyin ham flot kriptoanalitiklari hech narsa tushunmadi. Ular navaxo tilini bo‘g‘iq, burundan chiqadigan,
        tilni chigallashtiradigan tovushlarning g‘alati ketma-ketligi deb ta’riflashdi: uni ochish u yoqda tursin, hatto yozib ham ololmadik, deyishdi.
      </p>
      <p>
        Navaxo kodi muvaffaqiyatli deb topildi. Ikki navaxo — <strong>Jon Benalli</strong> va <strong>Jonni Manuelito</strong> keyingi guruhlarni o‘qitish
        uchun qoldi. Qolgan yigirma yetti kod so‘zlovchi to‘rt polkka taqsimlanib, Tinch okeaniga jo‘natildi.
      </p>

      <Lab title="Dushman ko‘zi bilan" hint="Tasavvur qiling, yaponlar xabarni yozib olishga muvaffaq bo‘lishdi. Harflab aytilgan qismlarda qaysi so‘zlar ko‘p takrorlanadi? Keyin ikkinchi rejimni yoqib ko‘ring.">
        <CodeWordFrequency />
      </Lab>

      <Callout kind="fact" title="kitobdan tashqari">
        Navaxo alifbosining dastlabki varianti aslida monoalifboli almashtirish edi: har bir harfga bitta so‘z. Urush davomida, 1943-yilda kod
        kengaytirildi: eng ko‘p uchraydigan harflar uchun ikki-uchtadan qo‘shimcha so‘z kiritildi va lug‘at ham kattalashdi. Shunday qilib, kod
        so‘zlovchilar 1-bobdagi chastotalar tahliliga qarshi himoyani ham qo‘shib qo‘yishdi.
      </Callout>

      <Callout kind="life" title="yod olingan parol">
        Monitor chetiga yopishtirilgan qog‘ozdagi parolni ofisga kirgan har kim o‘qiy oladi. Yod olingan parolni esa o‘g‘irlash ancha qiyin. Navaxolar ham
        xuddi shunday qilishdi: ularning «kod kitobi» boshlarida edi, va uni hech qanday josus cho‘ntagiga solib ketolmasdi.
      </Callout>
    </Section>
  );
}

export function GuadalcanalSection() {
  return (
    <Section id="gvadalkanal" number="VII" title="Gvadalkanal: «oq silindr» bilan poyga" lead="Polkovnik shart qo‘ydi: mashinadan tezroq bo‘lsangiz, qolasiz.">
      <p>
        Yaponiya 1941-yil 7-dekabrda Pyorl-Xarborga hujum qildi va ko‘p o‘tmay Tinch okeanining g‘arbiy qismida hukmronlik o‘rnatdi. Guamdagi Amerika
        garnizoni taslim bo‘ldi, Gonkong qulab tushdi, Solomon orollaridan biri — <strong>Gvadalkanal</strong> ham yaponlar qo‘liga o‘tdi, 1942-yil boshida esa
        Filippindagi amerikaliklar ham chekindi. Keyingi yozda yaponlar Gvadalkanalda aerodrom qurib, nazoratini mustahkamlamoqchi edi. U yerdan bombardimonchi
        samolyotlar ittifoqchilarning ta’minot yo‘llarini yo‘q qila olardi va har qanday qarshi hujum deyarli imkonsiz bo‘lib qolardi.
      </p>
      <p>
        AQSh harbiy-dengiz operatsiyalari boshlig‘i admiral <strong>Ernest King</strong> aerodrom qurib bitkazilmasidan oldin orolga hujum qilishni talab
        qildi. 1942-yil 7-avgustda 1-dengiz piyodalari diviziyasi Gvadalkanalga desant tushirdi. Birinchi desant guruhlari orasida jangga kirgan ilk kod
        so‘zlovchilar ham bor edi.
      </p>
      <p>
        Navaxolar o‘z mahoratlari dengiz piyodalariga katta foyda keltirishiga ishonishardi, lekin dastlabki urinishlar faqat chalkashlik keltirdi. Oddiy
        radistlarning ko‘pchiligi yangi kod haqida bilmasdi. Ular butun orol bo‘ylab vahimali xabarlar tarqatishdi: yaponlar Amerika chastotalarida
        gapiryapti! Mas’ul polkovnik tizimning foydasiga ishonch hosil qilgunicha navaxo aloqasini darhol to‘xtatdi.
      </p>
      <p>
        Kod so‘zlovchilardan biri keyinchalik kod qanday qilib qayta ishga tushganini eslagan. Polkovnik bitta shart qo‘ydi: navaxo uning «oq kodi» —
        tiqillab ishlaydigan mexanik silindr — bilan poygada g‘olib chiqishi kerak. Ikkalasi ham xabar yubordi va javob oldi, kim javobni birinchi ochsa,
        o‘sha yutadi. Navaxodan «qancha vaqt ketadi, ikki soatmi?» deb so‘rashdi. U «ko‘pi bilan ikki daqiqa» deb javob berdi. Mashina operatori hali ham
        ochish bilan band ekanida, navaxo taxminan to‘rt yarim daqiqada o‘z xabariga tasdiq — «roger» olgan edi.
      </p>

      <Lab title="Mashina va inson: tezlik poygasi" hint="Xabar uzunligini tanlab, poygani boshlang. Ikkala yo‘lakda ham xabar yuboriladi va javob qaytadi. Qizil chiziq — jangda buyruq foydali bo‘lib qoladigan oxirgi daqiqa.">
        <SpeedRace />
      </Lab>

      <Callout kind="life" title="navigator ilovasi">
        Navigator sizga «oldinda tirbandlik, boshqa ko‘chaga buriling» deb aytadi. Agar bu ma’lumot o‘n daqiqa kech kelsa, u endi foydasiz: siz allaqachon
        tirbandlikda turibsiz. Jangdagi aloqa ham shunday — xabarning qiymati soniyalar sayin kamayib boradi. Shuning uchun xavfsizlik bilan bir qatorda
        tezlik ham hal qiluvchi edi.
      </Callout>
    </Section>
  );
}

export function SaipanSection() {
  return (
    <Section id="saypan" number="VIII" title="Saypan: soxtalashtirib bo‘lmaydigan ovoz" lead="Xabarni o‘qiy olmaslik — bu yarim himoya. Uni soxtalashtira olmaslik — qolgan yarmi.">
      <p>
        Kod so‘zlovchilar tez orada jang maydonida o‘z qadrini isbotladi. Saypan orolidagi bir voqea buni yaqqol ko‘rsatadi. Dengiz piyodalari batalyoni
        chekingan yapon askarlari ilgari egallab turgan pozitsiyalarni egalladi. To‘satdan yaqin atrofda snaryadlar portlay boshladi. Ularni o‘z
        hamkasblari — batalyon oldinga siljiganidan bexabar amerikaliklar o‘qqa tutayotgan edi.
      </p>
      <p>
        Dengiz piyodalari radio orqali inglizcha xabar yuborib, qayerda ekanliklarini tushuntirishdi. Lekin zarbalar to‘xtamadi: o‘q uzayotganlar bu xabarlarni
        ularni aldamoqchi bo‘lgan yapon taqlidchilaridan deb o‘ylashdi. Faqat navaxocha xabar yuborilgandagina hujum qilayotganlar xatolarini tushunib,
        o‘qni to‘xtatishdi. Navaxocha xabarni hech qachon soxtalashtirib bo‘lmasdi, shuning uchun unga doim ishonsa bo‘lardi.
      </p>

      <Lab title="Do‘stmi yoki dushman?" hint="Siz artilleriya qo‘mondonisiz. Radio orqali inglizcha xabarlar kelyapti — ularning ba’zilarini yapon taqlidchilari yuborgan. Har safar qaror qabul qiling. Navaxocha tasdiqlash so‘rashingiz ham mumkin.">
        <FriendOrFoe />
      </Lab>

      <p>
        Bunday xabarlarning ishonchliligini tekshirish{" "}
        <Term def="Xabar haqiqatan da’vo qilingan manbadan kelganini va yo‘lda o‘zgartirilmaganini tekshirish. Zamonaviy kriptografiyada raqamli imzo shu vazifani bajaradi.">autentifikatsiya</Term>{" "}
        deyiladi. Bugun bu kriptografiyaning shifrlashdan kam bo‘lmagan muhim vazifasi.
      </p>
      <p>
        Kod so‘zlovchilarning shuhrati tez tarqaldi va 1942-yil oxiriga kelib yana sakson uch kishi so‘raldi. Navaxolar dengiz piyodalarining barcha olti
        diviziyasida xizmat qilishdi, ba’zan ularni boshqa Amerika qo‘shinlari ham vaqtincha olib turardi. So‘zlar urushi navaxolarni tez orada qahramonga
        aylantirdi. Boshqa askarlar ularning radiosi va miltig‘ini ko‘tarib yurishni taklif qilardi. Hatto ularga shaxsiy qo‘riqchilar ham tayinlandi —
        qisman o‘z safdoshlaridan himoya qilish uchun. Kamida uch marta kod so‘zlovchilarni yapon askari deb o‘ylab, amerikaliklarning o‘zi asirga olgan. Ular
        faqat o‘z batalyonidagi hamkasblari kafil bo‘lgandan keyingina qo‘yib yuborilgan.
      </p>

      <Callout kind="life" title="oilaviy maxfiy so‘z">
        Bugun firibgarlar sun’iy intellekt yordamida yaqinlaringizning ovozini soxtalashtira oladi: «Oyi, men muammoga tushdim, tezda pul o‘tkazing!» Ovozning
        o‘xshashligi endi dalil emas. Shuning uchun ko‘p oilalar faqat o‘zlari biladigan maxfiy so‘z kelishib oladi. Shubhali qo‘ng‘iroqda shu so‘zni so‘rash
        kifoya. Bu Saypandagi navaxocha xabarning zamonaviy ko‘rinishi: begona uni takrorlay olmaydi.
      </Callout>
    </Section>
  );
}

export function NaDeneSection() {
  return (
    <Section id="na-dene" number="IX" title="Na-Dene: bitta fe’l — butun gap" lead="Navaxo kodini mustahkam qilgan narsa — tilning o‘zi.">
      <p>
        Navaxo kodining buzib bo‘lmasligi bu tilning{" "}
        <Term def="Shimoliy Amerikadagi tillar oilasi. Unga navaxo, apachi va boshqa tillar kiradi. Osiyo va Yevropaning ma’lum tillari bilan qarindoshligi isbotlanmagan.">Na-Dene</Term>{" "}
        tillar oilasiga mansubligi bilan bog‘liq edi. Bu oila hech qanday Osiyo yoki Yevropa tili bilan bog‘lanmagan. Masalan, navaxo fe’li faqat egaga qarab
        emas, balki <strong>to‘ldiruvchiga</strong> qarab ham tuslanadi.
      </p>
      <p>
        Fe’lning qo‘shimchasi to‘ldiruvchi qaysi turga mansubligiga bog‘liq: uzun narsa (chilim, qalam), ingichka va egiluvchan narsa (ilon, tasma), donador
        narsa (shakar, tuz), bog‘langan narsa (pichan), quyuq va yopishqoq narsa (loy) va hokazo. Fe’l ravishlarni ham o‘z ichiga oladi. Unda so‘zlovchi
        aytayotgan voqeani o‘zi ko‘rganmi yoki boshqalardan eshitganmi — bu ham aks etadi. Natijada bitta fe’l butun bir gapga teng bo‘lishi mumkin. Tilni
        bilmagan odam uchun uning ma’nosini ajratib olish deyarli imkonsiz.
      </p>

      <Lab title="Bir so‘zda butun gap" hint="Avval o‘zbekcha so‘zga qo‘shimchalar qo‘shib, uning ma’nosi qanday kengayishini kuzating. Keyin navaxo fe’li nimalarni o‘z ichiga olishini ko‘ring.">
        <OneWordSentence />
      </Lab>

      <Callout kind="uz" title="hisob so‘zlari">
        O‘zbek tilida ham narsalarni turiga qarab sanaymiz: <em>bir dona</em> olma, <em>bir bosh</em> uzum, <em>bir tup</em> daraxt, <em>bir nafar</em> askar,{" "}
        <em>bir siqim</em> tuz, <em>bir bog‘</em> pichan. Chet ellik o‘quvchi uchun bu juda qiyin: nega «bir bosh olma» demaymiz? Navaxo tili bu g‘oyani
        yanada uzoqqa olib boradi. Narsaning shakli va turi alohida so‘z bilan emas, to‘g‘ridan-to‘g‘ri fe’lning ichida ifodalanadi.
      </Callout>
    </Section>
  );
}

export function IwoJimaSection() {
  return (
    <Section id="ivodzima" number="X" title="Ivo-Dzima va unutilgan qahramonlar" lead="Hech qachon buzilmagan kod — va uzoq yillik sukut.">
      <p>
        Tinch okeanidagi urush kuchaygani va amerikaliklar Solomon orollaridan Okinavagacha ilgarilagani sari navaxo kod so‘zlovchilarning roli tobora
        muhimlashib bordi. <strong>Ivo-Dzima</strong>ga hujumning dastlabki kunlarida sakkiz yuzdan ortiq navaxocha xabar yuborildi va ularning birortasida
        ham xato bo‘lmadi. General-mayor <strong>Xovard Konner</strong>ning so‘zlariga ko‘ra, navaxolarsiz dengiz piyodalari Ivo-Dzimani hech qachon egallay
        olmas edi.
      </p>
      <p>
        Kod so‘zlovchilarning jasorati yana bir sabab bilan hayratlanarli. Ular o‘z vazifasini bajarish uchun ko‘pincha chuqur diniy qo‘rquvlarini yengishga
        majbur bo‘lgan. Navaxolar e’tiqodiga ko‘ra, marhumlarning ruhlari — <Term def="Navaxo e’tiqodida marhumning ruhi. Agar jasad ustida marosim o‘tkazilmasa, u tiriklardan o‘ch oladi deb ishonilgan.">chindi</Term>{" "}
        — jasad ustida maxsus marosim o‘tkazilmasa, tiriklardan o‘ch oladi. Tinch okeanidagi urush juda qonli edi, jang maydonlari jasadlarga to‘la edi. Shunga
        qaramay, kod so‘zlovchilar o‘zlarini ta’qib qilayotgan chindilarga qaramay ishni davom ettirishga jasorat topishdi.
      </p>
      <p>
        Doris Polning «Navaxo kod so‘zlovchilari» kitobida bir kod so‘zlovchi shunday voqeani eslaydi. Tun bo‘yi davom etgan qattiq otishmadan keyin bir
        yapon askari qilich bilan ularning okopiga bostirib kirdi va uning yonidagi do‘stini og‘ir yaraladi. Do‘sti halok bo‘ldi. Kod so‘zlovchi esa mikrofonni
        qo‘ymay, kod bilan yordam chaqirishda davom etdi. Keyinchalik unga aytishlaricha, bo‘lib o‘tgan dahshatga qaramay, xabarining har bir bo‘g‘ini to‘g‘ri
        yetib borgan.
      </p>
      <p>
        Hammasi bo‘lib <strong>420 nafar</strong> navaxo kod so‘zlovchi xizmat qildi. Ularning jangchi sifatidagi jasorati tan olingan bo‘lsa-da, aloqadagi
        alohida roli maxfiy ma’lumot edi. Hukumat ularga bu ish haqida gapirishni taqiqladi va ularning noyob hissasi ommaga ma’lum qilinmadi. Xuddi Tyuring
        va Bletchli-park kriptoanalitiklari kabi, navaxolar ham o‘nlab yillar davomida e’tiborsiz qoldi.
      </p>

      <Lab title="Kod so‘zlovchilar tarixi" hint="Nuqtalarni bosing yoki tugmalar bilan oldinga-orqaga yuring.">
        <StoryTimeline events={NAVAJO_STORY} />
      </Lab>

      <p>
        Navaxolar mehnatiga eng katta hurmat — ularning kodi tarixda hech qachon buzilmagan juda kam kodlardan biri ekanidir. Yapon razvedkasi boshlig‘i,
        general-leytenant <strong>Seydzo Arisue</strong> keyinchalik tan oldi: ular Amerika harbiy-havo kuchlari kodini buzgan, lekin navaxo kodida bir qadam
        ham oldinga siljiy olmagan.
      </p>

      <Callout kind="fact" title="kitobdan tashqari">
        2001-yilda AQSh Kongressi birinchi 29 kod so‘zlovchini Oltin medal bilan taqdirladi, keyingilarga esa Kumush medallar berildi. O‘sha paytda birinchi
        guruhdan atigi bir necha kishi tirik edi. Ularning oxirgisi Chester Nez 2014-yilda vafot etdi.
      </Callout>
    </Section>
  );
}
