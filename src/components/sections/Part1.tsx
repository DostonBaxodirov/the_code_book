import { InvisibleInk } from "@/components/interactive/InvisibleInk";
import { ShavedHead } from "@/components/interactive/ShavedHead";
import { WaxTablet } from "@/components/interactive/WaxTablet";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Prolog() {
  return (
    <Section
      id="prolog"
      number="I"
      title="Fotheringey qasridagi sud"
      lead="1586-yil, 15-oktabr. Bir ayolning hayoti bir varaq qog‘ozdagi shifrning mustahkamligiga bog‘liq bo‘lib qoldi."
    >
      <p className="dropcap">
        Tasavvur qiling: 1586-yilning kuzi, Angliyadagi Fotheringey qasri. Zal o‘rtasida bo‘sh taxt
        turibdi — u bu yerda yo‘q, lekin hamma narsani boshqarayotgan qirolicha Yelizaveta I ning
        ramzi. Qarshisida, ayblanuvchilar o‘rindig‘ida esa uning amakivachchasi — o‘n sakkiz yil
        asirlikda o‘tgan, kasallikdan holdan toygan, ammo hamon mag‘rur Shotlandiya qirolichasi{" "}
        <strong>Meri Styuart</strong> o‘tiribdi.
      </p>
      <p>
        Ayblov — <strong>davlatga xiyonat</strong>: Yelizavetani o‘ldirib, Angliya tojini egallash
        fitnasida qatnashish. Yosh katolik zodagonlardan iborat fitnachilar allaqachon qo‘lga olingan va
        qatl etilgan. Endi Yelizavetaning bosh kotibi va ayg‘oqchilar boshlig‘i ser Frensis Uolsingem
        Merining o‘zi ham bu fitnaga rozilik berganini isbotlashi kerak. Yelizaveta qarindoshini — va
        boshqa davlatning qirolichasini — faqat aybi zarracha shubhasiz bo‘lgandagina qatl ettirishga
        rozi edi.
      </p>
      <p>
        Merining himoyachisi ham, guvohi ham yo‘q edi. Lekin uning ishonchi bor edi: fitnachilar bilan
        barcha yozishmalari{" "}
        <Term def="Xabarni oldindan kelishilgan qoida bo‘yicha begona odam tushuna olmaydigan ko‘rinishga keltirish.">
          shifrlangan
        </Term>{" "}
        edi. Maktublar ushlangan bo‘lsa ham, ularni hech kim o‘qiy olmasa — ular dalil emas. Faqat bitta
        shart bor edi: <strong>shifr buzilmagan bo‘lishi kerak</strong>. Uolsingemning qo‘lida esa
        Angliyaning eng mohir shifr buzuvchisi — Tomas Felippes bor edi.
      </p>

      <Reveal>
        <div className="my-10 grid overflow-hidden rounded-2xl border border-ink/10 font-sans sm:grid-cols-2">
          <div className="bg-emerald-900/90 p-6 text-emerald-50">
            <p className="text-xs tracking-[0.2em] uppercase opacity-70">Agar shifr chidasa</p>
            <p className="mt-2 font-display text-2xl font-bold">Dalil yo‘q — hayot</p>
            <p className="mt-2 text-sm opacity-80">Maktublar shunchaki ma’nosiz belgilar bo‘lib qoladi.</p>
          </div>
          <div className="bg-crimson p-6 text-rose-50">
            <p className="text-xs tracking-[0.2em] uppercase opacity-70">Agar shifr buzilsa</p>
            <p className="mt-2 font-display text-2xl font-bold">Dalil bor — o‘lim</p>
            <p className="mt-2 text-sm opacity-80">Merining har bir so‘zi unga qarshi guvohlik beradi.</p>
          </div>
        </div>
      </Reveal>

      <p>
        Tarixda birinchi marta ham, oxirgi marta ham emas — inson hayoti shifrning kuchiga bog‘liq
        bo‘lib qoldi. Bu hikoya qanday tugaganini bilish uchun avval maxfiy yozuvning ikki ming
        yillik yo‘lini bosib o‘tamiz.
      </p>

      <Callout kind="life" title="nega bu bizga muhim?">
        Bugun biz ham telefonimizdagi yozishmalar, bank kartamiz va parollarimiz shifrlangan deb
        ishonamiz. Bu ishonch o‘rinli bo‘lishi uchun shifr haqiqatan ham mustahkam bo‘lishi kerak.
        Merining hikoyasi — kuchsiz himoyaga qattiq ishonish qanchalik xavfli ekani haqidagi abadiy
        saboq.
      </Callout>
    </Section>
  );
}

export function Evolution() {
  return (
    <Section
      id="evolyutsiya"
      number="II"
      title="Maxfiy yozuvning tug‘ilishi"
      lead="Mum ostidagi xabar, qirilgan bosh va ko‘rinmas siyoh — eng qadimgi sir saqlash usullari."
    >
      <p>
        Maxfiy yozuv haqidagi eng qadimgi hikoyalardan biri «tarixning otasi» Gerodotga tegishli.
        Miloddan avvalgi 480-yilda fors shohi Kserks Yunonistonga to‘satdan hujum qilish uchun yillar
        davomida ulkan qo‘shin to‘playdi. Buni Fors shahri Suzada surgunda yashayotgan yunon{" "}
        <strong>Demarat</strong> ko‘rib qoladi va vatandoshlarini ogohlantirmoqchi bo‘ladi. Ammo yo‘llarda
        fors qo‘riqchilari bor — xabarni qanday o‘tkazish mumkin?
      </p>
      <p>
        Demaratning yechimi: yog‘och yozuv taxtachasidagi mumni qirib olib, xabarni to‘g‘ridan-to‘g‘ri
        yog‘ochga yozish va ustidan yana mum quyish. Qo‘riqchilar «bo‘sh» taxtachani bemalol o‘tkazib
        yuborishadi. Spartada ham hech kim sirni payqamaydi — toki qirol Leonidning rafiqasi{" "}
        <strong>Gorgo</strong> mumni qirib ko‘rishni taklif qilmaguncha.
      </p>

      <Lab
        title="Demaratning mum taxtachasi"
        hint="Mum qatlamini sichqoncha yoki barmoq bilan qirib tashlang. Ostida nima yashiringan ekan?"
      >
        <WaxTablet />
      </Lab>

      <p>
        Ogohlantirilgan yunonlar kumush konlari daromadini harbiy kemalar qurishga sarflashdi. Kserks
        eng katta ustunligi — kutilmaganlikni yo‘qotdi. Salamin ko‘rfazidagi jangda yunonlar kattaroq fors
        flotini tor ko‘rfazga jalb qilib, bir kun ichida tor-mor etishdi. Mumning ostidagi bir necha
        qator yozuv butun bir urush taqdirini hal qilgan edi.
      </p>

      <h3>Bosh terisidagi maktub</h3>
      <p>
        Gerodot yana bir voqeani hikoya qiladi. Gistiey Milet hukmdori Aristagorni fors shohiga qarshi
        qo‘zg‘olon ko‘tarishga undamoqchi edi. Ko‘rsatmalarini xavfsiz yetkazish uchun u choparning
        boshini qirdirdi, xabarni bosh terisiga yozdi va soch qayta o‘sishini kutdi. Chopar hech
        narsa olib ketmayotgandek bemalol yo‘lga chiqdi, manzilga yetgach esa boshini qirib, uni
        qabul qiluvchiga egilib ko‘rsatdi.
      </p>

      <Lab title="Gistiyening chopari" hint="Vaqtni oldinga suring va xabar qanday yashirinishini kuzating.">
        <ShavedHead />
      </Lab>

      <h3>Steganografiya</h3>
      <p>
        Xabarning <em>borligini</em> yashirish orqali maxfiylikka erishish{" "}
        <Term def="Yunoncha steganos — «yopilgan», graphein — «yozmoq». Xabarning mavjudligining o‘zini yashirish san’ati.">
          steganografiya
        </Term>{" "}
        deb ataladi. Gerodotdan beri o‘tgan ikki ming yil ichida uning juda ko‘p turlari paydo bo‘ldi.
        Qadimgi Xitoyda xabar yupqa ipakka yozilib, kichik sharcha qilib g‘ijimlangan, mum bilan
        qoplangan — chopar esa bu sharchani yutib yuborgan.
      </p>
      <p>
        Ko‘rinmas siyoh ham steganografiyaning bir turi. Milodiy I asrdayoq Pliniy Katta bir o‘simlik
        sharbatini ko‘rinmas siyoh sifatida ishlatish mumkinligini yozgan: quriganda u shaffof
        bo‘ladi, lekin sekin isitilsa, kuyib jigarrang tusga kiradi. Uglerodga boy ko‘plab organik
        suyuqliklar xuddi shunday xususiyatga ega.
      </p>

      <Callout kind="term" title="Steganografiya">
        Maqsad — <b>xabarni yashirish</b>. Kuzatuvchi bu yerda umuman xabar borligini ham sezmasligi
        kerak. Mum taxtacha, qirilgan bosh, ko‘rinmas siyoh, tiqin ichidagi maktub — barchasi
        steganografiya.
      </Callout>

      <Lab title="Ko‘rinmas siyoh" hint="Bu qog‘oz bo‘sh ko‘rinadi. Sham bilan sekin isitib ko‘ring.">
        <InvisibleInk />
      </Lab>

      <Callout kind="life" title="steganografiya bugun">
        <p>
          Uyda sinab ko‘ring: limon sharbatiga botirilgan cho‘tka bilan oq qog‘ozga yozing, quriting,
          so‘ng kattalar nazoratida dazmol bilan isiting — yozuv jigarrang bo‘lib paydo bo‘ladi.
        </p>
        <p>
          Pul banknotlaridagi suv belgilari va faqat ultrabinafsha nurda ko‘rinadigan bo‘yoqlar —
          steganografiyaning zamonaviy qarindoshlari. Kompyuterda esa butun bir matnni oddiy fotosurat
          piksellari ichiga ko‘zga ko‘rinmas tarzda yashirish mumkin: rasm o‘zgarmagandek ko‘rinadi.
        </p>
      </Callout>

      <p>
        Steganografiyaning shu qadar uzoq yashagani u ma’lum darajada xavfsizlik berishini ko‘rsatadi.
        Biroq uning tub zaifligi bor: chopar tintuv qilinib, xabar topilsa,{" "}
        <strong>mazmuni darhol oshkor bo‘ladi</strong>. Sinchkov qo‘riqchi chegaradan o‘tgan har bir
        odamni tekshirishi — mumni qirishi, bo‘sh qog‘ozlarni isitishi, hatto sochlarni qirdirishi
        mumkin. Ertami-kechmi qaysidir xabar albatta qo‘lga tushadi.
      </p>
    </Section>
  );
}
