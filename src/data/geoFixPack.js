// "AI Visibility Fix Pack" service page, English and Dutch (T-1260).
//
// PREVIEW ONLY. Marc has not approved this offer or its price. The page is
// noindex, not linked from the nav, footer or any other page, and not in
// public/sitemap.xml. scripts/geo-fix-pack.test.mjs guards that. Before it goes
// live: Marc's OK on the offer, the price and who puts the files on the site.
//
// Facts come from output/backlog-4day/inventor-08-geo-fix-pack-done-for-you-service.md
// (AI-COMPANY repo). Don't add results, guarantees or prices that aren't there.

// The one place the price lives. Always shown with a "suggested" label.
const SUGGESTED_PRICE = '€390'

export const CONTACT_EMAIL = 'marc@dizid.com'

export const geoFixPackPages = {
  en: {
    lang: 'en',
    path: '/geo-fix-pack',
    metaTitle: 'AI Visibility Fix Pack (preview) | Dizid',
    metaDescription: 'Preview of a done-for-you service: six fixed parts that help AI assistants read your website and get the facts about your business.',
    previewBanner: 'Preview. This service is not for sale yet, and the price is a suggestion.',
    otherLanguageLabel: 'Bekijk deze pagina in het Nederlands',
    title: 'AI Visibility Fix Pack',
    subtitle: 'People ask ChatGPT and other AI assistants for a business like yours. I make the files and text that help those assistants read your website and get your facts right.',
    ctaLabel: 'Answer the 3 questions',
    price: {
      label: 'Suggested price',
      amount: SUGGESTED_PRICE,
      unit: 'one-off',
      note: 'This price is not final.'
    },
    deliverablesTitle: 'What you get',
    deliverablesIntro: 'Six fixed parts, made for your business.',
    deliverables: [
      {
        icon: 'fa-solid fa-magnifying-glass-chart',
        title: 'A scan before the work',
        text: 'My own tool, Foreground, asks AI assistants the questions customers ask, and counts how often your business is named. That is your starting point.'
      },
      {
        icon: 'fa-solid fa-robot',
        title: 'A robots.txt fix',
        text: 'robots.txt is the file that tells crawlers what they may read. I correct it so the crawlers of AI assistants are allowed in.'
      },
      {
        icon: 'fa-solid fa-file-lines',
        title: 'Your own llms.txt',
        text: 'A short plain-text summary of your business, written for AI tools.'
      },
      {
        icon: 'fa-solid fa-code',
        title: 'Structured data',
        text: 'Code that states your business details, services and FAQ in a fixed format (JSON-LD: LocalBusiness, Service and FAQPage). Checked for errors.'
      },
      {
        icon: 'fa-solid fa-circle-question',
        title: 'A block of FAQ and service text',
        text: 'Clear, factual text about what you do, ready to place on your website.'
      },
      {
        icon: 'fa-solid fa-rotate',
        title: 'A second scan, 2 weeks later',
        text: 'The same Foreground scan again, so you can compare it with the first one.'
      }
    ],
    honestTitle: 'What I can\'t promise',
    honestText: 'This pack fixes technical blocks and gives AI assistants clear facts to read. Nobody can guarantee that an assistant will name your business or link to it.',
    fitTitle: 'Is this for you?',
    fitYesTitle: 'A good fit',
    fitYes: [
      'You have a business with a clear trade, in a city or region.',
      'You already have a website, for example in WordPress, Shopify or Wix.',
      'You want the files and text made for you.'
    ],
    fitNoTitle: 'Not included',
    fitNo: [
      'A new website or a redesign. You get files and text blocks only.',
      'A guaranteed mention in ChatGPT or any other assistant.'
    ],
    aboutTitle: 'Who does the work',
    aboutText: 'Marc de Ruijter, a Dutch developer with 25+ years in IT. You deal with me directly, in English or Dutch.',
    intake: {
      title: 'Tell me about your website',
      intro: 'Three short steps. At the end your own email app opens with the message filled in. Nothing is sent until you send it yourself.',
      stepLabel: (step, total) => `Step ${step} of ${total}`,
      steps: {
        website: 'What is your website?',
        platform: 'What is your website made with?',
        business: 'What do you do, and where?'
      },
      websiteLabel: 'Website address',
      websitePlaceholder: 'yourbusiness.com',
      platformLabel: 'Platform',
      otherPlatform: 'Other or not sure',
      cityLabel: 'City or region',
      cityPlaceholder: 'For example: Utrecht',
      tradeLabel: 'Trade',
      tradePlaceholder: 'For example: plumber',
      errors: {
        website: 'Enter your website address, like yourbusiness.com.',
        platform: 'Choose one. "Other or not sure" is fine too.',
        city: 'Enter your city or region.',
        trade: 'Enter your trade.'
      },
      back: 'Back',
      next: 'Next',
      send: 'Open the email',
      messageTitle: 'Your message',
      fallback: 'If no email app opens, copy the message above and send it to',
      email: {
        subject: 'AI Visibility Fix Pack',
        greeting: 'Hi Marc,',
        opening: 'I am interested in the AI Visibility Fix Pack. My details:',
        website: 'Website',
        platform: 'Platform',
        city: 'City or region',
        trade: 'Trade'
      }
    }
  },
  nl: {
    lang: 'nl',
    path: '/nl/geo-fix-pack',
    metaTitle: 'AI-zichtbaarheidspakket (preview) | Dizid',
    metaDescription: 'Preview van een dienst: zes vaste onderdelen die AI-assistenten helpen je website te lezen en de feiten over je bedrijf te vinden.',
    previewBanner: 'Preview. Deze dienst is nog niet te koop en de prijs is een voorstel.',
    otherLanguageLabel: 'View this page in English',
    title: 'AI-zichtbaarheidspakket',
    subtitle: 'Mensen vragen ChatGPT en andere AI-assistenten om een bedrijf zoals dat van jou. Ik maak bestanden en teksten die zulke assistenten helpen je website te lezen en de juiste feiten te vinden.',
    ctaLabel: 'Beantwoord de 3 vragen',
    price: {
      label: 'Voorgestelde prijs',
      amount: SUGGESTED_PRICE,
      unit: 'eenmalig',
      note: 'Deze prijs staat nog niet vast.'
    },
    deliverablesTitle: 'Wat je krijgt',
    deliverablesIntro: 'Zes vaste onderdelen, gemaakt voor jouw bedrijf.',
    deliverables: [
      {
        icon: 'fa-solid fa-magnifying-glass-chart',
        title: 'Een scan vooraf',
        text: 'Mijn eigen tool Foreground stelt klantvragen aan AI-assistenten en telt hoe vaak je bedrijf genoemd wordt. Dat is je startpunt.'
      },
      {
        icon: 'fa-solid fa-robot',
        title: 'Een verbeterde robots.txt',
        text: 'In robots.txt staat wat crawlers op je website mogen lezen. Ik pas dat bestand aan, zodat de crawlers van AI-assistenten je website mogen lezen.'
      },
      {
        icon: 'fa-solid fa-file-lines',
        title: 'Je eigen llms.txt',
        text: 'Een korte samenvatting van je bedrijf in platte tekst, geschreven voor AI-tools.'
      },
      {
        icon: 'fa-solid fa-code',
        title: 'Gestructureerde data',
        text: 'Code die je bedrijfsgegevens, diensten en veelgestelde vragen in een vast formaat zet (JSON-LD: LocalBusiness, Service en FAQPage). Gecontroleerd op fouten.'
      },
      {
        icon: 'fa-solid fa-circle-question',
        title: 'Een tekstblok met veelgestelde vragen en diensten',
        text: 'Duidelijke, feitelijke tekst over wat je doet, klaar om op je website te zetten.'
      },
      {
        icon: 'fa-solid fa-rotate',
        title: 'Een tweede scan, 2 weken later',
        text: 'Dezelfde Foreground-scan nog een keer, zodat je die met de eerste kunt vergelijken.'
      }
    ],
    honestTitle: 'Wat ik niet kan beloven',
    honestText: 'Dit pakket haalt technische blokkades weg en geeft AI-assistenten duidelijke feiten om te lezen. Niemand kan garanderen dat een assistent je bedrijf noemt of ernaar linkt.',
    fitTitle: 'Is dit iets voor jou?',
    fitYesTitle: 'Past goed',
    fitYes: [
      'Je hebt een bedrijf met een duidelijk vak, in een stad of regio.',
      'Je hebt al een website, bijvoorbeeld in WordPress, Shopify of Wix.',
      'Je wilt dat ik de bestanden en teksten voor je maak.'
    ],
    fitNoTitle: 'Zit er niet bij',
    fitNo: [
      'Een nieuwe website of een nieuw ontwerp. Je krijgt alleen bestanden en tekstblokken.',
      'Een gegarandeerde vermelding in ChatGPT of een andere assistent.'
    ],
    aboutTitle: 'Wie doet het werk',
    aboutText: 'Marc de Ruijter, een Nederlandse developer met 25+ jaar IT-ervaring. Je hebt direct contact met mij, in het Nederlands of Engels.',
    intake: {
      title: 'Vertel me over je website',
      intro: 'Drie korte stappen. Daarna opent je eigen e-mailapp met een ingevuld bericht. Er wordt niets verstuurd totdat je het zelf verstuurt.',
      stepLabel: (step, total) => `Stap ${step} van ${total}`,
      steps: {
        website: 'Wat is je website?',
        platform: 'Waarmee is je website gemaakt?',
        business: 'Wat doe je, en waar?'
      },
      websiteLabel: 'Adres van je website',
      websitePlaceholder: 'jouwbedrijf.nl',
      platformLabel: 'Platform',
      otherPlatform: 'Anders of weet ik niet',
      cityLabel: 'Stad of regio',
      cityPlaceholder: 'Bijvoorbeeld: Utrecht',
      tradeLabel: 'Vak of beroep',
      tradePlaceholder: 'Bijvoorbeeld: loodgieter',
      errors: {
        website: 'Vul het adres van je website in, zoals jouwbedrijf.nl.',
        platform: 'Kies er een. "Anders of weet ik niet" mag ook.',
        city: 'Vul je stad of regio in.',
        trade: 'Vul je vak of beroep in.'
      },
      back: 'Terug',
      next: 'Volgende',
      send: 'Open de e-mail',
      messageTitle: 'Je bericht',
      fallback: 'Als er geen e-mailapp opent, kopieer dan het bericht hierboven en stuur het naar',
      email: {
        subject: 'AI-zichtbaarheidspakket',
        greeting: 'Hoi Marc,',
        opening: 'Ik heb interesse in het AI-zichtbaarheidspakket. Mijn gegevens:',
        website: 'Website',
        platform: 'Platform',
        city: 'Stad of regio',
        trade: 'Vak'
      }
    }
  }
}

// Platforms in the intake form; "other" is translated per language.
export const PLATFORMS = ['WordPress', 'Shopify', 'Wix', 'Netlify']

// Accepts "yourbusiness.com" with or without https:// and a path.
export const isWebsiteAddress = (value) => /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(value.trim())

// The email text the visitor sends to Marc, from the intake answers.
export function buildIntakeMessage(emailText, answers) {
  return [
    emailText.greeting,
    '',
    emailText.opening,
    '',
    `${emailText.website}: ${answers.website.trim()}`,
    `${emailText.platform}: ${answers.platform}`,
    `${emailText.city}: ${answers.city.trim()}`,
    `${emailText.trade}: ${answers.trade.trim()}`
  ].join('\n')
}

// mailto: link with that message. Line breaks must be CRLF (RFC 6068).
export function buildIntakeMailto(emailText, answers) {
  const subject = encodeURIComponent(`${emailText.subject}: ${answers.website.trim()}`)
  const body = encodeURIComponent(buildIntakeMessage(emailText, answers).replace(/\n/g, '\r\n'))
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}
