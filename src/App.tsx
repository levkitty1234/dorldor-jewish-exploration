import { useState } from 'react'
import './App.css'

type Topic = {
  id: string
  number: string
  title: string
  hebrew: string
  transliteration: string
  summary: string
  introduction: string
  keyIdeas: string[]
  variation: string
  source: {
    label: string
    url: string
  }
}

type GlossaryTerm = {
  id: string
  number: string
  term: string
  hebrew: string
  translation: string
  description: string
  timeOfLife: string
  lifeStage: string
}

const topics: Topic[] = [
  {
    id: 'birth',
    number: '01',
    title: 'Birth',
    hebrew: 'לידה',
    transliteration: 'Leidah',
    summary: 'Welcoming a new life into a family and community.',
    introduction:
      'Jewish families may mark a birth with blessings, a name, and a gathering of family or community. The choices families make are personal, and customs differ across communities.',
    keyIdeas: [
      'A Hebrew name may be given or announced in a family or communal setting.',
      'Some families mark a daughter’s birth with a naming ceremony.',
      'For some families, a brit milah is part of welcoming a baby boy.',
    ],
    variation:
      'There is no single ceremony used by every Jewish family. Timing, language, and ritual can reflect family, community, and personal choices.',
    source: {
      label: 'Brit Milah: Some Laws and Customs — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/article/brit-milah-bris-some-laws-and-customs/',
    },
  },
  {
    id: 'brit-milah',
    number: '02',
    title: 'Brit Milah',
    hebrew: 'ברית מילה',
    transliteration: 'Brit Milah',
    summary: 'A Jewish covenantal ceremony for some newborn boys.',
    introduction:
      'Brit milah means “covenant of circumcision.” In traditional Jewish practice, the ceremony is held on the eighth day after birth when the baby is well enough. Families and communities may approach the ritual differently.',
    keyIdeas: [
      'The ceremony is rooted in the covenant described in Genesis.',
      'A mohel or mohelet is a trained practitioner who performs the circumcision.',
      'The child’s Hebrew name is often announced as part of the ceremony.',
    ],
    variation:
      'The ceremony, its timing, and family decisions vary. Some families choose a different welcome ritual; consult a trusted health professional and a rabbi for personal guidance.',
    source: {
      label: 'Brit Milah: Some Laws and Customs — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/article/brit-milah-bris-some-laws-and-customs/',
    },
  },
  {
    id: 'bar-bat-mitzvah',
    number: '03',
    title: 'Bar & Bat Mitzvah',
    hebrew: 'בר מצווה · בת מצווה',
    transliteration: 'Bar Mitzvah · Bat Mitzvah',
    summary: 'A milestone connected with Jewish responsibility and learning.',
    introduction:
      'Bar mitzvah and bat mitzvah describe a young person reaching the age of religious responsibility in Jewish tradition. Many communities mark the milestone with study and a communal celebration.',
    keyIdeas: [
      'The words mean “son of the commandment” and “daughter of the commandment.”',
      'A ceremony may include leading prayer or reading from the Torah.',
      'A celebration is one way communities recognize a longer process of learning.',
    ],
    variation:
      'Age, preparation, and the form of a ceremony differ among Jewish communities. Not every community uses the same service or expectations.',
    source: {
      label: 'Bar and Bat Mitzvah 101 — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/article/bar-and-bat-mitzvah-101/',
    },
  },
  {
    id: 'marriage',
    number: '04',
    title: 'Marriage',
    hebrew: 'נישואין',
    transliteration: 'Nisuin',
    summary: 'A wedding can bring together ritual, family, and community.',
    introduction:
      'Jewish wedding customs draw on law, text, and local tradition. A couple’s ceremony may include a chuppah (wedding canopy), a ketubah (marriage document), blessings, and other familiar elements.',
    keyIdeas: [
      'The chuppah is a canopy used in many Jewish wedding ceremonies.',
      'A ketubah sets out a marriage document; its wording and use vary.',
      'Couples and communities shape the ceremony in different ways.',
    ],
    variation:
      'Wedding practices are not identical across Jewish communities, and contemporary ceremonies can differ from traditional forms. Couples often discuss choices with their officiant.',
    source: {
      label: 'Jewish life and practice — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/category/live/',
    },
  },
  {
    id: 'conversion',
    number: '05',
    title: 'Conversion',
    hebrew: 'גיור',
    transliteration: 'Giyur',
    summary: 'A meaningful journey into Jewish life and community.',
    introduction:
      'Conversion to Judaism is a learning and community journey. The process is not the same everywhere: requirements and recognition can differ among movements, rabbis, and communities.',
    keyIdeas: [
      'Study and participation in Jewish life are important parts of many journeys.',
      'A rabbi or sponsoring community can explain its process and expectations.',
      'People considering conversion can ask how different communities recognize it.',
    ],
    variation:
      'There is no single process accepted by every Jewish community. Speak directly with the rabbi or community whose guidance and recognition matter to you.',
    source: {
      label: 'Conversion to Judaism — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/article/conversion-to-judaism/',
    },
  },
  {
    id: 'mourning',
    number: '06',
    title: 'Death & Mourning',
    hebrew: 'אבלות',
    transliteration: 'Avelut',
    summary: 'Practices for honoring the dead and supporting mourners.',
    introduction:
      'Jewish mourning traditions offer ways to remember someone who has died and care for those grieving. Practices may include a funeral, a period of shiva, and saying Kaddish.',
    keyIdeas: [
      'Shiva is a traditional period of mourning observed by many families.',
      'Kaddish is a prayer associated with mourning and communal worship.',
      'Friends and community members often support mourners with visits and care.',
    ],
    variation:
      'Customs and observance differ between families and communities. Ask mourners what support would be helpful, and follow the guidance of their community.',
    source: {
      label: 'Shiva and Work — My Jewish Learning',
      url: 'https://www.myjewishlearning.com/article/shiva-and-work/',
    },
  },
]

const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'brit-milah-term',
    number: '01',
    term: 'Brit Milah',
    hebrew: 'ברית מילה',
    translation: 'Covenant of circumcision',
    description:
      'A Jewish covenantal circumcision ceremony for some newborn boys. In traditional practice it is held on the eighth day when the baby is well enough; health needs take priority.',
    timeOfLife: 'Traditionally the eighth day after birth',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'mohel',
    number: '02',
    term: 'Mohel',
    hebrew: 'מוֹהֵל',
    translation: 'Ritual circumcision practitioner',
    description:
      'A trained person who performs a brit milah. Some communities also use the term mohelet for a woman who performs the ceremony.',
    timeOfLife: 'Birth',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'sandak',
    number: '03',
    term: 'Sandak',
    hebrew: 'סנדק',
    translation: 'Honored supporter at a brit milah',
    description:
      'The person given the honor of holding the baby during the ceremony. A grandparent is often invited, though families make their own choices.',
    timeOfLife: 'Brit milah',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'simchat-bat',
    number: '04',
    term: 'Simchat Bat',
    hebrew: 'שמחת בת',
    translation: 'Celebration for a daughter',
    description:
      'A contemporary ceremony welcoming and often naming a newborn girl. It is a modern custom rather than a ceremony prescribed in the Torah or Talmud; its form and timing vary.',
    timeOfLife: 'After a daughter is born',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'birkat-banim',
    number: '05',
    term: 'Birkat Banim',
    hebrew: 'ברכת בנים',
    translation: 'Blessing for children',
    description:
      'A blessing parents may give their children, often drawing on the Priestly Blessing and asking for protection, guidance, and peace. Some customs also bless children to embody the values of Jewish ancestors.',
    timeOfLife: 'At home or on special occasions',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'aliyah-latorah',
    number: '06',
    term: 'Aliyah LaTorah',
    hebrew: 'עלייה לתורה',
    translation: 'Being called up to the Torah',
    description:
      'An honor in which someone is called to recite blessings before and after a Torah reading. It may be offered at services and family milestones, including after a birth or around a wedding.',
    timeOfLife: 'Torah readings and family milestones',
    lifeStage: 'Synagogue & celebrations',
  },
  {
    id: 'pidyon-haben',
    number: '07',
    term: 'Pidyon HaBen',
    hebrew: 'פדיון הבן',
    translation: 'Redemption of the firstborn son',
    description:
      'A ceremony in which an eligible firstborn son is ritually redeemed from a kohen. Eligibility has specific traditional rules, and the ceremony is generally held after 30 days have passed.',
    timeOfLife: 'Usually on or after the 31st day after birth',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'redeemable-firstborn',
    number: '08',
    term: 'Redeemable Firstborn',
    hebrew: 'בכור',
    translation: 'A firstborn eligible for pidyon haben',
    description:
      'Traditional eligibility is detailed: it generally concerns a firstborn son who opens the mother’s womb in a vaginal birth, with exclusions related to the parents’ priestly status and certain prior births or pregnancies. Families should consult a knowledgeable rabbi about their circumstances.',
    timeOfLife: 'Determined after birth, before pidyon haben',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'upsherin',
    number: '09',
    term: 'Upsherin',
    hebrew: 'אופשערין',
    translation: 'First haircut',
    description:
      'A custom in some communities to celebrate a boy’s first haircut and the beginning of a new stage of learning. It is not practiced by every family.',
    timeOfLife: 'Often around age three',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'tzitzit-kippah',
    number: '10',
    term: 'Tzitzit & Kippah',
    hebrew: 'ציצית · כיפה',
    translation: 'Ritual fringes and head covering',
    description:
      'Tzitzit are fringes attached to a four-cornered garment, and a kippah is a head covering. Some families introduce them around the time of an upsherin; practice and timing differ.',
    timeOfLife: 'Introduced at different ages, sometimes around age three',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'lag-baomer',
    number: '11',
    term: 'Lag Ba’Omer',
    hebrew: 'ל״ג בעומר',
    translation: 'The 33rd day of the Omer',
    description:
      'A festive day during the counting of the Omer between Passover and Shavuot. Some communities permit haircuts on this day and hold upsherin celebrations, though customs vary.',
    timeOfLife: '33rd day of the Omer, in spring',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'aleph-bet',
    number: '12',
    term: 'Aleph Bet',
    hebrew: 'אָלֶף־בֵּית',
    translation: 'Hebrew alphabet',
    description:
      'The name for the Hebrew alphabet, from its first two letters. Some families celebrate a child’s first Hebrew-letter lessons with honey or letter-shaped treats as a symbol of the sweetness of learning.',
    timeOfLife: 'Early Jewish learning',
    lifeStage: 'Birth & childhood',
  },
  {
    id: 'chatan-kallah',
    number: '13',
    term: 'Chatan & Kallah',
    hebrew: 'חתן וכלה',
    translation: 'Groom and bride',
    description:
      'Traditional Hebrew terms for a groom (chatan) and bride (kallah). Couples and communities may use different language to describe their relationship.',
    timeOfLife: 'Wedding',
    lifeStage: 'Wedding',
  },
  {
    id: 'ketubah',
    number: '14',
    term: 'Ketubah',
    hebrew: 'כתובה',
    translation: 'Jewish marriage document',
    description:
      'A Jewish marriage document, traditionally signed by witnesses and read or displayed at the wedding. Its wording, legal interpretation, and contemporary use vary.',
    timeOfLife: 'Before or during the wedding ceremony',
    lifeStage: 'Wedding',
  },
  {
    id: 'bedeken',
    number: '15',
    term: 'Bedeken',
    hebrew: 'בדקן',
    translation: 'Veiling ceremony',
    description:
      'In some wedding customs, a brief ceremony in which the groom veils the bride before the wedding. The practice is not universal, and explanations of its meaning differ.',
    timeOfLife: 'Shortly before the wedding ceremony',
    lifeStage: 'Wedding',
  },
  {
    id: 'chuppah',
    number: '16',
    term: 'Chuppah',
    hebrew: 'חופה',
    translation: 'Wedding canopy',
    description:
      'A canopy under which many Jewish wedding ceremonies take place. It is often interpreted as a symbol of the couple’s home and may be open on all sides as a sign of welcome.',
    timeOfLife: 'Wedding ceremony',
    lifeStage: 'Wedding',
  },
  {
    id: 'sheva-brachot',
    number: '17',
    term: 'Sheva Brachot',
    hebrew: 'שבע ברכות',
    translation: 'Seven blessings',
    description:
      'Blessings recited under the chuppah and, in many communities, at festive meals during the week following a wedding. The customs and schedule differ among communities.',
    timeOfLife: 'Wedding and the following week',
    lifeStage: 'Wedding',
  },
  {
    id: 'breaking-of-the-glass',
    number: '18',
    term: 'Breaking of the Glass',
    hebrew: 'שבירת הכוס',
    translation: 'Wedding custom of breaking a glass',
    description:
      'At the close of many wedding ceremonies, a glass is broken. One traditional explanation connects the act with remembrance of the destroyed Temple in Jerusalem; other interpretations are also shared.',
    timeOfLife: 'At the end of the wedding ceremony',
    lifeStage: 'Wedding',
  },
  {
    id: 'prenuptial-agreement',
    number: '19',
    term: 'Prenuptial Agreement',
    hebrew: 'הסכם קדם־נישואין',
    translation: 'Agreement made before marriage',
    description:
      'Some couples sign an agreement intended to address issues that may arise in a Jewish divorce, including delays in granting or receiving a get. The forms and legal effects vary by community and jurisdiction.',
    timeOfLife: 'Before the wedding',
    lifeStage: 'Wedding',
  },
  {
    id: 'get',
    number: '20',
    term: 'Get',
    hebrew: 'גט',
    translation: 'Jewish religious divorce document',
    description:
      'A document used to effect a divorce under traditional Jewish law through a religious process. It is distinct from a civil divorce, and procedures and recognition vary.',
    timeOfLife: 'During a Jewish divorce',
    lifeStage: 'Divorce',
  },
  {
    id: 'agunah',
    number: '21',
    term: 'Agunah',
    hebrew: 'עגונה',
    translation: 'A person unable to remarry under Jewish law',
    description:
      'A term often used for a woman who cannot remarry under traditional Jewish law because a get has not been granted or received. The circumstances can be complex, and communities work in different ways to address them.',
    timeOfLife: 'When a Jewish divorce remains unresolved',
    lifeStage: 'Divorce',
  },
  {
    id: 'bet-din',
    number: '22',
    term: 'Bet Din',
    hebrew: 'בית דין',
    translation: 'Jewish religious court',
    description:
      'A Jewish religious court that may oversee matters such as a get. A traditional panel often has three judges; procedures and composition depend on the community and matter.',
    timeOfLife: 'When a religious court process is needed',
    lifeStage: 'Divorce',
  },
  {
    id: 'chevra-kadisha',
    number: '23',
    term: 'Chevra Kadisha',
    hebrew: 'חברה קדישא',
    translation: 'Sacred burial society',
    description:
      'A group of community members who care for the deceased and help prepare the body for burial. It refers to the people or organization, not a place.',
    timeOfLife: 'After death, before burial',
    lifeStage: 'Burial',
  },
  {
    id: 'kavod-hamet',
    number: '24',
    term: 'Kavod HaMet',
    hebrew: 'כבוד המת',
    translation: 'Honor and respect for the deceased',
    description:
      'The Jewish value of treating a deceased person and their body with dignity and care throughout funeral and burial preparations.',
    timeOfLife: 'After death and during burial preparations',
    lifeStage: 'Burial',
  },
  {
    id: 'shomer',
    number: '25',
    term: 'Shomer',
    hebrew: 'שומר',
    translation: 'Guardian or watcher',
    description:
      'A person who stays with or watches over the deceased before burial. In some communities, people take turns keeping vigil; customs differ.',
    timeOfLife: 'Between death and burial',
    lifeStage: 'Burial',
  },
  {
    id: 'taharah',
    number: '26',
    term: 'Taharah',
    hebrew: 'טהרה',
    translation: 'Ritual purification',
    description:
      'A ritual washing and preparation of the deceased for burial, usually carried out by members of a chevra kadisha with care and respect.',
    timeOfLife: 'Before burial',
    lifeStage: 'Burial',
  },
  {
    id: 'onen',
    number: '27',
    term: 'Onen',
    hebrew: 'אונן',
    translation: 'Mourner before burial',
    description:
      'A close relative of someone who has died, from the time they learn of the death until burial. Traditional practices recognize this as a distinct period focused on funeral arrangements; details vary.',
    timeOfLife: 'From learning of a death until burial',
    lifeStage: 'Mourning',
  },
  {
    id: 'kaddish-yatom',
    number: '28',
    term: 'Kaddish Yatom',
    hebrew: 'קדיש יתום',
    translation: 'Mourner’s Kaddish',
    description:
      'A prayer recited by mourners in a worshiping community. It is commonly said during defined mourning periods and on a yahrtzeit; recitation traditionally requires a minyan.',
    timeOfLife: 'During mourning and on a yahrtzeit',
    lifeStage: 'Mourning',
  },
  {
    id: 'shiva',
    number: '29',
    term: 'Shiva',
    hebrew: 'שבעה',
    translation: 'Seven days of mourning',
    description:
      'The initial mourning period observed by many immediate family members after burial. Visitors may come to offer comfort and practical support; customs and observance vary.',
    timeOfLife: 'The first seven days after burial',
    lifeStage: 'Mourning',
  },
  {
    id: 'shloshim',
    number: '30',
    term: 'Shloshim',
    hebrew: 'שלושים',
    translation: 'Thirty-day mourning period',
    description:
      'The period of mourning extending through the first 30 days after burial, including shiva. Some mourning practices continue during this time, often in a less intensive form; observance varies.',
    timeOfLife: 'The first 30 days after burial',
    lifeStage: 'Mourning',
  },
  {
    id: 'minyan',
    number: '31',
    term: 'Minyan',
    hebrew: 'מניין',
    translation: 'Quorum for communal prayer',
    description:
      'A quorum, commonly of ten adults, for certain communal prayers. Who counts toward a minyan differs among communities; traditional Orthodox practice counts Jewish men, while many egalitarian communities count all Jewish adults.',
    timeOfLife: 'At communal prayer and mourning services',
    lifeStage: 'Mourning',
  },
  {
    id: 'yahrtzeit',
    number: '32',
    term: 'Yahrtzeit',
    hebrew: 'יאָרצײַט',
    translation: 'Annual anniversary of a death',
    description:
      'The yearly commemoration of a person’s death, usually observed on the Hebrew date. Relatives may attend synagogue, recite Kaddish, or light a memorial candle according to their custom.',
    timeOfLife: 'Annually, on or near the Hebrew date of death',
    lifeStage: 'Mourning',
  },
]

function App() {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null)
  const [activeTermId, setActiveTermId] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const activeTopic = topics.find((topic) => topic.id === activeTopicId)
  const activeTerm = glossaryTerms.find((term) => term.id === activeTermId)
  const filteredTopics = topics.filter((topic) => {
    const searchableText =
      `${topic.title} ${topic.hebrew} ${topic.transliteration} ${topic.summary}`.toLowerCase()
    return searchableText.includes(search.trim().toLowerCase())
  })
  const normalizedSearch = search.trim().toLowerCase()
  const filteredTerms = glossaryTerms.filter((term) =>
    `${term.term} ${term.hebrew} ${term.translation} ${term.description} ${term.timeOfLife} ${term.lifeStage}`
      .toLowerCase()
      .includes(normalizedSearch),
  )

  function showHome() {
    setActiveTopicId(null)
    setActiveTermId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openTopic(topicId: string) {
    setActiveTopicId(topicId)
    setActiveTermId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openTerm(termId: string) {
    setActiveTopicId(null)
    setActiveTermId(termId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <a
          className="brand"
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            showHome()
          }}
          aria-label="Dor L'Dor home"
        >
          <span className="brand-mark" aria-hidden="true">
            ד
          </span>
          <span>
            <span className="brand-name">Dor L'Dor</span>
            <span className="brand-hebrew" lang="he" dir="rtl">
              דור לדור
            </span>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#learning-path" onClick={showHome}>
            Learning path
          </a>
          <a href="#about" onClick={showHome}>
            Our approach
          </a>
          <a href="#sources" onClick={showHome}>
            Sources
          </a>
        </nav>
      </header>

      <main>
        {activeTopic ? (
          <article className="topic-page">
            <button className="back-link" type="button" onClick={showHome}>
              <span aria-hidden="true">←</span> All life moments
            </button>
            <div className="topic-heading">
              <span className="eyebrow">A life moment · {activeTopic.number}</span>
              <p className="topic-hebrew" lang="he" dir="rtl">
                {activeTopic.hebrew}
              </p>
              <h1>{activeTopic.title}</h1>
              <p className="topic-transliteration">
                {activeTopic.transliteration}
              </p>
              <p className="topic-introduction">{activeTopic.introduction}</p>
            </div>

            <div className="topic-content">
              <section className="topic-section" aria-labelledby="key-ideas-title">
                <p className="eyebrow">A place to begin</p>
                <h2 id="key-ideas-title">Key ideas</h2>
                <ul className="idea-list">
                  {activeTopic.keyIdeas.map((idea) => (
                    <li key={idea}>
                      <span className="list-marker" aria-hidden="true">
                        +
                      </span>
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <aside className="variation-note">
                <span className="note-label">A note on diversity</span>
                <h2>Jewish practice is not one-size-fits-all.</h2>
                <p>{activeTopic.variation}</p>
              </aside>
            </div>

            <section className="reading-card" aria-labelledby="reading-title">
              <div>
                <p className="eyebrow">Continue exploring</p>
                <h2 id="reading-title">Further reading</h2>
                <p>
                  This is an introduction, not a ruling or a complete account.
                  For personal guidance, speak with a trusted Jewish educator
                  or community leader.
                </p>
              </div>
              <a
                className="text-link"
                href={activeTopic.source.url}
                target="_blank"
                rel="noreferrer"
              >
                {activeTopic.source.label}
                <span aria-hidden="true">↗</span>
              </a>
            </section>
          </article>
        ) : activeTerm ? (
          <article className="topic-page">
            <button className="back-link" type="button" onClick={showHome}>
              <span aria-hidden="true">←</span> All life moments and terms
            </button>
            <div className="topic-heading">
              <span className="eyebrow">{activeTerm.lifeStage} · {activeTerm.number}</span>
              <p className="topic-hebrew" lang="he" dir="rtl">
                {activeTerm.hebrew}
              </p>
              <h1>{activeTerm.term}</h1>
              <p className="topic-transliteration">{activeTerm.translation}</p>
              <p className="topic-introduction">{activeTerm.description}</p>
            </div>
            <section className="term-detail">
              <p className="eyebrow">Time of life</p>
              <h2>{activeTerm.timeOfLife}</h2>
            </section>
          </article>
        ) : (
          <>
            <section className="welcome-hero" aria-labelledby="welcome-title">
              <div className="welcome-copy">
                <p className="eyebrow">
                  A thoughtful guide to Jewish life
                  <span className="eyebrow-rule" aria-hidden="true" />
                </p>
                <h1 id="welcome-title">
                  Discover.
                  <br />
                  Understand.
                  <br />
                  <span>Belong.</span>
                </h1>
                <p className="hero-description">
                  Explore the traditions, language, and life moments that shape
                  Jewish communities — one question at a time.
                </p>
                <a className="primary-link" href="#learning-path">
                  Begin exploring <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="heritage-art" aria-label="A path through life's moments">
                <div className="art-ring art-ring-outer" />
                <div className="art-ring art-ring-inner" />
                <span className="art-center" lang="he" dir="rtl">
                  לדור
                </span>
                <span className="art-caption art-caption-top">A JOURNEY OF</span>
                <span className="art-caption art-caption-bottom">
                  LEARNING, BELONGING AND TRADITION
                </span>
                <span className="art-dot art-dot-one" />
                <span className="art-dot art-dot-two" />
                <span className="art-dot art-dot-three" />
              </div>
              <span className="hero-index">01 — 06</span>
            </section>

            <section className="path-section" aria-label="Life moments overview">
              <div className="path-intro">
                <span className="eyebrow">Across a lifetime</span>
                <span className="path-line" aria-hidden="true" />
              </div>
              <div className="path-items">
                {topics.map((topic) => (
                  <button
                    className="path-item"
                    key={topic.id}
                    type="button"
                    onClick={() => openTopic(topic.id)}
                  >
                    <span className="path-number">{topic.number}</span>
                    <span>{topic.title}</span>
                  </button>
                ))}
              </div>
            </section>

            <section
              className="learning-section"
              id="learning-path"
              aria-labelledby="learning-title"
            >
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Explore at your own pace</p>
                  <h2 id="learning-title">Life and meaning.</h2>
                </div>
                <label className="search-field">
                  <span className="search-icon" aria-hidden="true">
                    ⌕
                  </span>
                  <span className="visually-hidden">Search life moments and terms</span>
                  <input
                    type="search"
                    placeholder="Find a life moment or term"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>
              </div>

              {filteredTopics.length > 0 ? (
                <div className="topic-grid">
                  {filteredTopics.map((topic) => (
                    <button
                      className="topic-card"
                      key={topic.id}
                      type="button"
                      onClick={() => openTopic(topic.id)}
                    >
                      <span className="card-topline">
                        <span className="card-number">{topic.number}</span>
                        <span className="card-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                      <span className="card-hebrew" lang="he" dir="rtl">
                        {topic.hebrew}
                      </span>
                      <span className="card-title">{topic.title}</span>
                      <span className="card-summary">{topic.summary}</span>
                    </button>
                  ))}
                </div>
              ) : null}
              {filteredTopics.length === 0 && filteredTerms.length > 0 ? (
                <p className="empty-search">
                  No life moments match “{search}”.
                </p>
              ) : null}
            </section>

            <section className="glossary-section" aria-labelledby="glossary-title">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Year 8 Jewish lifecycle vocabulary</p>
                  <h2 id="glossary-title">Words for life’s milestones.</h2>
                </div>
                <p className="glossary-intro">
                  Explore the Hebrew terms, meanings, and customs connected
                  with birth, weddings, divorce, burial, and mourning.
                </p>
              </div>
              {filteredTerms.length > 0 ? (
                [...new Set(glossaryTerms.map((term) => term.lifeStage))].map(
                  (lifeStage) => {
                    const stageTerms = filteredTerms.filter(
                      (term) => term.lifeStage === lifeStage,
                    )

                    return stageTerms.length > 0 ? (
                      <section
                        className="glossary-group"
                        key={lifeStage}
                        aria-label={lifeStage}
                      >
                        <h3>{lifeStage}</h3>
                        <div className="topic-grid glossary-grid">
                          {stageTerms.map((term) => (
                            <button
                              className="topic-card glossary-card"
                              key={term.id}
                              type="button"
                              onClick={() => openTerm(term.id)}
                            >
                              <span className="card-topline">
                                <span className="card-number">{term.number}</span>
                                <span className="card-arrow" aria-hidden="true">
                                  ↗
                                </span>
                              </span>
                              <span className="card-hebrew" lang="he" dir="rtl">
                                {term.hebrew}
                              </span>
                              <span className="card-title">{term.term}</span>
                              <span className="card-summary">
                                {term.translation}
                              </span>
                              <span className="glossary-time">{term.timeOfLife}</span>
                            </button>
                          ))}
                        </div>
                      </section>
                    ) : null
                  },
                )
              ) : null}
              {filteredTerms.length === 0 && filteredTopics.length > 0 ? (
                <p className="empty-search">
                  No vocabulary terms match “{search}”.
                </p>
              ) : null}
              {filteredTopics.length === 0 && filteredTerms.length === 0 ? (
                <p className="empty-search">
                  No life moments or terms match “{search}”. Try another word.
                </p>
              ) : null}
            </section>

            <section className="approach-section" id="about">
              <div className="approach-symbol" aria-hidden="true">
                <span>ל</span>
              </div>
              <div className="approach-copy">
                <p className="eyebrow">Many communities and many ways to belong.</p>
                <h2>Jewish life is all about generations.</h2>
                <p>
                  Traditions can differ between and within Orthodox,
                  Conservative, Reform, Ashkenazi, Sephardi, and Mizrahi
                  communities. We introduce ideas with care, make room for
                  those differences, and encourage you to learn from the
                  communities you connect with.
                </p>
              </div>
              <span className="approach-hebrew" lang="he" dir="rtl">
                מדור לדור
              </span>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer" id="sources">
        <div>
          <a className="footer-brand" href="#top" onClick={showHome}>
            Dor L'Dor <span lang="he" dir="rtl">דור לדור</span>
          </a>
          <p>Discover Judaism. Understand Judaism. Become Jewish.</p>
        </div>
        <div className="footer-note">
          <span>Learn with curiosity. Make room for difference.</span>
          <a
            href="https://www.myjewishlearning.com/"
            target="_blank"
            rel="noreferrer"
          >
            Further reading: My Jewish Learning <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
