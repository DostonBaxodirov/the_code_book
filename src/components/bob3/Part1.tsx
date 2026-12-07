import { PostcardRiddle } from "@/components/interactive/PostcardRiddle";
import { RadioWaves } from "@/components/interactive/RadioWaves";
import { StoryTimeline, type StoryEvent } from "@/components/interactive/StoryTimeline";
import { ZimmermannDecoder } from "@/components/interactive/ZimmermannDecoder";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

const TIMELINE_1917: StoryEvent[] = [
  { date: "16-yanvar, 1917", title: "Tsimmerman telegramma yuboradi", text: "Germaniya tashqi ishlar vaziri Arthur Tsimmerman Vashingtondagi elchiga shifrlangan telegramma jo‘natadi. Elchi uni Mexikodagi hamkasbiga, u esa Meksika prezidentiga yetkazishi kerak." },
  { date: "17-yanvar, 1917", title: "Inglizlar telegrammani ushlaydi", text: "Telegramma Angliya hududidan o‘tadigan liniyalar orqali yuborilgani uchun darhol 40-xonaga tushadi.", tone: "good" },
  { date: "Yanvar oxiri", title: "Montgomeri va de Grey ishda", text: "Bir necha soatda dastlabki parchalar, bir necha kunda esa rejaning asosiy mazmuni ochiladi. Admiral Xoll esa ochilgan matnni seyfga solib qo‘yadi.", tone: "good" },
  { date: "1-fevral, 1917", title: "Cheklanmagan suv osti urushi", text: "Kayzer buyrug‘i bilan Germaniya dengizda yangi hujumni boshlaydi. Inglizlar bu Amerikani urushga tortadi, deb kutadi.", tone: "bad" },
  { date: "3-fevral, 1917", title: "Vilson: «Betaraf qolamiz»", text: "Prezident Vudro Vilson Kongressda Amerika urushga kirmasligini, tinchlik o‘rnatuvchi bo‘lib qolishini e’lon qiladi. Endi Xollning boshqa iloji qolmaydi.", tone: "bad" },
  { date: "23-fevral, 1917", title: "Balfur telegrammani topshiradi", text: "Britaniya tashqi ishlar vaziri Artur Balfur Amerika elchisi Uolter Peyjga telegrammani beradi. Keyinchalik u buni hayotidagi eng dramatik lahza deb ataydi.", tone: "good" },
  { date: "27-fevral, 1917", title: "Vilson dalilni ko‘radi", text: "Prezident Germaniya Amerikaga qarshi to‘g‘ridan-to‘g‘ri tajovuzni qo‘llab-quvvatlayotganining isbotini o‘z ko‘zi bilan ko‘radi." },
  { date: "2-aprel, 1917", title: "Amerika urushga kiradi", text: "Yil boshida urushni «sivilizatsiyaga qarshi jinoyat» degan Vilson endi Kongressdan Germaniyaga qarshi urush e’lon qilishni so‘raydi. Uch yillik diplomatiya uddalay olmagan ishni bitta shifr ochilishi hal qildi.", tone: "good" },
];

export function RadioSection() {
  return (
    <Section id="radio" number="I" title="Simsiz aloqa: Markoni radiosi" lead="Xabar endi sim bo‘ylab emas, havo orqali uchadi — va uni hamma eshitadi.">
      <p className="dropcap">
        XIX asr oxirida kriptografiya chalkash ahvolda edi. Bebbij va Kasiski Vijener shifrini buzgandan beri kriptograflar yangi, ishonchli shifr izlardi.
        Savdogarlar ham, harbiylar ham telegrafning tezligidan foydalanmoqchi edi, lekin xabarlarini o‘g‘irlatib qo‘yishni istamasdi. Ustiga-ustak, asr
        bo‘sag‘asida italiyalik fizik <strong>Gulyelmo Markoni</strong> yanada qudratliroq aloqa vositasini ixtiro qildi va ishonchli shifrga ehtiyoj yana
        ham keskinlashdi.
      </p>
      <p>
        1894-yilda Markoni elektr zanjirlarining g‘alati xususiyati ustida tajriba boshladi. Ma’lum sharoitda bitta zanjirdagi tok uzoqroqda turgan,
        unga ulanmagan boshqa zanjirda ham tok hosil qilardi. Markoni zanjirlarni takomillashtirdi, quvvatni oshirdi, antennalar qo‘shdi va tez orada
        signalni taxminan 2,5 kilometrga yetkaza boshladi. U <Term def="Elektromagnit to‘lqinlar yordamida axborotni simsiz uzatish. To‘lqinlar antennadan har tomonga tarqaladi.">radio</Term>ni ixtiro
        qilgan edi. Telegraf yarim asrdan beri ishlab turardi, lekin u yuboruvchi va qabul qiluvchi orasida sim talab qilardi. Markonining tizimi esa
        simsiz edi: signal go‘yo sehr bilan havodan uchib o‘tardi.
      </p>
      <p>
        1896-yilda Markoni homiy izlab Britaniyaga ko‘chib o‘tdi va birinchi patentini oldi. U aloqa masofasini tobora oshirdi: avval Bristol ko‘rfazi
        orqali taxminan 14 kilometrga, keyin La-Mansh bo‘g‘ozi orqali Fransiyagacha 50 kilometrdan ortiq masofaga xabar yubordi. 1899-yilda u ajoyib
        reklama hiylasini o‘ylab topdi: dunyoning eng nufuzli yaxta poygasi — «Amerika kubogi»ni yoritayotgan muxbirlar kemalardan radio orqali
        Nyu-Yorkka xabar yuborishdi va ular ertasi kuni gazetalarda chiqdi.
      </p>
      <p>
        Harbiylar bu ixtiroga ham havas, ham xavotir bilan qaradi. Afzalligi ko‘rinib turardi: ikki nuqta orasida sim tortish shart emas, buning esa
        ko‘pincha iloji ham bo‘lmaydi. Ilgari portdagi admiral oylab dengizda yurgan kemalari bilan bog‘lana olmasdi. Endi u flotni qayerda bo‘lmasin
        boshqarishi mumkin edi. Generallar ham qayerga ko‘chmasin, batalonlari bilan doimiy aloqada bo‘la olardi. Bularning barchasi radio to‘lqinlarining
        tabiati bilan bog‘liq: ular <strong>har tomonga tarqaladi</strong> va qayerda bo‘lishidan qat’i nazar qabul qiluvchiga yetib boradi.
      </p>
      <p>
        Lekin aynan shu xususiyat radioning eng katta harbiy zaifligi ham edi. Xabar mo‘ljallangan qabul qiluvchiga yetib borgani kabi dushmanga ham
        muqarrar ravishda yetib boradi. Demak, ishonchli shifrlash zarurat bo‘lib qoldi: dushman har bir radio xabarni tutib olishi aniq bo‘lsa,
        kriptograflar uni o‘qiy olmasligini ta’minlashi kerak edi.
      </p>

      <Lab title="Sim va radio" hint="Rejimlarni almashtirib, xabar kimga yetib borishini kuzating. Keyin shifrlashni yoqing: dushman ham eshitadi, lekin tushunmaydi.">
        <RadioWaves />
      </Lab>

      <Callout kind="life" title="kafedagi bepul Wi-Fi">
        Wi-Fi ham radio. Kafedagi ochiq tarmoqqa ulanganingizda telefoningiz yuborgan har bir paket xuddi Markonining to‘lqinlari kabi atrofga tarqaladi:
        yonidagi stolda o‘tirgan har kim maxsus dastur bilan ularni «eshitishi» mumkin. Shuning uchun bank ilovalari va zamonaviy saytlar ma’lumotni
        shifrlab yuboradi (manzil satridagi qulf belgisi). Radioning bundan yuz yil oldingi muammosi bugun ham cho‘ntagimizda.
      </Callout>

      <p>
        Radio va Birinchi jahon urushi birgalikda samarali shifrga bo‘lgan ehtiyojni keskin oshirdi. Hamma yangi, ishonchli shifr kashf etilishini
        kutardi. Ammo 1914–1918-yillarda hech qanday buyuk kashfiyot bo‘lmadi, aksincha, kriptografik muvaffaqiyatsizliklar ketma-ketligi kuzatildi.
        Shifr yaratuvchilar bir nechta yangi shifr o‘ylab topdi, lekin ular birin-ketin buzildi. Bundan eng ko‘p Germaniya jabr ko‘rdi. Ittifoqchi shifr
        buzuvchilarning ustunligini 1917-yil 17-yanvarda inglizlar ushlab olgan bitta nemis telegrammasi yaxshi ko‘rsatadi.
      </p>
    </Section>
  );
}

export function Zimmermann() {
  return (
    <Section id="tsimmerman" number="II" title="Tsimmerman telegrammasi" lead="Bitta telegramma va uni o‘qib olgan bir guruh g‘ayrioddiy olimlar.">
      <p>
        1917-yil boshida Germaniya Britaniyaga qarshi dengizda yangi hujum rejalashtirayotgan edi. Ammo bu hujumda tasodifan Amerika kemalari ham
        zarar ko‘rishi yoki cho‘kib ketishi mumkin edi. Shu paytgacha Amerika betaraf edi va Germaniya uni urushga tortib qo‘yishdan qo‘rqardi. Shuning
        uchun Germaniya tashqi ishlar vaziri <strong>Arthur Tsimmerman</strong> Meksika bilan ittifoq tuzishni rejalashtirdi. Agar Amerika urushga kirsa,
        Germaniya Meksikaga AQShga o‘tib ketgan yerlarini qaytarib olishda yordam beradi. Shunda Amerika qo‘shinlarining ko‘p qismini Yevropaga emas,
        o‘z chegarasiga yuborishga majbur bo‘ladi.
      </p>
      <p>
        16-yanvarda Tsimmerman taklifini telegrammaga joyladi. Uni Vashingtondagi nemis elchisi qabul qilib, Mexikodagi elchiga uzatishi, u esa Meksika
        prezidentiga topshirishi kerak edi. Telegramma diplomatik <Term def="So‘z yoki iboralarni raqam (yoki boshqa belgi) bilan almashtiradigan tizim. Kodni ochish uchun kod kitobi kerak.">kod</Term> bilan
        shifrlangan edi: har bir so‘z yoki ibora kod kitobidagi raqam bilan almashtirilgan. Mazmuni qisqacha shunday edi: Germaniya Amerikani betaraf
        saqlashga harakat qiladi; bu amalga oshmasa, Meksikaga ittifoq taklif qiladi — birga urushish, birga sulh tuzish, saxiy moliyaviy yordam va
        Meksikaning Texas, Nyu-Meksiko hamda Arizonadagi yo‘qotilgan yerlarini qaytarib olishi.
      </p>
      <p>
        Tsimmerman telegrammani shifrlashga majbur edi, chunki Germaniya Atlantika orqali yuborgan barcha xabarlari ittifoqchilar tomonidan ushlanayotganini
        bilardi. Bu Britaniyaning urushdagi eng birinchi hujumkor harakatining natijasi edi. Urushning birinchi kuni tong otmasdan, ingliz kemasi
        <strong> «Telkoniya»</strong> qorong‘ilik pardasi ostida Germaniya qirg‘og‘iga yaqinlashdi, langar tashladi va dengiz tubidan bir dasta kabelni
        tortib chiqardi. Bular Germaniyaning Atlantika ortidagi dunyo bilan bog‘lovchi kabellari edi. Quyosh chiqqanda ular allaqachon kesib tashlangan edi.
        Endi nemislar xabarlarini xavfsiz bo‘lmagan radio orqali yoki boshqa davlatlarga tegishli kabellar orqali yuborishga majbur bo‘ldi. Tsimmerman
        telegrammasi ham Angliyadan o‘tadigan yo‘nalish bilan yuborildi va tez orada inglizlar qo‘liga tushdi.
      </p>

      <Lab
        title="Telegrammani ochish"
        hint="Kod raqamlari shu sahifa uchun o‘ylab topilgan. Ayrim guruhlarning ma’nosi «avvalgi telegrammalardan» ma’lum. Qolganlarini kontekstga qarab toping — 40-xona ham shunday ishlagan."
      >
        <ZimmermannDecoder />
      </Lab>

      <Callout kind="term" title="kod va shifr">
        Shifr har bir <em>harf</em>ni almashtiradi, kod esa butun <em>so‘z</em> yoki <em>ibora</em>ni bitta belgiga aylantiradi. Kodni ochish uchun
        butun kod kitobini qayta tiklash kerak: minglab so‘z — minglab raqam. Shuning uchun kod buzuvchilar har bir ochilgan telegrammani saqlab borardi.
        Har bir yangi xabar oldingi xabarlarda tiklangan so‘zlar ustiga quriladi.
      </Callout>
    </Section>
  );
}

export function Room40() {
  return (
    <Section id="xona-40" number="III" title="40-xona va Admiral Xollning seyfi" lead="Sirni bilish — ishning yarmi. Qachon oshkor qilishni bilish — qolgan yarmi.">
      <p>
        Ushlangan telegramma darhol Admiraltyning shifr byurosi — <strong>40-xona</strong>ga yuborildi. Bu nom byuro dastlab joylashgan xonaning raqamidan
        olingan edi. 40-xonada tilshunoslar, qadimgi tillar bilimdonlari va jumboq ishqibozlari ishlardi. Ular kriptoanalizda ajoyib natijalarga erishgan
        edi. Masalan, nemis ilohiyot asarlarining iste’dodli tarjimoni, ruhoniy <strong>Uilyam Montgomeri</strong> bir otkritkaga yashirilgan xabarni
        ochgan edi. Otkritka Turkiyadan Shotlandiyadagi ser Genri Jonsga kelgan edi. Ser Genri uni turklar asirligidagi o‘g‘lidan deb o‘yladi, lekin
        hayron bo‘ldi: otkritkaning orqasi bo‘m-bo‘sh, manzil esa g‘alati edi.
      </p>

      <Lab title="Bo‘sh otkritka" hint="Montgomeri kabi ishorama-ishora fikr yuriting. Otkritkani aylantirib ko‘rish ham mumkin.">
        <PostcardRiddle />
      </Lab>

      <p>
        Tsimmerman telegrammasi 40-xonaga kelganda, uni ochish Montgomeri va tinchlik davrida «Uilyam Xaynemann» nashriyotida ishlagan{" "}
        <strong>Naydjel de Grey</strong>ga topshirildi. Ular faqat yuqori darajadagi diplomatik yozishmalarda ishlatiladigan shifr bilan ishlayotganini
        darhol tushunishdi va shoshilinch ishga kirishdi. Vazifa oson emas edi, lekin ular shunga o‘xshash shifrlangan boshqa telegrammalarning tahlillariga
        tayana olishdi. Bir necha soat ichida matnning ayrim parchalari tiklandi. Bu xabar o‘ta muhim ekanini ko‘rsatishga yetarli edi. Bir necha kundan
        keyin Tsimmermanning dahshatli rejasining asosiy chiziqlari ko‘rindi.
      </p>
      <p>
        Ikki kriptoanalitik yangi dengiz hujumining og‘ir oqibatlarini anglab yetdi. Lekin ular yana bir narsani ko‘rdi: Germaniya vaziri Amerikaga
        hujumni rag‘batlantirmoqda. Bu esa prezident Vilsonni betaraflikdan voz kechishga undashi mumkin edi. Telegrammada eng xavfli tahdid ham, Amerikaning
        ittifoqchilar safiga qo‘shilish imkoniyati ham bor edi.
      </p>
      <p>
        Montgomeri va de Grey ochilgan matnni harbiy-dengiz razvedkasi boshlig‘i admiral ser <strong>Uilyam Xoll</strong>ga olib borishdi. Ular admiral
        uni darhol amerikaliklarga beradi deb kutishgan edi. Ammo Xoll matnni shunchaki seyfiga solib qo‘ydi. Uning hisobicha, agar yangi dengiz hujumi
        baribir Amerikani urushga tortsa, telegrammani oshkor qilishning hojati yo‘q edi. Oshkor qilish esa inglizlar nemis kodlarini o‘qiyotganini fosh
        qilib qo‘yishi mumkin edi.
      </p>

      <Lab title="1917-yil: telegrammaning yo‘li" hint="Voqealarni ketma-ket ko‘rib chiqing: Xoll nega kutdi va nega oxir-oqibat telegrammani oshkor qildi?">
        <StoryTimeline events={TIMELINE_1917} />
      </Lab>

      <p>
        Tarixchi <strong>Barbara Takman</strong> bu voqeani tahlil qilib, shunday xulosaga keladi: telegramma ushlanmaganida ham, nemislar ertami-kechmi
        Amerikani urushga tortadigan boshqa ish qilardi. Lekin vaqt kech edi va Amerika yana kechiksa, ittifoqchilar muzokaraga majbur bo‘lishi mumkin
        edi. Uning fikricha, telegramma tarixning uzun yo‘lidagi kichik bir tosh edi, xolos. Ammo kichik tosh ham Go‘liyotni yiqitishi mumkin: bu tosh
        Amerikaning boshqa xalqlardan alohida, xotirjam yashay oladi, degan xomxayolini yo‘q qildi.
      </p>

      <Callout kind="life" title="sirni qachon ochish kerak">
        Do‘stingizga tug‘ilgan kun uchun «kutilmagan» bayram tayyorlanayotganini tasodifan bilib qoldingiz, deylik. Hammaga aytib yuborsangiz — manba (kim
        sizga aytganini) fosh qilasiz va kelgusida hech kim sizga sir ishonmaydi. Admiral Xoll ham shunday dilemmaga duch keldi: ma’lumot qimmatli, lekin
        uni ishlatish 40-xonaning o‘zini fosh qilishi mumkin edi. Bu dilemma Ikkinchi jahon urushida yana ham keskinroq ko‘rinishda qaytadi.
      </Callout>
    </Section>
  );
}
