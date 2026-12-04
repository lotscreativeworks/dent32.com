import Link from "next/link";
import { Faq } from "@/components/client/Faq";
import { HeroVideo } from "@/components/client/HeroVideo";
import { IgEmbed } from "@/components/client/IgEmbed";
import { WaForm } from "@/components/client/WaForm";
import { BaCard, BlogCard, delay, LangRail, NextStep, SecHead, SIZES_RAIL } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { Img } from "@/components/Img";
import { Shell } from "@/components/Shell";
import { dentistLd, jsonLd, websiteLd } from "@/lib/seo";
import { ADDRESS, GMB, IG, type Lang, MAP_EMBED, OFFICIAL_NAME, type PageKey, PHONE, PHONE_E164, POSTS, REELS, route, STRIP, translator, VISUAL_WARNING } from "@/lib/site";

/** Anasayfadaki "Beylikdüzü diş rehberleri" listesi: [sayfa anahtarı, TR, EN, isteğe bağlı çapa] */
const LOCAL_GUIDES: [PageKey, string, string, string?][] = [
  ["post-ruhsat", "Ruhsatlı diş polikliniği nasıl anlaşılır?", "Is the dental practice licensed?"],
  ["post-huseyinasci", "Dr. Hüseyin Aşcı kimdir?", "Who is Dr. Hüseyin Aşcı?"],
  ["post-kadro", "Beylikdüzü diş hekimlerimiz", "Our dentists in Beylikdüzü"],
  ["treat-implant", "İmplant tedavisi", "Dental implants"],
  ["post-allon4", "All-on-4 ve tüm çene implant", "All-on-4 and full-arch implants"],
  ["treat-kaplama", "Zirkonyum kaplama", "Zirconia crowns"],
  ["post-lamine", "Lamine kaplama", "Laminate veneers"],
  ["treat-gulus", "Gülüş tasarımı", "Smile design"],
  ["treat-orto", "Ortodonti ve şeffaf plak", "Orthodontics and aligners"],
  ["treat-beyaz", "Diş beyazlatma", "Teeth whitening"],
  ["treat-kanal", "Kanal tedavisi", "Root canal treatment"],
  ["treat-diseti", "Diş eti tedavisi", "Gum treatment"],
  ["treat-cocuk", "Çocuklarda diş tedavisi", "Dental care for children"],
  ["post-takmatemizlik", "Protez diş (takma diş)", "Dentures"],
  ["post-beynobet", "Nöbetçi, acil ve hafta sonu diş hekimi", "Emergency and weekend dentist"],
  ["post-beyfiyat", "Diş tedavisi fiyatları", "Treatment prices"],
  ["contact", "Mahallelerden ve çevre ilçelerden ulaşım", "Getting here from nearby areas", "nasil-gelinir|getting-here"],
];

export function Home({ lang }: { lang: Lang }) {
  const t = translator(lang);

  const faq = lang === "tr" ? [
    { q: "Dent32 Beylikdüzü'nün neresinde?", a: `Barış Mahallesi'nde, E-5 yanyolu üzerindeki Ginza Lavinya'dayız (No:30 D:179, 34520 Beylikdüzü / İstanbul). Esenyurt, Avcılar ve Büyükçekmece'den de kolayca ulaşılır; harita ve yol tarifi <a class="text-link" href="${route("contact", lang)}">iletişim sayfamızda</a>.` },
    { q: "Dent32'de hangi diş hekimleri var?", a: `Beylikdüzü'ndeki kliniğimizde üç diş hekimi hasta kabul eder: kurucu hekim Dr. Hüseyin Aşcı, Dt. Anıl Işıklı ve Dt. Fulya Toraman. Dr. Aşcı'nın klinik çalışmalarının merkezinde implant, All-on-4 ve All-on-6 tüm çene implant, zirkonyum kaplama ve lamine yer alır. Hekimlerimizi <a class="text-link" href="${route("post-kadro", lang)}">Beylikdüzü diş hekimlerimiz</a> yazısında tanıtıyoruz.` },
    { q: "Hafta sonu açık mısınız?", a: `Cumartesi açığız: klinik pazartesiden cumartesiye 09.00–19.00 arası açıktır, pazar günü kapalıdır. Randevu için WhatsApp'tan yazabilirsiniz. Hafta sonu yapılabilen işlemleri <a class="text-link" href="${route("post-beynobet", lang)}">bu yazımızda</a> anlattık.` },
    { q: "İlk muayenede ne yapılıyor?", a: "Ağız içi muayene yapıyor, gerekirse röntgen ya da tomografi çekiyoruz. Ardından bulguları anlatıyor, tedavi seçeneklerini ve yaklaşık maliyeti yazılı olarak paylaşıyoruz. Muayene sonrası tedaviye başlamak zorunda değilsiniz." },
    { q: "Tedavi fiyatlarını önceden öğrenebilir miyim?", a: "Fiyat; diş sayısına, kullanılacak malzemeye ve ek işlem gerekip gerekmediğine göre değişir. Fotoğraf ve röntgen gönderirseniz ön bilgi verebiliriz; kesin plan ve maliyet muayeneden sonra kalem kalem yazılı olarak verilir." },
    { q: "Yurt dışından geliyorum, tedavimi nasıl planlarım?", a: `Röntgen ve fotoğraflarınızı WhatsApp'tan gönderin. Hekim ön değerlendirme yapar; kaç ziyaret gerektiğini ve İstanbul'da ne kadar kalmanız gerektiğini birlikte konuşuruz. Ayrıntılar için <a class="text-link" href="${route("post-istanbul", lang)}">planlama rehberimize</a> bakabilirsiniz.` },
    { q: "Tedavi sırasında ağrı hissedecek miyim?", a: "İşlemlerin çoğu lokal anestezi altında yapılır ve tedavi sırasında belirgin ağrı beklenmez. İşlem sonrası olabilecek hassasiyeti ve ne yapmanız gerektiğini önceden anlatırız. Diş hekimi kaygınız varsa randevu alırken bize söyleyin." },
    { q: "Diş hekimi korkum var, nereden başlamalıyım?", a: "Randevu alırken bunu söylemeniz yeterli. İlk randevuyu yalnızca tanışma ve muayene olarak planlıyoruz; hazır hissetmiyorsanız aynı gün tedaviye başlamıyoruz. Her adımı önceden anlatıyor, elinizi kaldırdığınızda duruyor ve ilk tedavileri kısa seanslarla başlatıyoruz. Uzun süredir diş hekimine gitmediyseniz de yargılamadan öncelikleri birlikte belirliyoruz." },
    { q: "Hangi tedaviler tek seansta biter?", a: "Muayene, diş taşı temizliği, birçok dolgu, basit diş çekimi, bonding ve klinikte beyazlatma çoğu zaman tek seansta biter. Kanal tedavisi enfeksiyon yoksa çoğunlukla tek seansta, apse varsa iki seansta tamamlanır. Zirkonyum ve lamine kaplama laboratuvar aşaması nedeniyle birkaç randevu, implant ise kemiğin iyileşmesi nedeniyle birkaç ay ister. Az randevuyla bitirmek isterseniz işlemleri muayenede birlikte gruplarız." },
    { q: "İngilizce hizmet veriyor musunuz?", a: `Evet. Muayene, yazılı tedavi planı ve tedavi sonrası bilgiler İngilizce de verilebilir; WhatsApp'tan İngilizce yazabilirsiniz. Beylikdüzü'nde yaşayan yabancı hastalar ve yurt dışından gelenler için planlamayı <a class="text-link" href="${route("post-istanbul", lang)}">bu rehberde</a> anlattık.` },
  ] : [
    { q: "Where in Beylikdüzü is Dent32?", a: `We're at Ginza Lavinya on the E-5 service road in Barış (No:30 D:179, 34520 Beylikdüzü, Istanbul), easy to reach from Esenyurt, Avcılar and Büyükçekmece too. The map and directions are on our <a class="text-link" href="${route("contact", lang)}">contact page</a>.` },
    { q: "Which dentists work at Dent32?", a: `Three dentists see patients at our clinic in Beylikdüzü: founder Dr. Hüseyin Aşcı, Dt. Anıl Işıklı and Dt. Fulya Toraman. Dr. Aşcı's clinical work centres on dental implants, All-on-4 and All-on-6 full-arch implants, zirconia crowns and porcelain veneers. Meet them in <a class="text-link" href="${route("post-kadro", lang)}">our dentists in Beylikdüzü</a>.` },
    { q: "Are you open at weekends?", a: `We're open on Saturdays: the clinic is open Monday to Saturday, 9:00–19:00, and closed on Sundays. Message us on WhatsApp to book. We explain what can be done at the weekend in <a class="text-link" href="${route("post-beynobet", lang)}">this article</a>.` },
    { q: "What happens at the first examination?", a: "We carry out a clinical examination and take X-rays or a CT scan if needed. We then explain the findings and share the treatment options and an approximate cost in writing. You're under no obligation to start treatment after the examination." },
    { q: "Can I find out treatment prices in advance?", a: "Price depends on the number of teeth, the materials used and whether additional procedures are needed. If you send photos and X-rays we can give preliminary information; the final plan and cost are given in writing, itemised, after the examination." },
    { q: "I'm coming from abroad. How do I plan my treatment?", a: `Send your X-rays and photos via WhatsApp. The dentist will make a preliminary assessment, and together we'll discuss how many visits you need and how long to stay in Istanbul. See our <a class="text-link" href="${route("post-istanbul", lang)}">planning guide</a> for details.` },
    { q: "Will I feel pain during treatment?", a: "Most procedures are done under local anaesthetic, and no significant pain is expected during treatment. We explain any sensitivity you might have afterwards and what to do. If you feel anxious about the dentist, let us know when booking." },
    { q: "I'm afraid of the dentist. Where do I start?", a: "Just tell us when you book. We plan the first appointment as a chance to meet and be examined; if you don't feel ready, we don't start treatment that day. We explain each step beforehand, stop as soon as you raise your hand and begin with short visits. If it's been years since you last saw a dentist, we set priorities together without judgement." },
    { q: "Which treatments can be finished in one visit?", a: "An examination, scale and polish, most fillings, simple extractions, bonding and in-clinic whitening are usually done in a single visit. A root canal is often finished in one visit if there's no infection, or two if there's an abscess. Zirconia crowns and veneers need a few appointments because of the lab stage, and implants need a few months for the bone to heal. If you want as few appointments as possible, we group the work together at the examination." },
    { q: "Do you treat patients in English?", a: `Yes. The examination, the written treatment plan and aftercare information can all be given in English, and you can message us on WhatsApp in English. We explain how patients living in Beylikdüzü or coming from abroad can plan their treatment in <a class="text-link" href="${route("post-istanbul", lang)}">this guide</a>.` },
  ];

  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })),
  };

  return (
    <Shell lang={lang} pageKey="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(dentistLd(lang))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteLd(lang))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />

      <section className="hero">
        <HeroVideo alt={t("Dent32'nin bulunduğu Ginza Lavinya binasının havadan görünümü", "Aerial view of the Ginza Lavinya building, home to Dent32")} />
        <div className="wrap hero__grid">
          <div>
            {/* Üst satır da başlığın parçası: arama motoru H1'i "Beylikdüzü diş kliniği" ile başlar, görünüm aynı kalır */}
            <h1 className="hero__title">
              <span className="eyebrow hero__fade">{t("Beylikdüzü diş kliniği · Dent32 Ağız ve Diş Sağlığı Polikliniği", "Dental clinic in Beylikdüzü, Istanbul · Dent32")}</span>
              <span className="line"><span style={{ ["--i" as string]: 0 }}>{t("Sağlıklı bir gülüş", "A healthy smile starts")}</span></span>
              <span className="line"><span style={{ ["--i" as string]: 1 }}>{t("doğru planla başlar.", "with the right plan.")}</span></span>
            </h1>
            <p className="lead hero__fade">{t("Dent32'de her tedavi ayrıntılı bir muayene ve size açıkça anlatılan bir planla başlar. Süreyi, riskleri ve maliyeti başlamadan önce konuşuruz.",
              "At Dent32, every treatment starts with a thorough examination and a plan explained to you clearly. We talk through timing, risks and cost before anything begins.")}</p>
            <div className="btn-row hero__fade">
              <Link className="btn btn-primary" href={route("contact", lang)}>{t("Randevu al", "Book an appointment")}</Link>
              <Link className="btn btn-ghost" href={route("treat", lang)}>{t("Tedavileri inceleyin", "Explore treatments")}</Link>
            </div>
          </div>
          <div className="hero__media">
            <div className="hero__frame">
              <Img name="hekim-huseyin-asci" w={880} h={1100} preload sizes="(max-width: 860px) 90vw, 440px"
                alt={t("Dr. Hüseyin Aşcı, Dent32 kurucu hekimi", "Dr. Hüseyin Aşcı, founder of Dent32")} />
            </div>
          </div>
        </div>
      </section>

      <div className="wrap apply">
        <div className="apply__box"><WaForm lang={lang} variant="apply" /></div>
      </div>

      <section className="section">
        <div className="wrap intro">
          <div className="collage">
            {([
              ["kolaj-ic-mekan", t("Dent32 kliniğinin iç mekânı", "Inside the Dent32 clinic")],
              ["kolaj-hekim-tedavi", t("Dr. Hüseyin Aşcı tedavi sırasında", "Dr. Hüseyin Aşcı during treatment")],
              ["kolaj-tedavi-odasi", t("Tedavi odası", "Treatment room")],
              ["kolaj-resepsiyon", t("Resepsiyon ve bekleme alanı", "Reception and waiting area")],
            ] as const).map(([name, alt], i) => (
              <figure key={name} className="zoom rv" style={delay(i)}><Img name={name} w={800} h={800} alt={alt} sizes="(max-width: 860px) 46vw, 280px" /></figure>
            ))}
          </div>
          <div className="rv">
            <p className="eyebrow">{t("Dent32 hakkında", "About Dent32")}</p>
            <h2>{t("Kişisel bir tedavi, açık bir plan.", "Personal treatment, a clear plan.")}</h2>
            <p>{t("Dent32, Dr. Hüseyin Aşcı'nın Beylikdüzü'nde kurduğu bir ağız ve diş sağlığı polikliniğidir. Her tedaviye ayrıntılı bir muayene ve gerekirse dijital görüntülemeyle başlıyoruz. Ne yapacağımızı, neden yapacağımızı ve alternatiflerin neler olduğunu tedaviye başlamadan önce anlatıyoruz.",
              "Dent32 is a dental polyclinic (dental practice) founded by Dr. Hüseyin Aşcı in Beylikdüzü, Istanbul. Every treatment begins with a thorough examination and, where needed, digital imaging. Before we start, we explain what we'll do, why, and what the alternatives are.")}</p>
            <p>{t("Klinik pazartesiden cumartesiye 09.00–19.00 arası açıktır. Kurucu hekimimiz Dr. Hüseyin Aşcı'nın klinik çalışmalarının merkezinde implant, All-on-4 ve All-on-6 tüm çene implant, zirkonyum kaplama ve lamine yer alır; üç diş hekimimizle birlikte plan yapan bir ekip olarak çalışıyoruz.",
              "The clinic is open Monday to Saturday, 9:00–19:00. Our founding dentist Dr. Hüseyin Aşcı's clinical work centres on dental implants, All-on-4 and All-on-6 full-arch implants, zirconia crowns and porcelain veneers, and our three dentists plan together as one team.")}</p>
            <Link className="btn btn-line" href={route("post-kadro", lang)}>{t("Hekim kadrosu", "Meet our dentists")} <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="h-treat">
        <div className="wrap">
          <SecHead eyebrow={t("Tedaviler", "Treatments")} title={t("Ne yaptığımızı açıkça anlatıyoruz.", "We explain clearly what we do.")} id="h-treat">
            <Link className="btn btn-line" href={route("treat", lang)}>{t("Tüm tedaviler", "All treatments")}</Link>
          </SecHead>
          <LangRail lang={lang} label={t("Tedaviler", "Treatments")} className="hx-rail--treat">
            {STRIP.map((s, i) => (
              <Link key={s.img} className="t-card lift rv" style={delay(i)} href={route(`treat-${s.anchor}`, lang)}>
                <div className="zoom" style={{ height: "100%" }}><Img name={s.img} w={720} h={960} alt={s.alt[lang]} sizes={SIZES_RAIL} /></div>
                <h3>{s.title[lang]}</h3>
              </Link>
            ))}
          </LangRail>
        </div>
      </section>

      <section className="section" aria-labelledby="h-ig">
        <div className="wrap">
          <SecHead eyebrow="Instagram" title={t("Klinikten kısa videolar", "Short videos from the clinic")} id="h-ig" />
          <LangRail lang={lang} label={t("Instagram videoları", "Instagram videos")} className="hx-rail--ig" drag={false}>
            {REELS.map((code, i) => (
              <div key={code} className="ig-card lift rv" style={delay(i)}>
                <IgEmbed code={code} title={`${t("Dent32 Instagram videosu", "Dent32 Instagram video")} ${i + 1}`} />
              </div>
            ))}
          </LangRail>
          <div className="sec-foot">
            <a className="btn btn-line" href={IG} target="_blank" rel="noopener">{t("Instagram'da takip edin", "Follow us on Instagram")} <Icon name="ext" /></a>
          </div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="h-ba">
        <div className="wrap">
          <SecHead eyebrow={t("Öncesi ve sonrası", "Before and after")} title={t("Tedavi öncesi ve sonrası örnekler", "Before and after examples")} id="h-ba">
            <Link className="btn btn-line" href={route("gallery", lang)}>{t("Galeriye git", "View gallery")}</Link>
          </SecHead>
          <LangRail lang={lang} label={t("Öncesi ve sonrası vakalar", "Before and after cases")} className="hx-rail--ba">
            {([["implant", 1], ["implant", 2], ["zirkonyum", 1], ["zirkonyum", 2]] as const).map(([k, n], i) => (
              <BaCard key={`${k}${n}`} lang={lang} kind={k} n={n} d={i} />
            ))}
          </LangRail>
          <p className="legal-note">{t("Fotoğraflar kliniğimizde tedavi edilen hastalara aittir ve rötuşsuzdur.", "Photos are of patients treated at our clinic and are unretouched.")} {VISUAL_WARNING[lang]}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="h-blog">
        <div className="wrap">
          <SecHead eyebrow="Blog" title={t("Kısa ve net rehberler", "Short, clear guides")} id="h-blog" />
          <div className="blog-grid">
            {POSTS[lang].slice(0, 3).map((p, i) => <BlogCard key={p.key} lang={lang} post={p} d={i} />)}
          </div>
          <div className="sec-foot"><Link className="btn btn-line" href={route("blog", lang)}>{t("Tüm yazılar", "All articles")}</Link></div>
        </div>
      </section>

      <section className="section section--mist" aria-labelledby="h-local">
        <div className="wrap local">
          <div className="rv">
            <p className="eyebrow">Beylikdüzü</p>
            <h2 id="h-local">{t("Beylikdüzü'nde diş kliniği", "A dental clinic in Beylikdüzü")}</h2>
            <p>{t(`${OFFICIAL_NAME}, Beylikdüzü Barış Mahallesi'nde, E-5 yanyolu üzerindeki Ginza Lavinya'da hizmet veren bir diş polikliniğidir; kısaca Beylikdüzü diş kliniği olarak da aranır. İmplant, All-on-4 ve All-on-6 tüm çene implant, zirkonyum ve lamine kaplama, gülüş tasarımı, diş beyazlatma, kanal tedavisi, diş eti tedavisi, çocuklarda diş tedavisi ve şeffaf plak ortodonti aynı çatı altında, birlikte plan yapan bir hekim ekibiyle yürütülür.`,
              `${OFFICIAL_NAME} (Dent32 Dental Polyclinic) is a dental practice at Ginza Lavinya on the E-5 service road in Barış, Beylikdüzü. Implants, All-on-4 and All-on-6 full-arch implants, zirconia crowns and veneers, smile design, teeth whitening, root canal treatment, gum care, dental care for children and clear aligner orthodontics are all under one roof, with a team that plans together.`)}</p>
            <p>{t("Klinik pazartesiden cumartesiye 09.00–19.00 arası açıktır. Beylikdüzü'nün tüm mahallelerinden ve Esenyurt, Avcılar, Büyükçekmece gibi komşu ilçelerden gelen hastalarımız için randevuları ziyaret sayısını azaltacak şekilde planlıyoruz. Türkçe ve İngilizce hizmet veriyoruz.",
              "The clinic is open Monday to Saturday, 9:00–19:00. For patients from every part of Beylikdüzü and neighbouring districts such as Esenyurt, Avcılar and Büyükçekmece, we plan appointments to keep the number of visits down. We work in Turkish and English.")}</p>
            <ul className="info">
              <li><span className="info__ico"><Icon name="pin" /></span><div><strong>{t("Adres", "Address")}</strong><address style={{ fontStyle: "normal" }}>{ADDRESS}</address></div></li>
              <li><span className="info__ico"><Icon name="clock" /></span><div><strong>{t("Çalışma saatleri", "Opening hours")}</strong>{t("Pazartesi–cumartesi 09.00–19.00, pazar kapalı", "Monday to Saturday 9:00–19:00, closed on Sundays")}</div></li>
              <li><span className="info__ico"><Icon name="phone" /></span><div><strong>{t("Telefon ve WhatsApp", "Phone and WhatsApp")}</strong><a href={`tel:${PHONE_E164}`}>{PHONE}</a></div></li>
              <li><span className="info__ico"><Icon name="pin" /></span><div><strong>{t("Ulaşım", "Getting here")}</strong>
                {t("Metrobüs hattının geçtiği E-5 yanyolu üzerinde; Beylikdüzü ve Beylikdüzü Belediye durakları yaklaşık 300 m. ",
                  "On the E-5 service road along the metrobus line; the Beylikdüzü and Beylikdüzü Belediye stops are about 300 m away. ")}
                <a className="text-link" href={GMB} target="_blank" rel="noopener">{t("Yol tarifi al", "Get directions")}</a>
                {" · "}<Link className="text-link" href={route("istanbul", lang)}>{t("İstanbul'un diğer semtlerinden ulaşım", "Getting here from elsewhere in Istanbul")}</Link></div></li>
            </ul>
          </div>
          <div className="rv" style={delay(1)}>
            <h3 className="local__title">{t("Beylikdüzü diş rehberleri", "Beylikdüzü dental guides")}</h3>
            <ul className="local__links">
              {LOCAL_GUIDES.map(([key, tr, en, hash]) => (
                <li key={key}><Link href={route(key, lang, hash?.split("|")[lang === "tr" ? 0 : 1])}>{t(tr, en)} <Icon name="arrow" /></Link></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap map rv">
          <div className="map__frame">
            {/* Ekranın altında: lazy, açılışta yüklenmez */}
            <iframe src={MAP_EMBED(lang)} title={t("Dent32 konumu, Google Haritalar", "Dent32 location on Google Maps")}
              loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="h-faq">
        <div className="wrap faq-layout">
          <div className="rv">
            <p className="eyebrow">{t("Sık sorulan sorular", "FAQ")}</p>
            <h2 id="h-faq">{t("Başlamadan önce merak edilenler", "Before you start")}</h2>
            <p>{t("Sorunuzun cevabı burada yoksa WhatsApp'tan yazın; hekimlerimiz yanıtlasın.", "If your question isn't answered here, message us on WhatsApp and our dentists will reply.")}</p>
          </div>
          <div className="rv"><Faq items={faq} /></div>
        </div>
      </section>

      <NextStep lang={lang} />
    </Shell>
  );
}
