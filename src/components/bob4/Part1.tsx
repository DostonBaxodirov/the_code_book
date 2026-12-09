import { MidwayTrap } from "@/components/interactive/MidwayTrap";
import { NavajoLexicon } from "@/components/interactive/NavajoLexicon";
import { NavajoSpeller } from "@/components/interactive/NavajoSpeller";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function MidwaySection() {
  return (
    <Section id="midway" number="I" title="Midway: razvedka g‘alabasi" lead="Bletchli Yevropada Enigmani o‘qiyotganda, Tinch okeanida ham shifrlar urushi qizib borardi.">
      <p className="dropcap">
        Inglizlar nemis Enigmasini buzib, Yevropadagi urush yo‘nalishini o‘zgartirayotgan paytda amerikalik kod buzuvchilar ham Tinch okeanida xuddi shunday
        muhim ish qilayotgan edi. Ular yapon shifrlarini, jumladan, <Term def="Yaponiya diplomatik yozishmalarida ishlatilgan shifr mashinasining amerikaliklar bergan nomi. AQSh kriptoanalitiklari uni urushdan oldinoq ochishgan.">«Purple»</Term>{" "}
        deb atalgan shifrni ochishga muvaffaq bo‘lgan edi.
      </p>
      <p>
        1942-yil iyunida amerikaliklar yapon flotining ayyorona rejasini o‘qishdi. Yaponlar shimoldagi <strong>Aleut orollariga</strong> soxta hujum
        uyushtirib, Amerika flotini o‘sha tomonga tortmoqchi edi. Shunda asosiy nishon — Tinch okeani o‘rtasidagi <strong>Midway</strong> oroli himoyasiz
        qolardi. Amerika kemalari o‘yinni qabul qilgandek Midwaydan uzoqlashdi, lekin aslida juda uzoqqa ketmadi. Kriptoanalitiklar Midwayga hujum haqidagi
        yapon buyrug‘ini ushlab, ochishgach, kemalar tezda qaytib keldi va orolni himoya qildi. Bu Tinch okeanidagi urushning eng muhim janglaridan biriga
        aylandi.
      </p>
      <p>
        Admiral <strong>Chester Nimits</strong> keyinchalik Midwaydagi g‘alabani avvalo razvedka g‘alabasi deb atadi: yaponlar kutilmagan zarba bermoqchi
        edi, lekin oxir-oqibat o‘zlari kutilmagan holatga tushib qolishdi.
      </p>

      <Lab
        title="«AF» qayerda?"
        hint="Bu hiyla kitobda yo‘q, lekin tarixda bo‘lgan: Gavayidagi kod buzuvchilar guruhi dushman nishonining kod belgisini shu yo‘l bilan aniqlagan. Qaysi oroldan «ochiq» xabar yuborishni tanlang va yaponlarning javobini kuting."
      >
        <MidwayTrap />
      </Lab>

      <Callout kind="fact" title="kitobdan tashqari">
        Yaponlar Midwayni o‘z xabarlarida «AF» deb atardi. Kommandor Jozef Roshfor boshchiligidagi kod buzuvchilar bu Midway ekaniga deyarli ishonishardi,
        lekin Vashingtonda boshqa fikrdagilar ham bor edi. Shunda Midway garnizoni oddiy, shifrlanmagan xabarda suv tozalash qurilmasi buzilganini
        «tasodifan» aytib qo‘ydi. Ko‘p o‘tmay yapon xabarida «AF da suv kam» degan gap paydo bo‘ldi. Bu 3-bobdagi kriblarning o‘zi: dushman shifrlab
        yuboradigan so‘zni o‘zingiz «ekib» qo‘yasiz.
      </Callout>
    </Section>
  );
}

export function JungleSection() {
  return (
    <Section id="jangal" number="II" title="Jangalda shifrlashga vaqt yo‘q" lead="Eng mustahkam shifr ham kech kelsa, foydasiz.">
      <p>
        Amerikaliklar o‘z aloqasini himoya qilish uchun Enigmaga o‘xshash mexanik shifr mashinalaridan foydalanardi. Enigmadan farqli o‘laroq, bu mashinalar
        hech qachon buzilmadi. Ammo Tinch okeanidagi janglarda qo‘mondonlar ularning jiddiy kamchiligini sezib qolishdi: elektromexanik shifrlash ishonchli,
        lekin juda <strong>sekin</strong> edi.
      </p>
      <p>
        Xabarni mashinaga harfma-harf terish, chiqqan natijani ham harfma-harf yozib olish, keyin radist orqali uzatish kerak edi. Qabul qiluvchi radist
        shifrmatnni shifr mutaxassisiga topshirardi. U to‘g‘ri kalitni topib, mashinani sozlar va matnni yana harfma-harf ochardi. Bunday nozik ish uchun
        shtabda yoki kemada vaqt ham, joy ham topiladi. Lekin Tinch okeani orollaridagi shiddatli janglarga mashina deyarli yaramasdi.
      </p>
      <p>
        Bir harbiy muxbir jangal janglaridagi aloqa qiyinchiliklarini shunday tasvirlagan: jang kichik maydonga siqilganda hamma narsa soniyalar bilan hal
        bo‘ladi, shifrlash va ochishga vaqt qolmaydi. Bunday paytda oddiy ingliz tili — iloji boricha qo‘pol so‘zlar bilan — oxirgi chora bo‘lib qolardi.
        Afsuski, ko‘plab yapon askarlari Amerika kollejlarida o‘qigan va inglizchani, hatto so‘kinishlarni ham yaxshi bilardi. Amerika strategiyasi va
        taktikasi haqidagi qimmatli ma’lumotlar dushman qo‘liga tushayotgan edi.
      </p>

      <Callout kind="uz" title="chet elda o‘zbekcha gaplashish">
        Chet elda metro vagonida do‘stingiz bilan o‘zbekcha gaplashsangiz, atrofdagilar hech narsa tushunmaydi: ona tilingiz tabiiy «shifr»ga aylanadi.
        Lekin yoningizda bitta o‘zbek yoki o‘zbekchani tushunadigan turk, qozoq yoki uyg‘ur o‘tirgan bo‘lsa, «shifr» darhol ochiladi. Yapon askarlari
        uchun ingliz tili aynan shunday edi: ular bu tilni bilishardi. Amerikaliklarga esa dunyoda deyarli hech kim bilmaydigan til kerak edi.
      </Callout>
    </Section>
  );
}

export function JohnstonSection() {
  return (
    <Section id="jonston" number="III" title="Filipp Jonstonning g‘oyasi" lead="Bolalikda o‘rganilgan til urush paytida qurolga aylanadi.">
      <p>
        Bu muammoga birinchilardan bo‘lib javob bergan odam Los-Anjeleslik muhandis <strong>Filipp Jonston</strong> edi. U urushga borish uchun juda keksa,
        lekin yordam berishni juda istardi. 1942-yil boshida u bolalik tajribasidan ilhomlangan shifrlash tizimini o‘ylab topdi. Protestant missionerning
        o‘g‘li bo‘lgan Jonston Arizonadagi <Term def="Shimoliy Amerikadagi eng yirik tub aholi xalqlaridan biri. Asosan AQShning janubi-g‘arbida — Arizona, Nyu-Meksiko va Yuta shtatlarida yashaydi.">navaxo</Term>{" "}
        rezervatsiyalarida o‘sgan va navaxo madaniyatini juda yaxshi bilardi.
      </p>
      <p>
        Jonston bu tilda erkin gaplasha oladigan kam sonli begonalardan biri edi. Shuning uchun u navaxolar va hukumat vakillari o‘rtasidagi muzokaralarda
        tarjimon bo‘lib ishlagan. Hatto to‘qqiz yoshida Oq uyda prezident <strong>Teodor Ruzvelt</strong> bilan uchrashuvda ikki navaxo uchun tarjimonlik
        qilgan: ular o‘z xalqiga adolatliroq munosabatni so‘rab kelgan edi.
      </p>
      <p>
        Jonston navaxo tili begonalar uchun naqadar tushunarsiz ekanini yaxshi bilardi. Shunda uning xayoliga bir fikr keldi: navaxo tili — yoki boshqa
        biror tub amerikalik xalq tili — deyarli buzib bo‘lmaydigan kod bo‘la oladi. Agar Tinch okeanidagi har bir batalyonda radist sifatida ikki navaxo
        ishlasa, aloqa xavfsizligi ta’minlanadi. Bu mexanik shifrlash qurilmasidan ancha sodda va uni buzish ancha qiyin bo‘lardi.
      </p>
      <p>
        Jonston g‘oyasini San-Diyego yaqinidagi Kemp-Elliott harbiy bazasining aloqa ofitseri, podpolkovnik <strong>Jeyms Jons</strong>ga olib bordi.
        Hayron qolgan ofitserga bir nechta navaxocha ibora aytishning o‘zi uni g‘oyani jiddiy ko‘rib chiqishga ko‘ndirdi. Ikki haftadan keyin Jonston ikki
        navaxo bilan qaytib keldi. Ular dengiz piyodalari ofitserlari oldida sinovdan o‘tishi kerak edi.
      </p>
      <p>
        Navaxolarni bir-biridan ajratib qo‘yishdi. Biriga oltita odatiy harbiy xabar inglizcha berildi. U ularni navaxochaga o‘girib, radio orqali
        sherigiga uzatdi. Sherigi xabarlarni yana inglizchaga o‘girib, yozib berdi. Ofitserlar ularni asl nusxa bilan solishtirishdi: birorta ham xato yo‘q
        edi. Tajriba loyihasi darhol tasdiqlandi va navaxolarni yollash boshlandi.
      </p>

      <Callout kind="life" title="«buzilgan telefon»">
        Bolalikda «buzilgan telefon» o‘ynaganmisiz? Gap quloqdan quloqqa o‘tib, oxirida butunlay boshqa narsaga aylanib qoladi. Navaxolarning sinovi ham
        shunga o‘xshardi: inglizcha → navaxocha → radio → navaxocha → inglizcha. Lekin ularning «telefoni» buzilmadi. Har bir bo‘g‘in o‘zgarmay yetib bordi.
      </Callout>

      <p>
        Amerika urushga kirgan paytda navaxolar og‘ir sharoitda yashar va ularga past nazar bilan qarashardi. Shunga qaramay, qabila kengashi urushni
        qo‘llab-quvvatladi va sodiqligini e’lon qildi: ularning so‘zlariga ko‘ra, Amerikaning ilk aholisidan ko‘ra sofroq vatanparvar topilmaydi. Navaxolar
        urushga shu qadar intilardiki, ba’zilari yoshini oshirib aytdi, ba’zilari esa minimal 54 kilogramm vaznga yetish uchun bir dasta banan yeb, ko‘p
        suv ichib kelishdi.
      </p>
      <p>
        Shuning uchun keyinchalik <strong>navaxo kod so‘zlovchilari</strong> deb atalgan guruhga nomzod topish qiyin bo‘lmadi. Pyorl-Xarbor bombardimonidan
        to‘rt oy o‘tmay, yigirma to‘qqiz navaxo — ba’zilari atigi o‘n besh yoshda — dengiz piyodalarining sakkiz haftalik aloqa kursida o‘qishni boshladi.
      </p>
    </Section>
  );
}

export function LexiconSection() {
  return (
    <Section id="kod-lugati" number="IV" title="Choktav saboqi va harbiy lug‘at" lead="Tilda «tank» degan so‘z bo‘lmasa, nima qilish kerak?">
      <p>
        O‘qishni boshlashdan oldin dengiz piyodalari bir muammoni hal qilishi kerak edi. Bu muammo tub amerikalik xalq tiliga asoslangan yagona oldingi kodni
        ham qiynagan edi. Birinchi jahon urushida Fransiya shimolida 141-piyoda polkining D rotasi komandiri, kapitan <strong>Xorner</strong>{" "}
        <Term def="Shimoliy Amerikaning janubi-sharqida yashagan tub aholi xalqi. Birinchi jahon urushida choktav askarlari radioda o‘z tillarida gaplashgan.">choktav</Term>{" "}
        qabilasidan sakkiz kishini radist qilib tayinlagan edi.
      </p>
      <p>
        Dushmanlardan hech kim bu tilni tushunmagani uchun aloqa xavfsiz edi. Ammo tizimda jiddiy kamchilik bor edi: choktav tilida zamonaviy harbiy
        atamalar yo‘q edi. Xabardagi aniq texnik atamani noaniq choktavcha ibora bilan almashtirishga to‘g‘ri kelardi. Qabul qiluvchi uni noto‘g‘ri tushunib
        qolishi mumkin edi.
      </p>
      <p>
        Navaxo tilida ham xuddi shu muammo paydo bo‘lardi. Shuning uchun dengiz piyodalari tarjima qilib bo‘lmaydigan inglizcha so‘zlar o‘rniga
        ishlatiladigan maxsus <strong>navaxo lug‘ati</strong>ni tuzishga qaror qilishdi. Bu har qanday noaniqlikni yo‘qotardi. Lug‘atni tuzishda o‘quvchi
        navaxolarning o‘zlari yordam berdi. Ular harbiy atamalar uchun ko‘pincha tabiat olamidan so‘z tanlashdi: qushlar nomi samolyotlarni, baliqlar nomi
        kemalarni bildirdi.
      </p>
      <p>
        Masalan, <em>kolibri</em> (<span className="font-mono text-sm">Da-he-tih-hi</span>) qiruvchi samolyotni, <em>boyqush</em> kuzatuv samolyotini,{" "}
        <em>qurbaqa</em> (<span className="font-mono text-sm">Chal</span>) amfibiya mashinasini, <em>temir baliq</em> (
        <span className="font-mono text-sm">Besh-lo</span>) esa suv osti kemasini anglatardi. Qo‘mondonlar «urush boshliqlari», vzvodlar «loy urug‘lari»,
        istehkomlar «g‘or uylar», minomyotlar esa «cho‘kkalab o‘tirgan to‘plar» deb ataldi. To‘liq lug‘atda 274 ta so‘z bor edi.
      </p>

      <Lab title="Kod lug‘ati" hint="Chap ustundagi «tabiat» so‘zini tanlang, keyin o‘ng ustundan uning harbiy ma’nosini toping. Navaxocha so‘zi faqat kitob va kod alifbosida uchraganlarida ko‘rsatiladi.">
        <NavajoLexicon />
      </Lab>

      <Callout kind="life" title="emoji lug‘ati">
        Yoshlar chatidagi 🔥 — «zo‘r», 🐐 — «eng zo‘ri», 💀 — «kulgidan o‘ldim». Ota-onalar bu belgilarni ko‘rib, rostdan ham olov, echki yoki bosh
        suyagi haqida gap ketyapti, deb o‘ylashi mumkin. Bu ham kichik «kod lug‘ati»: so‘zning to‘g‘ri ma’nosini faqat lug‘atni bilganlar tushunadi.
        Navaxolarning «temir baliq»i ham xuddi shunday — tilni bilgan, lekin lug‘atdan bexabar odam uchun bu shunchaki g‘alati baliq.
      </Callout>
    </Section>
  );
}

export function AlphabetSection() {
  return (
    <Section id="alifbo" number="V" title="Navaxo kod alifbosi" lead="Lug‘atda yo‘q so‘zni harflab aytish kerak — lekin buni ham sir saqlab.">
      <p>
        Lug‘at qanchalik boy bo‘lmasin, oldindan taxmin qilib bo‘lmaydigan so‘zlar, odamlar va joylarning nomlari baribir uchrab turardi. Buning yechimi —
        qiyin so‘zlarni harflab aytish uchun maxsus kodlangan{" "}
        <Term def="Har bir harfni bitta so‘z bilan aytish usuli. Radio shovqinida ham harflarni adashtirmaslikka yordam beradi.">fonetik alifbo</Term> edi.
      </p>
      <p>
        Masalan, <strong>Pacific</strong> (Tinch okeani) so‘zi avval inglizcha «pig, ant, cat, ice, fox, ice, cat» (cho‘chqa, chumoli, mushuk, muz, tulki,
        muz, mushuk) deb harflanardi. Keyin har bir so‘z navaxochaga o‘girilardi:{" "}
        <span className="font-mono text-sm">bi-sodih, wol-la-chee, moasi, tkin, ma-e, tkin, moasi</span>. Shunday qilib, dushman eshitadigan narsa
        ingliz harflari ham, inglizcha so‘zlar ham emas — faqat notanish tildagi so‘zlar edi.
      </p>

      <Lab title="Navaxo alifbosida yozish" hint="So‘z yozing yoki tayyor nomlardan birini tanlang. Har bir harf uchun inglizcha so‘z va uning navaxocha kodi chiqadi. O‘zbekcha o‘ va g‘ oddiy O va G deb olinadi.">
        <NavajoSpeller />
      </Lab>

      <Callout kind="life" title="«A — Anvar, B — Botir»">
        Telefonda bankka pasport seriyasini aytayotganda «A — Anvar, B — Botir» deb harflaysiz. Uchuvchilar va dispetcherlar esa «Alfa, Bravo, Charli»
        deyishadi. Bu alifbolarning maqsadi faqat aniqlik: «B» va «P» shovqinda adashib ketmasin. Navaxo alifbosi esa ikkala vazifani bajarardi: harfni
        aniq yetkazardi va uni begonalardan yashirardi.
      </Callout>
    </Section>
  );
}
