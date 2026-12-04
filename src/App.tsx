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

function App() {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const activeTopic = topics.find((topic) => topic.id === activeTopicId)
  const filteredTopics = topics.filter((topic) => {
    const searchableText =
      `${topic.title} ${topic.hebrew} ${topic.transliteration} ${topic.summary}`.toLowerCase()
    return searchableText.includes(search.trim().toLowerCase())
  })

  function showHome() {
    setActiveTopicId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openTopic(topicId: string) {
    setActiveTopicId(topicId)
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
                  <span className="visually-hidden">Search life moments</span>
                  <input
                    type="search"
                    placeholder="Find a life moment"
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
              ) : (
                <p className="empty-search">
                  No life moments match “{search}”. Try another word.
                </p>
              )}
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
