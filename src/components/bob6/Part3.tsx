import { EchelonFilter } from "@/components/interactive/EchelonFilter";
import { HttpsHandshake } from "@/components/interactive/HttpsHandshake";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";
import { groupDigits } from "@/lib/cipher";

export function DebateSection() {
  return (
    <Section id="bahs" number="VIII" title="Tinglash huquqi: huquq-tartibot tomoni" lead="Jinoyatchilar ham shifrlashni o‘rganib oldi.">
      <p>
        Zimmermann va PGP atrofidagi tergov axborot asrida shifrlashning foydasi va zarari haqida katta bahsni alangalatdi. PGP ning tarqalishi kriptograflar,
        siyosatchilar, fuqarolik erkinliklari himoyachilari va huquq-tartibot xodimlarini keng tarqalgan shifrlash oqibatlari haqida o‘ylashga majbur qildi. Bir
        tomonda Zimmermann kabi, kuchli shifrlash jamiyat uchun ne’mat — u har bir insonga raqamli yozishmalarida maxfiylik beradi, deb hisoblovchilar turardi. Ikkinchi
        tomonda esa shifrlashni jamiyatga tahdid deb biluvchilar: jinoyatchilar va terrorchilar politsiya tinglovidan xavfsiz holda yashirin aloqa qila oladi.
      </p>
      <p>
        Huquq-tartibot idoralari qonun va tartibni saqlash uchun samarali tinglash zarur, shuning uchun ular tinglashni davom ettira olishi uchun shifrlash cheklanishi
        kerak, deb ta’kidlaydi. Politsiya kuchli shifr bilan o‘zini himoya qilayotgan jinoyatchilarga allaqachon duch kelgan. Bir nemis huquqshunosining aytishicha,
        qurol va giyohvand moddalar savdosi kabi «qaynoq» bizneslar endi telefonda emas, balki butun dunyo ma’lumot tarmoqlarida shifrlangan holda kelishiladi. Oq
        uydagi bir amaldor Amerikada ham shunday xavotirli tendensiyani qayd etgan: uyushgan jinoyatchilik a’zolari kompyuter tizimlari va kuchli shifrlashning eng
        ilg‘or foydalanuvchilari qatoriga kiradi. Masalan, Kolumbiyaning Kali karteli giyohvand moddalar bitimlarini shifrlangan aloqa orqali kelishgan.
      </p>
      <p>
        Jinoyatchilar va terrorchilar faqat aloqani emas, rejalari va yozuvlarini ham shifrlaydi — bu dalillarni tiklashni qiyinlashtiradi. 1995-yilda Tokio metrosida
        gaz hujumini uyushtirgan «Aum Sinrikyo» sektasi ba’zi hujjatlarini RSA bilan shifrlagani aniqlangan. 1993-yilgi Jahon savdo markazidagi portlash ishtirokchilaridan
        biri kelgusi teraktlar rejalarini noutbukida shifrlangan holda saqlagan. Xalqaro terror tashkilotlaridan tashqari oddiy jinoyatchilar ham shifrdan
        foydalanadi: masalan, Amerikadagi noqonuniy qimor sindikati to‘rt yil davomida hisob-kitoblarini shifrlab kelgan.
      </p>

      <Reveal>
        <div className="my-8 rounded-xl border border-ink/10 bg-paper-2/60 p-5 font-sans">
          <p className="text-xs font-semibold tracking-wider text-ink-soft uppercase">1997-yilgi tadqiqot bashorati</p>
          <p className="mt-1 text-sm text-ink">
            Doroti Denning va Uilyam Bo tadqiqotiga ko‘ra, dunyoda shifrlash bilan bog‘liq 500 ga yaqin jinoiy ish bo‘lgan va bu son har yili taxminan ikki baravar
            ortadi, deb taxmin qilingan.
          </p>
          <div className="mt-4 flex items-end gap-2">
            {[500, 1000, 2000, 4000, 8000].map((v, i) => (
              <div key={v} className="flex flex-1 flex-col items-center">
                <span className="font-mono text-[11px] text-ink-soft">{groupDigits(v)}</span>
                <div className="mt-1 w-full rounded-t bg-crimson/70" style={{ height: `${(v / 8000) * 96 + 4}px` }} />
                <span className="mt-1 font-mono text-[11px] text-ink">{1997 + i}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <p>
        Mamlakat ichidagi politsiya ishidan tashqari milliy xavfsizlik masalasi ham bor. Amerikaning Milliy xavfsizlik agentligi (
        <Term def="National Security Agency — AQShning elektron razvedka va shifrlar bilan shug‘ullanadigan davlat agentligi.">NSA</Term>) dushman davlatlarning
        yozishmalarini ochib, razvedka ma’lumotlarini to‘plash uchun javobgar. NSA Britaniya, Avstraliya, Kanada va Yangi Zelandiya bilan hamkorlikda butun dunyo
        bo‘ylab tinglash stansiyalari tarmog‘ini boshqaradi — bu davlatlar ma’lumot yig‘ib, bir-biri bilan almashadi.
      </p>
    </Section>
  );
}

export function EchelonSection() {
  return (
    <Section id="echelon" number="IX" title="Echelon: shubhali so‘zlar lug‘ati" lead="Hammani tinglaydigan tizim va uning ko‘r nuqtasi.">
      <p>
        Bu tarmoqqa Angliyaning Yorkshir grafligidagi Menvit-Xill razvedka bazasi ham kiradi — dunyodagi eng katta josuslik stansiyasi. Uning vazifalaridan biri —{" "}
        <strong>Echelon</strong> tizimi bilan bog‘liq. Echelon elektron xatlar, fakslar, telekslar va telefon qo‘ng‘iroqlarini skanerlab, muayyan so‘zlarni qidira
        oladi. U shubhali so‘zlar lug‘ati asosida ishlaydi — masalan, terror tashkilotlarining nomlari, «qotil», «Pentagon» kabi so‘zlar — va ularni real vaqtda tanib
        oladigan darajada aqlli. Echelon shubhali xabarlarni keyinchalik batafsil tekshirish uchun belgilab qo‘yadi. Bu unga muayyan siyosiy guruhlar yoki terror
        tashkilotlarining xabarlarini kuzatish imkonini beradi.
      </p>
      <p>
        Biroq barcha xabarlar kuchli shifrlangan bo‘lsa, Echelon amalda befoyda bo‘lib qoladi. Unda qatnashayotgan har bir davlat siyosiy fitnalar va terror hujumlari
        haqidagi qimmatli razvedka ma’lumotlarini yo‘qotadi.
      </p>

      <Lab title="Kalit so‘z filtri" hint="Filtrni ishga tushiring va kim belgilanishini kuzating. Lug‘atdagi so‘zlarni o‘chirib-yoqing, o‘z so‘zingizni qo‘shing, so‘ng shifrlangan xabarlar ulushini oshirib ko‘ring. Xabarlar o‘quv maqsadida o‘ylab topilgan.">
        <EchelonFilter />
      </Lab>

      <Callout kind="fact" title="kitobdan tashqari">
        Echelon uzoq vaqt rasmiy tasdiqlanmagan edi. 2001-yilda Yevropa parlamentining maxsus qo‘mitasi tizim haqiqatan mavjudligini tan olgan hisobot e’lon qildi va
        Yevropa fuqarolariga shaxsiy hayotini himoya qilish uchun xatlarini shifrlashni tavsiya etdi. Shu tariqa Zimmermannning maslahati rasmiy hujjatga ham yozildi.
      </Callout>
    </Section>
  );
}

export function PrivacySection() {
  return (
    <Section id="erkinlik" number="X" title="Maxfiylik — inson huquqi" lead="Kriptografiya — ma’lumotni himoya qilish texnologiyasi, xuddi qo‘lqop qo‘lni himoya qilgani kabi.">
      <p>
        Bahsning narigi tomonida fuqarolik erkinliklari himoyachilari turadi — masalan, Demokratiya va texnologiya markazi hamda Elektron chegara jamg‘armasi (EFF).
        Shifrlash tarafdorlarining dalili shunga asoslanadi: shaxsiy hayot daxlsizligi — insonning asosiy huquqi. Buni 1948-yilda qabul qilingan Inson huquqlari
        umumjahon deklaratsiyasining 12-moddasi ham tan oladi:
      </p>

      <Reveal>
        <blockquote className="my-10 border-l-4 border-gold/60 pl-5 font-display text-xl leading-relaxed text-ink italic">
          Hech kimning shaxsiy va oilaviy hayotiga o‘zboshimchalik bilan aralashilmasligi, uning uy-joy daxlsizligi va yozishmalarining sir saqlanishiga, sha’ni va
          obro‘siga tajovuz qilinmasligi kerak. Har bir inson bunday aralashuv yoki tajovuzdan qonun yo‘li bilan himoyalanish huquqiga ega.
          <span className="mt-3 block font-sans text-sm text-ink-soft not-italic">— Inson huquqlari umumjahon deklaratsiyasi, 12-modda (mazmunan tarjima)</span>
        </blockquote>
      </Reveal>

      <p>
        Erkinlik himoyachilarining fikricha, shaxsiy hayot huquqini kafolatlash uchun shifrlash keng tarqalishi shart. Aks holda ilg‘or kuzatuv texnologiyalari
        tinglashning yangi davrini va undan muqarrar kelib chiqadigan suiiste’mollarni boshlab beradi. O‘tmishda dunyo hukumatlari o‘z kuchidan begunoh fuqarolarni
        tinglash uchun ko‘p marta foydalangan.
      </p>
      <p>
        Asossiz va uzluksiz tinglashning eng mashhur misollaridan biri — <strong>Martin Lyuter King</strong>. Uning telefon suhbatlari bir necha yil davomida
        tinglangan. Masalan, 1963-yilda FBR tinglash orqali King haqida ma’lumot olib, uni fuqarolik huquqlari to‘g‘risidagi qonun muhokamasida foydalanishi uchun bir
        senatorga yetkazgan. Umuman olganda, FBR King obro‘sini to‘kish uchun uning shaxsiy hayoti tafsilotlarini to‘plagan, yozuvlarni hatto rafiqasiga yuborgan va
        prezident oldida eshittirgan. King Nobel mukofotini olgandan keyin esa uni taqdirlashni o‘ylayotgan har qanday tashkilotga sharmandali tafsilotlar yetkazilgan.
      </p>
      <p>
        Ehtimol, hammaning shaxsiy hayotiga eng katta tajovuz — xalqaro Echelon dasturidir. Echelon tinglovini oqlashi shart emas va u aniq odamlarga qaratilmagan:
        sun’iy yo‘ldoshlardan qaytayotgan aloqa signallarini ushlab, hamma ma’lumotni farqlamay yig‘adi. Alisa Bobga okean ortiga mutlaqo zararsiz xat yuborsa, Echelon
        uni albatta ushlaydi. Xatda Echelon lug‘atidagi bir-ikki so‘z tasodifan uchrab qolsa, u ekstremistik guruhlar va terror to‘dalarining xabarlari bilan bir
        qatorda batafsil tekshiruvga tushadi. Huquq-tartibot idoralari shifrlash Echelonni ko‘r qilib qo‘yishi sababli uni taqiqlash kerak, deydi. Erkinlik himoyachilari
        esa aynan shu sababli shifrlash zarur, deb hisoblaydi.
      </p>

      <Reveal>
        <blockquote className="my-10 border-l-4 border-gold/60 pl-5 font-display text-xl leading-relaxed text-ink italic">
          Ba’zi jinoyatchilar foydalanishi mumkin, deb butun bir texnologiyani bo‘g‘ib qo‘yish — yomon siyosat. O‘g‘ri barmoq izi qoldirmaslik uchun qo‘lqop kiyishi
          mumkin, lekin hech kim qo‘lqop sotishni taqiqlamaydi. Qo‘lqop qo‘lni sovuq va jarohatdan, kriptografiya esa ma’lumotni xakerlar, firibgarlar va sanoat
          josuslaridan himoya qiladi. Ikkalasi ham arzon va hamma joyda bor.
          <span className="mt-3 block font-sans text-sm text-ink-soft not-italic">— RSA mualliflaridan biri Ron Rivestning fikri, qayta hikoya</span>
        </blockquote>
      </Reveal>

      <Callout kind="uz" title="Konstitutsiyada ham yozilgan">
        O‘zbekiston Respublikasi Konstitutsiyasi ham har kimning shaxsiy hayoti daxlsizligini, yozishmalari, telefon so‘zlashuvlari va boshqa xabarlari sir
        saqlanishini kafolatlaydi. Bu huquqni cheklash faqat qonunda belgilangan tartibda mumkin. Raqamli asrda bu yozishmalarning aksariyati xat emas, xabar va
        elektron pochta — va ularni himoya qiluvchi asosiy vosita kriptografiyadir.
      </Callout>
    </Section>
  );
}

export function CommerceSection() {
  return (
    <Section id="savdo" number="XI" title="Internet savdo va brauzerdagi qulf" lead="Erkinlik tarafdorlarining eng kuchli ittifoqchisi — yirik kompaniyalar.">
      <p>
        Fuqarolik erkinliklari himoyachilarining eng katta ittifoqchilari, ehtimol, yirik korporatsiyalardir. Kitob yozilgan paytda Internet savdo endigina
        boshlanayotgan edi, lekin savdo hajmi tez o‘sardi: kitoblar, musiqa disklari va kompyuter dasturlari sotuvchilari yo‘l boshlagan, ortidan supermarketlar,
        sayyohlik kompaniyalari va boshqa bizneslar ergashgan. Bir necha yildan keyin Internet savdo bozorda hukmron bo‘lishi mumkin edi — faqat bitta shart bilan:
        kompaniyalar xavfsizlik va ishonch muammosini hal qilsa. Biznes moliyaviy operatsiyalarning maxfiyligi va xavfsizligini kafolatlashi kerak, buning yagona yo‘li
        esa kuchli shifrlash.
      </p>
      <p>
        Internetdagi xarid ochiq kalitli kriptografiya bilan himoyalanishi mumkin. Alisa kompaniya saytiga kirib, mahsulot tanlaydi. U ismi, manzili va karta
        ma’lumotlari so‘ralgan buyurtma formasini to‘ldiradi. Keyin Alisa formani kompaniyaning ochiq kaliti bilan shifrlaydi. Shifrlangan forma kompaniyaga yuboriladi
        va uni faqat kompaniya ocha oladi, chunki ochish uchun kerakli yopiq kalit faqat unda bor. Bularning barchasini Alisaning brauzeri kompaniya kompyuteri bilan
        birga avtomatik bajaradi.
      </p>

      <Lab title="Brauzerdagi qulf" hint="Kitob tanlang va «Buyurtma berish»ni bosing, so‘ng paketlarni birma-bir yuboring. Kafe Wi-Fi’sini tinglayotgan Eva nimani ko‘rishiga e’tibor bering. Keyin HTTP (qulfsiz) rejimini sinab ko‘ring.">
        <HttpsHandshake />
      </Lab>

      <p>
        Kompaniyalar kuchli shifrlashni yana bir sabab bilan xohlaydi. Ular kompyuter bazalarida juda katta hajmdagi ma’lumot saqlaydi: mahsulotlar tavsifi, mijozlar
        ma’lumotlari, buxgalteriya hisoblari. Tabiiyki, kompaniyalar bu ma’lumotlarni kompyuterga kirib olib, ularni o‘g‘irlashi mumkin bo‘lgan xakerlardan himoya
        qilmoqchi. Bunga saqlanayotgan ma’lumotlarni shifrlash orqali erishish mumkin: kimdir bazaga kirib olsa ham, uni o‘qiy olmaydi.
      </p>
      <p>
        Xullas, bahsda ikki lager hukmron edi: fuqarolik erkinliklari himoyachilari va biznes kuchli shifrlash tarafdori, huquq-tartibot idoralari esa qattiq
        cheklovlar tarafdori. Ammo keyinroq murosaga olib kelishi mumkin bo‘lgan uchinchi yo‘l paydo bo‘ldi.
      </p>

      <Callout kind="fact" title="kitobdan tashqari">
        Kitob yozilganda shifrlangan saytlar ozchilik edi. 2015-yilda bepul sertifikat beruvchi «Let’s Encrypt» loyihasi ishga tushdi va bugun brauzerlarda ochilayotgan
        sahifalarning 90 foizdan ortig‘i qulf belgisi bilan — HTTPS orqali yuklanadi. Qulfsiz saytni esa brauzerning o‘zi «Xavfsiz emas» deb ogohlantiradi.
      </Callout>
    </Section>
  );
}
