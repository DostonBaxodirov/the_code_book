import { BeerBarrel } from "@/components/interactive/BeerBarrel";
import { ForgedPostscript } from "@/components/interactive/ForgedPostscript";
import { LetterRoute } from "@/components/interactive/LetterRoute";
import { MaryTimeline } from "@/components/interactive/MaryTimeline";
import { Nomenclator } from "@/components/interactive/Nomenclator";
import { SpyNetwork } from "@/components/interactive/SpyNetwork";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Babington() {
  return (
    <Section
      id="babington"
      number="IX"
      title="Babington fitnasi"
      lead="Shifrlangan maktublar, pivo bochkasi va ikki tomonlama ayg‘oqchi."
    >
      <h3>Fojialarga to‘la hayot</h3>
      <p>
        Meri 1542-yilda tug‘ildi va bir haftalik bo‘lganida, otasi Jeyms V vafot etgach, Shotlandiya
        qirolichasiga aylandi. Uning hayoti ertakdek boshlanib, fojia bilan davom etdi: Fransiya saroyidagi
        baxtli bolalik, Fransiya qirolichasi bo‘lish, erta bevalik, Shotlandiyaga qaytish, bir-biridan og‘ir
        nikohlar, isyon, taxtdan voz kechish — va nihoyat Angliyaga qochib, amakivachchasi Yelizavetadan
        panoh so‘rash.
      </p>

      <MaryTimeline />

      <p>
        Bu dahshatli xato edi. Yelizaveta Meriga panoh emas, qamoqxona berdi. Sababi oddiy: ingliz
        katoliklari Merini Angliyaning <em>haqiqiy</em> qirolichasi deb bilishardi. Ular Genrix VIII ning
        Anna Boleyn bilan nikohini — demak, uning qizi Yelizavetaning taxtga huquqini ham tan olishmasdi.
        Tyudorlar avlodidan bo‘lgan Meri esa ular uchun qonuniy merosxo‘r edi.
      </p>
      <p>
        O‘n sakkiz yil davomida Meri qasrdan qasrga ko‘chirildi. Yillar o‘tgani sari sog‘lig‘i yomonlashdi,
        imtiyozlari birin-ketin olib qo‘yildi. 1586-yilga kelib u Chartli-Xollda qattiq nazorat ostida edi:
        chiquvchi maktublari musodara qilinar, keluvchi xatlar unga yetkazilmasdi. Hatto 19 yoshli o‘g‘li —
        Shotlandiya qiroli Jeyms VI ham, onasining dushmanlari qo‘lida tarbiyalangani uchun, undan yuz
        o‘girgan edi.
      </p>

      <h3>Gilbert Gifford va pivo bochkasi</h3>
      <p>
        Ana shunday umidsiz kunlarda, 1586-yil yanvarida, Meri kutilmaganda Yevropadagi tarafdorlaridan
        maktublar oldi. Ularni Rimda ruhoniylikka o‘qigan yosh katolik <strong>Gilbert Gifford</strong>{" "}
        yashirincha olib kirgan edi. Uning usuli ayyorona edi: maktub charm xaltachaga o‘ralib, pivo
        bochkasining ichi bo‘sh tiqiniga yashirilar, bochka esa qamoqxonaga oddiy pivo sifatida yetkazilardi.
      </p>

      <Lab title="Pivo bochkasidagi maktub" hint="Maktub qamoqxonaga qanday kirib-chiqqanini bosqichma-bosqich kuzating.">
        <BeerBarrel />
      </Lab>

      <Callout kind="fact" title="ikki qavatli himoya">
        Bu yerda <b>steganografiya</b> (maktub tiqinga yashirilgan) va <b>kriptografiya</b> (maktub
        shifrlangan) birga qo‘llangan. Qog‘ozda bu juda ishonchli tizim. Ammo quyida ko‘ramizki, uning eng
        zaif bo‘g‘ini — inson edi.
      </Callout>

      <h3>Fitna</h3>
      <p>
        Bu orada Londonda 24 yoshli, jozibali va ziyoli aslzoda <strong>Entoni Babington</strong> atrofida
        yosh katoliklar guruhi to‘plandi. Katoliklarga qarshi qattiq ta’qiblardan g‘azablangan bu yigitlar
        1586-yil bahorida jasur reja tuzishdi: Merini ozod qilish, Yelizavetani o‘ldirish va chet el yordamida
        qo‘zg‘olon ko‘tarish. Lekin buning uchun Merining roziligi kerak edi.
      </p>
      <p>
        Iyul oyida Gifford Babingtonga Merining maktubini olib keldi. Babington javobida rejani batafsil
        bayon qildi: qirolichani ozod qilish va «uzurpator»ni olti nafar do‘sti yo‘q qilishini yozdi.
        Maktub odatdagidek pivo bochkasi orqali yuborildi va ehtiyot uchun shifrlandi — oddiy alifbo bilan
        emas, <strong>nomenklator</strong> bilan: harflar uchun 23 ta belgi (j, v va w siz), so‘z va iboralar
        uchun 35 ta belgi, 4 ta null va «keyingi harf takrorlanadi» degan maxsus belgi.
      </p>

      <Lab
        title="Nomenklator uslubidagi shifr"
        hint="Bu — illyustratsiya: belgilar biz tomondan tanlangan, asl nomenklator boshqacha ko‘rinishda bo‘lgan. Xabar yozib, uni XVI asr uslubida shifrlang."
      >
        <Nomenclator />
      </Lab>

      <h3>Ikki tomonlama ayg‘oqchi</h3>
      <p>
        Gifford ishini ishonch bilan bajarardi: turli taxalluslar bilan yurar, katoliklar orasidagi aloqalari
        tufayli xavfsiz boshpanalardan foydalanardi. Lekin u har safar yo‘lda kichik «aylanma» qilardi. Gifford
        aslida{" "}
        <Term def="Bir tomonga xizmat qilayotgandek ko‘rinib, aslida qarshi tomon uchun ishlaydigan ayg‘oqchi.">
          ikki tomonlama ayg‘oqchi
        </Term>{" "}
        edi: Angliyaga qaytishdan oldinoq u Uolsingemga xizmatini taklif qilgan, uning katolik ekanligi esa
        fitnachilar orasiga kirish uchun ideal niqob bo‘lgan. Chopar bo‘lish g‘oyasini ham unga aynan Uolsingem
        bergan edi.
      </p>
      <p>
        Uolsingem — Yelizavetaning eng qattiqqo‘l vaziri va qirolicha xavfsizligi uchun mas’ul ayg‘oqchilar
        boshlig‘i — butun Yevropani qamragan tarmoq qurgan edi.
      </p>

      <Lab title="Uolsingemning ayg‘oqchilar tarmog‘i" hint="Raqamlar — har bir mamlakatdagi hisobot manbalari soni.">
        <SpyNetwork />
      </Lab>

      <p>
        Gifford Meriga yoki Meridan olgan har bir maktubni avval Uolsingemga olib borardi. U yerda muhr
        ehtiyotkorlik bilan ochilar, maktubdan nusxa olinar, so‘ng asl nusxa aynan o‘xshash muhr bilan qayta
        yopilardi. «Tegilmagan» maktub manziliga yetib borar, hech kim hech narsadan shubhalanmasdi.
      </p>

      <Lab title="Maktubning haqiqiy yo‘li" hint="Meri nimani ko‘rgan va aslida nima bo‘lganini solishtiring.">
        <LetterRoute />
      </Lab>

      <h3>Tomas Felippes ishga kirishadi</h3>
      <p>
        Nusxalarni ochish Uolsingemning shifr kotibi <strong>Tomas Felippes</strong>ning vazifasi edi. U besh
        tilni bilardi va Yevropaning eng kuchli kriptoanalitiklaridan biri edi. Uning ish uslubi — biz
        «Amaliyot» bo‘limida qilgan ishning o‘zi: belgilarni sanash, eng ko‘p uchraganlariga taxminiy qiymat
        berish, bema’ni natija chiqsa orqaga qaytish, nullarni ajratib tashlash, qolgan kod so‘zlarni esa
        kontekstdan topish.
      </p>

      <Callout kind="life" title="o‘sha tsikl — bugun ham">
        Sanash → taxmin qilish → tekshirish → xato bo‘lsa, orqaga qaytish. Zamonaviy kriptoanalitiklar ham shu
        tsiklda ishlaydi, faqat qog‘oz va qalam o‘rniga kuchli kompyuterlar bilan.
      </Callout>

      <p>
        Babingtonning maktubi tez orada ochildi. Uolsingem fitnachilarni darhol qo‘lga olishi mumkin edi,
        ammo u sabr qildi: unga Merining o‘zidan dalil kerak edi. Va u keldi. <strong>1586-yil 17-iyulda</strong>{" "}
        Meri Babingtonga javob yozib, rejani ma’qulladi — bu bilan o‘z taqdirini hal qildi. Felippes bu
        maktubni ham osongina ochdi va unga dor belgisini chizib qo‘ydi.
      </p>

      <h3>Soxta qo‘shimcha</h3>
      <p>
        Uolsingemga endi fitnachilarning barcha ismlari kerak edi. U Felippesga Merining maktubi oxiriga
        soxta qo‘shimcha yozishni buyurdi. Felippes boshqalarning qo‘lyozmasini ham mohirona ko‘chira olardi.
        Qo‘shimcha Merining nomenklatori bilan shifrlangan edi va mazmuni taxminan quyidagicha edi:
      </p>

      <ForgedPostscript />

      <h3>Hibs, sud va qatl</h3>
      <p>
        Babington chet elga chiqish uchun pasport so‘rab borganida ozgina qolib qo‘lga tushdi, lekin
        qovoqxonadan qilichi va plashini qoldirib, orqa eshikdan qochib ketdi. Bir necha kun yashirinib
        yurgach, avgust o‘rtasida u sheriklari bilan birga ushlandi va qatl etildi.
      </p>
      <p>
        Bu orada Meri ham hibsga olindi. Oktabr oyida Fotheringeyda sud bo‘lib o‘tdi. Meri o‘zini vazmin tutdi
        va fitnaga aloqasi yo‘qligini ta’kidladi, ammo ochilgan maktublar oldida bu so‘zlar kuchsiz edi. Uni
        aybdor deb topishdi va Yelizaveta o‘lim hukmiga imzo chekdi.
      </p>
      <p>
        <strong>1587-yil 8-fevralda</strong> Meri Fotheringey qasrida qatl etildi. U so‘nggi daqiqalarini
        vazminlik bilan o‘tkazdi: duo qildi, jallodlarni kechirdi va oilasining «Oxirim — mening boshlanishim»
        degan shiorini yodida tutdi. Zamondoshlarining yozishicha, sodiq kichkina iti oxirigacha uning
        yonidan ketmagan. Uni hukm qilgan narsa qilich ham, qo‘shin ham emas — bir varaq qog‘oz va o‘sha
        qog‘ozdagi shifrning kuchsizligi edi.
      </p>
    </Section>
  );
}
