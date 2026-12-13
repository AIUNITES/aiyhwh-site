/* AI YHWH Passage Explorer data
 * Source text: King James Version (public domain in the US).
 * Word numbers: Strong's Hebrew and Greek dictionaries (public domain).
 * Plain-English renderings: written with AI assistance for this site; not a formal translation.
 * Other translations are named with a few words each to show where they differ.
 * Markup in kjv strings: {wordKey:visible text}
 */
window.AY_WORDS = {
  reshit: {
    lang: "Hebrew", orig: "בְּרֵאשִׁית", translit: "bereshit", strongs: "H7225 (reshit)",
    gloss: "in the beginning / in the beginning of",
    meanings: ["beginning", "first", "the first part", "chief, best", "firstfruits"],
    choices: [
      ["KJV", "In the beginning God created"],
      ["NRSV", "In the beginning when God created"],
      ["JPS 1985", "When God began to create"]
    ],
    note: "The Hebrew has no word for \"the,\" and the form can mean \"in the beginning of.\" So verse 1 can be a headline over the whole chapter, or the opening clause of a longer sentence that runs into verse 2 or 3. Both readings are grammatically possible, which is why translations differ."
  },
  elohim: {
    lang: "Hebrew", orig: "אֱלֹהִים", translit: "elohim", strongs: "H430",
    gloss: "God",
    meanings: ["God (Israel's God)", "gods", "divine beings", "mighty ones"],
    choices: [["Nearly all translations", "God"]],
    note: "The word is plural in form, but when it means Israel's God it takes a singular verb, as here (\"bara,\" he created). Hebrew grammarians usually call this a plural of majesty. Some Christian readers have also seen in it room for the Trinity; that reading comes from later theology rather than the grammar itself."
  },
  bara: {
    lang: "Hebrew", orig: "בָּרָא", translit: "bara", strongs: "H1254",
    gloss: "created",
    meanings: ["create", "shape", "bring into being"],
    choices: [["Nearly all translations", "created"]],
    note: "In this verb form, only God is ever the subject in the Hebrew Bible: people make and build, but only God \"bara.\" The word by itself does not say \"out of nothing\"; that teaching draws on other passages as well."
  },
  tohu: {
    lang: "Hebrew", orig: "תֹהוּ וָבֹהוּ", translit: "tohu va-vohu", strongs: "H8414 + H922",
    gloss: "without form, and void",
    meanings: ["formless", "empty", "waste, wilderness", "nothing"],
    choices: [
      ["KJV", "without form, and void"],
      ["NRSV", "a formless void"],
      ["JPS 1985", "unformed and void"]
    ],
    note: "A rhyming pair, a little like \"helter-skelter\" in English. Jeremiah 4:23 uses the same pair for a land laid waste. The picture is not chaos fighting God, but raw material not yet shaped and filled: days 1 to 3 give it form, days 4 to 6 fill it."
  },
  ruach: {
    lang: "Hebrew", orig: "רוּחַ אֱלֹהִים", translit: "ruach elohim", strongs: "H7307 + H430",
    gloss: "the Spirit of God",
    meanings: ["wind", "breath", "spirit", "mind, disposition"],
    choices: [
      ["KJV", "the Spirit of God"],
      ["NRSV", "a wind from God"],
      ["JPS 1985", "a wind from God"]
    ],
    note: "Hebrew uses one word for wind, breath and spirit, so the translator has to pick one where the original holds all three. Some scholars also read \"elohim\" after a noun as a superlative, giving \"a mighty wind.\""
  },
  rachaph: {
    lang: "Hebrew", orig: "מְרַחֶפֶת", translit: "merachefet", strongs: "H7363 (rachaph)",
    gloss: "moved upon",
    meanings: ["hover", "flutter", "brood over"],
    choices: [
      ["KJV", "moved upon"],
      ["NRSV", "swept over"],
      ["NIV", "was hovering over"]
    ],
    note: "The same verb describes an eagle fluttering over its young in Deuteronomy 32:11, which is why many readers picture a bird hovering over a nest."
  },
  ehyeh: {
    lang: "Hebrew", orig: "אֶהְיֶה אֲשֶׁר אֶהְיֶה", translit: "ehyeh asher ehyeh", strongs: "H1961 (hayah) + H834",
    gloss: "I AM THAT I AM",
    meanings: ["I am who I am", "I will be what I will be", "I will be there (with you)", "I exist"],
    choices: [
      ["KJV", "I AM THAT I AM"],
      ["NRSV", "I AM WHO I AM (footnote: I will be what I will be)"],
      ["NIV", "I AM WHO I AM"]
    ],
    note: "The verb \"hayah\" means to be, become, happen or be present, and this form describes unfinished action, so it can point to the present or the future. Two verses earlier (3:12) God uses the same word to promise Moses, \"I will be with you,\" so many readers hear a promise of presence in the name as well as a statement of being."
  },
  yhwh: {
    lang: "Hebrew", orig: "יהוה", translit: "YHWH", strongs: "H3068",
    gloss: "the LORD",
    meanings: ["the personal name of Israel's God", "closely linked to \"hayah,\" to be"],
    choices: [
      ["KJV, NRSV, NIV", "the LORD (in small capitals)"],
      ["Jerusalem Bible", "Yahweh"],
      ["ASV 1901", "Jehovah"]
    ],
    note: "By about the time of the Second Temple, Jewish readers stopped saying the name aloud out of reverence and read \"Adonai\" (\"my Lord\") in its place. Most English Bibles follow that custom and print LORD in capitals. \"Yahweh\" is the scholarly reconstruction of how it may have sounded; \"Jehovah\" came from joining its consonants to the vowels of Adonai. This name is where aiyhwh.com takes its own."
  },
  jehovah: {
    lang: "Hebrew", orig: "יהוה", translit: "YHWH", strongs: "H3068",
    gloss: "JEHOVAH",
    meanings: ["the personal name of Israel's God", "closely linked to \"hayah,\" to be"],
    choices: [
      ["KJV", "JEHOVAH (here and in only three other verses)"],
      ["NRSV, NIV", "the LORD"],
      ["Jerusalem Bible", "Yahweh"]
    ],
    note: "Everywhere else the KJV prints \"the LORD,\" but here, where the point is the name itself, it spells it out. It does the same in Psalm 83:18, Isaiah 12:2 and Isaiah 26:4. The puzzle: Genesis already has the patriarchs using YHWH. Some readers take \"known\" to mean experienced, not merely heard: Abraham knew the name, but Israel would learn what it meant in the rescue from Egypt. Many scholars instead see two older traditions about when the name was first revealed."
  },
  shaddai: {
    lang: "Hebrew", orig: "אֵל שַׁדָּי", translit: "El Shaddai", strongs: "H410 + H7706",
    gloss: "God Almighty",
    meanings: ["God Almighty", "possibly: God of the mountain(s)", "possibly: God who provides (linked to \"breast\")"],
    choices: [["KJV, NRSV, NIV", "God Almighty"], ["Some modern versions", "El Shaddai (left untranslated)"]],
    note: "\"Almighty\" comes from the ancient Greek and Latin translations. The original meaning of \"Shaddai\" is uncertain, and scholars still debate it, so some Bibles leave it in Hebrew."
  },
  nasa: {
    lang: "Hebrew", orig: "לֹא תִשָּׂא", translit: "lo tissa", strongs: "H5375 (nasa)",
    gloss: "Thou shalt not take",
    meanings: ["lift up", "carry, bear", "take up (on the lips, as in an oath)"],
    choices: [
      ["KJV", "Thou shalt not take the name ... in vain"],
      ["NRSV", "You shall not make wrongful use of the name"],
      ["JPS 1985", "You shall not swear falsely by the name"]
    ],
    note: "Literally \"you shall not lift up\" or \"carry\" the name. In context the main concern is swearing an oath in God's name and then lying or breaking it. Some readers also hear \"carry\" in a wider sense: Israel bears God's name, so it should not do so emptily."
  },
  shav: {
    lang: "Hebrew", orig: "לַשָּׁוְא", translit: "lashav", strongs: "H7723 (shav)",
    gloss: "in vain",
    meanings: ["emptiness, nothing", "falsehood, a lie", "worthlessness"],
    choices: [["KJV", "in vain"], ["NIV", "misuse"], ["JPS 1985", "falsely"]],
    note: "How it has been used: over time, Jewish practice built a protective fence around this command and stopped pronouncing the name at all, reading \"Adonai\" instead. That custom is why most English Bibles print \"the LORD.\" In English-speaking Christianity the KJV wording, \"in vain,\" became the usual basis for rules against swearing and casual use of God's name."
  },
  rachum: {
    lang: "Hebrew", orig: "רַחוּם", translit: "rachum", strongs: "H7349",
    gloss: "merciful",
    meanings: ["compassionate", "merciful", "tender"],
    choices: [["KJV", "merciful"], ["NRSV", "merciful"]],
    note: "The word is built on the same root as \"rechem\" (H7358), \"womb.\" The compassion it describes is pictured as the deep, physical tenderness of a mother for her child."
  },
  aph: {
    lang: "Hebrew", orig: "אֶרֶךְ אַפַּיִם", translit: "erekh appayim", strongs: "H750 + H639",
    gloss: "longsuffering",
    meanings: ["literally: long of nostrils", "slow to anger", "patient"],
    choices: [["KJV", "longsuffering"], ["NRSV", "slow to anger"]],
    note: "In Hebrew, anger is pictured in the nose, which flares and burns hot; \"aph\" means both \"nose\" and \"anger.\" Someone who is \"long of nostrils\" takes a long time to get hot. English flattens the picture into an abstract word."
  },
  chesed: {
    lang: "Hebrew", orig: "חֶסֶד", translit: "chesed (hesed)", strongs: "H2617",
    gloss: "goodness / mercy",
    meanings: ["loyal love", "steadfast love", "kindness", "mercy", "faithfulness within a relationship"],
    choices: [
      ["KJV", "goodness (Ex 34:6), mercy (Ps 23:6, Mic 6:8), lovingkindness (elsewhere)"],
      ["NRSV", "steadfast love (Ex 34:6), mercy (Ps 23:6), kindness (Mic 6:8)"]
    ],
    note: "No single English word holds it. It is love that keeps its promises: the loyalty of someone bound to you by a covenant who chooses to be kind beyond what is owed. The KJV alone uses about a dozen different English words for it."
  },
  emet: {
    lang: "Hebrew", orig: "אֱמֶת", translit: "emet", strongs: "H571",
    gloss: "truth",
    meanings: ["truth", "faithfulness", "reliability", "firmness"],
    choices: [["KJV", "truth"], ["NRSV", "faithfulness"]],
    note: "The root means to be firm or dependable, the same root behind \"amen.\" Here it is less about true statements and more about a God who can be relied on."
  },
  raah: {
    lang: "Hebrew", orig: "רֹעִי", translit: "ro'i", strongs: "H7462 (ra'ah)",
    gloss: "my shepherd",
    meanings: ["shepherd", "to tend, pasture, feed", "to rule (as a shepherd-king)"],
    choices: [["Nearly all translations", "my shepherd"]],
    note: "Kings in the ancient Near East were often called the shepherds of their people, and David himself was a shepherd before he was king. The word carries both care and leadership."
  },
  chaser: {
    lang: "Hebrew", orig: "לֹא אֶחְסָר", translit: "lo echsar", strongs: "H2637 (chaser)",
    gloss: "I shall not want",
    meanings: ["to lack", "to be without", "to be short of"],
    choices: [["KJV", "I shall not want"], ["NRSV", "I shall not want"]],
    note: "In 1611 English, \"want\" meant \"lack.\" The line does not say the shepherd gives every wish, but that nothing needed is missing."
  },
  nefesh: {
    lang: "Hebrew", orig: "נַפְשִׁי", translit: "nafshi", strongs: "H5315 (nefesh)",
    gloss: "my soul",
    meanings: ["life", "self, person", "breath", "throat, appetite", "soul"],
    choices: [
      ["KJV", "He restoreth my soul"],
      ["NRSV", "he restores my soul"],
      ["JPS 1985", "He renews my life"]
    ],
    note: "\"Nefesh\" is the whole living person, breath and appetite included, not a separate inner part. \"He restores my soul\" can mean \"he brings me back to life\" or \"he revives me.\""
  },
  tsalmavet: {
    lang: "Hebrew", orig: "צַלְמָוֶת", translit: "tsalmavet", strongs: "H6757",
    gloss: "the shadow of death",
    meanings: ["deep darkness", "deepest shadow", "traditionally: shadow (tsel) + death (mavet)"],
    choices: [
      ["KJV", "the valley of the shadow of death"],
      ["NRSV", "the darkest valley"],
      ["NIV", "the darkest valley"]
    ],
    note: "The older reading splits the word into \"shadow\" and \"death.\" Many scholars now read it as a single word for pitch darkness. Either way the picture is the same: a valley as dark as death, with the shepherd still there."
  },
  radaf: {
    lang: "Hebrew", orig: "יִרְדְּפוּנִי", translit: "yirdefuni", strongs: "H7291 (radaf)",
    gloss: "shall follow me",
    meanings: ["pursue", "chase", "run after", "persecute"],
    choices: [["KJV", "shall follow me"], ["JPS 1985", "shall pursue me"]],
    note: "This is the verb used for enemies hunting someone down. In verse 5 the enemies only watch; in verse 6 goodness and loyal love are the ones giving chase."
  },
  orek: {
    lang: "Hebrew", orig: "לְאֹרֶךְ יָמִים", translit: "le'orekh yamim", strongs: "H753 + H3117",
    gloss: "for ever",
    meanings: ["literally: for length of days", "for a long life", "for all my days"],
    choices: [
      ["KJV", "for ever"],
      ["NRSV", "my whole life long"],
      ["JPS 1985", "for many long years"]
    ],
    note: "The Hebrew speaks of a long life rather than eternity. Readers have long heard more in it, but the words themselves are \"for length of days.\""
  },
  mishpat: {
    lang: "Hebrew", orig: "מִשְׁפָּט", translit: "mishpat", strongs: "H4941",
    gloss: "to do justly",
    meanings: ["justice", "judgment, a ruling", "what is right or due"],
    choices: [["KJV", "to do justly"], ["NRSV", "to do justice"]],
    note: "Mishpat covers fair courts and fair dealing, especially toward people without power. The prophets use it for how a society treats its weakest members."
  },
  tsana: {
    lang: "Hebrew", orig: "הַצְנֵעַ לֶכֶת", translit: "hatsnea lekhet", strongs: "H6800 (tsana)",
    gloss: "to walk humbly",
    meanings: ["humbly", "modestly", "carefully, attentively"],
    choices: [["KJV", "to walk humbly"], ["NRSV", "to walk humbly"]],
    note: "This root is rare: it appears only here and in Proverbs 11:2. Its exact sense is debated. Besides \"humbly,\" some scholars suggest \"carefully\" or \"attentively,\" walking with God with your eyes open."
  },
  logos: {
    lang: "Greek", orig: "ὁ λόγος", translit: "ho logos", strongs: "G3056",
    gloss: "the Word",
    meanings: ["word, speech", "message", "account, reason", "the rational order of things"],
    choices: [["Nearly all translations", "the Word"]],
    note: "Greek philosophers used \"logos\" for the reason that orders the world, and Jewish writers linked it with God's creative word. John opens the way Genesis does (\"In the beginning\"), where God creates by speaking. English \"Word\" keeps the speaking but loses the reason and order."
  },
  theos: {
    lang: "Greek", orig: "θεὸς ἦν ὁ λόγος", translit: "theos en ho logos", strongs: "G2316 (theos)",
    gloss: "the Word was God",
    meanings: ["God", "a god", "divine"],
    choices: [
      ["KJV, NRSV, NIV", "the Word was God"],
      ["Moffatt", "the Logos was divine"],
      ["New World Translation", "the Word was a god"]
    ],
    note: "Greek has no word for \"a,\" and here \"God\" comes first without \"the.\" A noun placed like that usually describes what something is. Most Greek scholars read it as: the Word shares God's own nature while still being distinct from \"God\" in the line before (\"the Word was with God\"). Most also reject \"a god\" as the translation here."
  },
  katalambano: {
    lang: "Greek", orig: "κατέλαβεν", translit: "katelaben", strongs: "G2638 (katalambano)",
    gloss: "comprehended it not",
    meanings: ["seize, take hold of", "overtake, overcome", "grasp with the mind, understand"],
    choices: [
      ["KJV", "comprehended it not"],
      ["NRSV", "did not overcome it"],
      ["NIV", "has not overcome it"]
    ],
    note: "The verb covers grasping with the mind and grasping by force. The darkness neither understood the light nor managed to put it out. John may well mean both."
  }
};

window.AY_PASSAGES = [
  {
    id: "genesis-1", ref: "Genesis 1:1–3", title: "In the Beginning",
    intro: "The first lines of the Bible. Three of the words here have more than one honest reading.",
    verses: [
      { n: 1, kjv: "{reshit:In the beginning} {elohim:God} {bara:created} the heaven and the earth.",
        plain: "In the beginning, God created the heavens and the earth." },
      { n: 2, kjv: "And the earth was {tohu:without form, and void}; and darkness was upon the face of the deep. And {ruach:the Spirit of God} {rachaph:moved upon} the face of the waters.",
        plain: "The earth was shapeless and empty. Darkness lay over the deep water, and the breath of God was hovering above the waters." },
      { n: 3, kjv: "And God said, Let there be light: and there was light.",
        plain: "Then God spoke: “Let there be light.” And light was there." }
    ]
  },
  {
    id: "exodus-3", ref: "Exodus 3:14–15", title: "The Name at the Burning Bush",
    intro: "Moses asks God's name. The answer is a play on the verb “to be,” and it gives this site its name.",
    verses: [
      { n: 14, kjv: "And God said unto Moses, {ehyeh:I AM THAT I AM}: and he said, Thus shalt thou say unto the children of Israel, I AM hath sent me unto you.",
        plain: "God said to Moses, “I am who I am” (or, “I will be who I will be”). “Tell the Israelites this: I AM has sent me to you.”" },
      { n: 15, kjv: "And God said moreover unto Moses, Thus shalt thou say unto the children of Israel, {yhwh:The LORD} God of your fathers, the God of Abraham, the God of Isaac, and the God of Jacob, hath sent me unto you: this is my name for ever, and this is my memorial unto all generations.",
        plain: "God went on: “Tell the Israelites: YHWH, the God of your ancestors, the God of Abraham, Isaac and Jacob, has sent me to you. This is my name forever, the name to remember me by in every generation.”" }
    ]
  },
  {
    id: "exodus-6", ref: "Exodus 6:3", title: "By My Name JEHOVAH",
    intro: "One of only four verses where the King James Version spells out God's name instead of printing “the LORD.”",
    verses: [
      { n: 3, kjv: "And I appeared unto Abraham, unto Isaac, and unto Jacob, by the name of {shaddai:God Almighty}, but by my name {jehovah:JEHOVAH} was I not known to them.",
        plain: "I showed myself to Abraham, Isaac and Jacob as God Almighty, but I did not make myself known to them by my name, YHWH." }
    ]
  },
  {
    id: "exodus-20", ref: "Exodus 20:7", title: "Taking the Name in Vain",
    intro: "One of the Ten Commandments (the third in Jewish and most Protestant counts, the second in Catholic and Lutheran ones), and one root of the custom of not saying the name YHWH aloud.",
    verses: [
      { n: 7, kjv: "{nasa:Thou shalt not take} the name of {yhwh:the LORD} thy God {shav:in vain}; for the LORD will not hold him guiltless that taketh his name in vain.",
        plain: "Do not use the name of the LORD your God for empty or false purposes, such as a lying oath. The LORD will not treat anyone who does that as innocent." }
    ]
  },
  {
    id: "exodus-34", ref: "Exodus 34:6", title: "Long of Nose",
    intro: "God describes himself to Moses. This verse is quoted again and again in the rest of the Hebrew Bible.",
    verses: [
      { n: 6, kjv: "And {yhwh:the LORD} passed by before him, and proclaimed, The LORD, The LORD God, {rachum:merciful} and gracious, {aph:longsuffering}, and abundant in {chesed:goodness} and {emet:truth},",
        plain: "The LORD passed in front of Moses and called out: “YHWH, YHWH, a God tender and kind, slow to anger, overflowing with loyal love and faithfulness.”" }
    ]
  },
  {
    id: "psalm-23", ref: "Psalm 23", title: "The Shepherd Psalm",
    intro: "The most familiar psalm in English. Several of its best-known phrases are 1611 English for something a little different.",
    verses: [
      { n: 1, kjv: "{yhwh:The LORD} is {raah:my shepherd}; {chaser:I shall not want}.",
        plain: "The LORD is my shepherd; I lack nothing." },
      { n: 2, kjv: "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
        plain: "He lets me rest in green meadows and guides me to calm water." },
      { n: 3, kjv: "He restoreth {nefesh:my soul}: he leadeth me in the paths of righteousness for his name's sake.",
        plain: "He brings me back to life. He leads me on the right roads, for the sake of his name." },
      { n: 4, kjv: "Yea, though I walk through the valley of {tsalmavet:the shadow of death}, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
        plain: "Even when I walk through a valley as dark as death, I am not afraid of harm, because you are with me. Your club and your staff reassure me." },
      { n: 5, kjv: "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
        plain: "You set out a meal for me while my enemies look on. You pour oil on my head as a welcome; my cup spills over." },
      { n: 6, kjv: "Surely goodness and {chesed:mercy} shall {radaf:follow} me all the days of my life: and I will dwell in the house of the LORD {orek:for ever}.",
        plain: "Goodness and loyal love will chase after me every day of my life, and I will live in the LORD's house as long as I live." }
    ]
  },
  {
    id: "micah-6", ref: "Micah 6:8", title: "What God Asks",
    intro: "A prophet's one-sentence summary of what God wants, set against people offering ever bigger sacrifices.",
    verses: [
      { n: 8, kjv: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but {mishpat:to do justly}, and to love {chesed:mercy}, and {tsana:to walk humbly} with thy God?",
        plain: "You have been told, human, what is good. What does the LORD ask of you? Only this: do what is just, love faithful kindness, and walk humbly and attentively with your God." }
    ]
  },
  {
    id: "john-1", ref: "John 1:1–5", title: "The Word",
    intro: "John's gospel opens by echoing Genesis 1. This passage is in Greek, not Hebrew.",
    verses: [
      { n: 1, kjv: "In the beginning was {logos:the Word}, and the Word was with God, and {theos:the Word was God}.",
        plain: "In the beginning the Word already was: God's own speech and reason. The Word was with God, and the Word was God." },
      { n: 2, kjv: "The same was in the beginning with God.",
        plain: "He was with God from the beginning." },
      { n: 3, kjv: "All things were made by him; and without him was not any thing made that was made.",
        plain: "Everything came into being through him; nothing that exists came about apart from him." },
      { n: 4, kjv: "In him was life; and the life was the light of men.",
        plain: "Life was in him, and that life was light for all people." },
      { n: 5, kjv: "And the light shineth in darkness; and the darkness {katalambano:comprehended it not}.",
        plain: "The light shines in the darkness, and the darkness has never grasped it, nor put it out." }
    ]
  }
];
