import { CodeVsCipher } from "@/components/interactive/CodeVsCipher";
import { Nulls } from "@/components/interactive/Nulls";
import { SecretWritingTree } from "@/components/interactive/SecretWritingTree";
import { Callout } from "@/components/ui/Callout";
import { Lab } from "@/components/ui/Lab";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Term } from "@/components/ui/Term";

export function Renaissance() {
  return (
    <Section
      id="uygonish"
      number="VIII"
      title="G‘arbda Uyg‘onish davri"
      lead="Italiya shahar-davlatlari, elchilar va birinchi yevropalik shifr buzuvchilar."
    >
      <p>
        Arab olamida ilm-fan yuksalayotgan 800–1200-yillarda Yevropa hali «qorong‘u asrlar»da edi.
        Maxfiy yozuv bilan asosan monastirlardagi rohiblar shug‘ullanardi. XV asrga kelib esa vaziyat
        o‘zgardi: Uyg‘onish davri san’at va ilmni qayta tiriltirdi, siyosiy fitnalar esa maxfiy aloqaga
        bo‘lgan ehtiyojni keskin oshirdi.
      </p>
      <p>
        Ayniqsa <strong>Italiya</strong> qulay muhit edi. U bir-biri bilan raqobatlashgan mustaqil
        shahar-davlatlardan iborat bo‘lib, har biri boshqalarining saroyida elchi saqlardi. Elchilarga
        ko‘rsatmalar, ulardan esa yig‘ilgan ma’lumotlar yuborilardi — bu yozishmalarni shifrlash zarur edi.
        Shu tariqa har bir davlatda shifr idorasi, har bir elchida esa shifr kotibi paydo bo‘ldi.
      </p>

      <Callout kind="life" title="diplomatiya bugun">
        Bugungi elchixonalar ham xabarlarni maxsus shifrlangan kanallar orqali almashadi. Besh yuz yil
        oldingi italyan shifr idoralari — zamonaviy kiberxavfsizlik xizmatlarining «bobosi».
      </Callout>

      <p>
        Ko‘p o‘tmay G‘arbda kriptoanaliz ham paydo bo‘ldi — ehtimol mustaqil ravishda, ehtimol arab
        olimlarining asarlari orqali. Ilk mashhur yevropalik kriptoanalitik — 1506-yilda Venetsiya shifr
        kotibi etib tayinlangan <strong>Jovanni Soro</strong> edi. Uning shuhrati shu qadar katta ediki,
        do‘st davlatlar, hatto Vatikan ham ochib bo‘lmas xabarlarni unga yuborardi. Monoalifboli shifrga
        hamon ishonib yurganlar esa Soro kabi ustalar ularning xatlarini qanchalik oson o‘qiyotganidan
        bexabar edi.
      </p>

      <h3>Nullar: chalg‘ituvchi belgilar</h3>
      <p>
        Zaiflikdan xabardor bo‘lganlar shifrni mustahkamlashga urinishdi. Eng oddiy usul —{" "}
        <Term def="Hech qanday harfni anglatmaydigan, faqat kriptoanalitikni chalg‘itish uchun qo‘shiladigan belgi.">
          nullar
        </Term>
        , ya’ni hech narsani anglatmaydigan belgilar. Masalan, har bir harf 1 dan 99 gacha bo‘lgan son bilan
        almashtirilsa, 73 ta son «bo‘sh» qoladi va ularni matnga istalgancha sochish mumkin. Qabul qiluvchi
        ularni bilib tashlab yuboradi, dushmanning chastotalar jadvali esa buziladi.
      </p>

      <Lab title="Nullar" hint="Bu sonlar qatorida haqiqiy harflar ham, nullar ham bor. Ularni ajratib, xabarni oching.">
        <Nulls />
      </Lab>

      <h3>Kod va shifr: farqi nimada?</h3>
      <p>
        Kundalik tilda «kod» deganda har qanday maxfiy usul tushuniladi, lekin kriptografiyada farq aniq:{" "}
        <strong>shifr</strong> — <em>harflarni</em> almashtirish,{" "}
        <Term def="Butun so‘z yoki iborani boshqa so‘z, son yoki belgi bilan almashtirish. Buning uchun kodlar kitobi (lug‘at) kerak.">
          kod
        </Term>{" "}
        esa <em>so‘z va iboralarni</em> almashtirish.
      </p>

      <Lab title="Kod va shifr yonma-yon" hint="Bir xil xabar: chapda so‘zlar butunlay almashadi, o‘ngda har bir harf alohida.">
        <CodeVsCipher />
      </Lab>

      <Reveal>
        <div className="my-8 overflow-x-auto font-sans">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink/20 text-ink-soft">
                <th className="py-2 pr-3" />
                <th className="py-2 pr-3">Kod (so‘zlar)</th>
                <th className="py-2 pr-3">Shifr (harflar)</th>
                <th className="py-2">Umumiy atama</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-ink/10">
                <td className="py-2 pr-3 font-semibold">Yashirish</td>
                <td className="py-2 pr-3">kodlash</td>
                <td className="py-2 pr-3">shifrlash</td>
                <td className="py-2">shifrlash (ingl. encrypt)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Ochish</td>
                <td className="py-2 pr-3">dekodlash</td>
                <td className="py-2 pr-3">deshifrlash</td>
                <td className="py-2">shifrni ochish (ingl. decrypt)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Reveal>

      <p>
        Bir qarashda kod kuchliroq ko‘rinadi: shifrni ochish uchun 26 ta belgini topish kifoya, kodni ochish
        uchun esa minglab kod so‘zlarni aniqlash kerak. Ammo kodlarning ikki jiddiy kamchiligi bor:
      </p>
      <ul className="my-4 list-disc space-y-2 pl-6 text-[1.08rem] leading-relaxed">
        <li>
          <b>Og‘ir va noqulay.</b> Istalgan xabarni yozish uchun minglab so‘zga kod belgilash kerak — kodlar
          kitobi qalin lug‘atga aylanadi.
        </li>
        <li>
          <b>Qo‘lga tushsa — falokat.</b> Kitob dushmanga o‘tsa, barcha xabarlar ochiladi va yangi kitobni har
          bir elchiga yetkazish kerak bo‘ladi. Shifr kaliti esa oson almashtiriladi va yodlanadi.
        </li>
      </ul>

      <Callout kind="life" title="kodlar atrofimizda">
        Radiodagi «10-4» («tushundim») kabi iboralar, ofitsiantlarning o‘zaro maxsus so‘zlari, do‘stlar
        orasidagi «shartli so‘zlar» — bularning hammasi kod. Ular qulay, lekin «lug‘at» oshkor bo‘lsa, butun
        tizim foydasiz bo‘lib qoladi.
      </Callout>

      <h3>Nomenklator — oltin o‘rtalik</h3>
      <p>
        Shuning uchun XVI asrda ko‘pincha{" "}
        <Term def="Shifr alifbosi va cheklangan kod so‘zlar ro‘yxatining birikmasi. Ko‘pincha nullar ham qo‘shilgan.">
          nomenklator
        </Term>{" "}
        ishlatilgan: xabarning asosiy qismi shifr alifbosi bilan, eng muhim so‘zlar (ismlar, unvonlar) esa
        qisqa kodlar ro‘yxati bilan yashiriladi. Biroq bu ham oddiy shifrdan unchalik kuchli emas edi:
        matnning asosiy qismi chastotalar tahliliga bo‘ysunadi, qolgan kod so‘zlarni esa kontekstdan taxmin
        qilish mumkin.
      </p>

      <Lab title="Maxfiy yozuv daraxti — to‘liq ko‘rinish" hint="Kod va shifr «almashtirish» shoxining ikki novdasi.">
        <SecretWritingTree initial="kod" />
      </Lab>

      <p>
        Eng yaxshi kriptoanalitiklar nomenklatorlar va nullarni ham yenga olishardi, ularning topgan sirlari
        esa Yevropa tarixining burilish nuqtalariga ta’sir ko‘rsatdi. Buning eng yorqin misoli — Shotlandiya
        qirolichasi Merining taqdiri: uning hayoti Meri shifrlovchilari va Yelizaveta shifr buzuvchilari
        o‘rtasidagi bellashuvga bog‘liq bo‘lib qoldi.
      </p>
    </Section>
  );
}
