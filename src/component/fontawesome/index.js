import './index.css';
import simpleIcons from 'simple-icons-font/font/simple-icons.json';

const fontAwesomeIcons = [
  {
    "name": "0",
    "search": [
      "0",
      "digit zero",
      "nada",
      "nil",
      "none",
      "nothing",
      "nought",
      "null",
      "number zero",
      "zero",
      "zilch"
    ],
    "styles": [
      "solid"
    ],
    "label": "0"
  },
  {
    "name": "1",
    "search": [
      "1",
      "digit one",
      "first",
      "number one",
      "numeral one",
      "one",
      "primary",
      "single",
      "unit"
    ],
    "styles": [
      "solid"
    ],
    "label": "1"
  },
  {
    "name": "2",
    "search": [
      "2",
      "digit two",
      "number two",
      "numeral 2",
      "numeric two",
      "second",
      "two"
    ],
    "styles": [
      "solid"
    ],
    "label": "2"
  },
  {
    "name": "3",
    "search": [
      "3",
      "digit three",
      "number three",
      "numeral three",
      "third",
      "three",
      "triad",
      "trio"
    ],
    "styles": [
      "solid"
    ],
    "label": "3"
  },
  {
    "name": "4",
    "search": [
      "4",
      "digit four",
      "four",
      "number 4",
      "number four",
      "numeral four",
      "numeric 4"
    ],
    "styles": [
      "solid"
    ],
    "label": "4"
  },
  {
    "name": "42-group",
    "search": [
      "42",
      "42 group",
      "coding bootcamp",
      "coding school",
      "programming academy",
      "programming school",
      "school 42",
      "software development",
      "software engineering school",
      "tech education",
      "innosoft"
    ],
    "styles": [
      "brands"
    ],
    "label": "42 Group"
  },
  {
    "name": "5",
    "search": [
      "digit five",
      "digit symbol",
      "figure 5",
      "five",
      "number five",
      "number symbol",
      "numeral 5",
      "numeric 5"
    ],
    "styles": [
      "solid"
    ],
    "label": "5"
  },
  {
    "name": "500px",
    "search": [
      "500 px",
      "500px",
      "image sharing",
      "photo community",
      "photo network",
      "photo sharing",
      "photographers",
      "photography",
      "photos",
      "portfolio"
    ],
    "styles": [
      "brands"
    ],
    "label": "500px"
  },
  {
    "name": "6",
    "search": [
      "6",
      "digit six",
      "number 6",
      "number six",
      "numeral six",
      "numeric 6",
      "six"
    ],
    "styles": [
      "solid"
    ],
    "label": "6"
  },
  {
    "name": "7",
    "search": [
      "7",
      "digit seven",
      "number digit seven",
      "number seven",
      "numeral seven",
      "numeric 7",
      "seven"
    ],
    "styles": [
      "solid"
    ],
    "label": "7"
  },
  {
    "name": "8",
    "search": [
      "digit eight",
      "eight",
      "figure eight",
      "number eight",
      "numeral 8",
      "numeric 8"
    ],
    "styles": [
      "solid"
    ],
    "label": "8"
  },
  {
    "name": "9",
    "search": [
      "digit nine",
      "nine",
      "number 9",
      "number nine",
      "numeral 9",
      "numeric 9",
      "symbol 9"
    ],
    "styles": [
      "solid"
    ],
    "label": "9"
  },
  {
    "name": "a",
    "search": [
      "alphabet",
      "alphabet letter",
      "character",
      "latin letter",
      "letter",
      "letter a",
      "lowercase a",
      "text character",
      "uppercase a"
    ],
    "styles": [
      "solid"
    ],
    "label": "A"
  },
  {
    "name": "a11y-project",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "A11y Project"
  },
  {
    "name": "accessible-icon",
    "search": [
      "access",
      "accessibility",
      "accessibility symbol",
      "accessible icon project",
      "disability",
      "disabled",
      "handicap",
      "inclusive",
      "mobility",
      "person",
      "user",
      "wheelchair",
      "wheelchair user"
    ],
    "styles": [
      "brands"
    ],
    "label": "Accessible Icon"
  },
  {
    "name": "accusoft",
    "search": [
      "Accusoft",
      "Accusoft software",
      "SDK",
      "developer tools",
      "document imaging",
      "document processing",
      "imaging software",
      "software development kit"
    ],
    "styles": [
      "brands"
    ],
    "label": "Accusoft"
  },
  {
    "name": "address-book",
    "search": [
      "address",
      "address book",
      "contact",
      "contact list",
      "contacts",
      "directory",
      "employee",
      "little black book",
      "people",
      "personal organizer",
      "phone book",
      "profile",
      "rolodex",
      "user",
      "username",
      "contact-book"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Address Book"
  },
  {
    "name": "address-card",
    "search": [
      "address",
      "badge",
      "business card",
      "card",
      "contact",
      "contact card",
      "credentials",
      "employee",
      "id",
      "id card",
      "identification",
      "name card",
      "personal info",
      "profile",
      "profile card",
      "registration",
      "user",
      "contact-card",
      "vcard"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Address Card"
  },
  {
    "name": "adn",
    "search": [
      "ADN",
      "app dot net",
      "app.net",
      "microblogging",
      "networking",
      "online community",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Adn"
  },
  {
    "name": "adversal",
    "search": [
      "Adversal",
      "ad network",
      "ad platform",
      "ad service",
      "advertising",
      "digital ads",
      "marketing network",
      "online advertising"
    ],
    "styles": [
      "brands"
    ],
    "label": "Adversal"
  },
  {
    "name": "affiliatetheme",
    "search": [
      "Affiliatetheme",
      "affiliate",
      "affiliate marketing",
      "affiliate network",
      "affiliate program",
      "marketing",
      "theme",
      "wordpress",
      "wordpress theme"
    ],
    "styles": [
      "brands"
    ],
    "label": "Affiliatetheme"
  },
  {
    "name": "airbnb",
    "search": [
      "Airbnb",
      "accommodation",
      "air bnb",
      "holiday rental",
      "homestay",
      "hospitality",
      "lodging",
      "rental",
      "short term rental",
      "travel",
      "vacation",
      "vacation home",
      "vacation rental"
    ],
    "styles": [
      "brands"
    ],
    "label": "Airbnb"
  },
  {
    "name": "alarm-clock",
    "search": [
      "alarm",
      "alarm clock",
      "alert",
      "bedtime",
      "clock",
      "deadline",
      "morning",
      "reminder",
      "ringing",
      "schedule",
      "snooze",
      "stopwatch",
      "time",
      "timer",
      "wake up",
      "watch"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Alarm Clock"
  },
  {
    "name": "algolia",
    "search": [
      "Algolia",
      "hosted search",
      "instant search",
      "search",
      "search API",
      "search engine",
      "search platform",
      "search provider",
      "search service",
      "search tool",
      "search-as-a-service",
      "site search"
    ],
    "styles": [
      "brands"
    ],
    "label": "Algolia"
  },
  {
    "name": "align-center",
    "search": [
      "align",
      "center",
      "formatting",
      "justify-center",
      "layout",
      "middle",
      "paragraph",
      "text",
      "text-align"
    ],
    "styles": [
      "solid"
    ],
    "label": "Align Center"
  },
  {
    "name": "align-justify",
    "search": [
      "align",
      "alignment",
      "formatting",
      "justified text",
      "justify",
      "layout",
      "paragraph",
      "text",
      "text alignment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Align Justify"
  },
  {
    "name": "align-left",
    "search": [
      "align",
      "alignment",
      "format",
      "justify-left",
      "left",
      "left-align",
      "paragraph",
      "text",
      "text-align-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Align Left"
  },
  {
    "name": "align-right",
    "search": [
      "align",
      "document",
      "editor",
      "formatting",
      "justify-right",
      "layout",
      "paragraph",
      "right",
      "right-align",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "Align Right"
  },
  {
    "name": "alipay",
    "search": [
      "Alipay",
      "QR code",
      "ali pay",
      "cashless",
      "china",
      "digital wallet",
      "e-wallet",
      "fintech",
      "mobile pay",
      "mobile wallet",
      "online payment",
      "payments"
    ],
    "styles": [
      "brands"
    ],
    "label": "Alipay"
  },
  {
    "name": "amazon",
    "search": [
      "Amazon",
      "amazon.com",
      "delivery",
      "ecommerce",
      "marketplace",
      "online shopping",
      "online store",
      "prime",
      "retail",
      "shipping",
      "shopping",
      "webstore"
    ],
    "styles": [
      "brands"
    ],
    "label": "Amazon"
  },
  {
    "name": "amazon-pay",
    "search": [
      "Amazon",
      "Amazon Pay",
      "buy",
      "checkout",
      "digital wallet",
      "e-commerce",
      "online payment",
      "pay",
      "payment",
      "wallet"
    ],
    "styles": [
      "brands"
    ],
    "label": "Amazon Pay"
  },
  {
    "name": "amilia",
    "search": [
      "Amilia",
      "amilia",
      "ecommerce",
      "event registration",
      "membership management",
      "memberships",
      "online registration",
      "payment processing",
      "registration",
      "registration software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Amilia"
  },
  {
    "name": "anchor",
    "search": [
      "anchor",
      "berth",
      "boat",
      "dock",
      "embed",
      "harbor",
      "link",
      "maritime",
      "moor",
      "nautical",
      "navigation",
      "port",
      "sea",
      "secure",
      "ship",
      "stable"
    ],
    "styles": [
      "solid"
    ],
    "label": "Anchor"
  },
  {
    "name": "anchor-circle-check",
    "search": [
      "anchor",
      "approved",
      "check",
      "confirmed",
      "enabled",
      "marina",
      "ok",
      "okay",
      "port",
      "safe",
      "secure",
      "stable",
      "valid",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "Anchor Circle Check"
  },
  {
    "name": "anchor-circle-exclamation",
    "search": [
      "alert",
      "anchor",
      "attention",
      "caution",
      "error",
      "exclamation",
      "issue",
      "marina",
      "notification",
      "port",
      "problem",
      "unstable",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Anchor Circle Exclamation"
  },
  {
    "name": "anchor-circle-xmark",
    "search": [
      "anchor",
      "cancel",
      "close",
      "delete",
      "disable",
      "error",
      "marina",
      "nautical",
      "not secure",
      "port",
      "reject",
      "remove",
      "uncheck",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Anchor Circle Xmark"
  },
  {
    "name": "anchor-lock",
    "search": [
      "anchor",
      "lock",
      "locked",
      "marina",
      "padlock",
      "port",
      "privacy",
      "protection",
      "safe",
      "secure",
      "secure anchor",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "Anchor Lock"
  },
  {
    "name": "android",
    "search": [
      "android",
      "android logo",
      "google",
      "google android",
      "green robot",
      "mobile",
      "operating system",
      "os",
      "phone",
      "robot",
      "smartphone"
    ],
    "styles": [
      "brands"
    ],
    "label": "Android"
  },
  {
    "name": "angellist",
    "search": [
      "AngelList",
      "angel investing",
      "funding",
      "investing",
      "investors",
      "job board",
      "startup funding",
      "startup jobs",
      "startups",
      "venture capital"
    ],
    "styles": [
      "brands"
    ],
    "label": "Angellist"
  },
  {
    "name": "angle-down",
    "search": [
      "arrowhead",
      "caret",
      "chevron down",
      "collapse",
      "down arrow",
      "download",
      "dropdown",
      "expand",
      "more",
      "open",
      "scroll down",
      "show more",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angle Down"
  },
  {
    "name": "angle-left",
    "search": [
      "angle bracket",
      "arrow",
      "arrow left",
      "back",
      "back button",
      "caret",
      "chevron left",
      "direction",
      "left",
      "less than",
      "navigation",
      "previous",
      "scroll left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angle Left"
  },
  {
    "name": "angle-right",
    "search": [
      "arrow",
      "arrow right",
      "caret",
      "chevron right",
      "forward",
      "move right",
      "navigation",
      "next",
      "next page",
      "pointer right",
      "right arrow",
      "scroll right",
      "slide right",
      "triangle right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angle Right"
  },
  {
    "name": "angle-up",
    "search": [
      "arrow",
      "arrowhead up",
      "caret",
      "chevron up",
      "close",
      "collapse",
      "expand less",
      "increase",
      "move up",
      "scroll up",
      "up arrow",
      "up triangle",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angle Up"
  },
  {
    "name": "angles-down",
    "search": [
      "arrow down",
      "arrows",
      "caret",
      "chevrons down",
      "collapse",
      "double down",
      "download",
      "dropdown",
      "expand",
      "more",
      "navigation",
      "pointer down",
      "scroll down",
      "angle-double-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angles Down"
  },
  {
    "name": "angles-left",
    "search": [
      "arrows",
      "back",
      "caret",
      "chevrons",
      "double angle",
      "fast backward",
      "laquo",
      "left",
      "navigation",
      "previous",
      "quotation mark",
      "rewind",
      "skip back",
      "angle-double-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angles Left"
  },
  {
    "name": "angles-right",
    "search": [
      "arrows",
      "caret",
      "chevrons right",
      "double angle",
      "fast forward",
      "forward",
      "more",
      "next",
      "next page",
      "quotation mark",
      "quote",
      "raquo",
      "right angle",
      "angle-double-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angles Right"
  },
  {
    "name": "angles-up",
    "search": [
      "arrows",
      "caret",
      "chevrons",
      "chevrons up",
      "collapse",
      "double up",
      "expand",
      "increase",
      "move up",
      "navigation up",
      "scroll up",
      "up arrows",
      "upload",
      "angle-double-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Angles Up"
  },
  {
    "name": "angrycreative",
    "search": [
      "Angry Creative",
      "WordPress",
      "agency",
      "branding",
      "creative agency",
      "design studio",
      "digital agency",
      "marketing",
      "web design"
    ],
    "styles": [
      "brands"
    ],
    "label": "Angrycreative"
  },
  {
    "name": "angular",
    "search": [
      "Angular",
      "AngularJS",
      "Google",
      "JavaScript",
      "SPA",
      "TypeScript",
      "framework",
      "frontend",
      "single-page application",
      "web app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Angular"
  },
  {
    "name": "ankh",
    "search": [
      "amulet",
      "ancient egypt",
      "ankh",
      "coptic christianity",
      "copts",
      "cross",
      "crux ansata",
      "egypt",
      "egyptian cross",
      "eternal life",
      "key of life",
      "life",
      "religion",
      "spiritual",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ankh"
  },
  {
    "name": "app-store",
    "search": [
      "App Store",
      "Apple App Store",
      "Mac apps",
      "app marketplace",
      "app store icon",
      "download",
      "iOS apps",
      "iPad apps",
      "iPhone apps",
      "mobile apps"
    ],
    "styles": [
      "brands"
    ],
    "label": "App Store"
  },
  {
    "name": "app-store-ios",
    "search": [
      "App Store",
      "Apple",
      "iOS App Store",
      "iOS apps",
      "iOS download",
      "iOS marketplace",
      "iPad apps",
      "iPhone apps",
      "mobile apps"
    ],
    "styles": [
      "brands"
    ],
    "label": "App Store Ios"
  },
  {
    "name": "apper",
    "search": [
      "Apper",
      "app",
      "app development",
      "application",
      "enterprise apps",
      "mobile app",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Apper"
  },
  {
    "name": "apple",
    "search": [
      "apple",
      "apple computer",
      "apple logo",
      "electronics",
      "fruit",
      "ios",
      "ipad",
      "iphone",
      "mac",
      "macos",
      "operating system",
      "os",
      "osx",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Apple"
  },
  {
    "name": "apple-pay",
    "search": [
      "Apple Pay",
      "Apple Wallet",
      "NFC payment",
      "checkout",
      "contactless payment",
      "digital wallet",
      "mobile payment",
      "pay with phone",
      "tap to pay"
    ],
    "styles": [
      "brands"
    ],
    "label": "Apple Pay"
  },
  {
    "name": "apple-whole",
    "search": [
      "apple",
      "fall",
      "fresh",
      "fruit",
      "green apple",
      "healthy",
      "juicy",
      "natural",
      "orchard",
      "produce",
      "red apple",
      "seasonal",
      "snack",
      "vegan",
      "vegetarian",
      "apple-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Apple Whole"
  },
  {
    "name": "aquarius",
    "search": [
      "air sign",
      "aquarius",
      "astrology",
      "constellation",
      "february",
      "horoscope",
      "january",
      "sign",
      "stars",
      "water bearer",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Aquarius"
  },
  {
    "name": "arch-linux",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Arch Linux"
  },
  {
    "name": "archway",
    "search": [
      "arch",
      "architecture",
      "archway",
      "doorway",
      "entrance",
      "gate",
      "historic",
      "landmark",
      "monument",
      "old city",
      "passage",
      "portal",
      "stone arch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Archway"
  },
  {
    "name": "aries",
    "search": [
      "april",
      "aries",
      "astrology",
      "constellation",
      "fire sign",
      "horoscope",
      "march",
      "ram",
      "sign",
      "stars",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Aries"
  },
  {
    "name": "arrow-down",
    "search": [
      "arrow down",
      "arrow pointing down",
      "chevron down",
      "descend",
      "direction",
      "down arrow",
      "download",
      "downward",
      "downwards arrow",
      "drop",
      "move down",
      "navigation down",
      "scroll down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down"
  },
  {
    "name": "arrow-down-1-9",
    "search": [
      "1-9",
      "arrange",
      "ascending",
      "filter",
      "number order",
      "numbers",
      "numeric",
      "order",
      "sort",
      "sort by number",
      "sort-ascending",
      "sort-numeric-asc",
      "sort-numeric-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down 1 9"
  },
  {
    "name": "arrow-down-9-1",
    "search": [
      "9-1",
      "arrange",
      "arrow-down",
      "descending",
      "down",
      "filter",
      "numbers",
      "numeric",
      "order",
      "sort",
      "sort-numeric-desc",
      "sort-numeric-down-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down 9 1"
  },
  {
    "name": "arrow-down-a-z",
    "search": [
      "a-z",
      "alphabet",
      "alphabetical",
      "arrange",
      "ascending",
      "filter",
      "letters",
      "order",
      "sort",
      "sort-alpha-asc",
      "sort-asc",
      "sort-letters",
      "sort-alpha-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down A Z"
  },
  {
    "name": "arrow-down-long",
    "search": [
      "arrow",
      "arrow-down",
      "arrow-symbol",
      "direction",
      "down",
      "download",
      "download-arrow",
      "downward",
      "long-arrow-down",
      "move-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Long"
  },
  {
    "name": "arrow-down-short-wide",
    "search": [
      "arrange",
      "arrow",
      "descending",
      "down",
      "filter",
      "order",
      "short",
      "sort",
      "sort-amount-asc",
      "wide",
      "sort-amount-desc",
      "sort-amount-down-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Short Wide"
  },
  {
    "name": "arrow-down-up-across-line",
    "search": [
      "arrows",
      "directional",
      "exchange",
      "move",
      "navigation",
      "reorder",
      "swap",
      "switch",
      "transfer",
      "up and down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Up Across Line"
  },
  {
    "name": "arrow-down-up-lock",
    "search": [
      "arrows",
      "data transfer",
      "exchange",
      "lock",
      "locked",
      "padlock",
      "privacy",
      "protected",
      "secure",
      "security",
      "transfer",
      "up and down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Up Lock"
  },
  {
    "name": "arrow-down-wide-short",
    "search": [
      "arrange",
      "descending",
      "down",
      "filter",
      "number",
      "order",
      "short arrow",
      "sort",
      "sort amount asc",
      "sort descending",
      "wide arrow",
      "sort-amount-asc",
      "sort-amount-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Wide Short"
  },
  {
    "name": "arrow-down-z-a",
    "search": [
      "alphabetical",
      "alphabetically descending",
      "arrange",
      "descending",
      "filter",
      "order",
      "reverse alphabetical",
      "sort",
      "sort descending",
      "sort reverse",
      "sort z-a",
      "z to a",
      "sort-alpha-desc",
      "sort-alpha-down-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Down Z A"
  },
  {
    "name": "arrow-left",
    "search": [
      "arrow",
      "arrow left",
      "back",
      "backward",
      "direction",
      "go back",
      "left",
      "navigation",
      "previous",
      "return",
      "rewind",
      "undo"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Left"
  },
  {
    "name": "arrow-left-long",
    "search": [
      "arrow",
      "back",
      "direction",
      "go back",
      "left",
      "long arrow",
      "navigation",
      "previous",
      "return",
      "undo",
      "long-arrow-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Left Long"
  },
  {
    "name": "arrow-pointer",
    "search": [
      "UI pointer",
      "arrow",
      "arrow cursor",
      "click",
      "cursor",
      "input device",
      "mouse",
      "mouse arrow",
      "mouse pointer",
      "navigation",
      "pointer",
      "pointer arrow",
      "pointer icon",
      "select",
      "mouse-pointer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Pointer"
  },
  {
    "name": "arrow-right",
    "search": [
      "arrow",
      "arrow right",
      "arrowhead",
      "continue",
      "direction",
      "forward",
      "move right",
      "navigation",
      "next",
      "next page",
      "proceed",
      "right",
      "rightwards arrow"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right"
  },
  {
    "name": "arrow-right-arrow-left",
    "search": [
      "arrow",
      "arrows",
      "back-and-forth",
      "bidirectional",
      "exchange",
      "flip",
      "reciprocal",
      "reverse",
      "swap",
      "switch",
      "toggle",
      "transfer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right Arrow Left"
  },
  {
    "name": "arrow-right-from-bracket",
    "search": [
      "arrow",
      "arrow-right",
      "exit",
      "exit door",
      "forward",
      "leave",
      "log off",
      "log out",
      "logoff",
      "logout",
      "next",
      "outbox",
      "send",
      "sign out",
      "sign-out"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right From Bracket"
  },
  {
    "name": "arrow-right-long",
    "search": [
      "arrow",
      "continue",
      "direction",
      "forward",
      "long arrow",
      "move",
      "navigation",
      "next",
      "proceed",
      "right",
      "long-arrow-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right Long"
  },
  {
    "name": "arrow-right-to-bracket",
    "search": [
      "access",
      "arrow",
      "enter",
      "forward",
      "insert",
      "join",
      "log in",
      "login",
      "next",
      "proceed",
      "sign in",
      "sign up",
      "sign-in",
      "sign-on",
      "signin",
      "signup",
      "submit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right To Bracket"
  },
  {
    "name": "arrow-right-to-city",
    "search": [
      "arrival",
      "arrow",
      "building",
      "city",
      "direction",
      "enter",
      "move",
      "navigation",
      "right",
      "urban"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Right To City"
  },
  {
    "name": "arrow-rotate-left",
    "search": [
      "anticlockwise",
      "back",
      "cancel",
      "control z",
      "history",
      "previous",
      "reset",
      "return",
      "reverse",
      "rewind",
      "rotate",
      "swap",
      "undo",
      "arrow-left-rotate",
      "arrow-rotate-back",
      "arrow-rotate-backward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Rotate Left"
  },
  {
    "name": "arrow-rotate-right",
    "search": [
      "clockwise",
      "cycle",
      "forward",
      "redo",
      "refresh",
      "reload",
      "reload page",
      "renew",
      "repeat",
      "retry",
      "rotate",
      "sync",
      "update",
      "arrow-right-rotate",
      "arrow-rotate-forward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Rotate Right"
  },
  {
    "name": "arrow-trend-down",
    "search": [
      "arrow",
      "chart",
      "decline",
      "decrease",
      "down",
      "drop",
      "falling",
      "graph",
      "line",
      "loss",
      "negative",
      "stock",
      "trend"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Trend Down"
  },
  {
    "name": "arrow-trend-up",
    "search": [
      "arrow",
      "chart",
      "graph",
      "growth",
      "increase",
      "performance",
      "positive",
      "progress",
      "rising",
      "stocks",
      "trend",
      "upward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Trend Up"
  },
  {
    "name": "arrow-turn-down",
    "search": [
      "arrow",
      "arrow curve",
      "arrow down",
      "arrow turn",
      "curve",
      "direction",
      "down",
      "navigation",
      "rotate",
      "turn",
      "level-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Turn Down"
  },
  {
    "name": "arrow-turn-up",
    "search": [
      "arrow",
      "arrow curve",
      "arrow rotate",
      "arrow turn",
      "arrow up",
      "curve",
      "direction",
      "rotate",
      "turn",
      "up",
      "level-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Turn Up"
  },
  {
    "name": "arrow-up",
    "search": [
      "arrow",
      "ascension",
      "forward",
      "higher",
      "increase",
      "rise",
      "top",
      "up",
      "upgrade",
      "upload",
      "upwards"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up"
  },
  {
    "name": "arrow-up-1-9",
    "search": [
      "arrange",
      "ascending",
      "filter",
      "increase",
      "numbers",
      "numeric",
      "order",
      "ranking",
      "sequence",
      "sort",
      "sort-numeric-asc",
      "up",
      "sort-numeric-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up 1 9"
  },
  {
    "name": "arrow-up-9-1",
    "search": [
      "arrange",
      "ascending",
      "filter",
      "increase",
      "numbers",
      "numeric",
      "order",
      "sort",
      "sort-numeric-asc",
      "up",
      "sort-numeric-up-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up 9 1"
  },
  {
    "name": "arrow-up-a-z",
    "search": [
      "a to z",
      "alphabet",
      "alphabetical",
      "arrange",
      "ascending",
      "filter",
      "letters",
      "order",
      "sort",
      "sort-alpha-asc",
      "sort-alpha-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up A Z"
  },
  {
    "name": "arrow-up-from-bracket",
    "search": [
      "arrow",
      "export",
      "move up",
      "outbox",
      "send",
      "send out",
      "share",
      "submit",
      "transfer",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up From Bracket"
  },
  {
    "name": "arrow-up-from-ground-water",
    "search": [
      "aquifer",
      "groundwater",
      "irrigation",
      "spring",
      "upward arrow",
      "water flow",
      "water rising",
      "water source",
      "water supply",
      "water table",
      "well"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up From Ground Water"
  },
  {
    "name": "arrow-up-from-water-pump",
    "search": [
      "drainage",
      "flood",
      "groundwater",
      "irrigation",
      "plumbing",
      "pump",
      "submersible",
      "sump pump",
      "upgrade",
      "upward arrow",
      "water flow",
      "water pump"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up From Water Pump"
  },
  {
    "name": "arrow-up-long",
    "search": [
      "arrow",
      "arrow-up",
      "ascension",
      "increase",
      "long-arrow-up",
      "move up",
      "rise",
      "up",
      "upload",
      "upward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Long"
  },
  {
    "name": "arrow-up-right-dots",
    "search": [
      "arrow",
      "chart",
      "direction",
      "growth",
      "improvement",
      "increase",
      "northeast",
      "positive",
      "progress",
      "rising",
      "statistics",
      "trend",
      "upgrade"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Right Dots"
  },
  {
    "name": "arrow-up-right-from-square",
    "search": [
      "arrow",
      "export",
      "external",
      "launch",
      "link",
      "navigate",
      "new",
      "open",
      "redirect",
      "send",
      "share",
      "up-right",
      "external-link"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Right From Square"
  },
  {
    "name": "arrow-up-short-wide",
    "search": [
      "arrange",
      "arrow",
      "ascending",
      "expand",
      "filter",
      "increase",
      "order",
      "short",
      "sort",
      "sort-amount-desc",
      "up",
      "wide",
      "widen",
      "sort-amount-up-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Short Wide"
  },
  {
    "name": "arrow-up-wide-short",
    "search": [
      "arrange",
      "arrow",
      "expand",
      "filter",
      "increase",
      "order",
      "short",
      "sort",
      "sort-amount-desc",
      "up",
      "upgrade",
      "wide",
      "widen",
      "sort-amount-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Wide Short"
  },
  {
    "name": "arrow-up-z-a",
    "search": [
      "alphabetical",
      "arrange",
      "descending",
      "filter",
      "order",
      "reverse alphabetical",
      "sort",
      "sort-alpha-desc",
      "z to a",
      "sort-alpha-up-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrow Up Z A"
  },
  {
    "name": "arrows-down-to-line",
    "search": [
      "arrow down",
      "arrow pointing down",
      "arrow to line",
      "download",
      "download arrow",
      "downward",
      "insert",
      "move down",
      "sink"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Down To Line"
  },
  {
    "name": "arrows-down-to-people",
    "search": [
      "audience",
      "collaboration",
      "community",
      "focus",
      "group",
      "interaction",
      "people",
      "targeted",
      "team",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Down To People"
  },
  {
    "name": "arrows-left-right",
    "search": [
      "arrows",
      "direction",
      "drag",
      "exchange",
      "expand",
      "horizontal",
      "left",
      "move",
      "resize",
      "right",
      "shift",
      "swap",
      "wide",
      "arrows-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Left Right"
  },
  {
    "name": "arrows-left-right-to-line",
    "search": [
      "adjust",
      "arrows",
      "direction",
      "expand",
      "gap",
      "horizontal",
      "interface",
      "left",
      "move",
      "navigation",
      "resize",
      "right",
      "swap",
      "transfer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Left Right To Line"
  },
  {
    "name": "arrows-rotate",
    "search": [
      "clockwise",
      "cycle",
      "exchange",
      "refresh",
      "reload",
      "renew",
      "repeat",
      "reset",
      "retry",
      "rotate",
      "rotation",
      "swap",
      "sync",
      "turn",
      "update"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Rotate"
  },
  {
    "name": "arrows-spin",
    "search": [
      "circular",
      "cycle",
      "loop",
      "refresh",
      "reload",
      "repeat",
      "rotate",
      "spin",
      "sync",
      "turning",
      "whirl"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Spin"
  },
  {
    "name": "arrows-split-up-and-left",
    "search": [
      "arrows",
      "branching",
      "direction",
      "diverge",
      "divide",
      "flow",
      "left",
      "move",
      "navigation",
      "separate",
      "split",
      "up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Split Up And Left"
  },
  {
    "name": "arrows-to-circle",
    "search": [
      "aim",
      "center",
      "centralize",
      "concentrate",
      "converge",
      "convergence",
      "coordinate",
      "coordination",
      "direction",
      "focal point",
      "focus",
      "hub",
      "insert",
      "pinpoint",
      "target"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows To Circle"
  },
  {
    "name": "arrows-to-dot",
    "search": [
      "assembly point",
      "center",
      "centralize",
      "collect",
      "converge",
      "focus",
      "gather",
      "hub",
      "point",
      "target"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows To Dot"
  },
  {
    "name": "arrows-to-eye",
    "search": [
      "attention",
      "center",
      "focus",
      "look",
      "monitor",
      "observation",
      "target",
      "view",
      "vision",
      "watch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows To Eye"
  },
  {
    "name": "arrows-turn-right",
    "search": [
      "arrows"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Turn Right"
  },
  {
    "name": "arrows-turn-to-dots",
    "search": [
      "arrows",
      "change",
      "cycle",
      "destination",
      "direction",
      "dots",
      "insert",
      "loop",
      "movement",
      "navigation",
      "nexus",
      "point",
      "rotate",
      "turn"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Turn To Dots"
  },
  {
    "name": "arrows-up-down",
    "search": [
      "adjust",
      "arrows",
      "direction",
      "down",
      "drag",
      "expand",
      "move",
      "reorder",
      "resize",
      "scroll",
      "swap",
      "up",
      "vertical",
      "arrows-v"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Up Down"
  },
  {
    "name": "arrows-up-down-left-right",
    "search": [
      "adjust",
      "arrow",
      "arrows",
      "directions",
      "down",
      "drag",
      "enlarge",
      "expand",
      "left",
      "move",
      "navigation",
      "reorder",
      "reposition",
      "resize",
      "right",
      "up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Up Down Left Right"
  },
  {
    "name": "arrows-up-to-line",
    "search": [
      "arrow up",
      "elevate",
      "growth",
      "improvement",
      "increase",
      "progress",
      "rise",
      "scale up",
      "upgrade",
      "upward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Arrows Up To Line"
  },
  {
    "name": "artstation",
    "search": [
      "art",
      "artist",
      "artstation",
      "artwork",
      "community",
      "creative",
      "design",
      "digital art",
      "gallery",
      "portfolio"
    ],
    "styles": [
      "brands"
    ],
    "label": "Artstation"
  },
  {
    "name": "asterisk",
    "search": [
      "annotation",
      "asterisk",
      "emphasis",
      "footnote",
      "highlight",
      "note",
      "reference",
      "required",
      "star",
      "symbol",
      "wildcard"
    ],
    "styles": [
      "solid"
    ],
    "label": "Asterisk"
  },
  {
    "name": "asymmetrik",
    "search": [
      "asymmetrik",
      "asymmetrik brand",
      "asymmetrik company",
      "asymmetrik logo",
      "asymmetrik software",
      "asymmetrik technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Asymmetrik"
  },
  {
    "name": "at",
    "search": [
      "address",
      "at",
      "commercial at",
      "contact",
      "e-mail",
      "email",
      "handle",
      "inbox",
      "mail",
      "symbol",
      "username"
    ],
    "styles": [
      "solid"
    ],
    "label": "At"
  },
  {
    "name": "atlassian",
    "search": [
      "Atlassian",
      "Bitbucket",
      "Confluence",
      "DevOps",
      "Jira",
      "Trello",
      "agile",
      "collaboration",
      "project management",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Atlassian"
  },
  {
    "name": "atom",
    "search": [
      "atom",
      "atom symbol",
      "atomic",
      "chemistry",
      "electron",
      "energy",
      "experiment",
      "isotope",
      "molecule",
      "neutron",
      "nuclear",
      "particle",
      "physics",
      "proton",
      "quantum",
      "research",
      "science"
    ],
    "styles": [
      "solid"
    ],
    "label": "Atom"
  },
  {
    "name": "audible",
    "search": [
      "amazon audible",
      "audible",
      "audio platform",
      "audiobook",
      "audiobook app",
      "audiobook service",
      "audiobooks",
      "listening",
      "spoken word"
    ],
    "styles": [
      "brands"
    ],
    "label": "Audible"
  },
  {
    "name": "audio-description",
    "search": [
      "accessibility",
      "audio description",
      "blind",
      "descriptive audio",
      "narration",
      "video",
      "visual aid",
      "visually impaired"
    ],
    "styles": [
      "solid"
    ],
    "label": "Audio Description"
  },
  {
    "name": "austral-sign",
    "search": [
      "Argentine currency",
      "Austral Sign",
      "cash",
      "currency",
      "finance",
      "monetary",
      "money",
      "payment",
      "peso",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Austral Sign"
  },
  {
    "name": "autoprefixer",
    "search": [
      "automation",
      "autoprefixer",
      "build tool",
      "css",
      "frontend",
      "prefix",
      "stylesheet",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Autoprefixer"
  },
  {
    "name": "avianex",
    "search": [
      "aircraft",
      "airline",
      "avian ex",
      "avianex",
      "aviation",
      "flight",
      "travel"
    ],
    "styles": [
      "brands"
    ],
    "label": "Avianex"
  },
  {
    "name": "aviato",
    "search": [
      "aviato",
      "brand",
      "software",
      "startup",
      "tech company",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Aviato"
  },
  {
    "name": "award",
    "search": [
      "accolade",
      "achievement",
      "award",
      "badge",
      "certificate",
      "commendation",
      "honor",
      "medal",
      "praise",
      "prize",
      "recognition",
      "reward",
      "ribbon",
      "trophy"
    ],
    "styles": [
      "solid"
    ],
    "label": "Award"
  },
  {
    "name": "aws",
    "search": [
      "amazon",
      "amazon web services",
      "aws cloud",
      "aws logo",
      "aws platform",
      "cloud",
      "cloud computing",
      "web services"
    ],
    "styles": [
      "brands"
    ],
    "label": "Aws"
  },
  {
    "name": "b",
    "search": [
      "alphabet",
      "capital b",
      "character",
      "font",
      "letter b",
      "letterform",
      "lowercase b",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "B"
  },
  {
    "name": "baby",
    "search": [
      "baby",
      "baby face",
      "baby icon",
      "child",
      "child icon",
      "infant",
      "infant icon",
      "kid",
      "little one",
      "newborn",
      "newborn baby",
      "toddler"
    ],
    "styles": [
      "solid"
    ],
    "label": "Baby"
  },
  {
    "name": "baby-carriage",
    "search": [
      "baby",
      "buggy",
      "carriage",
      "infant",
      "newborn",
      "pram",
      "push",
      "pushchair",
      "stroller",
      "transport",
      "walk",
      "wheels",
      "carriage-baby"
    ],
    "styles": [
      "solid"
    ],
    "label": "Baby Carriage"
  },
  {
    "name": "backward",
    "search": [
      "arrow",
      "back",
      "back button",
      "double",
      "go back",
      "previous",
      "previous track",
      "reverse",
      "rewind",
      "skip back"
    ],
    "styles": [
      "solid"
    ],
    "label": "Backward"
  },
  {
    "name": "backward-fast",
    "search": [
      "arrow",
      "back",
      "beginning",
      "double arrow",
      "fast backward",
      "first",
      "media control",
      "music",
      "previous",
      "previous track",
      "rewind",
      "skip back",
      "start",
      "track",
      "video",
      "fast-backward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Backward Fast"
  },
  {
    "name": "backward-step",
    "search": [
      "back",
      "backward",
      "beginning",
      "first",
      "go back",
      "previous",
      "reverse",
      "rewind",
      "start",
      "step back",
      "undo",
      "step-backward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Backward Step"
  },
  {
    "name": "bacon",
    "search": [
      "bacon",
      "breakfast",
      "brunch",
      "crispy",
      "cured",
      "deli",
      "food",
      "fried",
      "grease",
      "meat",
      "pork",
      "rasher",
      "savory",
      "snack",
      "strip"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bacon"
  },
  {
    "name": "bacteria",
    "search": [
      "antibiotic",
      "antibody",
      "bacteria",
      "disease",
      "germ",
      "health",
      "infection",
      "microbe",
      "microorganism",
      "pathogen",
      "sick",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bacteria"
  },
  {
    "name": "bacterium",
    "search": [
      "antibiotic",
      "bacteria",
      "bacterium",
      "disease",
      "germ",
      "health",
      "infection",
      "microbe",
      "microorganism",
      "pathogen",
      "sick"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bacterium"
  },
  {
    "name": "bag-shopping",
    "search": [
      "bag",
      "basket",
      "buy",
      "cart",
      "checkout",
      "grocery",
      "purchase",
      "retail",
      "sale",
      "shopping",
      "shopping bag",
      "shopping cart",
      "shopping spree",
      "shopping tote",
      "store",
      "shopping-bag"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bag Shopping"
  },
  {
    "name": "bahai",
    "search": [
      "baha'i faith",
      "bahai",
      "bahai symbol",
      "bahá'í",
      "faith",
      "nine-pointed star",
      "religion",
      "spiritual",
      "star",
      "symbol",
      "haykal"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bahai"
  },
  {
    "name": "baht-sign",
    "search": [
      "baht",
      "cash",
      "currency",
      "finance",
      "money",
      "payment",
      "thai baht",
      "thai currency",
      "thailand",
      "฿"
    ],
    "styles": [
      "solid"
    ],
    "label": "Baht Sign"
  },
  {
    "name": "ban",
    "search": [
      "abort",
      "ban",
      "block",
      "cancel",
      "deny",
      "disabled",
      "entry",
      "forbidden",
      "hide",
      "no",
      "prohibit",
      "prohibited",
      "remove",
      "slash",
      "stop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ban"
  },
  {
    "name": "ban-smoking",
    "search": [
      "ban",
      "banned",
      "cancel",
      "circle",
      "deny",
      "disallowed",
      "forbidden",
      "no",
      "no smoking",
      "non-smoking",
      "prohibited",
      "restricted",
      "slash",
      "smoke-free",
      "smoking",
      "stop",
      "smoking-ban"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ban Smoking"
  },
  {
    "name": "bandage",
    "search": [
      "adhesive bandage",
      "bandage",
      "boo boo",
      "first aid",
      "healing",
      "healthcare",
      "injury",
      "medical",
      "ouch",
      "patch",
      "plaster",
      "wound",
      "band-aid"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bandage"
  },
  {
    "name": "bandcamp",
    "search": [
      "album",
      "artist",
      "audio",
      "bandcamp",
      "indie",
      "marketplace",
      "music",
      "platform",
      "songs",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bandcamp"
  },
  {
    "name": "bangladeshi-taka-sign",
    "search": [
      "bangladesh",
      "bdt",
      "cash",
      "currency",
      "financial",
      "money",
      "payment",
      "price",
      "taka",
      "tk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bangladeshi Taka Sign"
  },
  {
    "name": "barcode",
    "search": [
      "barcode",
      "barcode-scanner",
      "code",
      "inventory",
      "label",
      "laser",
      "price",
      "product",
      "retail",
      "scan",
      "scanner",
      "tracking",
      "upc"
    ],
    "styles": [
      "solid"
    ],
    "label": "Barcode"
  },
  {
    "name": "bars",
    "search": [
      "bars",
      "burger",
      "burger menu",
      "drag",
      "hamburger",
      "interface",
      "list",
      "menu",
      "menu button",
      "mobile menu",
      "nav",
      "navigation",
      "options",
      "panel",
      "reorder",
      "sidebar",
      "toggle",
      "navicon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bars"
  },
  {
    "name": "bars-progress",
    "search": [
      "bar chart",
      "checklist",
      "download",
      "downloading",
      "loading",
      "loading indicator",
      "poll",
      "progress",
      "progress bar",
      "progress indicator",
      "project management",
      "status",
      "task",
      "to do",
      "tasks-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bars Progress"
  },
  {
    "name": "bars-staggered",
    "search": [
      "bars",
      "controls",
      "flow",
      "layout",
      "list",
      "menu",
      "options",
      "settings",
      "staggered",
      "timeline",
      "reorder",
      "stream"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bars Staggered"
  },
  {
    "name": "baseball",
    "search": [
      "ball",
      "baseball",
      "bat",
      "catcher",
      "diamond",
      "foul",
      "glove",
      "hardball",
      "home run",
      "league",
      "mlb",
      "pitcher",
      "softball",
      "sport",
      "strike",
      "baseball-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Baseball"
  },
  {
    "name": "baseball-bat-ball",
    "search": [
      "ball",
      "baseball",
      "baseball equipment",
      "baseball game",
      "baseball player",
      "bat",
      "hitter",
      "league",
      "mlb",
      "slugger",
      "softball",
      "sport"
    ],
    "styles": [
      "solid"
    ],
    "label": "Baseball Bat Ball"
  },
  {
    "name": "basket-shopping",
    "search": [
      "basket",
      "buy",
      "cart",
      "checkout",
      "goods",
      "grocery",
      "market",
      "purchase",
      "retail",
      "shopping",
      "shopping basket",
      "shopping cart",
      "store",
      "shopping-basket"
    ],
    "styles": [
      "solid"
    ],
    "label": "Basket Shopping"
  },
  {
    "name": "basketball",
    "search": [
      "ball",
      "basket",
      "basketball",
      "court",
      "dribble",
      "dunk",
      "foul",
      "hoop",
      "jump shot",
      "nba",
      "player",
      "rebound",
      "slam dunk",
      "sport",
      "team",
      "basketball-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Basketball"
  },
  {
    "name": "bath",
    "search": [
      "bath",
      "bathroom",
      "bathtub",
      "clean",
      "cleansing",
      "hygiene",
      "relaxation",
      "shower",
      "soak",
      "spa",
      "tub",
      "wash",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bath"
  },
  {
    "name": "battery-empty",
    "search": [
      "battery",
      "charge",
      "dead",
      "drain",
      "empty",
      "energy",
      "flat",
      "low",
      "power",
      "status",
      "zero",
      "battery-0"
    ],
    "styles": [
      "solid"
    ],
    "label": "Battery Empty"
  },
  {
    "name": "battery-full",
    "search": [
      "battery",
      "battery charge",
      "battery icon",
      "battery level",
      "battery status",
      "charge",
      "energy",
      "full",
      "power",
      "status",
      "battery-5"
    ],
    "styles": [
      "solid"
    ],
    "label": "Battery Full"
  },
  {
    "name": "battery-half",
    "search": [
      "battery",
      "battery-status",
      "charge",
      "energy",
      "half",
      "half-full",
      "level",
      "medium",
      "power",
      "status",
      "battery-3"
    ],
    "styles": [
      "solid"
    ],
    "label": "Battery Half"
  },
  {
    "name": "battery-quarter",
    "search": [
      "almost empty",
      "battery",
      "charge",
      "energy",
      "half-full",
      "level",
      "low",
      "power",
      "quarter",
      "status",
      "weak",
      "battery-2"
    ],
    "styles": [
      "solid"
    ],
    "label": "Battery Quarter"
  },
  {
    "name": "battery-three-quarters",
    "search": [
      "75%",
      "battery",
      "battery level",
      "battery status",
      "charge",
      "energy",
      "level",
      "medium charge",
      "partially charged",
      "power",
      "status",
      "three quarters",
      "battery-4"
    ],
    "styles": [
      "solid"
    ],
    "label": "Battery Three Quarters"
  },
  {
    "name": "battle-net",
    "search": [
      "battle net",
      "battle.net",
      "blizzard",
      "blizzard entertainment",
      "esports",
      "game launcher",
      "gaming",
      "multiplayer",
      "online games",
      "pc games"
    ],
    "styles": [
      "brands"
    ],
    "label": "Battle Net"
  },
  {
    "name": "bed",
    "search": [
      "bed frame",
      "bedroom",
      "furniture",
      "hospital",
      "hotel",
      "lodging",
      "mattress",
      "nap",
      "patient",
      "relaxation",
      "rest",
      "sleep",
      "sleeping",
      "tired",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bed"
  },
  {
    "name": "bed-pulse",
    "search": [
      "ECG",
      "EKG",
      "bed",
      "care",
      "electrocardiogram",
      "emergency",
      "health",
      "heartbeat",
      "hospital",
      "life-support",
      "medical",
      "monitoring",
      "patient",
      "pulse",
      "vital",
      "procedures"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bed Pulse"
  },
  {
    "name": "beer-mug-empty",
    "search": [
      "alcohol",
      "ale",
      "bar",
      "beer",
      "beverage",
      "brew",
      "brewery",
      "drink",
      "empty",
      "foam",
      "lager",
      "mug",
      "pint",
      "stein"
    ],
    "styles": [
      "solid"
    ],
    "label": "Beer Mug Empty"
  },
  {
    "name": "behance",
    "search": [
      "adobe behance",
      "art",
      "behance",
      "creative",
      "creative community",
      "design",
      "portfolio",
      "projects",
      "showcase"
    ],
    "styles": [
      "brands"
    ],
    "label": "Behance"
  },
  {
    "name": "bell",
    "search": [
      "alarm",
      "alert",
      "bell",
      "buzzer",
      "call",
      "chime",
      "ding",
      "notification",
      "prompt",
      "reminder",
      "request",
      "ring",
      "signal",
      "tone"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Bell"
  },
  {
    "name": "bell-concierge",
    "search": [
      "alert",
      "assistance",
      "attention",
      "bell",
      "bellhop",
      "call",
      "concierge",
      "front desk",
      "help",
      "hotel",
      "notification",
      "receptionist",
      "request",
      "service",
      "support",
      "concierge-bell"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bell Concierge"
  },
  {
    "name": "bell-slash",
    "search": [
      "alert",
      "bell",
      "block",
      "cancel",
      "disable notifications",
      "disabled",
      "do not disturb",
      "mute",
      "no sound",
      "notification",
      "off",
      "quiet",
      "reminder",
      "silent",
      "sound off"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Bell Slash"
  },
  {
    "name": "bezier-curve",
    "search": [
      "anchor points",
      "bezier",
      "control points",
      "curve",
      "drawing",
      "graphic design",
      "illustration",
      "line",
      "path",
      "pen tool",
      "shape",
      "smooth curve",
      "vector"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bezier Curve"
  },
  {
    "name": "bicycle",
    "search": [
      "bicycle",
      "bike",
      "cycle",
      "cycling",
      "eco-friendly",
      "exercise",
      "pedal",
      "ride",
      "sport",
      "transportation",
      "two-wheeler",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bicycle"
  },
  {
    "name": "bilibili",
    "search": [
      "Bilibili",
      "B站",
      "Chinese video platform",
      "anime",
      "bilibili",
      "comics",
      "gaming",
      "live streaming",
      "streaming",
      "video"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bilibili"
  },
  {
    "name": "bimobject",
    "search": [
      "3d models",
      "architecture",
      "bim",
      "bim library",
      "bimobject",
      "building information modeling",
      "cad",
      "construction",
      "design"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bimobject"
  },
  {
    "name": "binoculars",
    "search": [
      "binoculars",
      "explore",
      "glasses",
      "inspection",
      "look",
      "magnifier",
      "magnify",
      "nature",
      "observe",
      "outdoor",
      "scout",
      "spyglass",
      "survey",
      "telescope",
      "view",
      "watch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Binoculars"
  },
  {
    "name": "biohazard",
    "search": [
      "biohazard",
      "biohazard sign",
      "contamination",
      "danger",
      "epidemic",
      "hazard",
      "hazardous waste",
      "hazmat",
      "infectious",
      "medical",
      "pandemic",
      "quarantine",
      "toxic",
      "virus",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Biohazard"
  },
  {
    "name": "bitbucket",
    "search": [
      "atlassian",
      "bitbucket",
      "code",
      "devops",
      "git",
      "repository",
      "software development",
      "source code",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bitbucket"
  },
  {
    "name": "bitcoin",
    "search": [
      "bitcoin",
      "bitcoin logo",
      "bitcoin symbol",
      "blockchain",
      "btc",
      "crypto",
      "cryptocurrency",
      "decentralized currency",
      "digital currency",
      "virtual currency"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bitcoin"
  },
  {
    "name": "bitcoin-sign",
    "search": [
      "bitcoin",
      "bitcoin sign",
      "blockchain",
      "btc",
      "coin",
      "crypto",
      "cryptocurrency",
      "currency",
      "digital currency"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bitcoin Sign"
  },
  {
    "name": "bity",
    "search": [
      "bitcoin",
      "bity",
      "blockchain",
      "crypto exchange",
      "cryptocurrency",
      "digital currency"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bity"
  },
  {
    "name": "black-tie",
    "search": [
      "administrator",
      "black tie",
      "bow tie",
      "dress code",
      "evening wear",
      "event",
      "formal",
      "formalwear",
      "gala",
      "suit",
      "tuxedo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Black Tie"
  },
  {
    "name": "blackberry",
    "search": [
      "RIM",
      "blackberry",
      "blackberry brand",
      "blackberry device",
      "blackberry logo",
      "blackberry phone",
      "mobile",
      "smartphone"
    ],
    "styles": [
      "brands"
    ],
    "label": "Blackberry"
  },
  {
    "name": "blender",
    "search": [
      "blend",
      "blender",
      "cocktail maker",
      "crush",
      "drink maker",
      "food processor",
      "kitchen appliance",
      "milkshake",
      "mixer",
      "puree",
      "shake",
      "smoothie"
    ],
    "styles": [
      "solid"
    ],
    "label": "Blender"
  },
  {
    "name": "blender-phone",
    "search": [
      "appliance",
      "beverage",
      "blender",
      "cocktail",
      "drink",
      "funny",
      "kitchen",
      "milkshake",
      "mixer",
      "phone",
      "puree",
      "silly",
      "smoothie"
    ],
    "styles": [
      "solid"
    ],
    "label": "Blender Phone"
  },
  {
    "name": "blog",
    "search": [
      "article",
      "blog",
      "diary",
      "entry",
      "journal",
      "log",
      "online",
      "personal",
      "post",
      "website",
      "wordpress",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Blog"
  },
  {
    "name": "blogger",
    "search": [
      "blog",
      "blogger",
      "blogging",
      "blogspot",
      "content creator",
      "google blog",
      "publishing",
      "writing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Blogger"
  },
  {
    "name": "blogger-b",
    "search": [
      "blog",
      "blog platform",
      "blogger",
      "blogging",
      "blogspot",
      "content creation",
      "google blogger",
      "publishing",
      "writing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Blogger B"
  },
  {
    "name": "bluesky",
    "search": [
      "app",
      "bluesky",
      "decentralized",
      "platform",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bluesky"
  },
  {
    "name": "bluetooth",
    "search": [
      "bluetooth",
      "connection",
      "device",
      "pairing",
      "signal",
      "technology",
      "wireless"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bluetooth"
  },
  {
    "name": "bluetooth-b",
    "search": [
      "bluetooth",
      "bluetooth device",
      "bluetooth icon",
      "bluetooth logo",
      "bluetooth symbol",
      "connectivity",
      "wireless",
      "wireless technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bluetooth B"
  },
  {
    "name": "board-game-geek",
    "search": [
      "bgg"
    ],
    "styles": [
      "brands"
    ],
    "label": "Board Game Geek"
  },
  {
    "name": "bold",
    "search": [
      "bold",
      "emphasis",
      "font",
      "format",
      "highlight",
      "strong",
      "style",
      "text",
      "typography",
      "weight"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bold"
  },
  {
    "name": "bolt",
    "search": [
      "bolt",
      "charge",
      "electric",
      "electricity",
      "energy",
      "flash",
      "high voltage",
      "lightning",
      "power",
      "strike",
      "thunderbolt",
      "weather",
      "zap"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bolt"
  },
  {
    "name": "bolt-lightning",
    "search": [
      "bolt",
      "electric",
      "electricity",
      "energy",
      "flash",
      "lightning",
      "power",
      "storm",
      "strike",
      "thunderbolt",
      "weather",
      "zap"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bolt Lightning"
  },
  {
    "name": "bomb",
    "search": [
      "blast",
      "bomb",
      "boom",
      "cartoon",
      "danger",
      "detonator",
      "explosion",
      "explosive",
      "fuse",
      "grenade",
      "kaboom",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bomb"
  },
  {
    "name": "bone",
    "search": [
      "anatomy",
      "bone",
      "calcium",
      "chew",
      "dog",
      "femur",
      "joint",
      "marrow",
      "pet",
      "skeletal",
      "skeleton",
      "tibia",
      "treat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bone"
  },
  {
    "name": "bong",
    "search": [
      "apparatus",
      "cannabis",
      "herbal",
      "marijuana",
      "pipe",
      "smoke",
      "smoking",
      "smoking device",
      "tokes",
      "water pipe",
      "weed"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bong"
  },
  {
    "name": "book",
    "search": [
      "book",
      "diary",
      "education",
      "journal",
      "knowledge",
      "library",
      "literature",
      "manuscript",
      "notebook",
      "publication",
      "reading",
      "research",
      "study",
      "text",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book"
  },
  {
    "name": "book-atlas",
    "search": [
      "atlas",
      "book",
      "directions",
      "exploration",
      "geography",
      "globe",
      "guide",
      "knowledge",
      "library",
      "map",
      "navigation",
      "reference",
      "research",
      "travel",
      "wayfinding"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Atlas"
  },
  {
    "name": "book-bible",
    "search": [
      "bible",
      "book",
      "catholicism",
      "christianity",
      "faith",
      "god",
      "gospel",
      "holy book",
      "religion",
      "scripture",
      "testament"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Bible"
  },
  {
    "name": "book-bookmark",
    "search": [
      "book",
      "bookmark",
      "favorite",
      "knowledge",
      "library",
      "reading",
      "reference",
      "research",
      "save",
      "study"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Bookmark"
  },
  {
    "name": "book-journal-whills",
    "search": [
      "ancient",
      "book",
      "force",
      "jedi",
      "journal",
      "lore",
      "scripture",
      "scroll",
      "sith",
      "star wars",
      "tome",
      "whills",
      "yoda",
      "journal-whills"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Journal Whills"
  },
  {
    "name": "book-medical",
    "search": [
      "appointment",
      "chart",
      "clinic",
      "diary",
      "documentation",
      "file",
      "health",
      "history",
      "hospital",
      "journal",
      "medical",
      "notes",
      "patient",
      "record",
      "research"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Medical"
  },
  {
    "name": "book-open",
    "search": [
      "book",
      "education",
      "guide",
      "knowledge",
      "library",
      "literature",
      "manual",
      "notebook",
      "open book",
      "pages",
      "reading",
      "research",
      "study",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Open"
  },
  {
    "name": "book-open-reader",
    "search": [
      "book",
      "education",
      "flyer",
      "library",
      "literature",
      "notebook",
      "open book",
      "pamphlet",
      "reader",
      "reading",
      "research",
      "study",
      "book-reader"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Open Reader"
  },
  {
    "name": "book-quran",
    "search": [
      "holy book",
      "islam",
      "islamic text",
      "koran",
      "muslim",
      "muslim faith",
      "quran",
      "religion",
      "sacred text",
      "scripture"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Quran"
  },
  {
    "name": "book-skull",
    "search": [
      "Dungeons & Dragons",
      "curses",
      "d&d",
      "dark arts",
      "death",
      "dnd",
      "evil",
      "fantasy",
      "halloween",
      "library",
      "magic",
      "necronomicon",
      "occult",
      "read",
      "research",
      "skull",
      "sorcery",
      "spellbook",
      "witchcraft",
      "book-dead"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Skull"
  },
  {
    "name": "book-tanakh",
    "search": [
      "bible",
      "book",
      "faith",
      "hebrew bible",
      "jewish",
      "judaism",
      "old testament",
      "religion",
      "religious text",
      "sacred text",
      "scripture",
      "spiritual",
      "tanakh",
      "torah"
    ],
    "styles": [
      "solid"
    ],
    "label": "Book Tanakh"
  },
  {
    "name": "bookmark",
    "search": [
      "bookmark",
      "clip",
      "favorite",
      "flag",
      "hold",
      "keep",
      "mark",
      "marker",
      "page",
      "read",
      "remember",
      "research",
      "ribbon",
      "save",
      "tag"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Bookmark"
  },
  {
    "name": "bootstrap",
    "search": [
      "UI framework",
      "bootstrap",
      "components",
      "css framework",
      "front-end",
      "grid system",
      "open source",
      "responsive",
      "twbs",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bootstrap"
  },
  {
    "name": "border-all",
    "search": [
      "border",
      "border-style",
      "box",
      "cell",
      "cells",
      "frame",
      "grid",
      "layout",
      "outline",
      "spreadsheet",
      "square",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Border All"
  },
  {
    "name": "border-none",
    "search": [
      "border",
      "borderless",
      "cell",
      "clear border",
      "grid",
      "no border",
      "none",
      "outline",
      "remove border",
      "stroke",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Border None"
  },
  {
    "name": "border-top-left",
    "search": [
      "border",
      "box",
      "cell",
      "corner",
      "edge",
      "grid",
      "left",
      "outline",
      "stroke",
      "table",
      "top",
      "border-style"
    ],
    "styles": [
      "solid"
    ],
    "label": "Border Top Left"
  },
  {
    "name": "bore-hole",
    "search": [
      "bore",
      "borehole",
      "dig",
      "drill",
      "drilling",
      "drilling rig",
      "excavation",
      "hole",
      "shaft",
      "tunnel",
      "underground"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bore Hole"
  },
  {
    "name": "bots",
    "search": [
      "ai",
      "ai assistant",
      "artificial intelligence",
      "automated",
      "automation",
      "bots",
      "chatbot",
      "messaging",
      "robot",
      "virtual assistant"
    ],
    "styles": [
      "brands"
    ],
    "label": "Bots"
  },
  {
    "name": "bottle-droplet",
    "search": [
      "alcohol",
      "beverage",
      "bottle",
      "container",
      "drink",
      "droplet",
      "fluid",
      "liquid",
      "oil",
      "olive oil",
      "pour",
      "wine"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bottle Droplet"
  },
  {
    "name": "bottle-water",
    "search": [
      "beverage",
      "bottle",
      "container",
      "drink",
      "h2o",
      "hydration",
      "liquid",
      "plastic",
      "refreshment",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bottle Water"
  },
  {
    "name": "bowl-food",
    "search": [
      "bowl",
      "cat food",
      "dish",
      "dog food",
      "food",
      "kibble",
      "meal",
      "pet bowl",
      "pet food",
      "rice",
      "snack"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bowl Food"
  },
  {
    "name": "bowl-rice",
    "search": [
      "Asian cuisine",
      "boiled",
      "bowl",
      "cooked rice",
      "food",
      "grain",
      "meal",
      "rice",
      "side dish",
      "steamed"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bowl Rice"
  },
  {
    "name": "bowling-ball",
    "search": [
      "alley",
      "ball",
      "bowling",
      "bowling ball",
      "candlepin",
      "game",
      "gutter",
      "lane",
      "pins",
      "roll",
      "sports",
      "strike",
      "tenpin"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bowling Ball"
  },
  {
    "name": "box",
    "search": [
      "archive",
      "box",
      "carton",
      "container",
      "crate",
      "delivery",
      "gift box",
      "moving",
      "package",
      "packing",
      "parcel",
      "shipping",
      "storage",
      "storage box"
    ],
    "styles": [
      "solid"
    ],
    "label": "Box"
  },
  {
    "name": "box-archive",
    "search": [
      "archive",
      "backup",
      "box",
      "container",
      "delivery",
      "file",
      "folder",
      "package",
      "parcel",
      "save",
      "shipment",
      "storage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Box Archive"
  },
  {
    "name": "box-open",
    "search": [
      "box",
      "carton",
      "container",
      "crate",
      "delivery",
      "gift",
      "open box",
      "package",
      "parcel",
      "shipping",
      "storage",
      "unboxing",
      "unpack"
    ],
    "styles": [
      "solid"
    ],
    "label": "Box Open"
  },
  {
    "name": "box-tissue",
    "search": [
      "allergy",
      "box",
      "cold",
      "cough",
      "covid-19",
      "flu",
      "hygiene",
      "kleenex",
      "mucus",
      "nose",
      "runny nose",
      "sneeze",
      "snot",
      "tissue",
      "tissues"
    ],
    "styles": [
      "solid"
    ],
    "label": "Box Tissue"
  },
  {
    "name": "boxes-packing",
    "search": [
      "archive",
      "box",
      "container",
      "delivery",
      "moving",
      "package",
      "packing",
      "parcel",
      "shipping",
      "storage",
      "supplies"
    ],
    "styles": [
      "solid"
    ],
    "label": "Boxes Packing"
  },
  {
    "name": "boxes-stacked",
    "search": [
      "archives",
      "boxes",
      "carton",
      "container",
      "inventory",
      "logistics",
      "organizing",
      "packing",
      "shipping",
      "stacked",
      "storage",
      "supply chain",
      "warehouse",
      "boxes-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Boxes Stacked"
  },
  {
    "name": "braille",
    "search": [
      "accessibility",
      "alphabet",
      "blind",
      "braille",
      "dots",
      "raised",
      "reading",
      "tactile",
      "touch",
      "vision impaired",
      "visually impaired"
    ],
    "styles": [
      "solid"
    ],
    "label": "Braille"
  },
  {
    "name": "brain",
    "search": [
      "brain",
      "cerebellum",
      "cerebrum",
      "creativity",
      "genius",
      "gray matter",
      "idea",
      "intellect",
      "intelligence",
      "knowledge",
      "mind",
      "noodle",
      "scholar",
      "smart",
      "thinking",
      "wit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Brain"
  },
  {
    "name": "brave",
    "search": [
      "ad blocker",
      "brave",
      "brave browser",
      "chromium",
      "fast browser",
      "internet",
      "privacy",
      "secure browser",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Brave"
  },
  {
    "name": "brave-reverse",
    "search": [
      "ad blocker",
      "blockchain",
      "brave",
      "brave browser",
      "cryptocurrency",
      "fast browser",
      "internet",
      "privacy",
      "security",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Brave Reverse"
  },
  {
    "name": "brazilian-real-sign",
    "search": [
      "brazil",
      "brazilian currency",
      "brazilian real",
      "brazilian real sign",
      "cash",
      "currency",
      "currency symbol",
      "financial",
      "money",
      "payment",
      "real"
    ],
    "styles": [
      "solid"
    ],
    "label": "Brazilian Real Sign"
  },
  {
    "name": "bread-slice",
    "search": [
      "baked",
      "bakery",
      "baking",
      "bread",
      "breakfast",
      "crust",
      "dough",
      "flour",
      "gluten",
      "grain",
      "loaf",
      "sandwich",
      "slice",
      "toast",
      "wheat",
      "yeast"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bread Slice"
  },
  {
    "name": "bridge",
    "search": [
      "bridge",
      "connection",
      "crossing",
      "infrastructure",
      "overpass",
      "pathway",
      "river crossing",
      "road",
      "span",
      "viaduct"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge"
  },
  {
    "name": "bridge-circle-check",
    "search": [
      "active",
      "approve",
      "bridge",
      "check",
      "confirm",
      "connection",
      "enabled",
      "ok",
      "okay",
      "pass",
      "road",
      "success",
      "validate",
      "verify",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge Circle Check"
  },
  {
    "name": "bridge-circle-exclamation",
    "search": [
      "affected",
      "alert",
      "bridge",
      "caution",
      "danger",
      "exclamation",
      "failure",
      "problem",
      "road",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge Circle Exclamation"
  },
  {
    "name": "bridge-circle-xmark",
    "search": [
      "block",
      "bridge",
      "cancel",
      "close",
      "crossing",
      "delete",
      "deny",
      "no",
      "reject",
      "remove",
      "road",
      "stop",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge Circle Xmark"
  },
  {
    "name": "bridge-lock",
    "search": [
      "access",
      "barrier",
      "bridge",
      "closed",
      "lock",
      "locked",
      "padlock",
      "privacy",
      "protection",
      "quarantine",
      "restricted",
      "road",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge Lock"
  },
  {
    "name": "bridge-water",
    "search": [
      "bridge",
      "crossing",
      "highway",
      "overpass",
      "river",
      "road",
      "span",
      "structure",
      "viaduct",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bridge Water"
  },
  {
    "name": "briefcase",
    "search": [
      "bag",
      "briefcase",
      "business",
      "career",
      "case",
      "contract",
      "document",
      "job",
      "luggage",
      "meeting",
      "office",
      "portfolio",
      "professional",
      "suitcase",
      "work"
    ],
    "styles": [
      "solid"
    ],
    "label": "Briefcase"
  },
  {
    "name": "briefcase-medical",
    "search": [
      "clinic",
      "doctor",
      "doctor bag",
      "emergency",
      "emt",
      "first aid",
      "health",
      "healthcare",
      "hospital",
      "medical",
      "medical kit",
      "medicine",
      "nurse",
      "paramedic",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Briefcase Medical"
  },
  {
    "name": "broom",
    "search": [
      "broom",
      "brush",
      "clean",
      "cleaning",
      "dust",
      "flying broom",
      "halloween",
      "household",
      "janitor",
      "magic broom",
      "sweep",
      "sweeping",
      "tidy",
      "witch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Broom"
  },
  {
    "name": "broom-ball",
    "search": [
      "ball",
      "bludger",
      "broom",
      "flying ball",
      "golden snitch",
      "harry potter",
      "hogwarts",
      "magical sport",
      "quaffle",
      "quidditch",
      "sport",
      "wizard",
      "quidditch-broom-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Broom Ball"
  },
  {
    "name": "brush",
    "search": [
      "art",
      "artist",
      "bristles",
      "brushstroke",
      "color",
      "creative",
      "design",
      "drawing",
      "handle",
      "paint",
      "painting",
      "tool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Brush"
  },
  {
    "name": "btc",
    "search": [
      "bitcoin",
      "blockchain",
      "btc",
      "btc coin",
      "btc token",
      "coin",
      "crypto",
      "cryptocurrency",
      "digital currency",
      "token"
    ],
    "styles": [
      "brands"
    ],
    "label": "Btc"
  },
  {
    "name": "bucket",
    "search": [
      "beach",
      "bucket",
      "carry",
      "cleaning",
      "container",
      "gardening",
      "pail",
      "sand",
      "sandcastle",
      "scoop",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bucket"
  },
  {
    "name": "buffer",
    "search": [
      "buffer",
      "content management",
      "marketing",
      "posts",
      "scheduling",
      "social media",
      "social media management",
      "social media platform",
      "social media tool",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Buffer"
  },
  {
    "name": "bug",
    "search": [
      "beetle",
      "bug",
      "debug",
      "defect",
      "error",
      "fix",
      "glitch",
      "insect",
      "issue",
      "problem",
      "repair",
      "report",
      "troubleshooting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bug"
  },
  {
    "name": "bug-slash",
    "search": [
      "beetle",
      "block",
      "bug",
      "cancel",
      "disable",
      "disabled",
      "error",
      "fix",
      "glitch",
      "insect",
      "optimize",
      "repair",
      "report",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bug Slash"
  },
  {
    "name": "bugs",
    "search": [
      "bedbug",
      "bug",
      "creepy crawly",
      "infestation",
      "insect",
      "lice",
      "parasite",
      "pest",
      "pest control",
      "ticks"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bugs"
  },
  {
    "name": "build-awesome",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Build Awesome"
  },
  {
    "name": "building",
    "search": [
      "apartment",
      "architecture",
      "building",
      "business",
      "city",
      "company",
      "corporate",
      "headquarters",
      "office",
      "office building",
      "real estate",
      "skyscraper",
      "tower",
      "urban",
      "workplace"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Building"
  },
  {
    "name": "building-circle-arrow-right",
    "search": [
      "arrow",
      "building",
      "city",
      "delivery",
      "distribution center",
      "export",
      "logistics",
      "move",
      "office",
      "outbound",
      "send",
      "shipping",
      "transfer",
      "warehouse"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Circle Arrow Right"
  },
  {
    "name": "building-circle-check",
    "search": [
      "approved",
      "building",
      "check",
      "city",
      "confirm",
      "enabled",
      "office",
      "ok",
      "okay",
      "success",
      "validate",
      "verified",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Circle Check"
  },
  {
    "name": "building-circle-exclamation",
    "search": [
      "affected",
      "alert",
      "building",
      "caution",
      "city",
      "error",
      "exclamation",
      "failed",
      "issue",
      "office",
      "problem",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Circle Exclamation"
  },
  {
    "name": "building-circle-xmark",
    "search": [
      "block",
      "building",
      "cancel",
      "city",
      "close",
      "delete",
      "dismiss",
      "error",
      "no",
      "office",
      "reject",
      "remove",
      "stop",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Circle Xmark"
  },
  {
    "name": "building-columns",
    "search": [
      "architecture",
      "bank",
      "building",
      "classical",
      "college",
      "courthouse",
      "education",
      "finance",
      "government",
      "institution",
      "legal",
      "museum",
      "pillar",
      "students",
      "temple",
      "university"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Columns"
  },
  {
    "name": "building-flag",
    "search": [
      "building",
      "city",
      "consulate",
      "diplomatic",
      "embassy",
      "flag",
      "government",
      "headquarters",
      "international",
      "office",
      "organization",
      "united nations"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Flag"
  },
  {
    "name": "building-lock",
    "search": [
      "building",
      "city",
      "closed",
      "lock",
      "lockdown",
      "locked",
      "locked building",
      "padlock",
      "private",
      "protected",
      "quarantine",
      "restricted",
      "secure",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Lock"
  },
  {
    "name": "building-ngo",
    "search": [
      "building",
      "charity",
      "city",
      "headquarters",
      "institution",
      "ngo",
      "non governmental organization",
      "nonprofit",
      "office",
      "organization"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Ngo"
  },
  {
    "name": "building-shield",
    "search": [
      "building",
      "city",
      "defense",
      "guard",
      "law enforcement",
      "police",
      "protection",
      "safety",
      "secure",
      "security",
      "shield"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Shield"
  },
  {
    "name": "building-un",
    "search": [
      "UN",
      "building",
      "city",
      "diplomacy",
      "emblem",
      "global",
      "headquarters",
      "international",
      "office",
      "organization",
      "peacekeeping",
      "united nations"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Un"
  },
  {
    "name": "building-user",
    "search": [
      "apartment",
      "building",
      "city",
      "employee",
      "occupant",
      "office",
      "person",
      "profile",
      "resident",
      "tenant",
      "user",
      "workplace"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building User"
  },
  {
    "name": "building-wheat",
    "search": [
      "agriculture",
      "barn",
      "building",
      "crop",
      "farm",
      "farming",
      "grain",
      "harvest",
      "rural",
      "silo",
      "usda",
      "wheat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Building Wheat"
  },
  {
    "name": "bullhorn",
    "search": [
      "alert",
      "amplify",
      "announce",
      "announcement",
      "broadcast",
      "bullhorn",
      "call out",
      "communication",
      "loudspeaker",
      "megaphone",
      "message",
      "promote",
      "public address",
      "share",
      "speaker",
      "volume"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bullhorn"
  },
  {
    "name": "bullseye",
    "search": [
      "aim",
      "archery",
      "bullseye",
      "dartboard",
      "focus",
      "goal",
      "objective",
      "precision",
      "strategy",
      "target"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bullseye"
  },
  {
    "name": "burger",
    "search": [
      "beef",
      "bun",
      "burger",
      "cheeseburger",
      "dinner",
      "fast food",
      "food",
      "grill",
      "hamburger",
      "lunch",
      "meal",
      "patty",
      "sandwich",
      "takeaway"
    ],
    "styles": [
      "solid"
    ],
    "label": "Burger"
  },
  {
    "name": "buromobelexperte",
    "search": [
      "German brand",
      "buromobel",
      "buromobel experte",
      "experte",
      "furniture brand",
      "office furniture"
    ],
    "styles": [
      "brands"
    ],
    "label": "Buromobelexperte"
  },
  {
    "name": "burst",
    "search": [
      "bang",
      "blast",
      "boom",
      "burst",
      "crash",
      "detonation",
      "explosion",
      "fireworks",
      "flare",
      "impact",
      "pop",
      "spark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Burst"
  },
  {
    "name": "bus",
    "search": [
      "bus",
      "coach",
      "commuter",
      "oncoming bus",
      "passenger vehicle",
      "public transportation",
      "shuttle",
      "transit",
      "transport",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bus"
  },
  {
    "name": "bus-side",
    "search": [
      "bus",
      "coach",
      "commuter",
      "mass transit",
      "passenger bus",
      "public transportation",
      "shuttle",
      "transit",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bus Side"
  },
  {
    "name": "bus-simple",
    "search": [
      "bus",
      "bus stop",
      "coach",
      "commuter",
      "mass transit",
      "mta",
      "public transportation",
      "shuttle",
      "transit",
      "transport",
      "travel",
      "vehicle",
      "bus-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Bus Simple"
  },
  {
    "name": "business-time",
    "search": [
      "alarm",
      "appointment",
      "briefcase",
      "business",
      "clock",
      "deadline",
      "hours",
      "office",
      "reminder",
      "schedule",
      "time",
      "timer",
      "work",
      "briefcase-clock"
    ],
    "styles": [
      "solid"
    ],
    "label": "Business Time"
  },
  {
    "name": "buy-n-large",
    "search": [
      "bnL",
      "buy n large",
      "buy-n-large",
      "corporation",
      "fictional brand",
      "large retailer",
      "mega company",
      "parody",
      "sci-fi"
    ],
    "styles": [
      "brands"
    ],
    "label": "Buy N Large"
  },
  {
    "name": "buysellads",
    "search": [
      "ad network",
      "ad platform",
      "advertising",
      "buy sell ads",
      "buysellads",
      "digital ads",
      "marketing",
      "media buying"
    ],
    "styles": [
      "brands"
    ],
    "label": "Buysellads"
  },
  {
    "name": "c",
    "search": [
      "alphabet c",
      "c alphabet character",
      "c glyph",
      "c symbol",
      "capital c",
      "character c",
      "latin letter c",
      "letter c",
      "lowercase c"
    ],
    "styles": [
      "solid"
    ],
    "label": "C"
  },
  {
    "name": "cable-car",
    "search": [
      "aerial tramway",
      "cabin",
      "cable car",
      "cableway",
      "gondola",
      "lift",
      "mountain",
      "mountain cableway",
      "ropeway",
      "ski lift",
      "tram",
      "tramway",
      "transport",
      "trolley"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cable Car"
  },
  {
    "name": "cake-candles",
    "search": [
      "anniversary",
      "bakery",
      "birthday",
      "blow out candles",
      "cake",
      "candles",
      "celebration",
      "dessert",
      "festive",
      "frosting",
      "holiday",
      "party",
      "pastry",
      "sweet",
      "treat",
      "birthday-cake"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cake Candles"
  },
  {
    "name": "calculator",
    "search": [
      "addition",
      "arithmetic",
      "calculator",
      "calculator app",
      "calculator device",
      "counting",
      "digits",
      "division",
      "finance",
      "math",
      "math tool",
      "multiplication",
      "numbers",
      "pocket calculator",
      "subtraction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Calculator"
  },
  {
    "name": "calendar",
    "search": [
      "agenda",
      "appointment",
      "calendar",
      "date",
      "day",
      "deadline",
      "event",
      "month",
      "planner",
      "reminder",
      "schedule",
      "time",
      "year"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar"
  },
  {
    "name": "calendar-check",
    "search": [
      "accept",
      "agree",
      "appointment",
      "approved",
      "booked",
      "calendar",
      "check",
      "completed",
      "confirm",
      "confirmed",
      "date",
      "day",
      "deadline",
      "done",
      "event",
      "mark",
      "meeting",
      "month",
      "planned",
      "reminder",
      "schedule",
      "select",
      "success",
      "tick",
      "time",
      "todo",
      "validate"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar Check"
  },
  {
    "name": "calendar-day",
    "search": [
      "appointment",
      "calendar",
      "date",
      "day",
      "event",
      "focus",
      "month",
      "planner",
      "reminder",
      "schedule",
      "single day",
      "time",
      "timeline",
      "today",
      "year"
    ],
    "styles": [
      "solid"
    ],
    "label": "Calendar Day"
  },
  {
    "name": "calendar-days",
    "search": [
      "agenda",
      "appointment",
      "calendar",
      "date",
      "day",
      "deadline",
      "event",
      "month",
      "planner",
      "reminder",
      "schedule",
      "time",
      "timeline",
      "year",
      "calendar-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar Days"
  },
  {
    "name": "calendar-minus",
    "search": [
      "calendar",
      "cancel",
      "clear",
      "date",
      "day",
      "delete",
      "event",
      "minus",
      "month",
      "reduce",
      "remove",
      "schedule",
      "subtract",
      "time",
      "year"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar Minus"
  },
  {
    "name": "calendar-plus",
    "search": [
      "add",
      "appointment",
      "calendar",
      "create",
      "date",
      "day",
      "event",
      "month",
      "new",
      "plan",
      "plus",
      "reminder",
      "schedule",
      "time",
      "year"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar Plus"
  },
  {
    "name": "calendar-week",
    "search": [
      "agenda",
      "appointment",
      "calendar",
      "date",
      "day",
      "event",
      "month",
      "period",
      "planner",
      "schedule",
      "time",
      "timeframe",
      "today",
      "week"
    ],
    "styles": [
      "solid"
    ],
    "label": "Calendar Week"
  },
  {
    "name": "calendar-xmark",
    "search": [
      "appointment",
      "calendar",
      "cancel",
      "cancelation",
      "close",
      "date",
      "day",
      "delete",
      "event",
      "month",
      "remove",
      "schedule",
      "time",
      "x",
      "year",
      "calendar-times"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Calendar Xmark"
  },
  {
    "name": "camera",
    "search": [
      "camera",
      "camera icon",
      "capture",
      "film",
      "image",
      "lens",
      "photo",
      "photograph",
      "photography",
      "picture",
      "recording",
      "shutter",
      "snapshot",
      "video",
      "camera-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Camera"
  },
  {
    "name": "camera-retro",
    "search": [
      "analog",
      "camera",
      "classic",
      "film",
      "image",
      "lens",
      "old-fashioned",
      "photo",
      "photography",
      "picture",
      "record",
      "retro",
      "shutter",
      "snapshot",
      "vintage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Camera Retro"
  },
  {
    "name": "camera-rotate",
    "search": [
      "camera",
      "flip",
      "flip camera",
      "front-facing",
      "image",
      "photo",
      "rotate",
      "rotate camera",
      "selfie",
      "switch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Camera Rotate"
  },
  {
    "name": "campground",
    "search": [
      "campfire",
      "campground",
      "camping",
      "campsite",
      "forest",
      "hiking",
      "nature",
      "outdoors",
      "teepee",
      "tent",
      "tipi",
      "wilderness"
    ],
    "styles": [
      "solid"
    ],
    "label": "Campground"
  },
  {
    "name": "canadian-maple-leaf",
    "search": [
      "canada",
      "canadian",
      "emblem",
      "leaf",
      "maple",
      "nature",
      "plant",
      "symbol"
    ],
    "styles": [
      "brands"
    ],
    "label": "Canadian Maple Leaf"
  },
  {
    "name": "cancer",
    "search": [
      "astrology",
      "cancer",
      "constellation",
      "crab",
      "horoscope",
      "july",
      "june",
      "sign",
      "stars",
      "water sign",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cancer"
  },
  {
    "name": "candy-cane",
    "search": [
      "candy",
      "cane",
      "christmas",
      "festive",
      "holiday",
      "mint",
      "peppermint",
      "striped",
      "sweet",
      "treat",
      "winter",
      "xmas"
    ],
    "styles": [
      "solid"
    ],
    "label": "Candy Cane"
  },
  {
    "name": "cannabis",
    "search": [
      "bud",
      "cannabis",
      "cbd",
      "chronic",
      "ganja",
      "hemp",
      "indica",
      "marijuana",
      "mary jane",
      "pot",
      "reefer",
      "sativa",
      "spliff",
      "thc",
      "weed"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cannabis"
  },
  {
    "name": "capricorn",
    "search": [
      "astrology",
      "capricorn",
      "constellation",
      "december",
      "earth sign",
      "goat",
      "horoscope",
      "january",
      "sea",
      "sea goat",
      "sign",
      "stars",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Capricorn"
  },
  {
    "name": "capsules",
    "search": [
      "capsules",
      "drugs",
      "health",
      "medication",
      "medicine",
      "pharmaceuticals",
      "pharmacy",
      "pills",
      "prescription",
      "tablets",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Capsules"
  },
  {
    "name": "car",
    "search": [
      "auto",
      "automobile",
      "car",
      "commute",
      "driving",
      "motorcar",
      "ride",
      "road trip",
      "sedan",
      "transportation",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car"
  },
  {
    "name": "car-battery",
    "search": [
      "auto",
      "automotive",
      "battery",
      "battery-pack",
      "car",
      "charge",
      "electric",
      "energy",
      "ignition",
      "mechanic",
      "power",
      "starter",
      "vehicle",
      "battery-car"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car Battery"
  },
  {
    "name": "car-burst",
    "search": [
      "accident",
      "auto",
      "automobile",
      "car",
      "collision",
      "crash",
      "damage",
      "insurance",
      "transportation",
      "vehicle",
      "wreck",
      "car-crash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car Burst"
  },
  {
    "name": "car-on",
    "search": [
      "alarm",
      "alert",
      "anti-theft",
      "car",
      "carjack",
      "immobilizer",
      "security",
      "theft",
      "vehicle",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car On"
  },
  {
    "name": "car-rear",
    "search": [
      "auto",
      "automobile",
      "back",
      "car",
      "coupe",
      "driving",
      "hatchback",
      "motor vehicle",
      "rear view",
      "road",
      "sedan",
      "transportation",
      "travel",
      "vehicle",
      "car-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car Rear"
  },
  {
    "name": "car-side",
    "search": [
      "auto",
      "automobile",
      "car",
      "coupe",
      "driving",
      "hatchback",
      "motorcar",
      "ride",
      "road",
      "sedan",
      "transport",
      "transportation",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car Side"
  },
  {
    "name": "car-tunnel",
    "search": [
      "car",
      "driving",
      "highway",
      "motorway",
      "passage",
      "road",
      "transportation",
      "tunnel",
      "underpass",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Car Tunnel"
  },
  {
    "name": "caravan",
    "search": [
      "camper",
      "camper trailer",
      "camping",
      "caravan trailer",
      "mobile home",
      "motorhome",
      "recreational vehicle",
      "road trip",
      "rv",
      "towable",
      "trailer",
      "travel",
      "vacation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Caravan"
  },
  {
    "name": "caret-down",
    "search": [
      "arrow",
      "chevron",
      "down",
      "dropdown",
      "expand",
      "indicator",
      "menu",
      "more",
      "navigation",
      "pointer",
      "toggle",
      "triangle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Caret Down"
  },
  {
    "name": "caret-left",
    "search": [
      "arrow",
      "back",
      "chevron",
      "direction",
      "left",
      "navigation",
      "pointer",
      "previous",
      "rewind",
      "triangle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Caret Left"
  },
  {
    "name": "caret-right",
    "search": [
      "arrow",
      "chevron",
      "forward",
      "move",
      "navigation",
      "next",
      "play",
      "pointer",
      "right",
      "skip",
      "triangle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Caret Right"
  },
  {
    "name": "caret-up",
    "search": [
      "arrow",
      "caret",
      "chevron",
      "collapse",
      "expand",
      "increase",
      "navigation",
      "pointer",
      "triangle",
      "up",
      "up arrow",
      "upgrade"
    ],
    "styles": [
      "solid"
    ],
    "label": "Caret Up"
  },
  {
    "name": "carrot",
    "search": [
      "Bugs Bunny",
      "carrot",
      "food",
      "garden",
      "healthy",
      "orange",
      "produce",
      "root vegetable",
      "snack",
      "vegan",
      "vegetable"
    ],
    "styles": [
      "solid"
    ],
    "label": "Carrot"
  },
  {
    "name": "cart-arrow-down",
    "search": [
      "add to cart",
      "arrow down",
      "basket",
      "buy",
      "cart",
      "checkout",
      "download",
      "insert",
      "order",
      "purchase",
      "save",
      "shopping"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cart Arrow Down"
  },
  {
    "name": "cart-flatbed",
    "search": [
      "carry",
      "cart",
      "delivery",
      "dolly",
      "flatbed",
      "hand truck",
      "inventory",
      "logistics",
      "shipping",
      "transport",
      "trolley",
      "warehouse",
      "dolly-flatbed"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cart Flatbed"
  },
  {
    "name": "cart-flatbed-suitcase",
    "search": [
      "airport",
      "airport cart",
      "bag",
      "baggage",
      "carry-on",
      "flatbed",
      "luggage",
      "suitcase",
      "suitcase trolley",
      "travel",
      "travel bag",
      "trolley",
      "luggage-cart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cart Flatbed Suitcase"
  },
  {
    "name": "cart-plus",
    "search": [
      "add",
      "add to cart",
      "buy",
      "cart",
      "ecommerce",
      "increase",
      "new item",
      "plus",
      "positive",
      "purchase",
      "shopping",
      "shopping basket"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cart Plus"
  },
  {
    "name": "cart-shopping",
    "search": [
      "add to cart",
      "basket",
      "buy",
      "cart",
      "cart icon",
      "checkout",
      "ecommerce",
      "grocery",
      "payment",
      "purchase",
      "retail",
      "shop",
      "shopping cart",
      "store",
      "trolley",
      "shopping-cart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cart Shopping"
  },
  {
    "name": "cash-app",
    "search": [
      "cash app",
      "cashapp",
      "digital wallet",
      "finance",
      "mobile payment",
      "money transfer",
      "payment",
      "peer-to-peer",
      "receive money",
      "send money",
      "venmo alternative"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cash App"
  },
  {
    "name": "cash-register",
    "search": [
      "buy",
      "cash",
      "cha-ching",
      "change",
      "checkout",
      "commerce",
      "machine",
      "pay",
      "payment",
      "purchase",
      "register",
      "retail",
      "store",
      "transaction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cash Register"
  },
  {
    "name": "cat",
    "search": [
      "animal",
      "cat",
      "claw",
      "cute",
      "domestic",
      "feline",
      "fur",
      "kitten",
      "kitty",
      "mammal",
      "meow",
      "pet",
      "pet animal",
      "whiskers"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cat"
  },
  {
    "name": "cc-amazon-pay",
    "search": [
      "amazon",
      "amazon pay",
      "buy",
      "checkout",
      "digital wallet",
      "ecommerce",
      "online shopping",
      "pay",
      "payment",
      "purchase"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Amazon Pay"
  },
  {
    "name": "cc-amex",
    "search": [
      "american express",
      "amex",
      "banking",
      "card",
      "credit card",
      "finance",
      "payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Amex"
  },
  {
    "name": "cc-apple-pay",
    "search": [
      "apple",
      "apple pay",
      "applepay",
      "contactless",
      "digital wallet",
      "mobile payment",
      "pay",
      "payment",
      "tap to pay",
      "wallet"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Apple Pay"
  },
  {
    "name": "cc-diners-club",
    "search": [
      "banking",
      "card",
      "club card",
      "credit card",
      "diners club",
      "dinersclub",
      "finance",
      "payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Diners Club"
  },
  {
    "name": "cc-discover",
    "search": [
      "banking",
      "card network",
      "cc",
      "credit",
      "credit card",
      "debit",
      "discover",
      "financial",
      "payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Discover"
  },
  {
    "name": "cc-jcb",
    "search": [
      "banking",
      "card",
      "credit card",
      "debit",
      "financial",
      "jcb",
      "mastercard alternative",
      "payment",
      "transaction"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Jcb"
  },
  {
    "name": "cc-mastercard",
    "search": [
      "card",
      "credit card",
      "mastercard",
      "mastercard brand",
      "mastercard card",
      "mastercard logo",
      "mastercard payment",
      "payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Mastercard"
  },
  {
    "name": "cc-paypal",
    "search": [
      "cc",
      "credit card",
      "digital wallet",
      "ecommerce",
      "money transfer",
      "online payment",
      "payment",
      "paypal",
      "paypal card",
      "paypal credit"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Paypal"
  },
  {
    "name": "cc-stripe",
    "search": [
      "billing",
      "card",
      "cc",
      "credit card",
      "ecommerce",
      "fintech",
      "online payment",
      "payment",
      "stripe",
      "subscription"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Stripe"
  },
  {
    "name": "cc-visa",
    "search": [
      "banking",
      "card",
      "credit card",
      "debit",
      "financial",
      "mastercard alternative",
      "payment",
      "visa",
      "visa card",
      "visa logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cc Visa"
  },
  {
    "name": "cedi-sign",
    "search": [
      "cash",
      "cedi",
      "currency",
      "currency sign",
      "currency symbol",
      "financial",
      "ghana",
      "ghanaian cedi",
      "money",
      "payment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cedi Sign"
  },
  {
    "name": "cent-sign",
    "search": [
      "cash",
      "cent",
      "cent sign",
      "cents",
      "coin",
      "currency",
      "currency symbol",
      "finance",
      "money",
      "payment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cent Sign"
  },
  {
    "name": "centercode",
    "search": [
      "QA",
      "beta testing",
      "center code",
      "centercode",
      "feedback platform",
      "quality assurance",
      "software testing",
      "testing",
      "user testing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Centercode"
  },
  {
    "name": "centos",
    "search": [
      "centos",
      "enterprise linux",
      "linux",
      "linux distribution",
      "operating system",
      "os",
      "server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Centos"
  },
  {
    "name": "certificate",
    "search": [
      "achievement",
      "award",
      "badge",
      "certificate",
      "certification",
      "diploma",
      "document",
      "endorsement",
      "guarantee",
      "official",
      "quality",
      "recognition",
      "seal",
      "star",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "Certificate"
  },
  {
    "name": "chair",
    "search": [
      "armchair",
      "bench",
      "chair",
      "dining chair",
      "furniture",
      "office chair",
      "recliner",
      "seat",
      "seating",
      "sitting",
      "stool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chair"
  },
  {
    "name": "chalkboard",
    "search": [
      "blackboard",
      "board",
      "chalk",
      "chalkboard",
      "classroom",
      "education",
      "learning",
      "lesson",
      "presentation",
      "school",
      "teaching",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chalkboard"
  },
  {
    "name": "chalkboard-user",
    "search": [
      "blackboard",
      "classroom",
      "education",
      "instructor",
      "learning",
      "lecture",
      "professor",
      "school",
      "teacher",
      "whiteboard",
      "writing",
      "chalkboard-teacher"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chalkboard User"
  },
  {
    "name": "champagne-glasses",
    "search": [
      "alcohol",
      "anniversary",
      "bar",
      "beverage",
      "celebrate",
      "celebration",
      "champagne",
      "cheers",
      "clink",
      "clinking glasses",
      "drink",
      "festive",
      "glass",
      "holiday",
      "new year's eve",
      "party",
      "sparkling wine",
      "toast",
      "wedding",
      "glass-cheers"
    ],
    "styles": [
      "solid"
    ],
    "label": "Champagne Glasses"
  },
  {
    "name": "charging-station",
    "search": [
      "battery charging",
      "car charger",
      "charge",
      "charging",
      "charging station",
      "electric car",
      "electric vehicle",
      "ev",
      "ev charger",
      "plug-in",
      "power station",
      "tesla",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Charging Station"
  },
  {
    "name": "chart-area",
    "search": [
      "analytics",
      "area",
      "business",
      "chart",
      "data",
      "graph",
      "growth",
      "metrics",
      "performance",
      "report",
      "revenue",
      "statistics",
      "trend",
      "visualization",
      "area-chart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Area"
  },
  {
    "name": "chart-bar",
    "search": [
      "analytics",
      "bar",
      "chart",
      "comparison",
      "dashboard",
      "data",
      "graph",
      "metrics",
      "performance",
      "progress",
      "report",
      "statistics",
      "trends",
      "visualization",
      "bar-chart"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chart Bar"
  },
  {
    "name": "chart-column",
    "search": [
      "analytics",
      "bar",
      "bar chart",
      "chart",
      "column chart",
      "compare",
      "dashboard",
      "data",
      "graph",
      "measure",
      "performance",
      "report",
      "statistics",
      "trend",
      "visualize"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Column"
  },
  {
    "name": "chart-diagram",
    "search": [
      "algorithm",
      "analytics",
      "chart",
      "connections",
      "data",
      "diagram",
      "flow",
      "graph",
      "network",
      "nodes",
      "process",
      "structure",
      "workflow"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Diagram"
  },
  {
    "name": "chart-gantt",
    "search": [
      "chart",
      "gantt",
      "graph",
      "management",
      "performance",
      "planning",
      "progress",
      "project",
      "schedule",
      "statistics",
      "tasks",
      "timeline",
      "tracking",
      "trend",
      "workflow"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Gantt"
  },
  {
    "name": "chart-line",
    "search": [
      "activity",
      "analytics",
      "chart",
      "dashboard",
      "data",
      "gain",
      "graph",
      "growth",
      "increase",
      "line",
      "performance",
      "progress",
      "report",
      "revenue",
      "statistics",
      "trend",
      "line-chart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Line"
  },
  {
    "name": "chart-pie",
    "search": [
      "analytics",
      "chart",
      "circle",
      "data",
      "diagram",
      "distribution",
      "graph",
      "infographic",
      "performance",
      "pie",
      "pie chart",
      "report",
      "revenue",
      "segments",
      "statistics",
      "pie-chart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Pie"
  },
  {
    "name": "chart-simple",
    "search": [
      "analytics",
      "bar",
      "chart",
      "column",
      "data",
      "graph",
      "infographic",
      "metrics",
      "performance",
      "progress",
      "report",
      "revenue",
      "statistics",
      "trend",
      "visualization"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chart Simple"
  },
  {
    "name": "check",
    "search": [
      "accept",
      "agree",
      "approved",
      "check",
      "check mark",
      "checkmark",
      "completed",
      "confirm",
      "correct",
      "done",
      "enable",
      "ok",
      "select",
      "success",
      "tick",
      "true",
      "validate",
      "verified",
      "yes"
    ],
    "styles": [
      "solid"
    ],
    "label": "Check"
  },
  {
    "name": "check-double",
    "search": [
      "accept",
      "agree",
      "approved",
      "checkmark",
      "completed",
      "confirm",
      "correct",
      "done",
      "done twice",
      "double check",
      "enable",
      "finished",
      "ok",
      "select",
      "select all",
      "success",
      "tick",
      "validate",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "Check Double"
  },
  {
    "name": "check-to-slot",
    "search": [
      "accept",
      "approve",
      "ballot",
      "cast",
      "checkmark",
      "election",
      "enable",
      "mark",
      "positive",
      "select",
      "validate",
      "vote",
      "voting",
      "yes",
      "vote-yea"
    ],
    "styles": [
      "solid"
    ],
    "label": "Check To Slot"
  },
  {
    "name": "cheese",
    "search": [
      "cheddar",
      "cheese",
      "curd",
      "dairy",
      "dairy product",
      "dairy wedge",
      "food",
      "gouda",
      "parmesan",
      "sandwich",
      "slice",
      "snack",
      "swiss",
      "wedge"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cheese"
  },
  {
    "name": "chess",
    "search": [
      "bishop",
      "board",
      "checkmate",
      "chess",
      "chess piece",
      "competition",
      "game",
      "king",
      "knight",
      "match",
      "pawn",
      "queen",
      "rook",
      "strategy",
      "tournament"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chess"
  },
  {
    "name": "chess-bishop",
    "search": [
      "bishop",
      "black bishop",
      "board game",
      "checkmate",
      "chess",
      "chess piece",
      "chessboard",
      "game piece",
      "strategy"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess Bishop"
  },
  {
    "name": "chess-board",
    "search": [
      "board",
      "checkers",
      "checkmate",
      "chess",
      "chess game",
      "chess match",
      "chess piece",
      "chess set",
      "chessboard",
      "chessboard pattern",
      "game",
      "strategy"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chess Board"
  },
  {
    "name": "chess-king",
    "search": [
      "board game",
      "checkmate",
      "chess",
      "chess king",
      "chess piece",
      "chess strategy",
      "chessboard",
      "game",
      "king",
      "king piece",
      "strategy"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess King"
  },
  {
    "name": "chess-knight",
    "search": [
      "board game",
      "checkmate",
      "chess",
      "chess match",
      "chess piece",
      "chessboard",
      "game piece",
      "horse",
      "knight",
      "strategy"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess Knight"
  },
  {
    "name": "chess-pawn",
    "search": [
      "board game",
      "checkmate",
      "chess",
      "chess pawn",
      "expendable",
      "game piece",
      "pawn",
      "piece",
      "sacrifice",
      "strategy"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess Pawn"
  },
  {
    "name": "chess-queen",
    "search": [
      "board game",
      "checkmate",
      "chess",
      "chess piece",
      "chess queen",
      "chess set",
      "chessboard",
      "game",
      "queen",
      "queen piece",
      "strategy"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess Queen"
  },
  {
    "name": "chess-rook",
    "search": [
      "board game",
      "castle",
      "checkmate",
      "chess piece",
      "chess strategy",
      "chessboard",
      "defense",
      "game piece",
      "rook",
      "strategy",
      "tower"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Chess Rook"
  },
  {
    "name": "chevron-down",
    "search": [
      "arrow",
      "chevron",
      "collapse",
      "down",
      "dropdown",
      "expand",
      "indicator",
      "more",
      "navigation",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chevron Down"
  },
  {
    "name": "chevron-left",
    "search": [
      "angle bracket",
      "arrow",
      "back",
      "caret",
      "chevron",
      "go back",
      "left",
      "navigation",
      "previous",
      "slide back"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chevron Left"
  },
  {
    "name": "chevron-right",
    "search": [
      "angle bracket",
      "arrow",
      "arrowhead",
      "caret",
      "chevron",
      "forward",
      "navigation",
      "next",
      "pointer",
      "right",
      "slide"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chevron Right"
  },
  {
    "name": "chevron-up",
    "search": [
      "arrow",
      "back",
      "chevron",
      "collapse",
      "expand",
      "increase",
      "previous",
      "scroll up",
      "up",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Chevron Up"
  },
  {
    "name": "child",
    "search": [
      "baby",
      "boy",
      "child",
      "girl",
      "infant",
      "kid",
      "minor",
      "preschooler",
      "toddler",
      "young",
      "youngster",
      "youth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Child"
  },
  {
    "name": "child-combatant",
    "search": [
      "armed child",
      "child combatant",
      "child fighter",
      "child in conflict",
      "child militia",
      "child soldier",
      "child soldier icon",
      "child war",
      "child with weapon",
      "child-rifle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Child Combatant"
  },
  {
    "name": "child-dress",
    "search": [
      "child",
      "children",
      "clothing",
      "dress",
      "garment",
      "kid",
      "kidswear",
      "outfit",
      "toddler",
      "young",
      "youth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Child Dress"
  },
  {
    "name": "child-reaching",
    "search": [
      "boy",
      "child",
      "girl",
      "kid",
      "playful",
      "reaching",
      "toddler",
      "young",
      "youth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Child Reaching"
  },
  {
    "name": "children",
    "search": [
      "boy",
      "child",
      "children",
      "family",
      "friends",
      "girl",
      "kid",
      "kids",
      "play",
      "together",
      "young",
      "youth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Children"
  },
  {
    "name": "chrome",
    "search": [
      "browser",
      "chrome",
      "google",
      "google chrome",
      "internet",
      "search engine",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Chrome"
  },
  {
    "name": "chromecast",
    "search": [
      "cast",
      "chromecast",
      "dongle",
      "google chromecast",
      "google device",
      "media player",
      "screen mirroring",
      "streaming",
      "television",
      "tv",
      "wireless display"
    ],
    "styles": [
      "brands"
    ],
    "label": "Chromecast"
  },
  {
    "name": "church",
    "search": [
      "Christian",
      "building",
      "cathedral",
      "chapel",
      "church",
      "community",
      "congregation",
      "cross",
      "faith",
      "house of worship",
      "religion",
      "spirituality",
      "worship"
    ],
    "styles": [
      "solid"
    ],
    "label": "Church"
  },
  {
    "name": "circle",
    "search": [
      "black circle",
      "blue circle",
      "brown circle",
      "circle",
      "diameter",
      "dot",
      "ellipse",
      "fill",
      "geometric",
      "green circle",
      "indicator",
      "notification",
      "orange circle",
      "progress",
      "purple circle",
      "red circle",
      "round",
      "shape",
      "status",
      "white circle",
      "yellow circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle"
  },
  {
    "name": "circle-arrow-down",
    "search": [
      "arrow",
      "arrow down",
      "circle arrow",
      "download",
      "download button",
      "download icon",
      "downward",
      "get file",
      "import",
      "save",
      "arrow-circle-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Arrow Down"
  },
  {
    "name": "circle-arrow-left",
    "search": [
      "arrow",
      "back",
      "backward",
      "go back",
      "left",
      "navigate left",
      "previous",
      "return",
      "rewind",
      "undo",
      "arrow-circle-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Arrow Left"
  },
  {
    "name": "circle-arrow-right",
    "search": [
      "arrow",
      "circle",
      "continue",
      "direction",
      "forward",
      "move",
      "navigation",
      "next",
      "proceed",
      "right",
      "arrow-circle-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Arrow Right"
  },
  {
    "name": "circle-arrow-up",
    "search": [
      "arrow",
      "arrow up",
      "ascend",
      "direction",
      "increase",
      "move up",
      "up arrow",
      "upgrade",
      "upload",
      "upward",
      "arrow-circle-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Arrow Up"
  },
  {
    "name": "circle-check",
    "search": [
      "accept",
      "agree",
      "approve",
      "check",
      "confirm",
      "correct",
      "done",
      "enable",
      "ok",
      "select",
      "success",
      "tick",
      "validate",
      "yes",
      "check-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Check"
  },
  {
    "name": "circle-chevron-down",
    "search": [
      "arrow",
      "chevron",
      "collapse",
      "down",
      "dropdown",
      "expand",
      "menu",
      "more",
      "navigation",
      "toggle",
      "chevron-circle-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Chevron Down"
  },
  {
    "name": "circle-chevron-left",
    "search": [
      "arrow",
      "back",
      "caret",
      "chevron",
      "direction",
      "left",
      "navigation",
      "pointer",
      "previous",
      "rewind",
      "slide",
      "chevron-circle-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Chevron Left"
  },
  {
    "name": "circle-chevron-right",
    "search": [
      "arrow",
      "chevron",
      "continue",
      "direction",
      "forward",
      "navigation",
      "next",
      "next step",
      "proceed",
      "right",
      "chevron-circle-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Chevron Right"
  },
  {
    "name": "circle-chevron-up",
    "search": [
      "arrow",
      "chevron",
      "collapse",
      "expand",
      "increase",
      "move up",
      "navigate up",
      "scroll up",
      "up",
      "upload",
      "chevron-circle-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Chevron Up"
  },
  {
    "name": "circle-dollar-to-slot",
    "search": [
      "cash",
      "charity",
      "coin",
      "contribute",
      "donation",
      "funding",
      "generosity",
      "gift",
      "give",
      "insert",
      "money",
      "payment",
      "premium",
      "slot machine",
      "tip",
      "donate"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Dollar To Slot"
  },
  {
    "name": "circle-dot",
    "search": [
      "bullseye",
      "button",
      "circle",
      "dot",
      "focus",
      "indicator",
      "marker",
      "notification",
      "point",
      "radio",
      "radio button",
      "target",
      "dot-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Dot"
  },
  {
    "name": "circle-down",
    "search": [
      "arrow-circle-down",
      "arrow-down",
      "circle-arrow-down",
      "circle-download",
      "download",
      "download-button",
      "download-circle",
      "downward-arrow",
      "save",
      "save-file",
      "arrow-alt-circle-down"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Down"
  },
  {
    "name": "circle-exclamation",
    "search": [
      "alert",
      "attention",
      "caution",
      "danger",
      "error",
      "exclamation",
      "important",
      "issue",
      "notice",
      "notification",
      "notify",
      "problem",
      "required",
      "urgent",
      "warning",
      "exclamation-circle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Exclamation"
  },
  {
    "name": "circle-h",
    "search": [
      "circled H",
      "clinic",
      "covid-19",
      "emergency",
      "health",
      "healthcare",
      "hospital",
      "letter H",
      "map",
      "medical",
      "hospital-symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle H"
  },
  {
    "name": "circle-half-stroke",
    "search": [
      "adjust",
      "brightness",
      "circle",
      "contrast",
      "dark",
      "fill",
      "half",
      "half circle",
      "left half",
      "light",
      "mode",
      "pie",
      "progress",
      "saturation",
      "stroke",
      "theme",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Half Stroke"
  },
  {
    "name": "circle-info",
    "search": [
      "about",
      "data",
      "details",
      "explanation",
      "facts",
      "guidance",
      "help",
      "info",
      "information",
      "more",
      "support",
      "info-circle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Info"
  },
  {
    "name": "circle-left",
    "search": [
      "arrow",
      "arrow-circle-left",
      "back",
      "circle",
      "go back",
      "left",
      "navigation",
      "previous",
      "return",
      "undo",
      "arrow-alt-circle-left"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Left"
  },
  {
    "name": "circle-minus",
    "search": [
      "block",
      "cancel",
      "circle",
      "close",
      "delete",
      "disable",
      "hide",
      "minus",
      "negative",
      "remove",
      "subtract",
      "symbol",
      "minus-circle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Minus"
  },
  {
    "name": "circle-nodes",
    "search": [
      "cluster",
      "connect",
      "connection",
      "diagram",
      "dots",
      "graph",
      "linked",
      "mesh",
      "network",
      "nodes",
      "points",
      "relationship",
      "web"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Nodes"
  },
  {
    "name": "circle-notch",
    "search": [
      "buffering",
      "circle",
      "circle-o-notch",
      "loading",
      "notch",
      "progress",
      "round",
      "spinner",
      "wait"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Notch"
  },
  {
    "name": "circle-pause",
    "search": [
      "break",
      "halt",
      "hold",
      "media control",
      "pause",
      "pause button",
      "stop",
      "temporary stop",
      "wait",
      "waiting",
      "pause-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Pause"
  },
  {
    "name": "circle-play",
    "search": [
      "audio",
      "clip",
      "media",
      "movie",
      "music",
      "play",
      "sound",
      "start",
      "streaming",
      "video",
      "watch",
      "play-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Play"
  },
  {
    "name": "circle-plus",
    "search": [
      "add",
      "button",
      "circle",
      "create",
      "expand",
      "increase",
      "more",
      "new",
      "plus",
      "positive",
      "symbol",
      "plus-circle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Plus"
  },
  {
    "name": "circle-question",
    "search": [
      "ask",
      "assist",
      "confusion",
      "doubt",
      "faq",
      "help",
      "info",
      "information",
      "inquiry",
      "query",
      "question",
      "question-mark",
      "support",
      "unknown",
      "question-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Question"
  },
  {
    "name": "circle-radiation",
    "search": [
      "alert",
      "biohazard",
      "caution",
      "danger",
      "hazard",
      "nuclear",
      "radiation",
      "radioactive",
      "sign",
      "toxic",
      "warning",
      "radiation-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Circle Radiation"
  },
  {
    "name": "circle-right",
    "search": [
      "arrow",
      "arrow-circle-o-right",
      "circle",
      "continue",
      "direction",
      "forward",
      "move",
      "navigation",
      "next",
      "proceed",
      "right",
      "arrow-alt-circle-right"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Right"
  },
  {
    "name": "circle-stop",
    "search": [
      "block",
      "cancel",
      "circle",
      "deny",
      "disallow",
      "forbidden",
      "halt",
      "no",
      "pause",
      "prevent",
      "prohibit",
      "stop",
      "stop-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Stop"
  },
  {
    "name": "circle-up",
    "search": [
      "arrow",
      "arrow-circle-up",
      "circle",
      "direction up",
      "increase",
      "move up",
      "up",
      "upgrade",
      "upload",
      "upload arrow",
      "arrow-alt-circle-up"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Up"
  },
  {
    "name": "circle-user",
    "search": [
      "account",
      "avatar",
      "contact",
      "employee",
      "individual",
      "member",
      "people",
      "person",
      "profile",
      "user",
      "username",
      "user-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle User"
  },
  {
    "name": "circle-xmark",
    "search": [
      "cancel",
      "close",
      "cross",
      "dismiss",
      "error",
      "exit",
      "fail",
      "incorrect",
      "no",
      "reject",
      "remove",
      "stop",
      "wrong",
      "xmark",
      "times-circle",
      "xmark-circle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Circle Xmark"
  },
  {
    "name": "circle-zulip",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Circle Zulip"
  },
  {
    "name": "city",
    "search": [
      "architecture",
      "block",
      "buildings",
      "city",
      "cityscape",
      "downtown",
      "metropolis",
      "neighborhood",
      "skyline",
      "skyscrapers",
      "urban",
      "windows"
    ],
    "styles": [
      "solid"
    ],
    "label": "City"
  },
  {
    "name": "clapperboard",
    "search": [
      "camera",
      "cinema",
      "clapper",
      "clapper board",
      "clapperboard",
      "director",
      "film",
      "movie",
      "production",
      "recording",
      "shoot",
      "slate",
      "video"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clapperboard"
  },
  {
    "name": "claude",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Claude"
  },
  {
    "name": "clipboard",
    "search": [
      "board",
      "checklist",
      "clipboard",
      "copy",
      "document",
      "file",
      "memo",
      "notepad",
      "notes",
      "paper",
      "paste",
      "record",
      "task",
      "writing"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Clipboard"
  },
  {
    "name": "clipboard-check",
    "search": [
      "approve",
      "check",
      "checkmark",
      "clipboard",
      "complete",
      "confirm",
      "done",
      "finish",
      "ok",
      "success",
      "task",
      "todo",
      "validate",
      "yes"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clipboard Check"
  },
  {
    "name": "clipboard-list",
    "search": [
      "agenda",
      "checklist",
      "clipboard",
      "completed",
      "done",
      "finished",
      "list",
      "notes",
      "plan",
      "schedule",
      "summary",
      "survey",
      "tasks",
      "tick",
      "todo",
      "wishlist"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clipboard List"
  },
  {
    "name": "clipboard-question",
    "search": [
      "assistance",
      "checklist",
      "clipboard",
      "doubt",
      "faq",
      "form",
      "help",
      "inquiry",
      "interview",
      "query",
      "question",
      "support",
      "task"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clipboard Question"
  },
  {
    "name": "clipboard-user",
    "search": [
      "account",
      "attendance",
      "employee",
      "identity",
      "list",
      "person",
      "personnel",
      "profile",
      "record",
      "roster",
      "staff",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clipboard User"
  },
  {
    "name": "clock",
    "search": [
      "4",
      "4:00",
      "alarm",
      "clock",
      "four",
      "four o’clock",
      "hour",
      "late",
      "minute",
      "o'clock",
      "pending",
      "schedule",
      "ticking",
      "time",
      "timer",
      "timestamp",
      "watch",
      "clock-four"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Clock"
  },
  {
    "name": "clock-rotate-left",
    "search": [
      "back",
      "clock",
      "history",
      "pending",
      "refresh",
      "reset",
      "reverse",
      "rewind",
      "time",
      "undo",
      "waiting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clock Rotate Left"
  },
  {
    "name": "clone",
    "search": [
      "add",
      "backup",
      "clone",
      "copy",
      "copy-paste",
      "duplicate",
      "mirror",
      "new",
      "repeat",
      "replicate"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Clone"
  },
  {
    "name": "closed-captioning",
    "search": [
      "accessibility",
      "captions",
      "cc",
      "closed caption",
      "closed captions",
      "deaf",
      "hearing impaired",
      "subtitle",
      "subtitles",
      "text",
      "transcript",
      "video"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Closed Captioning"
  },
  {
    "name": "closed-captioning-slash",
    "search": [
      "captions off",
      "cc",
      "closed captioning",
      "deaf",
      "disabled",
      "hearing impaired",
      "mute captions",
      "no captions",
      "no subtitles",
      "subtitles off",
      "subtitling"
    ],
    "styles": [
      "solid"
    ],
    "label": "Closed Captioning Slash"
  },
  {
    "name": "cloud",
    "search": [
      "atmosphere",
      "backup",
      "cloud",
      "data",
      "fog",
      "internet",
      "network",
      "online",
      "overcast",
      "save",
      "sky",
      "storage",
      "upload",
      "weather"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Cloud"
  },
  {
    "name": "cloud-arrow-down",
    "search": [
      "arrow",
      "backup",
      "cloud",
      "data",
      "download",
      "file",
      "import",
      "network",
      "save",
      "storage",
      "sync",
      "transfer",
      "upload",
      "cloud-download",
      "cloud-download-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Arrow Down"
  },
  {
    "name": "cloud-arrow-up",
    "search": [
      "backup",
      "cloud",
      "cloud upload",
      "import",
      "save",
      "send",
      "sync",
      "transfer",
      "update",
      "upgrade",
      "upload",
      "cloud-upload",
      "cloud-upload-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Arrow Up"
  },
  {
    "name": "cloud-bolt",
    "search": [
      "bolt",
      "cloud",
      "electric",
      "energy",
      "lightning",
      "lightning bolt",
      "power",
      "precipitation",
      "rain",
      "storm",
      "thunder",
      "thunderstorm",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Bolt"
  },
  {
    "name": "cloud-meatball",
    "search": [
      "FLDSMDFR",
      "cloud",
      "dinner",
      "food",
      "italian",
      "meal",
      "meatball",
      "pasta",
      "sauce",
      "spaghetti",
      "storm",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Meatball"
  },
  {
    "name": "cloud-moon",
    "search": [
      "crescent",
      "dusk",
      "evening",
      "lunar",
      "moon",
      "night",
      "nighttime",
      "partly cloudy",
      "sky",
      "twilight",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Moon"
  },
  {
    "name": "cloud-moon-rain",
    "search": [
      "crescent",
      "drizzle",
      "evening",
      "moon",
      "night",
      "partly cloudy",
      "precipitation",
      "rain",
      "showers",
      "sky",
      "storm",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Moon Rain"
  },
  {
    "name": "cloud-rain",
    "search": [
      "cloud",
      "drizzle",
      "precipitation",
      "rain",
      "rainy",
      "shower",
      "sky",
      "storm",
      "thunderstorm",
      "weather",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Rain"
  },
  {
    "name": "cloud-showers-heavy",
    "search": [
      "cloud",
      "downpour",
      "heavy rain",
      "precipitation",
      "rain",
      "showers",
      "storm",
      "thunderstorm",
      "weather",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Showers Heavy"
  },
  {
    "name": "cloud-showers-water",
    "search": [
      "cloud",
      "downpour",
      "drizzle",
      "precipitation",
      "rain",
      "rainfall",
      "shower",
      "storm",
      "thunderstorm",
      "water",
      "weather",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Showers Water"
  },
  {
    "name": "cloud-sun",
    "search": [
      "clear sky",
      "cloud",
      "daytime",
      "forecast",
      "mild weather",
      "outdoors",
      "overcast",
      "partly cloudy",
      "spring",
      "summer",
      "sun",
      "sun behind cloud",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Sun"
  },
  {
    "name": "cloud-sun-rain",
    "search": [
      "cloud",
      "day",
      "drizzle",
      "mixed weather",
      "overcast",
      "partly sunny",
      "precipitation",
      "rain",
      "shower",
      "storm",
      "summer",
      "sun",
      "sun behind rain cloud",
      "sunshower",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cloud Sun Rain"
  },
  {
    "name": "cloudflare",
    "search": [
      "cdn",
      "cf",
      "cloud services",
      "cloudflare",
      "content delivery network",
      "ddos protection",
      "dns",
      "firewall",
      "internet security",
      "web performance"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cloudflare"
  },
  {
    "name": "cloudscale",
    "search": [
      "cloud computing",
      "cloud hosting",
      "cloud infrastructure",
      "cloud provider",
      "cloud services",
      "cloudscale",
      "cloudscale.ch",
      "data center",
      "hosting",
      "server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cloudscale"
  },
  {
    "name": "cloudsmith",
    "search": [
      "artifact storage",
      "cloud packages",
      "cloudsmith",
      "cloudsmith.io",
      "continuous integration",
      "devops",
      "package management",
      "software repository"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cloudsmith"
  },
  {
    "name": "cloudversify",
    "search": [
      "cloud platform",
      "cloud services",
      "cloudversify",
      "cloudversify brand",
      "cloudversify company",
      "cloudversify logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cloudversify"
  },
  {
    "name": "clover",
    "search": [
      "charm",
      "clover",
      "fortune",
      "four leaf",
      "four-leaf",
      "good luck",
      "ireland",
      "irish",
      "leaf",
      "leprechaun",
      "luck",
      "lucky",
      "shamrock",
      "st patrick",
      "st patrick's day"
    ],
    "styles": [
      "solid"
    ],
    "label": "Clover"
  },
  {
    "name": "cmplid",
    "search": [
      "cmplid",
      "compliance",
      "compliance management",
      "compliance software",
      "governance",
      "regulatory",
      "risk management"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cmplid"
  },
  {
    "name": "code",
    "search": [
      "backend",
      "brackets",
      "code",
      "coding",
      "developer",
      "development",
      "frontend",
      "html",
      "markup",
      "mysql",
      "programming",
      "script",
      "software",
      "sql",
      "syntax"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code"
  },
  {
    "name": "code-branch",
    "search": [
      "branch",
      "code",
      "commit",
      "development",
      "git",
      "github",
      "merge",
      "programming",
      "rebase",
      "repository",
      "software",
      "source control",
      "vcs",
      "version"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Branch"
  },
  {
    "name": "code-commit",
    "search": [
      "branch",
      "changeset",
      "code",
      "commit",
      "git",
      "github",
      "merge",
      "push",
      "repository",
      "revision",
      "source control",
      "vcs",
      "version"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Commit"
  },
  {
    "name": "code-compare",
    "search": [
      "changes",
      "code",
      "compare",
      "diff",
      "git",
      "github",
      "merge",
      "repository",
      "review",
      "revision",
      "svn",
      "update",
      "version"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Compare"
  },
  {
    "name": "code-fork",
    "search": [
      "branch",
      "clone",
      "code management",
      "fork",
      "git",
      "github",
      "repository",
      "source control",
      "split",
      "svn",
      "version"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Fork"
  },
  {
    "name": "code-merge",
    "search": [
      "branch",
      "code integration",
      "collaboration",
      "commit",
      "git",
      "github",
      "merge",
      "pr",
      "pull request",
      "rebase",
      "svn",
      "vcs",
      "version control"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Merge"
  },
  {
    "name": "code-pull-request",
    "search": [
      "branch",
      "code review",
      "git",
      "github",
      "merge",
      "pr",
      "pull request",
      "svn",
      "version control"
    ],
    "styles": [
      "solid"
    ],
    "label": "Code Pull Request"
  },
  {
    "name": "codeberg",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Codeberg"
  },
  {
    "name": "codepen",
    "search": [
      "code editor",
      "codepen",
      "codepen.io",
      "coding",
      "front-end",
      "online editor",
      "playground",
      "programming",
      "sandbox",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Codepen"
  },
  {
    "name": "codiepie",
    "search": [
      "codie pie",
      "codiepie",
      "content creator",
      "gaming",
      "influencer",
      "streamer",
      "youtube"
    ],
    "styles": [
      "brands"
    ],
    "label": "Codiepie"
  },
  {
    "name": "coins",
    "search": [
      "cash",
      "change",
      "coins",
      "currency",
      "dime",
      "finance",
      "gold",
      "money",
      "nickel",
      "payment",
      "penny",
      "premium",
      "quarter",
      "savings",
      "silver",
      "wealth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Coins"
  },
  {
    "name": "colon-sign",
    "search": [
      "colon",
      "cost",
      "currency",
      "currency symbol",
      "financial",
      "money sign",
      "price",
      "punctuation",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Colon Sign"
  },
  {
    "name": "comment",
    "search": [
      "chat",
      "comment",
      "conversation",
      "discussion",
      "feedback",
      "message",
      "note",
      "notification",
      "reply",
      "response",
      "sms",
      "speech bubble",
      "talk",
      "texting"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Comment"
  },
  {
    "name": "comment-dollar",
    "search": [
      "billing",
      "bubble",
      "chat",
      "comment",
      "conversation",
      "dollar",
      "feedback",
      "finance",
      "invoice",
      "message",
      "money",
      "pay",
      "payment",
      "salary",
      "speech",
      "transfer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comment Dollar"
  },
  {
    "name": "comment-dots",
    "search": [
      "bubble",
      "chat",
      "comment",
      "conversation",
      "dialog",
      "discussion",
      "feedback",
      "input",
      "message",
      "note",
      "reply",
      "sms",
      "speech balloon",
      "texting",
      "typing",
      "commenting"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Comment Dots"
  },
  {
    "name": "comment-medical",
    "search": [
      "advice",
      "answer",
      "bubble",
      "chat",
      "commenting",
      "conversation",
      "diagnose",
      "diagnosis",
      "doctor",
      "feedback",
      "medical",
      "message",
      "note",
      "notification",
      "prescription",
      "report",
      "speech",
      "talking",
      "texting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comment Medical"
  },
  {
    "name": "comment-nodes",
    "search": [
      "ai",
      "algorithm",
      "artificial intelligence",
      "cluster",
      "connection",
      "data",
      "graph",
      "language",
      "machine learning",
      "model",
      "network",
      "neural",
      "nodes",
      "technology"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comment Nodes"
  },
  {
    "name": "comment-slash",
    "search": [
      "block",
      "cancel",
      "chat",
      "comment",
      "conversation",
      "disabled",
      "feedback",
      "message",
      "muted",
      "no comment",
      "quiet",
      "silent",
      "slash",
      "speech",
      "texting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comment Slash"
  },
  {
    "name": "comment-sms",
    "search": [
      "bubble",
      "chat",
      "comment",
      "conversation",
      "message",
      "mobile message",
      "notification",
      "phone",
      "reply",
      "sms",
      "speech bubble",
      "text message",
      "texting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comment Sms"
  },
  {
    "name": "comments",
    "search": [
      "chat",
      "comment",
      "communication",
      "conversation",
      "dialogue",
      "discussion",
      "feedback",
      "message",
      "notification",
      "reply",
      "sms",
      "speech bubbles",
      "talk",
      "texting"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Comments"
  },
  {
    "name": "comments-dollar",
    "search": [
      "billing",
      "chat",
      "comment",
      "comments",
      "conversation",
      "discussion",
      "dollar",
      "feedback",
      "finance",
      "inquiry",
      "message",
      "money",
      "payment",
      "salary",
      "support",
      "transaction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Comments Dollar"
  },
  {
    "name": "compact-disc",
    "search": [
      "album",
      "blu-ray",
      "bluray",
      "cd",
      "compact disc",
      "disc",
      "disk",
      "dvd",
      "media",
      "movie",
      "music",
      "optical disc",
      "record",
      "video",
      "vinyl"
    ],
    "styles": [
      "solid"
    ],
    "label": "Compact Disc"
  },
  {
    "name": "compass",
    "search": [
      "adventure",
      "compass",
      "directions",
      "explore",
      "guide",
      "location",
      "magnetic",
      "map",
      "navigation",
      "north",
      "orienteering",
      "path",
      "route",
      "travel",
      "wayfinding"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Compass"
  },
  {
    "name": "compass-drafting",
    "search": [
      "architecture",
      "blueprint",
      "compass",
      "design",
      "drafting",
      "drawing",
      "engineering",
      "geometry",
      "measurement",
      "plot",
      "plotting",
      "technical drawing",
      "drafting-compass"
    ],
    "styles": [
      "solid"
    ],
    "label": "Compass Drafting"
  },
  {
    "name": "compress",
    "search": [
      "collapse",
      "compress",
      "condense",
      "contract",
      "minimize",
      "narrow",
      "reduce",
      "shrink",
      "smaller",
      "tighten",
      "zoom out"
    ],
    "styles": [
      "solid"
    ],
    "label": "Compress"
  },
  {
    "name": "computer",
    "search": [
      "computer",
      "cpu",
      "desktop",
      "device",
      "hardware",
      "monitor",
      "pc",
      "screen",
      "technology",
      "workstation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Computer"
  },
  {
    "name": "computer-mouse",
    "search": [
      "USB mouse",
      "click",
      "computer",
      "computer accessory",
      "cursor",
      "device",
      "hardware",
      "input",
      "mouse",
      "peripheral",
      "pointing device",
      "scroll wheel",
      "trackball",
      "wireless mouse"
    ],
    "styles": [
      "solid"
    ],
    "label": "Computer Mouse"
  },
  {
    "name": "confluence",
    "search": [
      "atlassian",
      "collaboration",
      "confluence",
      "documentation",
      "knowledge base",
      "project management",
      "teamwork",
      "wiki"
    ],
    "styles": [
      "brands"
    ],
    "label": "Confluence"
  },
  {
    "name": "connectdevelop",
    "search": [
      "coding",
      "connect develop",
      "connectdevelop",
      "connectdevelop brand",
      "developer community",
      "developer network",
      "programming",
      "software development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Connectdevelop"
  },
  {
    "name": "contao",
    "search": [
      "cms",
      "contao",
      "content management",
      "open source",
      "web development",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Contao"
  },
  {
    "name": "cookie",
    "search": [
      "baked good",
      "biscuit",
      "chocolate",
      "chocolate chip",
      "cookie",
      "dessert",
      "eat",
      "pastry",
      "snack",
      "sweet",
      "treat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cookie"
  },
  {
    "name": "cookie-bite",
    "search": [
      "baked good",
      "bite",
      "bitten",
      "chocolate chip",
      "cookie",
      "dessert",
      "eating",
      "food",
      "snack",
      "snacktime",
      "sweet",
      "treat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cookie Bite"
  },
  {
    "name": "copilot",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Copilot"
  },
  {
    "name": "copy",
    "search": [
      "clipboard",
      "clone",
      "copy",
      "document",
      "duplicate",
      "file",
      "paper",
      "paste",
      "replicate"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Copy"
  },
  {
    "name": "copyright",
    "search": [
      "c",
      "copyright",
      "copyright symbol",
      "intellectual property",
      "legal",
      "license",
      "mark",
      "protection",
      "registered",
      "rights",
      "trademark"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Copyright"
  },
  {
    "name": "cotton-bureau",
    "search": [
      "apparel",
      "brand",
      "clothing",
      "clothing brand",
      "cotton bureau",
      "fashion",
      "t-shirts",
      "tshirts"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cotton Bureau"
  },
  {
    "name": "couch",
    "search": [
      "chair",
      "couch",
      "cushion",
      "furniture",
      "living room",
      "lounge",
      "loveseat",
      "relax",
      "seating",
      "sofa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Couch"
  },
  {
    "name": "cow",
    "search": [
      "agriculture",
      "animal",
      "beef",
      "bovine",
      "cattle",
      "cow",
      "dairy",
      "farm",
      "herd",
      "livestock",
      "mammal",
      "milk",
      "moo"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cow"
  },
  {
    "name": "cpanel",
    "search": [
      "control panel",
      "cpanel",
      "hosting",
      "hosting dashboard",
      "server management",
      "site management",
      "web admin",
      "web hosting",
      "website control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cpanel"
  },
  {
    "name": "creative-commons",
    "search": [
      "attribution",
      "cc",
      "copyright",
      "creative commons",
      "free use",
      "license",
      "open content",
      "public domain",
      "share alike"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons"
  },
  {
    "name": "creative-commons-by",
    "search": [
      "attribution",
      "cc",
      "copyright",
      "creative commons",
      "license",
      "open content",
      "permission",
      "share"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons By"
  },
  {
    "name": "creative-commons-nc",
    "search": [
      "cc",
      "copyright",
      "creative commons",
      "intellectual property",
      "license",
      "nc",
      "no commercial use",
      "non commercial"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Nc"
  },
  {
    "name": "creative-commons-nc-eu",
    "search": [
      "attribution",
      "cc",
      "copyright",
      "creative commons",
      "eu",
      "europe",
      "license",
      "nc",
      "noncommercial",
      "open content"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Nc Eu"
  },
  {
    "name": "creative-commons-nc-jp",
    "search": [
      "cc",
      "cc license",
      "copyright",
      "creative commons",
      "japan",
      "jp",
      "license",
      "nc",
      "non commercial",
      "open license"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Nc Jp"
  },
  {
    "name": "creative-commons-nd",
    "search": [
      "cc",
      "content sharing",
      "copyright",
      "copyright license",
      "creative commons",
      "license",
      "nd",
      "no derivatives",
      "reuse restriction"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Nd"
  },
  {
    "name": "creative-commons-pd",
    "search": [
      "cc",
      "copyright free",
      "creative commons",
      "free use",
      "no copyright",
      "open license",
      "pd",
      "public domain"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Pd"
  },
  {
    "name": "creative-commons-pd-alt",
    "search": [
      "cc",
      "copyright free",
      "creative commons",
      "free use",
      "no copyright",
      "open license",
      "pd",
      "public domain"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Pd Alt"
  },
  {
    "name": "creative-commons-remix",
    "search": [
      "attribution",
      "cc",
      "collaboration",
      "creative commons",
      "free use",
      "license",
      "open content",
      "remix",
      "sharing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Remix"
  },
  {
    "name": "creative-commons-sa",
    "search": [
      "attribution",
      "cc",
      "cc-sa",
      "commons license",
      "copyright",
      "creative commons",
      "license",
      "open license",
      "share alike"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Sa"
  },
  {
    "name": "creative-commons-sampling",
    "search": [
      "audio",
      "cc",
      "copyright",
      "creative commons",
      "license",
      "music",
      "remix",
      "reuse",
      "sampling"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Sampling"
  },
  {
    "name": "creative-commons-sampling-plus",
    "search": [
      "attribution",
      "cc",
      "copyright",
      "creative commons",
      "free use",
      "license",
      "open content",
      "sampling plus"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Sampling Plus"
  },
  {
    "name": "creative-commons-share",
    "search": [
      "attribution",
      "cc",
      "copyright",
      "creative commons",
      "creative commons license",
      "free use",
      "license",
      "open content",
      "public domain",
      "share"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Share"
  },
  {
    "name": "creative-commons-zero",
    "search": [
      "cc0",
      "copyright free",
      "creative commons zero",
      "free use",
      "no rights reserved",
      "open license",
      "public domain",
      "zero copyright"
    ],
    "styles": [
      "brands"
    ],
    "label": "Creative Commons Zero"
  },
  {
    "name": "credit-card",
    "search": [
      "billing",
      "buy",
      "card",
      "charge",
      "checkout",
      "credit card",
      "debit card",
      "finance",
      "money",
      "pay",
      "payment",
      "plastic card",
      "purchase",
      "transaction",
      "wallet",
      "credit-card-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Credit Card"
  },
  {
    "name": "critical-role",
    "search": [
      "Critical Role",
      "Dungeons & Dragons",
      "RPG",
      "campaign",
      "d&d",
      "dnd",
      "fantasy",
      "role-playing",
      "streaming",
      "tabletop",
      "voice actors",
      "web series"
    ],
    "styles": [
      "brands"
    ],
    "label": "Critical Role"
  },
  {
    "name": "crop",
    "search": [
      "adjust",
      "crop",
      "cut",
      "edit",
      "frame",
      "image",
      "modify",
      "photo",
      "picture",
      "resize",
      "shrink",
      "trim"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crop"
  },
  {
    "name": "crop-simple",
    "search": [
      "adjust",
      "crop",
      "cut",
      "edit",
      "frame",
      "image",
      "modify",
      "photo",
      "resize",
      "shape",
      "trim",
      "crop-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crop Simple"
  },
  {
    "name": "cross",
    "search": [
      "catholicism",
      "christian",
      "christianity",
      "church",
      "cross",
      "crucifix",
      "cruciform",
      "faith",
      "holy",
      "jesus",
      "religion",
      "salvation",
      "spirituality",
      "symbol",
      "worship"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cross"
  },
  {
    "name": "crosshairs",
    "search": [
      "GPS",
      "aim",
      "bullseye",
      "center",
      "crosshair",
      "focus",
      "location",
      "marker",
      "pinpoint",
      "position",
      "precision",
      "reticle",
      "scope",
      "sight",
      "target"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crosshairs"
  },
  {
    "name": "crow",
    "search": [
      "animal",
      "bird",
      "blackbird",
      "crow",
      "halloween",
      "nature",
      "raven",
      "spooky",
      "wildlife",
      "winged creature"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crow"
  },
  {
    "name": "crown",
    "search": [
      "VIP",
      "award",
      "champion",
      "crown",
      "honor",
      "king",
      "luxury",
      "monarchy",
      "prize",
      "queen",
      "regal",
      "royal",
      "ruler",
      "tiara",
      "winner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crown"
  },
  {
    "name": "crutch",
    "search": [
      "assistive device",
      "cane",
      "disability",
      "injury",
      "medical",
      "mobility",
      "rehabilitation",
      "support",
      "walking aid"
    ],
    "styles": [
      "solid"
    ],
    "label": "Crutch"
  },
  {
    "name": "cruzeiro-sign",
    "search": [
      "BRL",
      "Brazilian currency",
      "Brazilian real",
      "Cruzeiro",
      "cash",
      "currency",
      "currency sign",
      "currency symbol",
      "finance",
      "money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cruzeiro Sign"
  },
  {
    "name": "css",
    "search": [
      "cascading style sheets",
      "css",
      "rebecca purple",
      "stylesheet",
      "web design",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Css"
  },
  {
    "name": "css3",
    "search": [
      "code",
      "css",
      "css3",
      "frontend",
      "programming",
      "stylesheet",
      "web",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Css3"
  },
  {
    "name": "css3-alt",
    "search": [
      "cascade",
      "css",
      "css3",
      "frontend",
      "frontend development",
      "style",
      "stylesheet",
      "web",
      "web design",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Css3 Alt"
  },
  {
    "name": "cube",
    "search": [
      "3d",
      "block",
      "box",
      "container",
      "cube",
      "dice",
      "figure",
      "geometric",
      "object",
      "package",
      "shape",
      "solid",
      "square",
      "tesseract"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cube"
  },
  {
    "name": "cubes",
    "search": [
      "3d",
      "block",
      "box",
      "cube",
      "dice",
      "geometric",
      "grid",
      "package",
      "shape",
      "square",
      "stack"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cubes"
  },
  {
    "name": "cubes-stacked",
    "search": [
      "3d",
      "blocks",
      "building",
      "construction",
      "cubes",
      "geometric",
      "modular",
      "stack",
      "sugar cubes",
      "toy"
    ],
    "styles": [
      "solid"
    ],
    "label": "Cubes Stacked"
  },
  {
    "name": "cuttlefish",
    "search": [
      "animal",
      "cephalopod",
      "cuttlefish",
      "marine",
      "mollusk",
      "ocean",
      "sea creature",
      "seafood"
    ],
    "styles": [
      "brands"
    ],
    "label": "Cuttlefish"
  },
  {
    "name": "d",
    "search": [
      "alphabet",
      "capital d",
      "character",
      "letter d",
      "lowercase d",
      "symbol",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "D"
  },
  {
    "name": "d-and-d",
    "search": [
      "dnd",
      "dragons",
      "dungeons",
      "dungeons & dragons",
      "dungeons and dragons",
      "game",
      "gaming",
      "role-playing",
      "roleplay",
      "rpg",
      "tabletop"
    ],
    "styles": [
      "brands"
    ],
    "label": "D And D"
  },
  {
    "name": "d-and-d-beyond",
    "search": [
      "Dungeons & Dragons",
      "campaign",
      "d&d",
      "dice",
      "dnd",
      "dungeons and dragons",
      "fantasy",
      "gaming",
      "role-playing",
      "rpg",
      "tabletop"
    ],
    "styles": [
      "brands"
    ],
    "label": "D And D Beyond"
  },
  {
    "name": "dailymotion",
    "search": [
      "dailymotion",
      "media",
      "online video",
      "platform",
      "streaming",
      "video",
      "video sharing",
      "videos"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dailymotion"
  },
  {
    "name": "dart-lang",
    "search": [
      "dart",
      "dartlang",
      "development",
      "flutter",
      "google",
      "language",
      "programming",
      "sdk"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dart Lang"
  },
  {
    "name": "dashcube",
    "search": [
      "analytics",
      "dash cube",
      "dashboard",
      "dashcube",
      "data",
      "metrics",
      "reporting"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dashcube"
  },
  {
    "name": "database",
    "search": [
      "backend",
      "cloud",
      "data",
      "database",
      "directory",
      "information",
      "memory",
      "mysql",
      "records",
      "server",
      "sql",
      "storage",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Database"
  },
  {
    "name": "debian",
    "search": [
      "debian",
      "debian linux",
      "distribution",
      "distro",
      "linux",
      "open source",
      "operating system",
      "os",
      "penguin",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Debian"
  },
  {
    "name": "deezer",
    "search": [
      "audio",
      "deezer",
      "music",
      "playlist",
      "podcast",
      "radio",
      "songs",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Deezer"
  },
  {
    "name": "delete-left",
    "search": [
      "backspace",
      "backspace key",
      "backspace symbol",
      "delete",
      "delete left",
      "erase",
      "erase to the left",
      "keyboard",
      "remove",
      "undo"
    ],
    "styles": [
      "solid"
    ],
    "label": "Delete Left"
  },
  {
    "name": "delicious",
    "search": [
      "bookmarks",
      "del.icio.us",
      "delicious",
      "favorites",
      "link sharing",
      "save",
      "share",
      "social bookmarking"
    ],
    "styles": [
      "brands"
    ],
    "label": "Delicious"
  },
  {
    "name": "democrat",
    "search": [
      "blue party",
      "democrat",
      "democratic party",
      "donkey",
      "election",
      "government",
      "left",
      "left-wing",
      "liberal",
      "political party",
      "politics",
      "progressives",
      "united states",
      "usa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Democrat"
  },
  {
    "name": "deploydog",
    "search": [
      "CI",
      "DevOps",
      "automation",
      "cloud deployment",
      "continuous integration",
      "deploy dog",
      "deploydog",
      "deployment",
      "software deployment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Deploydog"
  },
  {
    "name": "deskpro",
    "search": [
      "Deskpro",
      "IT support",
      "customer service",
      "customer support",
      "help desk",
      "helpdesk",
      "service desk",
      "software",
      "support",
      "ticketing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Deskpro"
  },
  {
    "name": "desktop",
    "search": [
      "all-in-one",
      "computer",
      "desktop",
      "desktop computer",
      "device",
      "display",
      "hardware",
      "imac",
      "monitor",
      "pc",
      "screen",
      "workstation",
      "desktop-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Desktop"
  },
  {
    "name": "dev",
    "search": [
      "code",
      "coding",
      "dev",
      "developer",
      "development",
      "engineer",
      "programming",
      "software",
      "tech",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dev"
  },
  {
    "name": "deviantart",
    "search": [
      "art community",
      "artist",
      "artwork",
      "creative",
      "da",
      "design",
      "deviantart",
      "digital art",
      "illustration",
      "portfolio"
    ],
    "styles": [
      "brands"
    ],
    "label": "Deviantart"
  },
  {
    "name": "devpost",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Devpost"
  },
  {
    "name": "dharmachakra",
    "search": [
      "Buddhist",
      "Indian religion",
      "buddhism",
      "buddhist",
      "dharma wheel",
      "dharmachakra",
      "enlightenment",
      "karma",
      "meditation",
      "religion",
      "sacred symbol",
      "spirituality",
      "teachings",
      "wheel of dharma"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dharmachakra"
  },
  {
    "name": "dhl",
    "search": [
      "DHL",
      "Dalsey",
      "Hillblom",
      "Lynn",
      "courier",
      "delivery",
      "express",
      "freight",
      "german",
      "logistics",
      "package",
      "shipping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dhl"
  },
  {
    "name": "diagram-next",
    "search": [
      "cells",
      "chart",
      "diagram",
      "flowchart",
      "gantt",
      "next",
      "process",
      "row",
      "sequence",
      "subtask",
      "successor",
      "table",
      "task"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diagram Next"
  },
  {
    "name": "diagram-predecessor",
    "search": [
      "cells",
      "chart",
      "dependency",
      "gantt",
      "predecessor",
      "previous",
      "project",
      "row",
      "schedule",
      "subtask",
      "table",
      "task",
      "timeline"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diagram Predecessor"
  },
  {
    "name": "diagram-project",
    "search": [
      "chart",
      "connections",
      "diagram",
      "flowchart",
      "graph",
      "network",
      "nodes",
      "pert",
      "planning",
      "process",
      "project",
      "statistics",
      "workflow",
      "project-diagram"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diagram Project"
  },
  {
    "name": "diagram-successor",
    "search": [
      "cells",
      "chart",
      "dependency",
      "diagram",
      "gantt",
      "next",
      "row",
      "subtask",
      "successor",
      "table",
      "task"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diagram Successor"
  },
  {
    "name": "diamond",
    "search": [
      "ace",
      "card",
      "cards",
      "diamond",
      "diamond suit",
      "game",
      "gem",
      "gemstone",
      "jewel",
      "luxury",
      "playing card",
      "poker",
      "precious",
      "sparkle",
      "suit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diamond"
  },
  {
    "name": "diamond-turn-right",
    "search": [
      "arrow",
      "direction",
      "map",
      "navigation",
      "right turn",
      "road",
      "route",
      "sign",
      "traffic",
      "turn",
      "directions"
    ],
    "styles": [
      "solid"
    ],
    "label": "Diamond Turn Right"
  },
  {
    "name": "diaspora",
    "search": [
      "community",
      "decentralized",
      "diaspora",
      "open source",
      "platform",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Diaspora"
  },
  {
    "name": "dice",
    "search": [
      "board game",
      "chance",
      "cube",
      "dice",
      "dice game",
      "die",
      "gambling",
      "game",
      "gaming",
      "luck",
      "random",
      "roll",
      "tabletop",
      "throw"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice"
  },
  {
    "name": "dice-d20",
    "search": [
      "Dungeons & Dragons",
      "chance",
      "d&d",
      "d20",
      "dice",
      "dnd",
      "fantasy",
      "game",
      "role-playing",
      "roll",
      "rpg",
      "tabletop",
      "twenty-sided"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice D20"
  },
  {
    "name": "dice-d6",
    "search": [
      "Dungeons & Dragons",
      "RPG",
      "chance",
      "d&d",
      "dice",
      "die",
      "dnd",
      "fantasy",
      "gambling",
      "game",
      "gaming",
      "role-playing",
      "roll",
      "six-sided",
      "tabletop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice D6"
  },
  {
    "name": "dice-five",
    "search": [
      "board game",
      "chance",
      "dice",
      "dice game",
      "die",
      "die face 5",
      "five",
      "gambling",
      "game",
      "luck",
      "random",
      "roll",
      "tabletop",
      "throw"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice Five"
  },
  {
    "name": "dice-four",
    "search": [
      "4",
      "board game",
      "chance",
      "dice",
      "dice face",
      "die",
      "four",
      "gambling",
      "game",
      "luck",
      "roll",
      "tabletop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice Four"
  },
  {
    "name": "dice-one",
    "search": [
      "chance",
      "dice",
      "dice roll",
      "die",
      "dot",
      "face one",
      "gambling",
      "game",
      "luck",
      "number one",
      "one",
      "pip",
      "random",
      "roll",
      "single dot"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice One"
  },
  {
    "name": "dice-six",
    "search": [
      "board game",
      "chance",
      "dice",
      "dice game",
      "die",
      "die face 6",
      "gambling",
      "game",
      "probability",
      "random",
      "roll",
      "six",
      "six-sided",
      "tabletop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice Six"
  },
  {
    "name": "dice-three",
    "search": [
      "board game",
      "chance",
      "dice",
      "dice game",
      "die",
      "gambling",
      "game",
      "luck",
      "number three",
      "random",
      "roll",
      "tabletop",
      "three"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice Three"
  },
  {
    "name": "dice-two",
    "search": [
      "board game",
      "chance",
      "dice",
      "dice game",
      "die face 2",
      "gambling",
      "game",
      "luck",
      "play",
      "random",
      "roll",
      "tabletop",
      "throw",
      "two"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dice Two"
  },
  {
    "name": "digg",
    "search": [
      "bookmarking",
      "content sharing",
      "digg",
      "news aggregator",
      "social media",
      "social news"
    ],
    "styles": [
      "brands"
    ],
    "label": "Digg"
  },
  {
    "name": "digital-ocean",
    "search": [
      "cloud",
      "cloud computing",
      "devops",
      "digital ocean",
      "do",
      "droplets",
      "hosting",
      "infrastructure",
      "platform",
      "server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Digital Ocean"
  },
  {
    "name": "discord",
    "search": [
      "app",
      "chat",
      "communication",
      "community",
      "discord",
      "gaming",
      "messaging",
      "server",
      "social",
      "voice"
    ],
    "styles": [
      "brands"
    ],
    "label": "Discord"
  },
  {
    "name": "discourse",
    "search": [
      "chat",
      "community",
      "conversation",
      "discourse",
      "discussion",
      "discussion board",
      "forum",
      "messaging",
      "online forum",
      "social platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Discourse"
  },
  {
    "name": "disease",
    "search": [
      "bacteria",
      "cancer",
      "contagion",
      "coronavirus",
      "covid-19",
      "epidemic",
      "flu",
      "health",
      "illness",
      "infection",
      "medical",
      "pandemic",
      "pathogen",
      "sickness",
      "symptom",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Disease"
  },
  {
    "name": "display",
    "search": [
      "computer",
      "desktop",
      "device",
      "display",
      "electronic",
      "imac",
      "interface",
      "lcd",
      "led",
      "monitor",
      "panel",
      "screen",
      "tech",
      "visual"
    ],
    "styles": [
      "solid"
    ],
    "label": "Display"
  },
  {
    "name": "disqus",
    "search": [
      "chat",
      "comments",
      "community",
      "discussion",
      "disqus",
      "forum",
      "messaging",
      "social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Disqus"
  },
  {
    "name": "divide",
    "search": [
      "arithmetic",
      "calculation",
      "divide",
      "divide symbol",
      "division",
      "division sign",
      "fraction",
      "math",
      "math operation",
      "math symbol",
      "operator",
      "quotient",
      "÷"
    ],
    "styles": [
      "solid"
    ],
    "label": "Divide"
  },
  {
    "name": "dna",
    "search": [
      "biologist",
      "biology",
      "chromosome",
      "dna",
      "double helix",
      "gene",
      "genetic",
      "genetics",
      "genome",
      "helix",
      "heredity",
      "life",
      "molecule",
      "protein",
      "science"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dna"
  },
  {
    "name": "dochub",
    "search": [
      "digital signature",
      "dochub",
      "document hub",
      "document management",
      "document signing",
      "e-signature",
      "pdf editor",
      "pdf signing",
      "pdf tools"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dochub"
  },
  {
    "name": "docker",
    "search": [
      "cloud",
      "container",
      "containers",
      "deployment",
      "devops",
      "docker",
      "image",
      "platform",
      "software",
      "virtualization"
    ],
    "styles": [
      "brands"
    ],
    "label": "Docker"
  },
  {
    "name": "dog",
    "search": [
      "animal",
      "bark",
      "canine",
      "companion",
      "dog",
      "domestic animal",
      "mammal",
      "pet",
      "pooch",
      "puppy",
      "woof"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dog"
  },
  {
    "name": "dolibarr",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Dolibarr"
  },
  {
    "name": "dollar-sign",
    "search": [
      "budget",
      "cash",
      "cost",
      "currency",
      "dollar",
      "dollar sign",
      "finance",
      "income",
      "investment",
      "money",
      "payment",
      "premium",
      "price",
      "revenue",
      "salary",
      "usd"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dollar Sign"
  },
  {
    "name": "dolly",
    "search": [
      "carry",
      "cart",
      "delivery",
      "dolly",
      "hand truck",
      "moving",
      "shipping",
      "transport",
      "trolley",
      "warehouse",
      "dolly-box"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dolly"
  },
  {
    "name": "dong-sign",
    "search": [
      "cash",
      "currency",
      "currency symbol",
      "dong",
      "finance",
      "money",
      "payment",
      "vietnam",
      "vietnamese currency"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dong Sign"
  },
  {
    "name": "door-closed",
    "search": [
      "access",
      "barrier",
      "closed",
      "door",
      "doorway",
      "entrance",
      "exit",
      "locked",
      "privacy",
      "secure"
    ],
    "styles": [
      "solid"
    ],
    "label": "Door Closed"
  },
  {
    "name": "door-open",
    "search": [
      "access",
      "door",
      "doorway",
      "entrance",
      "entry",
      "exit",
      "open",
      "open door",
      "passage",
      "welcome"
    ],
    "styles": [
      "solid"
    ],
    "label": "Door Open"
  },
  {
    "name": "dove",
    "search": [
      "bird",
      "dove",
      "flying",
      "freedom",
      "love",
      "nature",
      "peace",
      "symbol",
      "white bird",
      "wildlife"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dove"
  },
  {
    "name": "down-left-and-up-right-to-center",
    "search": [
      "center",
      "collapse",
      "compress",
      "contract",
      "fullscreen",
      "inward",
      "minimize",
      "reduce",
      "resize",
      "scale",
      "shrink",
      "size",
      "smaller",
      "zoom out",
      "compress-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Down Left And Up Right To Center"
  },
  {
    "name": "down-long",
    "search": [
      "arrow",
      "arrow-down",
      "arrow-pointing-down",
      "download",
      "download-arrow",
      "download-button",
      "downward",
      "long-arrow-down",
      "save",
      "long-arrow-alt-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Down Long"
  },
  {
    "name": "download",
    "search": [
      "arrow down",
      "download",
      "export",
      "get file",
      "hard drive",
      "import",
      "retrieve",
      "save",
      "transfer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Download"
  },
  {
    "name": "draft2digital",
    "search": [
      "author platform",
      "book distribution",
      "d2d",
      "digital publishing",
      "draft2digital",
      "ebook",
      "publishing",
      "self-publishing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Draft2digital"
  },
  {
    "name": "dragon",
    "search": [
      "Dungeons & Dragons",
      "creature",
      "d&d",
      "dnd",
      "dragon",
      "fairy tale",
      "fantasy",
      "fire",
      "legend",
      "lizard",
      "medieval",
      "monster",
      "mythical",
      "serpent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dragon"
  },
  {
    "name": "draw-polygon",
    "search": [
      "anchors",
      "drawing",
      "geometry",
      "graphic",
      "lines",
      "object",
      "path",
      "polygon",
      "shape",
      "vector",
      "vector-polygon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Draw Polygon"
  },
  {
    "name": "dribbble",
    "search": [
      "art",
      "community",
      "creative",
      "design",
      "designer",
      "dribbble",
      "dribble",
      "inspiration",
      "portfolio",
      "showcase",
      "social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dribbble"
  },
  {
    "name": "dropbox",
    "search": [
      "backup",
      "cloud drive",
      "cloud storage",
      "collaboration",
      "dropbox",
      "file hosting",
      "file sharing",
      "file sync",
      "online storage"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dropbox"
  },
  {
    "name": "droplet",
    "search": [
      "blood",
      "drip",
      "drop",
      "droplet",
      "fluid",
      "liquid",
      "moisture",
      "oil",
      "raindrop",
      "sweat",
      "tear",
      "water",
      "waterdrop",
      "tint"
    ],
    "styles": [
      "solid"
    ],
    "label": "Droplet"
  },
  {
    "name": "droplet-slash",
    "search": [
      "blocked",
      "cancel",
      "disabled",
      "drop",
      "droplet",
      "muted",
      "no drop",
      "no water",
      "off",
      "raindrop",
      "remove",
      "slash",
      "stop",
      "waterdrop",
      "tint-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Droplet Slash"
  },
  {
    "name": "drum",
    "search": [
      "band",
      "beat",
      "drum",
      "drummer",
      "drums",
      "drumsticks",
      "instrument",
      "kit",
      "music",
      "musical instrument",
      "percussion",
      "rhythm",
      "snare",
      "sound"
    ],
    "styles": [
      "solid"
    ],
    "label": "Drum"
  },
  {
    "name": "drum-steelpan",
    "search": [
      "Caribbean",
      "band",
      "calypso",
      "festival",
      "instrument",
      "music",
      "pan drum",
      "percussion",
      "sound",
      "steel drum",
      "steelpan",
      "tropical"
    ],
    "styles": [
      "solid"
    ],
    "label": "Drum Steelpan"
  },
  {
    "name": "drumstick-bite",
    "search": [
      "barbecue",
      "bite",
      "bone",
      "chicken",
      "dinner",
      "drumstick",
      "food",
      "grilled",
      "leg",
      "meat",
      "poultry",
      "snack",
      "turkey"
    ],
    "styles": [
      "solid"
    ],
    "label": "Drumstick Bite"
  },
  {
    "name": "drupal",
    "search": [
      "cms",
      "content management system",
      "drupal",
      "drupal cms",
      "open source",
      "php",
      "web development",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Drupal"
  },
  {
    "name": "dumbbell",
    "search": [
      "dumbbell",
      "exercise",
      "fitness",
      "gym",
      "lifting",
      "muscle",
      "sports",
      "strength",
      "training",
      "weight",
      "weightlifting",
      "workout"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dumbbell"
  },
  {
    "name": "dumpster",
    "search": [
      "bin",
      "commercial waste",
      "container",
      "dumpster",
      "dumpster bin",
      "garbage",
      "junk",
      "refuse",
      "rubbish",
      "trash",
      "trash container",
      "waste"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dumpster"
  },
  {
    "name": "dumpster-fire",
    "search": [
      "blaze",
      "burning",
      "chaotic",
      "crisis",
      "danger",
      "disaster",
      "dumpster",
      "emergency",
      "euphemism",
      "fire",
      "flames",
      "hot",
      "meltdown",
      "trash",
      "waste"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dumpster Fire"
  },
  {
    "name": "dungeon",
    "search": [
      "Dungeons & Dragons",
      "RPG",
      "castle",
      "d&d",
      "dnd",
      "door",
      "dungeon",
      "dungeon door",
      "entrance",
      "fantasy",
      "fortress",
      "gate",
      "medieval",
      "role-playing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Dungeon"
  },
  {
    "name": "duolingo",
    "search": [
      "app",
      "courses",
      "duolingo",
      "education",
      "foreign language",
      "language",
      "language learning",
      "learning",
      "owl",
      "study"
    ],
    "styles": [
      "brands"
    ],
    "label": "Duolingo"
  },
  {
    "name": "dyalog",
    "search": [
      "apl language",
      "dyalog",
      "dyalog brand",
      "dyalog logo",
      "dyalog software",
      "programming language",
      "software company"
    ],
    "styles": [
      "brands"
    ],
    "label": "Dyalog"
  },
  {
    "name": "e",
    "search": [
      "alphabet e",
      "capital e",
      "character e",
      "e symbol",
      "latin letter e",
      "letter e",
      "lowercase e"
    ],
    "styles": [
      "solid"
    ],
    "label": "E"
  },
  {
    "name": "ear-deaf",
    "search": [
      "accessibility",
      "deaf",
      "disability",
      "ear",
      "hearing impaired",
      "hearing loss",
      "mute",
      "no sound",
      "sign language",
      "deafness",
      "hard-of-hearing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ear Deaf"
  },
  {
    "name": "ear-listen",
    "search": [
      "amplify",
      "audio",
      "deaf",
      "ear",
      "earphone",
      "headphone",
      "headset",
      "hearing",
      "hearing aid",
      "listen",
      "listen closely",
      "sound",
      "volume",
      "assistive-listening-systems"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ear Listen"
  },
  {
    "name": "earlybirds",
    "search": [
      "Early Birds",
      "calendar",
      "earlybirds",
      "earlybirds app",
      "productivity",
      "scheduling",
      "task planning",
      "team collaboration",
      "time management"
    ],
    "styles": [
      "brands"
    ],
    "label": "Earlybirds"
  },
  {
    "name": "earth-africa",
    "search": [
      "africa",
      "continent",
      "earth",
      "geography",
      "global",
      "globe",
      "gps",
      "international",
      "localize",
      "location",
      "map",
      "place",
      "planet",
      "travel",
      "world",
      "globe-africa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Earth Africa"
  },
  {
    "name": "earth-americas",
    "search": [
      "america",
      "americas",
      "earth",
      "global",
      "globe",
      "gps",
      "language",
      "localize",
      "location",
      "map",
      "place",
      "planet",
      "translate",
      "travel",
      "world",
      "earth-america",
      "globe-americas"
    ],
    "styles": [
      "solid"
    ],
    "label": "Earth Americas"
  },
  {
    "name": "earth-asia",
    "search": [
      "asia",
      "australia",
      "earth",
      "global",
      "globe",
      "gps",
      "language",
      "localize",
      "location",
      "map",
      "place",
      "planet",
      "translate",
      "travel",
      "world",
      "globe-asia"
    ],
    "styles": [
      "solid"
    ],
    "label": "Earth Asia"
  },
  {
    "name": "earth-europe",
    "search": [
      "country",
      "earth",
      "europe",
      "global",
      "globe",
      "gps",
      "language",
      "localize",
      "location",
      "map",
      "place",
      "planet",
      "translate",
      "travel",
      "world",
      "globe-europe"
    ],
    "styles": [
      "solid"
    ],
    "label": "Earth Europe"
  },
  {
    "name": "earth-oceania",
    "search": [
      "australia",
      "continent",
      "country",
      "earth",
      "geography",
      "global",
      "globe",
      "island",
      "location",
      "map",
      "melanesia",
      "micronesia",
      "new zealand",
      "oceania",
      "pacific",
      "polynesia",
      "region",
      "travel",
      "world",
      "globe-oceania"
    ],
    "styles": [
      "solid"
    ],
    "label": "Earth Oceania"
  },
  {
    "name": "ebay",
    "search": [
      "auction",
      "buy",
      "classifieds",
      "ebay",
      "ecommerce",
      "marketplace",
      "online store",
      "retail",
      "sell",
      "shopping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ebay"
  },
  {
    "name": "edge",
    "search": [
      "browser",
      "edge",
      "ie",
      "internet",
      "microsoft",
      "microsoft edge",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Edge"
  },
  {
    "name": "edge-legacy",
    "search": [
      "browser",
      "edge",
      "internet",
      "legacy",
      "microsoft",
      "microsoft edge",
      "old edge",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Edge Legacy"
  },
  {
    "name": "egg",
    "search": [
      "baking",
      "breakfast",
      "chicken",
      "egg",
      "farm",
      "food",
      "fresh",
      "natural",
      "omelette",
      "oval",
      "poultry",
      "protein",
      "shell",
      "yolk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Egg"
  },
  {
    "name": "eject",
    "search": [
      "abort",
      "cancel",
      "cd",
      "disc",
      "discard",
      "eject",
      "eject button",
      "exit",
      "media",
      "remove",
      "stop",
      "unload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Eject"
  },
  {
    "name": "elementor",
    "search": [
      "cms",
      "drag and drop",
      "elementor",
      "frontend editor",
      "page builder",
      "plugin",
      "theme builder",
      "web design",
      "website builder",
      "wordpress"
    ],
    "styles": [
      "brands"
    ],
    "label": "Elementor"
  },
  {
    "name": "elevator",
    "search": [
      "accessibility",
      "building transport",
      "elevator",
      "elevator button",
      "elevator car",
      "elevator shaft",
      "hoist",
      "lift",
      "passenger lift",
      "people mover",
      "vertical transport",
      "wheelchair accessible"
    ],
    "styles": [
      "solid"
    ],
    "label": "Elevator"
  },
  {
    "name": "eleventy",
    "search": [
      "11ty",
      "SSG",
      "eleventy",
      "static site generator",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Eleventy"
  },
  {
    "name": "ellipsis",
    "search": [
      "actions",
      "dots",
      "dots menu",
      "ellipsis",
      "horizontal dots",
      "kebab",
      "menu",
      "more",
      "navigation",
      "options",
      "overflow",
      "settings",
      "three dots",
      "vertical dots",
      "ellipsis-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ellipsis"
  },
  {
    "name": "ellipsis-vertical",
    "search": [
      "dots",
      "kebab",
      "list",
      "menu",
      "more",
      "nav",
      "navigation",
      "options",
      "overflow",
      "reorder",
      "settings",
      "vertical dots",
      "ellipsis-v"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ellipsis Vertical"
  },
  {
    "name": "ello",
    "search": [
      "art",
      "community",
      "creative",
      "ello",
      "network",
      "platform",
      "social",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ello"
  },
  {
    "name": "ember",
    "search": [
      "ember",
      "emberjs",
      "framework",
      "frontend",
      "javascript",
      "js",
      "ui",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ember"
  },
  {
    "name": "empire",
    "search": [
      "empire",
      "film",
      "franchise",
      "galactic empire",
      "lucasfilm",
      "movie",
      "sci-fi",
      "star wars",
      "starwars"
    ],
    "styles": [
      "brands"
    ],
    "label": "Empire"
  },
  {
    "name": "envelope",
    "search": [
      "contact",
      "correspondence",
      "e-mail",
      "email",
      "envelope",
      "inbox",
      "letter",
      "mail",
      "message",
      "newsletter",
      "notification",
      "postal",
      "receive",
      "send",
      "support"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Envelope"
  },
  {
    "name": "envelope-circle-check",
    "search": [
      "approved",
      "check",
      "confirmed",
      "delivered",
      "email",
      "envelope",
      "mail",
      "ok",
      "okay",
      "read",
      "sent",
      "success",
      "validated",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "Envelope Circle Check"
  },
  {
    "name": "envelope-open",
    "search": [
      "communication",
      "correspondence",
      "e-mail",
      "email",
      "inbox",
      "letter",
      "mail",
      "message",
      "newsletter",
      "notification",
      "offer",
      "open mail",
      "support"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Envelope Open"
  },
  {
    "name": "envelope-open-text",
    "search": [
      "communication",
      "correspondence",
      "document",
      "e-mail",
      "email",
      "inbox",
      "letter",
      "mail",
      "message",
      "newsletter",
      "notification",
      "open mail",
      "reading mail",
      "support",
      "update"
    ],
    "styles": [
      "solid"
    ],
    "label": "Envelope Open Text"
  },
  {
    "name": "envelopes-bulk",
    "search": [
      "bulk mail",
      "correspondence",
      "envelopes",
      "letters",
      "mail",
      "mailing",
      "newsletter",
      "package",
      "post office",
      "postal",
      "send",
      "shipment",
      "usps",
      "mail-bulk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Envelopes Bulk"
  },
  {
    "name": "envira",
    "search": [
      "envira",
      "envira gallery",
      "gallery",
      "image",
      "leaf",
      "photo",
      "wordpress"
    ],
    "styles": [
      "brands"
    ],
    "label": "Envira"
  },
  {
    "name": "equals",
    "search": [
      "arithmetic",
      "balance",
      "comparison",
      "equal sign",
      "equal to",
      "equals",
      "equals sign",
      "equation",
      "equivalence",
      "match",
      "math"
    ],
    "styles": [
      "solid"
    ],
    "label": "Equals"
  },
  {
    "name": "eraser",
    "search": [
      "art",
      "clean",
      "correction",
      "delete",
      "drawing",
      "erase",
      "pencil",
      "remove",
      "rubber",
      "wipe"
    ],
    "styles": [
      "solid"
    ],
    "label": "Eraser"
  },
  {
    "name": "erlang",
    "search": [
      "concurrency",
      "development",
      "erlang",
      "functional",
      "language",
      "programming",
      "software",
      "telecom"
    ],
    "styles": [
      "brands"
    ],
    "label": "Erlang"
  },
  {
    "name": "ethereum",
    "search": [
      "blockchain",
      "crypto",
      "cryptocurrency",
      "defi",
      "digital currency",
      "eth",
      "ether",
      "ethereum",
      "smart contract",
      "token"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ethereum"
  },
  {
    "name": "ethernet",
    "search": [
      "cable",
      "cat5",
      "cat6",
      "connection",
      "ethernet",
      "ethernet cable",
      "ethernet port",
      "hardware",
      "internet",
      "lan",
      "network",
      "network cable",
      "rj45",
      "wired",
      "wired connection"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ethernet"
  },
  {
    "name": "etsy",
    "search": [
      "artisan",
      "crafts",
      "creative goods",
      "ecommerce",
      "etsy",
      "etsy shop",
      "handmade",
      "marketplace",
      "online store",
      "vintage"
    ],
    "styles": [
      "brands"
    ],
    "label": "Etsy"
  },
  {
    "name": "euro-sign",
    "search": [
      "cash",
      "currency",
      "euro",
      "euro currency",
      "euro sign",
      "european currency",
      "financial",
      "money",
      "payment",
      "symbol",
      "eur"
    ],
    "styles": [
      "solid"
    ],
    "label": "Euro Sign"
  },
  {
    "name": "evernote",
    "search": [
      "cloud notes",
      "digital notebook",
      "evernote",
      "memo",
      "note",
      "notebook",
      "notes",
      "organization",
      "productivity",
      "reminder"
    ],
    "styles": [
      "brands"
    ],
    "label": "Evernote"
  },
  {
    "name": "exclamation",
    "search": [
      "alert",
      "attention",
      "caution",
      "danger",
      "emphasis",
      "error",
      "exclamation",
      "exclamation mark",
      "important",
      "notice",
      "notification",
      "notify",
      "problem",
      "punctuation",
      "required",
      "symbol",
      "urgent",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Exclamation"
  },
  {
    "name": "expand",
    "search": [
      "arrows",
      "bigger",
      "enlarge",
      "expand",
      "fullscreen",
      "fullscreen mode",
      "increase",
      "maximize",
      "open",
      "resize",
      "scale",
      "stretch",
      "viewfinder",
      "zoom"
    ],
    "styles": [
      "solid"
    ],
    "label": "Expand"
  },
  {
    "name": "expeditedssl",
    "search": [
      "certificate authority",
      "encryption",
      "expeditedssl",
      "https",
      "security",
      "ssl",
      "ssl certificate",
      "ssl provider",
      "web security"
    ],
    "styles": [
      "brands"
    ],
    "label": "Expeditedssl"
  },
  {
    "name": "explosion",
    "search": [
      "bang",
      "blast",
      "blast-off",
      "boom",
      "burst",
      "crash",
      "detonation",
      "eruption",
      "explosion",
      "impact",
      "shockwave"
    ],
    "styles": [
      "solid"
    ],
    "label": "Explosion"
  },
  {
    "name": "eye",
    "search": [
      "eye",
      "focus",
      "glimpse",
      "look",
      "observe",
      "peek",
      "see",
      "sight",
      "stare",
      "view",
      "visible",
      "vision",
      "watch"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Eye"
  },
  {
    "name": "eye-dropper",
    "search": [
      "color",
      "dropper",
      "eyedropper",
      "eyedropper-tool",
      "paint",
      "pick",
      "pipette",
      "sample",
      "select",
      "tool",
      "eye-dropper-empty"
    ],
    "styles": [
      "solid"
    ],
    "label": "Eye Dropper"
  },
  {
    "name": "eye-low-vision",
    "search": [
      "accessibility",
      "blind",
      "disability",
      "eye",
      "eye disability",
      "impaired vision",
      "low vision",
      "sight",
      "vision loss",
      "visual impairment",
      "low-vision"
    ],
    "styles": [
      "solid"
    ],
    "label": "Eye Low Vision"
  },
  {
    "name": "eye-slash",
    "search": [
      "blocked",
      "conceal",
      "disable",
      "eye",
      "hidden",
      "hide",
      "invisible",
      "no-view",
      "obscured",
      "privacy",
      "privacy-mode",
      "security",
      "toggle",
      "unseen"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Eye Slash"
  },
  {
    "name": "f",
    "search": [
      "alphabet f",
      "character f",
      "f glyph",
      "f symbol",
      "latin letter f",
      "letter",
      "letter f"
    ],
    "styles": [
      "solid"
    ],
    "label": "F"
  },
  {
    "name": "face-angry",
    "search": [
      "angry",
      "annoyed",
      "disapprove",
      "displeased",
      "emoticon",
      "emotion",
      "face",
      "frowning",
      "frustrated",
      "glare",
      "mad",
      "rage",
      "upset"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Angry"
  },
  {
    "name": "face-dizzy",
    "search": [
      "confused",
      "dazed",
      "dizzy",
      "dizzy face",
      "emoticon",
      "face",
      "faint",
      "sick",
      "unwell",
      "woozy",
      "woozy face"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Dizzy"
  },
  {
    "name": "face-flushed",
    "search": [
      "bashful",
      "blushing",
      "embarrassed",
      "emoticon",
      "face",
      "flushed",
      "overwhelmed",
      "red-faced",
      "shy",
      "surprised"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Flushed"
  },
  {
    "name": "face-frown",
    "search": [
      "disappointed",
      "disapprove",
      "displeased",
      "emoticon",
      "face",
      "frown",
      "frowning face",
      "negative",
      "sad",
      "unhappy",
      "unhappy emoji",
      "unhappy face"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Frown"
  },
  {
    "name": "face-frown-open",
    "search": [
      "disappointed",
      "disapprove",
      "displeased",
      "emoticon",
      "expression",
      "face",
      "frown",
      "negative",
      "open mouth",
      "sad",
      "unhappy",
      "upset",
      "frown-open"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Frown Open"
  },
  {
    "name": "face-grimace",
    "search": [
      "anxious",
      "awkward",
      "cringe",
      "emoticon",
      "expression",
      "face",
      "grimace",
      "grimacing face",
      "nervous",
      "teeth",
      "uncomfortable",
      "uneasy",
      "worried"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grimace"
  },
  {
    "name": "face-grin",
    "search": [
      "amusement",
      "cheerful",
      "emoji",
      "expression",
      "face",
      "grin",
      "grinning",
      "happy",
      "joy",
      "laugh",
      "pleased",
      "smile"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin"
  },
  {
    "name": "face-grin-beam",
    "search": [
      "beam",
      "cheerful",
      "delighted",
      "emoticon",
      "eyes closed",
      "face",
      "grin",
      "happy",
      "joy",
      "laugh",
      "open mouth",
      "smile",
      "smiling face",
      "grin-beam"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Beam"
  },
  {
    "name": "face-grin-beam-sweat",
    "search": [
      "anxious",
      "awkward",
      "beam",
      "embarrassed",
      "emoticon",
      "face",
      "grin",
      "nervous",
      "relief",
      "smile",
      "sweat",
      "uncomfortable",
      "grin-beam-sweat"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Beam Sweat"
  },
  {
    "name": "face-grin-hearts",
    "search": [
      "admiration",
      "adoration",
      "affection",
      "crush",
      "emoji",
      "emoticon",
      "face",
      "heart-eyes",
      "infatuation",
      "love",
      "smile",
      "smiling",
      "grin-hearts"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Hearts"
  },
  {
    "name": "face-grin-squint",
    "search": [
      "amusement",
      "emoticon",
      "face",
      "grin",
      "happy",
      "joy",
      "laugh",
      "laughing",
      "playful",
      "satisfied",
      "smile",
      "squint",
      "grin-squint"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Squint"
  },
  {
    "name": "face-grin-squint-tears",
    "search": [
      "emoji",
      "face",
      "funny",
      "grin",
      "happy",
      "humor",
      "joy",
      "laugh",
      "laughing",
      "rofl",
      "rolling on the floor laughing",
      "smile",
      "squint",
      "tears",
      "grin-squint-tears"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Squint Tears"
  },
  {
    "name": "face-grin-stars",
    "search": [
      "amazed",
      "celebrity",
      "emoticon",
      "excited",
      "face",
      "grin",
      "happy",
      "impressed",
      "joyful",
      "smiling",
      "star",
      "star-struck",
      "starry-eyed",
      "vip",
      "grin-stars"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Stars"
  },
  {
    "name": "face-grin-tears",
    "search": [
      "LOL",
      "crying with laughter",
      "emoji",
      "face",
      "funny",
      "grin",
      "happy",
      "joy",
      "laugh",
      "laughing",
      "smile",
      "tear",
      "tears of joy",
      "grin-tears"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Tears"
  },
  {
    "name": "face-grin-tongue",
    "search": [
      "cheeky",
      "emoji",
      "face",
      "funny",
      "goofy",
      "grin",
      "joking",
      "laugh",
      "lighthearted",
      "playful",
      "silly",
      "teasing",
      "tongue",
      "grin-tongue"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Tongue"
  },
  {
    "name": "face-grin-tongue-squint",
    "search": [
      "emoji",
      "face",
      "funny",
      "goofy",
      "grin",
      "joking",
      "laugh",
      "playful",
      "silly",
      "silly face",
      "squint",
      "teasing",
      "tongue",
      "grin-tongue-squint"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Tongue Squint"
  },
  {
    "name": "face-grin-tongue-wink",
    "search": [
      "LOL",
      "cheeky",
      "emoji",
      "emoticon",
      "face",
      "funny",
      "grin",
      "joke",
      "laugh",
      "playful",
      "silly",
      "teasing",
      "tongue",
      "wink",
      "winking face",
      "grin-tongue-wink"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Tongue Wink"
  },
  {
    "name": "face-grin-wide",
    "search": [
      "big eyes",
      "cheerful",
      "emoticon",
      "excited",
      "face",
      "grin",
      "happy",
      "joyful",
      "laugh",
      "open mouth",
      "smile",
      "wide grin",
      "grin-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Wide"
  },
  {
    "name": "face-grin-wink",
    "search": [
      "cheeky",
      "emoticon",
      "face",
      "flirt",
      "grin",
      "happy",
      "mischievous",
      "playful",
      "smile",
      "wink",
      "grin-wink"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Grin Wink"
  },
  {
    "name": "face-kiss",
    "search": [
      "affection",
      "beso",
      "blowing a kiss",
      "emoji",
      "face",
      "flirt",
      "hug and kiss",
      "kiss",
      "kissing face",
      "love",
      "romantic",
      "smooch"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Kiss"
  },
  {
    "name": "face-kiss-beam",
    "search": [
      "affection",
      "blowing kiss",
      "emoji",
      "emoticon",
      "eyes closed",
      "face",
      "happy",
      "kiss",
      "kissing face",
      "love",
      "smile",
      "smooch",
      "kiss-beam"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Kiss Beam"
  },
  {
    "name": "face-kiss-wink-heart",
    "search": [
      "affection",
      "blowing a kiss",
      "emoji",
      "emoticon",
      "face",
      "flirt",
      "heart",
      "kiss",
      "love",
      "smooch",
      "wink",
      "kiss-wink-heart"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Kiss Wink Heart"
  },
  {
    "name": "face-laugh",
    "search": [
      "amusement",
      "chuckle",
      "emoji",
      "face",
      "funny",
      "grin",
      "happy",
      "humor",
      "joy",
      "laugh",
      "laughter",
      "smile"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Laugh"
  },
  {
    "name": "face-laugh-beam",
    "search": [
      "amusement",
      "beaming face",
      "cheerful",
      "emoji",
      "fun",
      "grin",
      "happy",
      "humor",
      "joy",
      "laugh",
      "laughing face",
      "laughter",
      "smile",
      "smiling eyes",
      "laugh-beam"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Laugh Beam"
  },
  {
    "name": "face-laugh-squint",
    "search": [
      "LOL",
      "amused",
      "emoticon",
      "face",
      "funny",
      "grin",
      "happy",
      "joy",
      "laugh",
      "laughing",
      "smile",
      "squint",
      "laugh-squint"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Laugh Squint"
  },
  {
    "name": "face-laugh-wink",
    "search": [
      "LOL",
      "emoticon",
      "face",
      "funny",
      "happy",
      "humor",
      "joking",
      "laugh",
      "playful",
      "smile",
      "wink",
      "laugh-wink"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Laugh Wink"
  },
  {
    "name": "face-meh",
    "search": [
      "apathetic",
      "bland",
      "deadpan",
      "default",
      "emoticon",
      "emotion",
      "expression",
      "face",
      "indifferent",
      "meh",
      "neutral",
      "neutral face",
      "rating",
      "unamused",
      "unimpressed"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Meh"
  },
  {
    "name": "face-meh-blank",
    "search": [
      "blank",
      "deadpan",
      "emotionless",
      "expressionless",
      "face",
      "indifferent",
      "meh",
      "neutral",
      "no mouth",
      "quiet",
      "silent",
      "stoic",
      "unimpressed",
      "meh-blank"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Meh Blank"
  },
  {
    "name": "face-rolling-eyes",
    "search": [
      "annoyed",
      "dismissive",
      "emoji",
      "exasperated",
      "expression",
      "eye roll",
      "eyeroll",
      "face",
      "reaction",
      "rolling eyes",
      "sarcastic",
      "unimpressed",
      "meh-rolling-eyes"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Rolling Eyes"
  },
  {
    "name": "face-sad-cry",
    "search": [
      "crying",
      "emoticon",
      "emotional",
      "face",
      "sad face",
      "sobbing",
      "tearful",
      "tears",
      "unhappy",
      "upset",
      "sad-cry"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Sad Cry"
  },
  {
    "name": "face-sad-tear",
    "search": [
      "crying",
      "distress",
      "emoticon",
      "emotional",
      "face",
      "grief",
      "sad",
      "sorrow",
      "tear",
      "tears",
      "unhappy",
      "upset",
      "sad-tear"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Sad Tear"
  },
  {
    "name": "face-smile",
    "search": [
      "approve",
      "cheerful",
      "content",
      "emoticon",
      "face",
      "friendly",
      "happy",
      "joy",
      "pleased",
      "positive",
      "satisfied",
      "slightly smiling face",
      "smile"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Smile"
  },
  {
    "name": "face-smile-beam",
    "search": [
      "beaming",
      "blush",
      "cheerful",
      "delighted",
      "emoticon",
      "face",
      "grin",
      "happiness",
      "happy",
      "joyful",
      "pleased",
      "positive",
      "smile",
      "smiling",
      "smile-beam"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Smile Beam"
  },
  {
    "name": "face-smile-wink",
    "search": [
      "cheeky",
      "emoticon",
      "face",
      "flirt",
      "fun",
      "happy",
      "mischievous",
      "playful",
      "smile",
      "teasing",
      "wink",
      "winking face",
      "smile-wink"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Smile Wink"
  },
  {
    "name": "face-surprise",
    "search": [
      "astonished",
      "emoji",
      "expression",
      "face",
      "open mouth",
      "reaction",
      "shocked",
      "startled",
      "surprised",
      "wow",
      "surprise"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Surprise"
  },
  {
    "name": "face-tired",
    "search": [
      "drained",
      "emoticon",
      "exhausted",
      "face",
      "fatigued",
      "frustrated",
      "grumpy",
      "sleepy",
      "tired",
      "upset",
      "weary",
      "worn out"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Face Tired"
  },
  {
    "name": "facebook",
    "search": [
      "facebook",
      "facebook-official",
      "fb",
      "meta",
      "social media",
      "social network",
      "social platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Facebook"
  },
  {
    "name": "facebook-f",
    "search": [
      "facebook",
      "facebook logo",
      "fb",
      "meta",
      "social",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Facebook F"
  },
  {
    "name": "facebook-messenger",
    "search": [
      "chat",
      "facebook",
      "fb",
      "instant messaging",
      "message",
      "messenger",
      "messenger app",
      "social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Facebook Messenger"
  },
  {
    "name": "fan",
    "search": [
      "air",
      "airflow",
      "blade",
      "blower",
      "breeze",
      "ceiling fan",
      "cool air",
      "cooling",
      "electric fan",
      "fan",
      "hot air",
      "ventilation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fan"
  },
  {
    "name": "fantasy-flight-games",
    "search": [
      "Dungeons & Dragons",
      "FFG",
      "Fantasy Flight Games",
      "RPG",
      "board games",
      "card games",
      "d&d",
      "dnd",
      "fantasy",
      "role-playing games",
      "strategy games",
      "tabletop games"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fantasy Flight Games"
  },
  {
    "name": "faucet",
    "search": [
      "bathroom",
      "drinking",
      "drip",
      "household",
      "hygiene",
      "kitchen",
      "plumbing",
      "potable",
      "potable water",
      "sanitation",
      "sink",
      "tap",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Faucet"
  },
  {
    "name": "faucet-drip",
    "search": [
      "bathroom",
      "drinking",
      "drip",
      "faucet",
      "household",
      "hygiene",
      "kitchen",
      "leak",
      "plumbing",
      "potable",
      "potable water",
      "sanitation",
      "sink",
      "tap",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Faucet Drip"
  },
  {
    "name": "fax",
    "search": [
      "business",
      "communication",
      "copy",
      "document",
      "facsimile",
      "fax",
      "fax machine",
      "message",
      "office",
      "send",
      "transmit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fax"
  },
  {
    "name": "feather",
    "search": [
      "bird",
      "delicate",
      "feather",
      "flight",
      "light",
      "pen",
      "plumage",
      "plume",
      "quill",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Feather"
  },
  {
    "name": "feather-pointed",
    "search": [
      "bird",
      "calligraphy",
      "feather",
      "ink",
      "light",
      "pen",
      "plume",
      "plume feather",
      "plume pen",
      "quill",
      "writing",
      "feather-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Feather Pointed"
  },
  {
    "name": "fedex",
    "search": [
      "FedEx",
      "Federal Express",
      "courier",
      "delivery",
      "express",
      "freight",
      "logistics",
      "package",
      "shipping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fedex"
  },
  {
    "name": "fediverse",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Fediverse"
  },
  {
    "name": "fedora",
    "search": [
      "distribution",
      "distro",
      "fedora",
      "linux",
      "open source",
      "operating system",
      "os",
      "red hat",
      "rpm"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fedora"
  },
  {
    "name": "ferry",
    "search": [
      "barge",
      "boat",
      "commute",
      "crossing",
      "ferry",
      "ferryboat",
      "passenger",
      "ship",
      "transport",
      "travel",
      "vehicle",
      "watercraft"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ferry"
  },
  {
    "name": "figma",
    "search": [
      "app",
      "collaboration",
      "design",
      "figma",
      "interface",
      "prototyping",
      "ui",
      "ux",
      "vector",
      "webdesign"
    ],
    "styles": [
      "brands"
    ],
    "label": "Figma"
  },
  {
    "name": "file",
    "search": [
      "blank",
      "cv",
      "document",
      "file",
      "form",
      "new",
      "page",
      "page facing up",
      "paper",
      "pdf",
      "report",
      "resume",
      "sheet",
      "text"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File"
  },
  {
    "name": "file-arrow-down",
    "search": [
      "archive",
      "arrow-down",
      "document",
      "download",
      "export",
      "file",
      "import",
      "insert",
      "save",
      "upload",
      "file-download"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Arrow Down"
  },
  {
    "name": "file-arrow-up",
    "search": [
      "arrow-up",
      "document",
      "export",
      "file",
      "import",
      "page",
      "save",
      "send",
      "update",
      "upgrade",
      "upload",
      "file-upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Arrow Up"
  },
  {
    "name": "file-audio",
    "search": [
      "audio",
      "document",
      "file",
      "mp3",
      "music",
      "play",
      "recording",
      "sound",
      "track",
      "waveform"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Audio"
  },
  {
    "name": "file-circle-check",
    "search": [
      "approved",
      "check",
      "checkmark",
      "complete",
      "confirm",
      "document",
      "done",
      "file",
      "ok",
      "okay",
      "paper",
      "success",
      "validated",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Check"
  },
  {
    "name": "file-circle-exclamation",
    "search": [
      "alert",
      "document",
      "error",
      "exclamation",
      "failed",
      "file",
      "issue",
      "paper",
      "problem",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Exclamation"
  },
  {
    "name": "file-circle-minus",
    "search": [
      "cancel",
      "circle",
      "delete",
      "discard",
      "document",
      "erase",
      "file",
      "file-remove",
      "minus",
      "paper",
      "remove",
      "subtract"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Minus"
  },
  {
    "name": "file-circle-plus",
    "search": [
      "add",
      "blank",
      "circle",
      "create",
      "document",
      "file",
      "insert",
      "new",
      "page",
      "paper",
      "pdf",
      "plus",
      "sheet",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Plus"
  },
  {
    "name": "file-circle-question",
    "search": [
      "document",
      "file",
      "file-help",
      "file-question",
      "help",
      "info",
      "inquiry",
      "paper",
      "question",
      "support",
      "unknown"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Question"
  },
  {
    "name": "file-circle-xmark",
    "search": [
      "cancel",
      "close",
      "cross",
      "delete",
      "document",
      "error",
      "file",
      "invalid",
      "no",
      "paper",
      "reject",
      "remove",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Circle Xmark"
  },
  {
    "name": "file-code",
    "search": [
      "code",
      "css",
      "development",
      "document",
      "file",
      "html",
      "markup",
      "mysql",
      "programming",
      "script",
      "sql"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Code"
  },
  {
    "name": "file-contract",
    "search": [
      "agreement",
      "binding",
      "contract",
      "deal",
      "document",
      "file",
      "form",
      "legal",
      "paperwork",
      "signature",
      "terms"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Contract"
  },
  {
    "name": "file-csv",
    "search": [
      "comma-separated",
      "csv",
      "data",
      "document",
      "export",
      "file",
      "import",
      "spreadsheet",
      "table",
      "values"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Csv"
  },
  {
    "name": "file-excel",
    "search": [
      "csv",
      "data",
      "document",
      "excel",
      "microsoft excel",
      "numbers",
      "sheet",
      "spreadsheet",
      "table",
      "workbook",
      "xls",
      "xlsx"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Excel"
  },
  {
    "name": "file-export",
    "search": [
      "document",
      "download",
      "export",
      "file",
      "output",
      "save",
      "send",
      "share",
      "transfer",
      "upload",
      "arrow-right-from-file"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Export"
  },
  {
    "name": "file-fragment",
    "search": [
      "block",
      "chunk",
      "data",
      "document",
      "file",
      "fragment",
      "incomplete",
      "partial",
      "piece",
      "segment"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Fragment"
  },
  {
    "name": "file-half-dashed",
    "search": [
      "dashed",
      "data",
      "document",
      "file",
      "form",
      "fragment",
      "incomplete",
      "outline",
      "partial",
      "piece",
      "sheet"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Half Dashed"
  },
  {
    "name": "file-image",
    "search": [
      "document",
      "document with image",
      "file",
      "graphic",
      "image",
      "image file",
      "img",
      "jpg",
      "photo",
      "photo file",
      "picture",
      "picture file",
      "png"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Image"
  },
  {
    "name": "file-import",
    "search": [
      "add",
      "bring in",
      "document",
      "file",
      "import",
      "input",
      "insert",
      "load",
      "transfer",
      "upload",
      "arrow-right-to-file"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Import"
  },
  {
    "name": "file-invoice",
    "search": [
      "account",
      "bill",
      "billing",
      "charge",
      "document",
      "expense",
      "financial",
      "invoice",
      "payment",
      "receipt",
      "statement",
      "transaction"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Invoice"
  },
  {
    "name": "file-invoice-dollar",
    "search": [
      "$",
      "accounting",
      "bill",
      "charge",
      "cost",
      "document",
      "dollar",
      "earnings",
      "finance",
      "invoice",
      "money",
      "payment",
      "receipt",
      "revenue",
      "salary",
      "usd"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Invoice Dollar"
  },
  {
    "name": "file-lines",
    "search": [
      "document",
      "file",
      "file-text",
      "form",
      "invoice",
      "new document",
      "page",
      "paper",
      "pdf",
      "report",
      "sheet",
      "text",
      "file-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Lines"
  },
  {
    "name": "file-medical",
    "search": [
      "chart",
      "clinic",
      "document",
      "file",
      "health",
      "healthcare",
      "history",
      "hospital",
      "medical",
      "patient",
      "prescription",
      "record",
      "report"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Medical"
  },
  {
    "name": "file-pdf",
    "search": [
      "acrobat",
      "attachment",
      "document",
      "ebook",
      "file",
      "pdf",
      "portable document format",
      "preview",
      "report",
      "save"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Pdf"
  },
  {
    "name": "file-pen",
    "search": [
      "compose",
      "document",
      "draft",
      "edit",
      "file",
      "memo",
      "modify",
      "note",
      "pen",
      "pencil",
      "text",
      "update",
      "write",
      "file-edit"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Pen"
  },
  {
    "name": "file-powerpoint",
    "search": [
      "deck",
      "document",
      "file",
      "keynote",
      "microsoft",
      "office",
      "powerpoint",
      "ppt",
      "presentation",
      "slide",
      "slideshow"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Powerpoint"
  },
  {
    "name": "file-prescription",
    "search": [
      "document",
      "drugs",
      "healthcare",
      "medical",
      "medication",
      "medicine",
      "pharmacy",
      "prescription",
      "rx",
      "script",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Prescription"
  },
  {
    "name": "file-shield",
    "search": [
      "antivirus",
      "data",
      "defense",
      "document",
      "file",
      "locked",
      "privacy",
      "protect",
      "protection",
      "safe",
      "safeguard",
      "safety",
      "secure",
      "security",
      "shield"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Shield"
  },
  {
    "name": "file-signature",
    "search": [
      "John Hancock",
      "approval",
      "autograph",
      "contract",
      "document",
      "endorsement",
      "handwriting",
      "name",
      "sign",
      "signature"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Signature"
  },
  {
    "name": "file-video",
    "search": [
      "clip",
      "file",
      "film",
      "footage",
      "m4v",
      "media",
      "movie",
      "mp4",
      "play",
      "playback",
      "recording",
      "video"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Video"
  },
  {
    "name": "file-waveform",
    "search": [
      "audio",
      "data",
      "document",
      "file",
      "music",
      "recording",
      "signal",
      "sound",
      "track",
      "wave",
      "waveform",
      "file-medical-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "File Waveform"
  },
  {
    "name": "file-word",
    "search": [
      "doc",
      "document",
      "editable",
      "file",
      "letter",
      "office",
      "page",
      "paper",
      "report",
      "text",
      "word",
      "word processing",
      "writing"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Word"
  },
  {
    "name": "file-zipper",
    "search": [
      ".zip",
      "archive",
      "archive file",
      "bundle",
      "compress",
      "compressed",
      "compression",
      "download",
      "extractor",
      "file",
      "folder",
      "packed",
      "packing",
      "zip",
      "zipped file",
      "file-archive"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "File Zipper"
  },
  {
    "name": "files-pinwheel",
    "search": [
      "archive",
      "data",
      "document",
      "file manager",
      "file organization",
      "files",
      "folder",
      "pinwheel",
      "rotate",
      "storage",
      "sync"
    ],
    "styles": [
      "brands"
    ],
    "label": "Files Pinwheel"
  },
  {
    "name": "fill",
    "search": [
      "bucket",
      "bucket fill",
      "color fill",
      "coloring",
      "fill",
      "paint",
      "paint bucket",
      "paint can",
      "paint tool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fill"
  },
  {
    "name": "fill-drip",
    "search": [
      "bucket",
      "color",
      "drip",
      "drop",
      "liquid",
      "paint",
      "paint bucket",
      "paint drip",
      "paint spill",
      "pouring",
      "spill"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fill Drip"
  },
  {
    "name": "film",
    "search": [
      "cinema",
      "clip",
      "film",
      "film strip",
      "footage",
      "frames",
      "media",
      "movie",
      "movie reel",
      "projector",
      "recording",
      "video",
      "film-alt",
      "film-simple"
    ],
    "styles": [
      "solid"
    ],
    "label": "Film"
  },
  {
    "name": "filter",
    "search": [
      "adjust",
      "criteria",
      "filter",
      "funnel",
      "narrow",
      "options",
      "refine",
      "selection",
      "settings",
      "sort"
    ],
    "styles": [
      "solid"
    ],
    "label": "Filter"
  },
  {
    "name": "filter-circle-dollar",
    "search": [
      "cost",
      "dollar",
      "filter",
      "finance",
      "money",
      "options",
      "payment",
      "premium",
      "price",
      "sort",
      "funnel-dollar"
    ],
    "styles": [
      "solid"
    ],
    "label": "Filter Circle Dollar"
  },
  {
    "name": "filter-circle-xmark",
    "search": [
      "block",
      "cancel",
      "clear",
      "close",
      "delete",
      "erase",
      "filter",
      "funnel",
      "options",
      "remove",
      "reset",
      "stop",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Filter Circle Xmark"
  },
  {
    "name": "fingerprint",
    "search": [
      "authentication",
      "biometric",
      "fingerprint",
      "id",
      "identification",
      "lock",
      "privacy",
      "security",
      "touch",
      "unique",
      "unlock"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fingerprint"
  },
  {
    "name": "fire",
    "search": [
      "blaze",
      "burn",
      "burning",
      "campfire",
      "fire",
      "flame",
      "flame icon",
      "flame symbol",
      "heat",
      "hot",
      "ignition",
      "popular",
      "spark",
      "tool",
      "wildfire"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fire"
  },
  {
    "name": "fire-burner",
    "search": [
      "burner",
      "burner flame",
      "cook",
      "cooking",
      "cooktop",
      "fire",
      "flame",
      "gas",
      "heat",
      "hob",
      "kitchen",
      "range",
      "stove"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fire Burner"
  },
  {
    "name": "fire-extinguisher",
    "search": [
      "blaze",
      "burn",
      "emergency",
      "extinguisher",
      "fire",
      "fire extinguisher",
      "firefighting",
      "flame",
      "heat",
      "hot",
      "put out",
      "quench",
      "rescue",
      "safety",
      "smoke"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fire Extinguisher"
  },
  {
    "name": "fire-flame-curved",
    "search": [
      "blaze",
      "burn",
      "burning",
      "fire",
      "fire hazard",
      "flame",
      "flame icon",
      "flame symbol",
      "heat",
      "hot",
      "ignition",
      "popular",
      "wildfire",
      "fire-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fire Flame Curved"
  },
  {
    "name": "fire-flame-simple",
    "search": [
      "blaze",
      "burn",
      "caliente",
      "energy",
      "fire",
      "flame",
      "gas",
      "heat",
      "hot",
      "ignition",
      "warm"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fire Flame Simple"
  },
  {
    "name": "firefox",
    "search": [
      "browser",
      "browser icon",
      "firefox",
      "firefox browser",
      "internet",
      "mozilla",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Firefox"
  },
  {
    "name": "firefox-browser",
    "search": [
      "browser",
      "browser icon",
      "firefox",
      "internet",
      "mozilla",
      "web",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Firefox Browser"
  },
  {
    "name": "first-order",
    "search": [
      "1st order",
      "first order",
      "hierarchy",
      "primary",
      "priority",
      "ranking",
      "top level"
    ],
    "styles": [
      "brands"
    ],
    "label": "First Order"
  },
  {
    "name": "first-order-alt",
    "search": [
      "alt",
      "alternative",
      "brand",
      "first order",
      "first-order",
      "logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "First Order Alt"
  },
  {
    "name": "firstdraft",
    "search": [
      "content creation",
      "document",
      "draft",
      "first draft",
      "firstdraft",
      "publishing",
      "writing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Firstdraft"
  },
  {
    "name": "fish",
    "search": [
      "Pisces",
      "animal",
      "aquarium",
      "aquatic",
      "fish",
      "fishing",
      "goldfish",
      "marine",
      "ocean",
      "pet",
      "seafood",
      "swimming",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fish"
  },
  {
    "name": "fish-fins",
    "search": [
      "Pisces",
      "aquatic",
      "fins",
      "fish",
      "fishing",
      "marine",
      "ocean",
      "seafood",
      "swim",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Fish Fins"
  },
  {
    "name": "flag",
    "search": [
      "alert",
      "banner",
      "country",
      "flag",
      "marker",
      "nation",
      "notification",
      "notify",
      "pennant",
      "pole",
      "report",
      "signal",
      "symbol",
      "waving"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Flag"
  },
  {
    "name": "flag-checkered",
    "search": [
      "checkered",
      "chequered",
      "competition",
      "end",
      "finish",
      "flag",
      "flag icon",
      "flagpole",
      "motorsport",
      "race",
      "race flag",
      "racing",
      "signal",
      "victory",
      "winner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Flag Checkered"
  },
  {
    "name": "flag-usa",
    "search": [
      "american flag",
      "betsy ross",
      "country",
      "flag",
      "national emblem",
      "old glory",
      "patriotism",
      "stars",
      "stars and stripes",
      "stripes",
      "united states",
      "usa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Flag Usa"
  },
  {
    "name": "flask",
    "search": [
      "beaker",
      "chemistry",
      "experiment",
      "flask",
      "lab",
      "laboratory",
      "liquid",
      "potion",
      "research",
      "science",
      "test tube",
      "vial"
    ],
    "styles": [
      "solid"
    ],
    "label": "Flask"
  },
  {
    "name": "flask-vial",
    "search": [
      "ampule",
      "beaker",
      "chemical",
      "chemistry",
      "experiment",
      "experimental",
      "flask",
      "lab",
      "laboratory",
      "liquid",
      "potion",
      "science",
      "test",
      "test tube",
      "vial"
    ],
    "styles": [
      "solid"
    ],
    "label": "Flask Vial"
  },
  {
    "name": "flickr",
    "search": [
      "flickr",
      "images",
      "photo community",
      "photo hosting",
      "photo sharing",
      "photography",
      "photos",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Flickr"
  },
  {
    "name": "flipboard",
    "search": [
      "Flipboard",
      "articles",
      "content",
      "magazine",
      "news",
      "news aggregator",
      "news app",
      "reading",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Flipboard"
  },
  {
    "name": "floppy-disk",
    "search": [
      "archive",
      "backup",
      "computer",
      "data",
      "disk",
      "floppy",
      "floppy disk",
      "legacy",
      "memory",
      "old school",
      "retro",
      "save",
      "save icon",
      "storage"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Floppy Disk"
  },
  {
    "name": "florin-sign",
    "search": [
      "cash",
      "currency",
      "euro alternative",
      "finance",
      "financial symbol",
      "florin",
      "money",
      "payment",
      "symbol",
      "trade"
    ],
    "styles": [
      "solid"
    ],
    "label": "Florin Sign"
  },
  {
    "name": "flutter",
    "search": [
      "flutter",
      "flutter SDK",
      "flutter UI",
      "flutter app",
      "flutter brand",
      "flutter development",
      "flutter framework",
      "flutter logo",
      "flutter mobile",
      "flutter web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Flutter"
  },
  {
    "name": "fly",
    "search": [
      "cloud computing",
      "cloud platform",
      "deployment",
      "devops",
      "fly",
      "fly.io",
      "hosting",
      "serverless"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fly"
  },
  {
    "name": "folder",
    "search": [
      "archive",
      "directory",
      "document",
      "documents",
      "file",
      "file folder",
      "file organizer",
      "files",
      "filing",
      "folder",
      "folder icon",
      "folder symbol",
      "storage",
      "folder-blank"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Folder"
  },
  {
    "name": "folder-closed",
    "search": [
      "archive",
      "closed folder",
      "directory",
      "documents",
      "file cabinet",
      "file folder",
      "filing",
      "folder",
      "organize",
      "storage"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Folder Closed"
  },
  {
    "name": "folder-minus",
    "search": [
      "archive",
      "delete",
      "directory",
      "document",
      "file",
      "folder",
      "folder-remove",
      "minus",
      "negative",
      "reduce",
      "remove",
      "remove-file",
      "subtract"
    ],
    "styles": [
      "solid"
    ],
    "label": "Folder Minus"
  },
  {
    "name": "folder-open",
    "search": [
      "archive",
      "directory",
      "document",
      "file",
      "file folder",
      "folder",
      "folder icon",
      "folder open",
      "folder view",
      "open",
      "open file folder",
      "open folder"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Folder Open"
  },
  {
    "name": "folder-plus",
    "search": [
      "add",
      "archive",
      "create",
      "directory",
      "document",
      "expand",
      "file",
      "folder",
      "insert",
      "new",
      "open",
      "plus",
      "positive",
      "save",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Folder Plus"
  },
  {
    "name": "folder-tree",
    "search": [
      "archive",
      "directory",
      "documents",
      "file",
      "files",
      "folder",
      "folders",
      "hierarchy",
      "organization",
      "structure",
      "tree"
    ],
    "styles": [
      "solid"
    ],
    "label": "Folder Tree"
  },
  {
    "name": "font",
    "search": [
      "alphabet",
      "character",
      "font style",
      "glyph",
      "letter",
      "print",
      "script",
      "text",
      "type",
      "typeface",
      "typography",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Font"
  },
  {
    "name": "font-awesome",
    "search": [
      "branding",
      "fa",
      "font-awesome",
      "icon set",
      "logo",
      "typeface",
      "font-awesome-flag",
      "font-awesome-logo-full"
    ],
    "styles": [
      "solid",
      "regular",
      "brands"
    ],
    "label": "Font Awesome"
  },
  {
    "name": "fonticons",
    "search": [
      "font icons",
      "fonticons",
      "glyphs",
      "icon font",
      "icon set",
      "symbols",
      "typography",
      "vector icons"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fonticons"
  },
  {
    "name": "fonticons-fi",
    "search": [
      "branding",
      "fi",
      "font icon",
      "fonticons",
      "icon",
      "logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fonticons Fi"
  },
  {
    "name": "football",
    "search": [
      "american football",
      "ball",
      "field",
      "football",
      "game",
      "gridiron",
      "helmet",
      "nfl",
      "pigskin",
      "quarterback",
      "sport",
      "sports",
      "tackle",
      "team",
      "touchdown",
      "football-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Football"
  },
  {
    "name": "forgejo",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Forgejo"
  },
  {
    "name": "fort-awesome",
    "search": [
      "castle",
      "defense",
      "fort",
      "fortress",
      "fortress icon",
      "medieval",
      "stronghold"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fort Awesome"
  },
  {
    "name": "fort-awesome-alt",
    "search": [
      "castle",
      "defense",
      "fort",
      "fortress",
      "fortress wall",
      "medieval",
      "military",
      "stronghold"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fort Awesome Alt"
  },
  {
    "name": "forumbee",
    "search": [
      "collaboration tool",
      "discussion platform",
      "forum bee",
      "forumbee",
      "online community",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Forumbee"
  },
  {
    "name": "forward",
    "search": [
      "advance",
      "ahead",
      "arrow",
      "continue",
      "double",
      "fast",
      "fast-forward",
      "forward",
      "move",
      "next",
      "play",
      "right",
      "skip"
    ],
    "styles": [
      "solid"
    ],
    "label": "Forward"
  },
  {
    "name": "forward-fast",
    "search": [
      "arrow",
      "fast-forward",
      "forward",
      "media",
      "next",
      "next scene",
      "next track",
      "playback",
      "quick",
      "skip",
      "speed",
      "triangle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Forward Fast"
  },
  {
    "name": "forward-step",
    "search": [
      "advance",
      "end",
      "fast-forward",
      "forward",
      "last",
      "move ahead",
      "next",
      "skip",
      "step",
      "step-forward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Forward Step"
  },
  {
    "name": "foursquare",
    "search": [
      "check-in",
      "checkin",
      "foursquare",
      "fsq",
      "local",
      "location",
      "maps",
      "places",
      "social",
      "venue"
    ],
    "styles": [
      "brands"
    ],
    "label": "Foursquare"
  },
  {
    "name": "franc-sign",
    "search": [
      "Swiss franc",
      "currency",
      "currency symbol",
      "franc",
      "franc currency",
      "franc icon",
      "franc money",
      "franc sign",
      "franc symbol",
      "money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Franc Sign"
  },
  {
    "name": "free-code-camp",
    "search": [
      "bootcamp",
      "code",
      "coding",
      "developer",
      "education",
      "fcc",
      "freecodecamp",
      "learning",
      "online course",
      "programming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Free Code Camp"
  },
  {
    "name": "freebsd",
    "search": [
      "bsd",
      "free bsd",
      "freebsd",
      "network",
      "open source",
      "operating system",
      "os",
      "server",
      "unix"
    ],
    "styles": [
      "brands"
    ],
    "label": "Freebsd"
  },
  {
    "name": "frog",
    "search": [
      "amphibian",
      "bullfrog",
      "croak",
      "frog",
      "green",
      "hop",
      "kermit",
      "kiss",
      "leap",
      "pond",
      "prince",
      "ribbit",
      "tadpole",
      "toad",
      "wart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Frog"
  },
  {
    "name": "fulcrum",
    "search": [
      "analytics tool",
      "business intelligence",
      "data platform",
      "data visualization",
      "fulcrum",
      "fulcrum analytics"
    ],
    "styles": [
      "brands"
    ],
    "label": "Fulcrum"
  },
  {
    "name": "futbol",
    "search": [
      "ball",
      "football",
      "football game",
      "football sport",
      "soccer",
      "soccer ball",
      "soccer ball graphic",
      "soccer ball icon",
      "soccer ball symbol",
      "soccer game",
      "soccer sport",
      "sports",
      "futbol-ball",
      "soccer-ball"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Futbol"
  },
  {
    "name": "g",
    "search": [
      "alphabet",
      "capital g",
      "character",
      "glyph",
      "letter g",
      "lowercase g",
      "text symbol",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "G"
  },
  {
    "name": "galactic-republic",
    "search": [
      "clone wars",
      "galactic republic",
      "galaxy",
      "jedi",
      "republic",
      "sci-fi",
      "science fiction",
      "space",
      "star wars",
      "starwars"
    ],
    "styles": [
      "brands"
    ],
    "label": "Galactic Republic"
  },
  {
    "name": "galactic-senate",
    "search": [
      "galactic senate",
      "star wars",
      "star wars emblem",
      "star wars franchise",
      "star wars galaxy",
      "star wars icon",
      "star wars logo",
      "star wars symbol",
      "starwars"
    ],
    "styles": [
      "brands"
    ],
    "label": "Galactic Senate"
  },
  {
    "name": "gamepad",
    "search": [
      "arcade",
      "console",
      "controller",
      "d-pad",
      "game controller",
      "gamepad",
      "gaming",
      "joystick",
      "play",
      "video game",
      "video games"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gamepad"
  },
  {
    "name": "gas-pump",
    "search": [
      "car",
      "diesel",
      "filling station",
      "fuel",
      "fuel pump",
      "gas",
      "gas dispenser",
      "gas nozzle",
      "gas pump handle",
      "gas station",
      "gasoline",
      "petrol",
      "petrol station",
      "pump",
      "refuel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gas Pump"
  },
  {
    "name": "gauge",
    "search": [
      "dashboard",
      "dial",
      "gauge",
      "gauge cluster",
      "indicator",
      "measurement",
      "meter",
      "odometer",
      "performance",
      "speed",
      "speedometer",
      "tachometer",
      "gauge-med",
      "tachometer-alt-average"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gauge"
  },
  {
    "name": "gauge-high",
    "search": [
      "dashboard",
      "dial",
      "fast",
      "gauge",
      "indicator",
      "measurement",
      "meter",
      "performance",
      "rpm",
      "speed",
      "speedometer",
      "tachometer",
      "tachometer-alt",
      "tachometer-alt-fast"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gauge High"
  },
  {
    "name": "gauge-simple",
    "search": [
      "dashboard",
      "dial",
      "fast",
      "gauge",
      "indicator",
      "instrument",
      "measurement",
      "meter",
      "odometer",
      "performance",
      "speed",
      "speedometer",
      "gauge-simple-med",
      "tachometer-average"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gauge Simple"
  },
  {
    "name": "gauge-simple-high",
    "search": [
      "dashboard",
      "dial",
      "fast",
      "gauge",
      "high",
      "indicator",
      "measurement",
      "meter",
      "performance",
      "quick",
      "speed",
      "speedometer",
      "tachometer",
      "tachometer-fast"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gauge Simple High"
  },
  {
    "name": "gavel",
    "search": [
      "auction",
      "court",
      "decision",
      "gavel",
      "hammer",
      "judge",
      "judge's hammer",
      "justice",
      "law",
      "lawyer",
      "legal",
      "ruling",
      "verdict"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gavel"
  },
  {
    "name": "gear",
    "search": [
      "adjust",
      "cog",
      "cogwheel",
      "configuration",
      "control",
      "gear",
      "mechanical",
      "modify",
      "options",
      "preferences",
      "settings",
      "setup",
      "sprocket",
      "tool",
      "wheel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gear"
  },
  {
    "name": "gears",
    "search": [
      "adjust",
      "cog",
      "cogwheel",
      "configuration",
      "gears",
      "machinery",
      "mechanical",
      "options",
      "process",
      "settings",
      "sprocket",
      "system",
      "tools",
      "wheel",
      "cogs"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gears"
  },
  {
    "name": "gem",
    "search": [
      "crystal",
      "diamond",
      "emerald",
      "gem",
      "gem stone",
      "gemstone",
      "jewel",
      "jewelry",
      "luxury",
      "precious",
      "ruby",
      "sapphire",
      "treasure",
      "valuable"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Gem"
  },
  {
    "name": "gemini",
    "search": [
      "air sign",
      "astrology",
      "constellation",
      "gemini",
      "horoscope",
      "june",
      "may",
      "sign",
      "stars",
      "twin",
      "twins",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gemini"
  },
  {
    "name": "genderless",
    "search": [
      "androgynous",
      "asexual",
      "gender",
      "gender neutral",
      "genderless",
      "identity",
      "neutral",
      "nonbinary",
      "sexless",
      "unisex"
    ],
    "styles": [
      "solid"
    ],
    "label": "Genderless"
  },
  {
    "name": "get-pocket",
    "search": [
      "article",
      "bookmarking",
      "getpocket",
      "pocket",
      "pocket app",
      "read later",
      "reading list",
      "save",
      "save article",
      "save for later"
    ],
    "styles": [
      "brands"
    ],
    "label": "Get Pocket"
  },
  {
    "name": "gg",
    "search": [
      "esports",
      "game over",
      "gamer",
      "gaming",
      "gg",
      "good game",
      "victory",
      "win"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gg"
  },
  {
    "name": "gg-circle",
    "search": [
      "gg",
      "gg brand",
      "gg circle",
      "gg icon",
      "gg logo",
      "gg symbol"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gg Circle"
  },
  {
    "name": "ghost",
    "search": [
      "apparition",
      "blinky",
      "clyde",
      "creature",
      "face",
      "fantasy",
      "floating",
      "ghost",
      "halloween",
      "inky",
      "monster",
      "pacman",
      "phantom",
      "pinky",
      "specter",
      "spirit",
      "spooky",
      "supernatural",
      "wraith"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ghost"
  },
  {
    "name": "gift",
    "search": [
      "birthday",
      "box",
      "celebration",
      "christmas",
      "festive",
      "generosity",
      "gift",
      "giving",
      "holiday",
      "party",
      "present",
      "surprise",
      "wrapped",
      "xmas"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gift"
  },
  {
    "name": "gifts",
    "search": [
      "box",
      "celebration",
      "christmas",
      "generosity",
      "gift",
      "giving",
      "holiday",
      "party",
      "present",
      "surprise",
      "wrapped",
      "xmas"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gifts"
  },
  {
    "name": "git",
    "search": [
      "branch",
      "code",
      "commit",
      "developer",
      "git",
      "merge",
      "open source",
      "programming",
      "repository",
      "software",
      "source control",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Git"
  },
  {
    "name": "git-alt",
    "search": [
      "branch",
      "code",
      "commit",
      "dev",
      "developer",
      "git",
      "repository",
      "software",
      "source control",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Git Alt"
  },
  {
    "name": "gitee",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Gitee"
  },
  {
    "name": "github",
    "search": [
      "code",
      "collaboration",
      "development",
      "git",
      "github",
      "octocat",
      "programming",
      "repository",
      "software",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Github"
  },
  {
    "name": "github-alt",
    "search": [
      "code",
      "developer",
      "git",
      "github",
      "octocat",
      "programming",
      "repository",
      "software",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Github Alt"
  },
  {
    "name": "gitkraken",
    "search": [
      "code management",
      "developer tool",
      "git",
      "git client",
      "gitkraken",
      "repository",
      "software development",
      "source control",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gitkraken"
  },
  {
    "name": "gitlab",
    "search": [
      "CI/CD",
      "DevOps",
      "GitLab",
      "code hosting",
      "continuous deployment",
      "continuous integration",
      "gitlab",
      "repository",
      "software development",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gitlab"
  },
  {
    "name": "gitter",
    "search": [
      "chat",
      "chat platform",
      "collaboration",
      "communication",
      "community",
      "developer chat",
      "gitter",
      "messaging",
      "team chat"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gitter"
  },
  {
    "name": "glass-water",
    "search": [
      "beverage",
      "cold drink",
      "cup",
      "drink",
      "glass",
      "hydration",
      "liquid",
      "potable",
      "refreshment",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Glass Water"
  },
  {
    "name": "glass-water-droplet",
    "search": [
      "beverage",
      "clean",
      "drink",
      "droplet",
      "glass",
      "hydration",
      "liquid",
      "potable",
      "pure",
      "refreshment",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Glass Water Droplet"
  },
  {
    "name": "glasses",
    "search": [
      "eyeglasses",
      "eyewear",
      "frames",
      "glasses",
      "hipster",
      "nerd",
      "reading",
      "sight",
      "spectacles",
      "vision"
    ],
    "styles": [
      "solid"
    ],
    "label": "Glasses"
  },
  {
    "name": "glide",
    "search": [
      "app builder",
      "app development",
      "glide",
      "glideapps",
      "mobile app",
      "no code",
      "no-code",
      "platform",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Glide"
  },
  {
    "name": "glide-g",
    "search": [
      "app builder",
      "app maker",
      "glide",
      "glideapps",
      "mobile app",
      "no-code",
      "platform",
      "software",
      "web app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Glide G"
  },
  {
    "name": "globaleaks",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Globaleaks"
  },
  {
    "name": "globe",
    "search": [
      "coordinates",
      "country",
      "earth",
      "global",
      "globe",
      "gps",
      "internet",
      "language",
      "localize",
      "location",
      "map",
      "meridians",
      "network",
      "online",
      "place",
      "planet",
      "translate",
      "travel",
      "world",
      "www"
    ],
    "styles": [
      "solid"
    ],
    "label": "Globe"
  },
  {
    "name": "gofore",
    "search": [
      "consulting",
      "digital services",
      "finnish company",
      "gofore",
      "gofore oy",
      "software development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gofore"
  },
  {
    "name": "golang",
    "search": [
      "backend",
      "code",
      "developer",
      "go",
      "golang",
      "gopher",
      "language",
      "programming",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Golang"
  },
  {
    "name": "golf-ball-tee",
    "search": [
      "ball",
      "golf",
      "golf ball",
      "golf club",
      "golf course",
      "golf game",
      "golf shot",
      "golf swing",
      "golf tee",
      "golfing",
      "sport",
      "sports equipment",
      "tee",
      "golf-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Golf Ball Tee"
  },
  {
    "name": "goodreads",
    "search": [
      "book community",
      "book recommendations",
      "book reviews",
      "books",
      "goodreads",
      "literature",
      "reading",
      "reading tracker",
      "social reading"
    ],
    "styles": [
      "brands"
    ],
    "label": "Goodreads"
  },
  {
    "name": "goodreads-g",
    "search": [
      "book community",
      "book reviews",
      "books",
      "g",
      "goodreads",
      "literature",
      "reading",
      "social reading"
    ],
    "styles": [
      "brands"
    ],
    "label": "Goodreads G"
  },
  {
    "name": "google",
    "search": [
      "google",
      "google brand",
      "google company",
      "google icon",
      "google logo",
      "google products",
      "google services",
      "search engine"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google"
  },
  {
    "name": "google-drive",
    "search": [
      "cloud",
      "documents",
      "drive",
      "files",
      "gdrive",
      "google",
      "google drive",
      "storage"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Drive"
  },
  {
    "name": "google-pay",
    "search": [
      "contactless pay",
      "digital wallet",
      "google pay",
      "google wallet",
      "gpay",
      "mobile payment",
      "nfc payment",
      "online payment",
      "payment",
      "tap to pay"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Pay"
  },
  {
    "name": "google-play",
    "search": [
      "android store",
      "app store",
      "google apps",
      "google play",
      "google play store",
      "playstore"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Play"
  },
  {
    "name": "google-plus",
    "search": [
      "google plus",
      "google+",
      "google-plus",
      "google-plus-circle",
      "google-plus-official",
      "gplus"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Plus"
  },
  {
    "name": "google-plus-g",
    "search": [
      "google",
      "google social",
      "google-plus",
      "gplus",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Plus G"
  },
  {
    "name": "google-scholar",
    "search": [
      "academic",
      "citations",
      "google",
      "google scholar",
      "papers",
      "research",
      "scholar"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Scholar"
  },
  {
    "name": "google-wallet",
    "search": [
      "card",
      "contactless",
      "digital wallet",
      "ecommerce",
      "finance",
      "google pay",
      "google wallet",
      "mobile payment",
      "money",
      "online payment",
      "payment",
      "payments",
      "tap to pay",
      "transaction",
      "wallet"
    ],
    "styles": [
      "brands"
    ],
    "label": "Google Wallet"
  },
  {
    "name": "gopuram",
    "search": [
      "architecture",
      "entrance",
      "gateway",
      "hinduism",
      "landmark",
      "monument",
      "ornate",
      "religious",
      "sacred",
      "south india",
      "temple",
      "tower"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gopuram"
  },
  {
    "name": "graduation-cap",
    "search": [
      "academic",
      "cap",
      "celebration",
      "ceremony",
      "college",
      "commencement",
      "diploma",
      "education",
      "graduate",
      "graduation",
      "hat",
      "learning",
      "mortarboard",
      "school",
      "student",
      "mortar-board"
    ],
    "styles": [
      "solid"
    ],
    "label": "Graduation Cap"
  },
  {
    "name": "gratipay",
    "search": [
      "charity",
      "contribution",
      "crowdfunding",
      "donation",
      "funding",
      "gratipay",
      "support",
      "tip"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gratipay"
  },
  {
    "name": "grav",
    "search": [
      "account",
      "avatar",
      "grav",
      "gravatar",
      "identity",
      "picture",
      "profile",
      "user"
    ],
    "styles": [
      "brands"
    ],
    "label": "Grav"
  },
  {
    "name": "greater-than",
    "search": [
      "arithmetic",
      "comparison",
      "comparison operator",
      "greater than",
      "greater-than sign",
      "inequality",
      "math",
      "more than",
      "operator",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Greater Than"
  },
  {
    "name": "greater-than-equal",
    "search": [
      "arithmetic",
      "compare",
      "comparison",
      "greater than or equal to",
      "inequality",
      "logic",
      "math",
      "math symbol",
      "operator",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Greater Than Equal"
  },
  {
    "name": "grip",
    "search": [
      "UI",
      "control",
      "dots",
      "drag",
      "drop",
      "grab",
      "grip",
      "handle",
      "interface",
      "menu",
      "move",
      "reorder",
      "resize",
      "toolbar",
      "widget",
      "grid-horizontal",
      "grip-horizontal"
    ],
    "styles": [
      "solid"
    ],
    "label": "Grip"
  },
  {
    "name": "grip-lines",
    "search": [
      "UI control",
      "drag",
      "drag handle",
      "draggable",
      "drop",
      "grab",
      "grabber",
      "grip",
      "handle",
      "interface element",
      "move",
      "reorder",
      "resize"
    ],
    "styles": [
      "solid"
    ],
    "label": "Grip Lines"
  },
  {
    "name": "grip-lines-vertical",
    "search": [
      "UI element",
      "affordance",
      "control",
      "drag",
      "drop",
      "grab",
      "grip",
      "handle",
      "interface",
      "move",
      "reorder",
      "resize",
      "slider",
      "vertical lines"
    ],
    "styles": [
      "solid"
    ],
    "label": "Grip Lines Vertical"
  },
  {
    "name": "grip-vertical",
    "search": [
      "drag",
      "drag handle",
      "drop",
      "grab",
      "grabber",
      "grip",
      "handle",
      "interface element",
      "move",
      "reorder",
      "resize",
      "vertical bars",
      "grid-vertical"
    ],
    "styles": [
      "solid"
    ],
    "label": "Grip Vertical"
  },
  {
    "name": "gripfire",
    "search": [
      "brand",
      "esports",
      "gaming",
      "grip fire",
      "gripfire",
      "logo",
      "streaming",
      "video games"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gripfire"
  },
  {
    "name": "group-arrows-rotate",
    "search": [
      "community",
      "cycle",
      "engagement",
      "loop",
      "refresh",
      "reload",
      "repeat",
      "rotate",
      "spin",
      "sync",
      "update"
    ],
    "styles": [
      "solid"
    ],
    "label": "Group Arrows Rotate"
  },
  {
    "name": "grunt",
    "search": [
      "automation",
      "build tool",
      "grunt",
      "gruntjs",
      "javascript",
      "nodejs",
      "task runner"
    ],
    "styles": [
      "brands"
    ],
    "label": "Grunt"
  },
  {
    "name": "guarani-sign",
    "search": [
      "Paraguay",
      "cash",
      "currency",
      "currency sign",
      "financial",
      "guarani",
      "money",
      "payment",
      "sign",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Guarani Sign"
  },
  {
    "name": "guilded",
    "search": [
      "chat",
      "communication",
      "community",
      "esports",
      "gaming",
      "guilded",
      "platform",
      "social",
      "teams",
      "voice"
    ],
    "styles": [
      "brands"
    ],
    "label": "Guilded"
  },
  {
    "name": "guitar",
    "search": [
      "acoustic",
      "band",
      "chord",
      "electric",
      "guitar",
      "instrument",
      "melody",
      "music",
      "musician",
      "rock",
      "rock and roll",
      "song",
      "stringed",
      "strings"
    ],
    "styles": [
      "solid"
    ],
    "label": "Guitar"
  },
  {
    "name": "gulp",
    "search": [
      "automation",
      "build",
      "gulp",
      "gulpjs",
      "javascript",
      "nodejs",
      "streaming",
      "task runner"
    ],
    "styles": [
      "brands"
    ],
    "label": "Gulp"
  },
  {
    "name": "gun",
    "search": [
      "defense",
      "firearm",
      "firearm weapon",
      "gunfire",
      "handgun",
      "pistol",
      "revolver",
      "security",
      "shooter",
      "shooting",
      "trigger",
      "weapon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Gun"
  },
  {
    "name": "h",
    "search": [
      "alphabet",
      "capital h",
      "character",
      "letter h",
      "lowercase h",
      "symbol",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "H"
  },
  {
    "name": "hacker-news",
    "search": [
      "developer news",
      "hacker news",
      "hn",
      "news aggregator",
      "programming",
      "social news",
      "startup news",
      "tech news",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hacker News"
  },
  {
    "name": "hackerrank",
    "search": [
      "challenges",
      "code practice",
      "coding",
      "competitive programming",
      "developer",
      "hacker rank",
      "hackerrank",
      "interview",
      "programming",
      "tech"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hackerrank"
  },
  {
    "name": "hammer",
    "search": [
      "DIY",
      "building",
      "carpentry",
      "construction",
      "equipment",
      "fix",
      "hammer",
      "hardware",
      "maintenance",
      "manual tool",
      "repair",
      "tool",
      "toolset",
      "workshop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hammer"
  },
  {
    "name": "hamsa",
    "search": [
      "amulet",
      "blessing",
      "evil eye",
      "good luck",
      "hand",
      "islam",
      "jewish",
      "judaism",
      "middle east",
      "muslim",
      "north africa",
      "protection",
      "spirituality",
      "talisman"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hamsa"
  },
  {
    "name": "hand",
    "search": [
      "backhand",
      "gesture",
      "halt",
      "hand",
      "high five",
      "palm",
      "raised hand",
      "request",
      "roshambo",
      "signal",
      "stop",
      "wave",
      "hand-paper"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand"
  },
  {
    "name": "hand-back-fist",
    "search": [
      "closed hand",
      "fist",
      "game",
      "gesture",
      "hand",
      "punch",
      "rock",
      "roshambo",
      "strike",
      "hand-rock"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Back Fist"
  },
  {
    "name": "hand-dots",
    "search": [
      "allergy",
      "dermatology",
      "dots",
      "eczema",
      "freckles",
      "hand",
      "hives",
      "irritation",
      "palm",
      "pox",
      "rash",
      "skin",
      "spots",
      "allergies"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Dots"
  },
  {
    "name": "hand-fist",
    "search": [
      "Dungeons & Dragons",
      "boxing",
      "clenched",
      "combat",
      "d&d",
      "dnd",
      "fantasy",
      "fight",
      "fist",
      "hand",
      "ki",
      "martial arts",
      "monk",
      "power",
      "punch",
      "raised fist",
      "resistance",
      "strength",
      "unarmed combat",
      "fist-raised"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Fist"
  },
  {
    "name": "hand-holding",
    "search": [
      "assistance",
      "carrying",
      "grasp",
      "hand",
      "help",
      "hold",
      "lift",
      "offering",
      "palm",
      "protection",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding"
  },
  {
    "name": "hand-holding-dollar",
    "search": [
      "cash",
      "cost",
      "dollar",
      "donate",
      "donation",
      "earnings",
      "finance",
      "giving",
      "investment",
      "money",
      "payment",
      "premium",
      "price",
      "revenue",
      "salary",
      "wage",
      "hand-holding-usd"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding Dollar"
  },
  {
    "name": "hand-holding-droplet",
    "search": [
      "blood",
      "care",
      "carry",
      "covid-19",
      "drop",
      "drought",
      "grow",
      "hand",
      "health",
      "lift",
      "protection",
      "sanitation",
      "support",
      "water",
      "hand-holding-water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding Droplet"
  },
  {
    "name": "hand-holding-hand",
    "search": [
      "care",
      "compassion",
      "friendship",
      "give",
      "help",
      "hold",
      "partnership",
      "protect",
      "solidarity",
      "support",
      "teamwork",
      "together",
      "unity"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding Hand"
  },
  {
    "name": "hand-holding-heart",
    "search": [
      "care",
      "charity",
      "compassion",
      "donate",
      "gift",
      "giving",
      "hand",
      "heart",
      "help",
      "holding",
      "kindness",
      "love",
      "support",
      "volunteer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding Heart"
  },
  {
    "name": "hand-holding-medical",
    "search": [
      "aid",
      "assistance",
      "care",
      "charity",
      "covid-19",
      "donate",
      "healing",
      "health",
      "help",
      "medical",
      "protection",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Holding Medical"
  },
  {
    "name": "hand-lizard",
    "search": [
      "claw",
      "game",
      "hand gesture",
      "lizard",
      "reptile",
      "rock paper scissors",
      "roshambo",
      "sign"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Lizard"
  },
  {
    "name": "hand-middle-finger",
    "search": [
      "disrespect",
      "finger",
      "flip the bird",
      "gesture",
      "hand",
      "hate",
      "insult",
      "middle finger",
      "obscene",
      "offensive",
      "rude",
      "swear",
      "vulgar"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Middle Finger"
  },
  {
    "name": "hand-peace",
    "search": [
      "gesture",
      "hand",
      "peace",
      "peace sign",
      "sign",
      "symbol",
      "truce",
      "two fingers",
      "v",
      "victory",
      "victory hand"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Peace"
  },
  {
    "name": "hand-point-down",
    "search": [
      "arrow",
      "click",
      "cursor",
      "direction",
      "down",
      "finger",
      "gesture",
      "hand",
      "indicator",
      "point",
      "pointing",
      "select",
      "tap"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Point Down"
  },
  {
    "name": "hand-point-left",
    "search": [
      "arrow",
      "back",
      "direction",
      "finger",
      "gesture",
      "hand",
      "indicate",
      "left",
      "point",
      "pointer",
      "previous",
      "select"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Point Left"
  },
  {
    "name": "hand-point-right",
    "search": [
      "arrow",
      "direction",
      "finger",
      "forward",
      "gesture",
      "hand",
      "next",
      "point",
      "pointer",
      "right"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Point Right"
  },
  {
    "name": "hand-point-up",
    "search": [
      "click",
      "direction",
      "finger",
      "gesture",
      "hand",
      "index",
      "indicate",
      "point up",
      "pointing up",
      "request",
      "select",
      "up",
      "upgrade"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Point Up"
  },
  {
    "name": "hand-pointer",
    "search": [
      "click",
      "cursor",
      "gesture",
      "hand",
      "hand-cursor",
      "interact",
      "pointer",
      "select",
      "tap",
      "touch"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Pointer"
  },
  {
    "name": "hand-scissors",
    "search": [
      "cut",
      "fingers",
      "game",
      "hand gesture",
      "peace sign",
      "rock paper scissors",
      "roshambo",
      "scissors",
      "victory"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Scissors"
  },
  {
    "name": "hand-sparkles",
    "search": [
      "clean",
      "disinfect",
      "fresh",
      "glow",
      "handwashing",
      "hygiene",
      "magic",
      "palm",
      "sanitizer",
      "shiny",
      "sparkle",
      "wash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hand Sparkles"
  },
  {
    "name": "hand-spock",
    "search": [
      "finger",
      "gesture",
      "greeting",
      "hand",
      "hello",
      "live long",
      "peace",
      "prosper",
      "salute",
      "sci-fi",
      "sign",
      "spock",
      "star trek",
      "vulcan",
      "vulcan salute"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hand Spock"
  },
  {
    "name": "handcuffs",
    "search": [
      "arrest",
      "criminal",
      "cuffs",
      "detention",
      "handcuffs",
      "jail",
      "law enforcement",
      "police",
      "prisoner",
      "restraint",
      "security",
      "shackles",
      "wrist"
    ],
    "styles": [
      "solid"
    ],
    "label": "Handcuffs"
  },
  {
    "name": "hands",
    "search": [
      "asl",
      "communication",
      "deaf",
      "fingers",
      "gesture",
      "hand signal",
      "hands",
      "manual",
      "palm",
      "sign language",
      "translate",
      "sign-language",
      "signing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands"
  },
  {
    "name": "hands-asl-interpreting",
    "search": [
      "asl",
      "communication",
      "deaf",
      "fingerspelling",
      "gesture",
      "hand",
      "interpreting",
      "language",
      "sign language",
      "translate",
      "american-sign-language-interpreting",
      "asl-interpreting",
      "hands-american-sign-language-interpreting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Asl Interpreting"
  },
  {
    "name": "hands-bound",
    "search": [
      "abduction",
      "bound",
      "captivity",
      "handcuffs",
      "hands tied",
      "kidnapping",
      "prisoner",
      "restrained",
      "tied",
      "wrists"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Bound"
  },
  {
    "name": "hands-bubbles",
    "search": [
      "bubbles",
      "clean",
      "germ",
      "handwashing",
      "health",
      "hygiene",
      "protection",
      "sanitizer",
      "soap",
      "wash",
      "hands-wash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Bubbles"
  },
  {
    "name": "hands-clapping",
    "search": [
      "applause",
      "approval",
      "celebrate",
      "cheer",
      "clap",
      "clapping",
      "congratulations",
      "hands",
      "ovation",
      "praise"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Clapping"
  },
  {
    "name": "hands-holding",
    "search": [
      "assistance",
      "care",
      "carry",
      "giving",
      "hands",
      "help",
      "hold",
      "lift",
      "offering",
      "protection",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Holding"
  },
  {
    "name": "hands-holding-child",
    "search": [
      "care",
      "child",
      "family",
      "give",
      "guardian",
      "help",
      "hold",
      "love",
      "nurture",
      "parent",
      "protect",
      "safety",
      "shelter",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Holding Child"
  },
  {
    "name": "hands-holding-circle",
    "search": [
      "care",
      "charity",
      "circle",
      "community",
      "giving",
      "hands",
      "help",
      "holding",
      "protection",
      "safety",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Holding Circle"
  },
  {
    "name": "hands-praying",
    "search": [
      "blessing",
      "devotion",
      "faith",
      "gesture",
      "hands",
      "hope",
      "kneel",
      "meditate",
      "pray",
      "prayer",
      "praying",
      "religion",
      "spirituality",
      "worship",
      "praying-hands"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hands Praying"
  },
  {
    "name": "handshake",
    "search": [
      "agreement",
      "alliance",
      "collaboration",
      "contract",
      "cooperation",
      "deal",
      "greeting",
      "handshake",
      "meeting",
      "negotiation",
      "partnership",
      "trust",
      "welcome",
      "handshake-alt",
      "handshake-simple"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Handshake"
  },
  {
    "name": "handshake-angle",
    "search": [
      "agreement",
      "aid",
      "assistance",
      "collaboration",
      "cooperation",
      "deal",
      "greeting",
      "handshake",
      "partnership",
      "support",
      "teamwork",
      "volunteering",
      "hands-helping"
    ],
    "styles": [
      "solid"
    ],
    "label": "Handshake Angle"
  },
  {
    "name": "handshake-slash",
    "search": [
      "avoid",
      "broken",
      "cancel",
      "covid-19",
      "disabled",
      "handshake",
      "no handshake",
      "prevent",
      "prohibition",
      "social distance",
      "stop",
      "handshake-alt-slash",
      "handshake-simple-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Handshake Slash"
  },
  {
    "name": "hanukiah",
    "search": [
      "candelabrum",
      "candle",
      "candlestick",
      "celebration",
      "dreidel",
      "eight-branch menorah",
      "festival",
      "hanukiah",
      "hanukkah",
      "holiday",
      "jewish",
      "judaism",
      "light",
      "menorah",
      "religious symbol",
      "ritual",
      "tradition"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hanukiah"
  },
  {
    "name": "hard-drive",
    "search": [
      "backup",
      "computer",
      "data",
      "device",
      "disk",
      "drive",
      "hard disk",
      "hard drive",
      "hardware",
      "hdd",
      "save",
      "storage",
      "storage device"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hard Drive"
  },
  {
    "name": "hashnode",
    "search": [
      "articles",
      "blogging",
      "content platform",
      "developer blog",
      "developer community",
      "developer platform",
      "hashnode",
      "programming",
      "tech blog",
      "writing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hashnode"
  },
  {
    "name": "hashtag",
    "search": [
      "grid",
      "hashtag",
      "instagram",
      "label",
      "metadata",
      "number sign",
      "pound sign",
      "sharp",
      "social media",
      "tag",
      "topic",
      "trending",
      "twitter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hashtag"
  },
  {
    "name": "hat-cowboy",
    "search": [
      "buckaroo",
      "cattle",
      "cowboy",
      "frontier",
      "hat",
      "horseman",
      "jackeroo",
      "old west",
      "pardner",
      "ranch",
      "rancher",
      "rodeo",
      "western",
      "wrangler"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hat Cowboy"
  },
  {
    "name": "hat-cowboy-side",
    "search": [
      "buckaroo",
      "cowboy",
      "frontier",
      "hat",
      "horseman",
      "old west",
      "pardner",
      "ranch",
      "rancher",
      "rodeo",
      "side profile",
      "western",
      "wild west",
      "wrangler"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hat Cowboy Side"
  },
  {
    "name": "hat-wizard",
    "search": [
      "accessory",
      "costume",
      "d&d",
      "dnd",
      "dungeons & dragons",
      "fantasy",
      "halloween",
      "hat",
      "headwear",
      "mage",
      "magic",
      "pointy hat",
      "witch",
      "wizard"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hat Wizard"
  },
  {
    "name": "head-side-cough",
    "search": [
      "cold",
      "cough",
      "covid-19",
      "flu",
      "germs",
      "health",
      "illness",
      "infection",
      "lungs",
      "medical",
      "respiratory",
      "sick",
      "symptom",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Head Side Cough"
  },
  {
    "name": "head-side-cough-slash",
    "search": [
      "cough",
      "covid-19",
      "germs",
      "health",
      "illness",
      "infection",
      "lungs",
      "respiratory",
      "sick",
      "symptom",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Head Side Cough Slash"
  },
  {
    "name": "head-side-mask",
    "search": [
      "airborne",
      "breath",
      "coronavirus",
      "covid-19",
      "face mask",
      "filter",
      "flu",
      "health",
      "hygiene",
      "infection",
      "mask",
      "medical mask",
      "pandemic",
      "pollution",
      "protection",
      "respirator",
      "safety",
      "sneeze",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Head Side Mask"
  },
  {
    "name": "head-side-virus",
    "search": [
      "cold",
      "contagious",
      "coronavirus",
      "covid-19",
      "disease",
      "fever",
      "flu",
      "headache",
      "illness",
      "infection",
      "pandemic",
      "sick",
      "symptom",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Head Side Virus"
  },
  {
    "name": "heading",
    "search": [
      "caption",
      "format",
      "header",
      "heading",
      "headline",
      "label",
      "section",
      "text",
      "title"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heading"
  },
  {
    "name": "headphones",
    "search": [
      "audio",
      "audio device",
      "earbuds",
      "earphones",
      "headphones",
      "headset",
      "listen",
      "music",
      "music player",
      "sound",
      "stereo",
      "headphones-alt",
      "headphones-simple"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Headphones"
  },
  {
    "name": "headset",
    "search": [
      "audio",
      "call center",
      "communication",
      "customer service",
      "gamer",
      "gaming",
      "headphones",
      "headset mic",
      "listen",
      "live chat",
      "microphone",
      "sound",
      "support",
      "telemarketer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Headset"
  },
  {
    "name": "heart",
    "search": [
      "affection",
      "card",
      "emotion",
      "favorite",
      "heart",
      "heart suit",
      "like",
      "love",
      "passion",
      "playing card",
      "relationship",
      "romance",
      "symbol",
      "valentine",
      "wishlist"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Heart"
  },
  {
    "name": "heart-circle-bolt",
    "search": [
      "bolt",
      "cardiogram",
      "cardiology",
      "ekg",
      "electric",
      "energy",
      "health",
      "heart",
      "heartbeat",
      "love",
      "medical",
      "pacemaker",
      "pulse"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Bolt"
  },
  {
    "name": "heart-circle-check",
    "search": [
      "approve",
      "check",
      "confirm",
      "enabled",
      "favorite",
      "heart",
      "love",
      "ok",
      "okay",
      "positive",
      "success",
      "validate",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Check"
  },
  {
    "name": "heart-circle-exclamation",
    "search": [
      "alert",
      "attention",
      "caution",
      "error",
      "exclamation",
      "favorite",
      "heart",
      "important",
      "love",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Exclamation"
  },
  {
    "name": "heart-circle-minus",
    "search": [
      "circle",
      "delete",
      "dislike",
      "favorite",
      "heart",
      "love",
      "minus",
      "remove",
      "subtract",
      "unfavorite",
      "unlike"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Minus"
  },
  {
    "name": "heart-circle-plus",
    "search": [
      "add",
      "care",
      "favorite",
      "follow",
      "health",
      "heart",
      "like",
      "love",
      "new",
      "plus",
      "save",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Plus"
  },
  {
    "name": "heart-circle-xmark",
    "search": [
      "cancel",
      "close",
      "delete",
      "dislike",
      "favorite",
      "heart",
      "love",
      "negative",
      "no",
      "reject",
      "remove",
      "uncheck",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Circle Xmark"
  },
  {
    "name": "heart-crack",
    "search": [
      "break",
      "breakup",
      "broken heart",
      "crushed",
      "dislike",
      "dumped",
      "emotional pain",
      "grief",
      "heartbreak",
      "hurt",
      "love lost",
      "lovesick",
      "relationship",
      "sadness",
      "sorrow",
      "heart-broken"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Crack"
  },
  {
    "name": "heart-pulse",
    "search": [
      "cardiology",
      "ekg",
      "electrocardiogram",
      "health",
      "heart rate",
      "heartbeat",
      "lifeline",
      "medical",
      "monitor",
      "pulse",
      "rhythm",
      "vital signs"
    ],
    "styles": [
      "solid"
    ],
    "label": "Heart Pulse"
  },
  {
    "name": "helicopter",
    "search": [
      "aircraft",
      "airwolf",
      "apache",
      "aviation",
      "chopper",
      "flight",
      "fly",
      "helicopter",
      "military",
      "rescue",
      "rotorcraft",
      "transport",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Helicopter"
  },
  {
    "name": "helicopter-symbol",
    "search": [
      "air ambulance",
      "aircraft",
      "chopper",
      "helicopter",
      "heliport",
      "landing pad",
      "medevac",
      "rescue",
      "rotorcraft",
      "whirlybird"
    ],
    "styles": [
      "solid"
    ],
    "label": "Helicopter Symbol"
  },
  {
    "name": "helmet-safety",
    "search": [
      "caution",
      "construction",
      "hardhat",
      "headgear",
      "helmet",
      "industrial",
      "protection",
      "safety",
      "safety-gear",
      "worker",
      "hard-hat",
      "hat-hard"
    ],
    "styles": [
      "solid"
    ],
    "label": "Helmet Safety"
  },
  {
    "name": "helmet-un",
    "search": [
      "UN",
      "UN peacekeeper",
      "blue helmet",
      "helmet",
      "international organization",
      "military",
      "peace mission",
      "peacekeeper",
      "peacekeeping",
      "protective gear",
      "soldier",
      "united nations"
    ],
    "styles": [
      "solid"
    ],
    "label": "Helmet Un"
  },
  {
    "name": "hexagon",
    "search": [
      "badge",
      "cell",
      "emblem",
      "geometry",
      "hexagon",
      "hexagonal",
      "honeycomb",
      "polygon",
      "shape",
      "six-sided",
      "tile"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hexagon"
  },
  {
    "name": "hexagon-nodes",
    "search": [
      "ai",
      "artificial intelligence",
      "cluster",
      "connection",
      "data",
      "graph",
      "hexagon",
      "language",
      "llm",
      "machine learning",
      "model",
      "network",
      "neural",
      "neural network",
      "nodes"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hexagon Nodes"
  },
  {
    "name": "hexagon-nodes-bolt",
    "search": [
      "AI",
      "LLM",
      "artificial intelligence",
      "bolt",
      "cluster",
      "connection",
      "data",
      "electric",
      "graph",
      "language",
      "lightning",
      "model",
      "network",
      "neural",
      "nodes"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hexagon Nodes Bolt"
  },
  {
    "name": "highlighter",
    "search": [
      "annotate",
      "color",
      "draw",
      "edit",
      "emphasize",
      "highlight",
      "marker",
      "note",
      "pen",
      "underline",
      "write"
    ],
    "styles": [
      "solid"
    ],
    "label": "Highlighter"
  },
  {
    "name": "hill-avalanche",
    "search": [
      "avalanche",
      "hazard",
      "landslide",
      "mountain",
      "mudslide",
      "natural disaster",
      "slope",
      "snow",
      "snowslide",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hill Avalanche"
  },
  {
    "name": "hill-rockslide",
    "search": [
      "avalanche",
      "debris flow",
      "earth movement",
      "erosion",
      "hill collapse",
      "landslide",
      "mudslide",
      "natural disaster",
      "rockslide",
      "slope failure"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hill Rockslide"
  },
  {
    "name": "hippo",
    "search": [
      "African animal",
      "animal",
      "fauna",
      "hippo",
      "hippopotamus",
      "large animal",
      "mammal",
      "river horse",
      "safari",
      "wildlife"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hippo"
  },
  {
    "name": "hips",
    "search": [
      "anatomy",
      "body",
      "fitness",
      "health",
      "hips",
      "wellness"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hips"
  },
  {
    "name": "hire-a-helper",
    "search": [
      "cleaning company",
      "cleaning service",
      "domestic help",
      "hire a helper",
      "home cleaning",
      "home help",
      "housekeeper",
      "maid service",
      "professional cleaner"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hire A Helper"
  },
  {
    "name": "hive",
    "search": [
      "blockchain",
      "crypto",
      "cryptocurrency",
      "decentralized",
      "hive",
      "hive blockchain",
      "hive social",
      "social media",
      "web3"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hive"
  },
  {
    "name": "hockey-puck",
    "search": [
      "hockey",
      "ice",
      "ice hockey",
      "nhl",
      "puck",
      "puck shot",
      "rink",
      "sport",
      "stick and puck",
      "winter sport"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hockey Puck"
  },
  {
    "name": "holly-berry",
    "search": [
      "berry",
      "christmas",
      "decoration",
      "festive",
      "flora",
      "greenery",
      "holiday",
      "holly",
      "plant",
      "seasonal",
      "winter",
      "xmas"
    ],
    "styles": [
      "solid"
    ],
    "label": "Holly Berry"
  },
  {
    "name": "hooli",
    "search": [
      "Hooli",
      "Silicon Valley",
      "brand",
      "software",
      "tech company",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hooli"
  },
  {
    "name": "hornbill",
    "search": [
      "animal",
      "beak",
      "bird",
      "exotic bird",
      "hornbill",
      "nature",
      "tropical bird",
      "wildlife"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hornbill"
  },
  {
    "name": "horse",
    "search": [
      "animal",
      "equestrian",
      "equine",
      "foal",
      "horse",
      "livestock",
      "mammal",
      "mare",
      "neigh",
      "pony",
      "racehorse",
      "racing",
      "stallion"
    ],
    "styles": [
      "solid"
    ],
    "label": "Horse"
  },
  {
    "name": "horse-head",
    "search": [
      "animal",
      "equestrian",
      "equus",
      "foal",
      "horse",
      "livestock",
      "mammal",
      "mare",
      "neigh",
      "pony",
      "stallion"
    ],
    "styles": [
      "solid"
    ],
    "label": "Horse Head"
  },
  {
    "name": "hospital",
    "search": [
      "ER",
      "ambulance",
      "building",
      "clinic",
      "covid-19",
      "doctor",
      "emergency",
      "health",
      "healthcare",
      "hospital",
      "medical center",
      "medicine",
      "nurse",
      "treatment",
      "hospital-alt",
      "hospital-wide"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hospital"
  },
  {
    "name": "hospital-user",
    "search": [
      "covid-19",
      "doctor",
      "health professional",
      "healthcare",
      "hospital",
      "medical",
      "nurse",
      "patient",
      "primary care",
      "staff",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hospital User"
  },
  {
    "name": "hot-tub-person",
    "search": [
      "bath",
      "bathing",
      "hot tub",
      "jacuzzi",
      "leisure",
      "person",
      "relaxation",
      "soak",
      "spa",
      "wellness",
      "hot-tub"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hot Tub Person"
  },
  {
    "name": "hotdog",
    "search": [
      "bun",
      "chili",
      "fast food",
      "frankfurt",
      "frankfurter",
      "hot dog",
      "hotdog",
      "kosher",
      "polish",
      "sandwich",
      "sausage",
      "snack",
      "street food",
      "vienna",
      "weiner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hotdog"
  },
  {
    "name": "hotel",
    "search": [
      "accommodation",
      "building",
      "check-in",
      "hospitality",
      "hotel",
      "inn",
      "lodging",
      "motel",
      "overnight",
      "resort",
      "room",
      "stay",
      "travel",
      "vacation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hotel"
  },
  {
    "name": "hotjar",
    "search": [
      "UX",
      "analytics",
      "conversion rate",
      "feedback",
      "heatmap",
      "hotjar",
      "session recording",
      "user behavior",
      "user experience",
      "website tracking"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hotjar"
  },
  {
    "name": "hourglass",
    "search": [
      "countdown",
      "hourglass",
      "hourglass not done",
      "loading",
      "minute",
      "sand",
      "stopwatch",
      "time",
      "timer",
      "waiting",
      "hourglass-empty"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hourglass"
  },
  {
    "name": "hourglass-end",
    "search": [
      "complete",
      "countdown",
      "elapsed",
      "end",
      "finished",
      "hourglass",
      "hourglass done",
      "sand",
      "time",
      "timer",
      "waiting",
      "hourglass-3"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hourglass End"
  },
  {
    "name": "hourglass-half",
    "search": [
      "clock",
      "countdown",
      "delay",
      "hourglass",
      "hourglass-half",
      "pending",
      "sand",
      "stopwatch",
      "time",
      "timer",
      "waiting",
      "hourglass-2"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Hourglass Half"
  },
  {
    "name": "hourglass-start",
    "search": [
      "clock",
      "countdown",
      "duration",
      "elapsed",
      "hourglass",
      "sand",
      "stopwatch",
      "time",
      "timer",
      "waiting",
      "hourglass-1"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hourglass Start"
  },
  {
    "name": "house",
    "search": [
      "abode",
      "building",
      "domicile",
      "dwelling",
      "home",
      "house",
      "living place",
      "main",
      "property",
      "real estate",
      "residence",
      "shelter",
      "home-alt",
      "home-lg-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "House"
  },
  {
    "name": "house-chimney",
    "search": [
      "abode",
      "building",
      "chimney",
      "dwelling",
      "hearth",
      "home",
      "house",
      "main house",
      "residence",
      "rooftop",
      "smoke",
      "home-lg"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Chimney"
  },
  {
    "name": "house-chimney-crack",
    "search": [
      "broken",
      "building",
      "chimney",
      "crack",
      "damage",
      "disaster",
      "earthquake",
      "hazard",
      "home",
      "house",
      "insurance",
      "repair",
      "structural",
      "house-damage"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Chimney Crack"
  },
  {
    "name": "house-chimney-medical",
    "search": [
      "clinic",
      "covid-19",
      "doctor",
      "general practitioner",
      "health center",
      "health office",
      "healthcare",
      "hospital",
      "house call",
      "infirmary",
      "medical",
      "medical office",
      "outpatient",
      "telemedicine",
      "clinic-medical"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Chimney Medical"
  },
  {
    "name": "house-chimney-user",
    "search": [
      "family",
      "home",
      "house",
      "isolation",
      "occupant",
      "person",
      "quarantine",
      "resident",
      "shelter",
      "stay-at-home",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Chimney User"
  },
  {
    "name": "house-chimney-window",
    "search": [
      "abode",
      "building",
      "chimney",
      "domestic",
      "dwelling",
      "family",
      "home",
      "house",
      "property",
      "real estate",
      "residence",
      "shelter",
      "window"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Chimney Window"
  },
  {
    "name": "house-circle-check",
    "search": [
      "approved",
      "check",
      "confirmed",
      "enabled",
      "home",
      "house",
      "ok",
      "okay",
      "residence",
      "safe",
      "secure",
      "validate",
      "verified"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Circle Check"
  },
  {
    "name": "house-circle-exclamation",
    "search": [
      "abode",
      "alert",
      "caution",
      "error",
      "exclamation",
      "home",
      "house",
      "issue",
      "notification",
      "problem",
      "residence",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Circle Exclamation"
  },
  {
    "name": "house-circle-xmark",
    "search": [
      "abandon",
      "cancel",
      "cancelation",
      "circle-x",
      "clear",
      "close",
      "delete",
      "deny",
      "home",
      "house",
      "no",
      "reject",
      "remove",
      "uncheck",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Circle Xmark"
  },
  {
    "name": "house-crack",
    "search": [
      "broken",
      "building",
      "collapse",
      "crack",
      "damage",
      "disaster",
      "earthquake",
      "home",
      "house",
      "insurance",
      "repair",
      "structural"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Crack"
  },
  {
    "name": "house-fire",
    "search": [
      "alarm",
      "blaze",
      "burning",
      "disaster",
      "emergency",
      "fire",
      "hazard",
      "home",
      "house",
      "rescue",
      "smoke"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Fire"
  },
  {
    "name": "house-flag",
    "search": [
      "accommodation",
      "cabin",
      "camp",
      "campsite",
      "flag",
      "home",
      "house",
      "lodging",
      "residence",
      "shelter",
      "travel",
      "vacation"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Flag"
  },
  {
    "name": "house-flood-water",
    "search": [
      "damage",
      "disaster",
      "emergency",
      "flood",
      "home",
      "house",
      "leak",
      "overflow",
      "property loss",
      "storm",
      "water",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Flood Water"
  },
  {
    "name": "house-flood-water-circle-arrow-right",
    "search": [
      "arrow",
      "damage",
      "disaster",
      "emergency",
      "evacuation",
      "flood",
      "home",
      "house",
      "insurance",
      "moving out",
      "natural disaster",
      "right",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Flood Water Circle Arrow Right"
  },
  {
    "name": "house-laptop",
    "search": [
      "computer",
      "device",
      "home computer",
      "home office",
      "laptop",
      "online work",
      "remote work",
      "telecommute",
      "telework",
      "virtual office",
      "work from home",
      "laptop-house"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Laptop"
  },
  {
    "name": "house-lock",
    "search": [
      "home",
      "house",
      "lock",
      "lockdown",
      "locked",
      "padlock",
      "privacy",
      "protected",
      "quarantine",
      "secure",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Lock"
  },
  {
    "name": "house-medical",
    "search": [
      "clinic",
      "covid-19",
      "doctor",
      "emergency",
      "facility",
      "general practitioner",
      "health",
      "healthcare",
      "hospital",
      "infirmary",
      "medical",
      "medicine",
      "office",
      "outpatient",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Medical"
  },
  {
    "name": "house-medical-circle-check",
    "search": [
      "approved",
      "check",
      "clinic",
      "confirmed",
      "enable",
      "health",
      "hospital",
      "medical",
      "ok",
      "okay",
      "safe",
      "valid",
      "verified",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Medical Circle Check"
  },
  {
    "name": "house-medical-circle-exclamation",
    "search": [
      "alert",
      "care",
      "clinic",
      "emergency",
      "exclamation",
      "health",
      "hospital",
      "medical",
      "urgent",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Medical Circle Exclamation"
  },
  {
    "name": "house-medical-circle-xmark",
    "search": [
      "cancel",
      "clinic",
      "close",
      "cross",
      "delete",
      "health",
      "hospital",
      "medical",
      "no",
      "remove",
      "stop",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Medical Circle Xmark"
  },
  {
    "name": "house-medical-flag",
    "search": [
      "aid",
      "clinic",
      "emergency",
      "field hospital",
      "first aid",
      "health",
      "healthcare",
      "hospital",
      "infirmary",
      "medical",
      "medical flag",
      "medical tent"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Medical Flag"
  },
  {
    "name": "house-signal",
    "search": [
      "building",
      "connect",
      "connection",
      "family",
      "home",
      "house",
      "internet",
      "network",
      "residence",
      "signal",
      "smart home",
      "wifi",
      "wireless"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Signal"
  },
  {
    "name": "house-tsunami",
    "search": [
      "disaster",
      "emergency",
      "flood",
      "house",
      "natural disaster",
      "storm surge",
      "tidal wave",
      "tsunami",
      "water damage",
      "wave"
    ],
    "styles": [
      "solid"
    ],
    "label": "House Tsunami"
  },
  {
    "name": "house-user",
    "search": [
      "account",
      "family",
      "home",
      "house",
      "household",
      "occupant",
      "person",
      "profile",
      "resident",
      "user",
      "home-user"
    ],
    "styles": [
      "solid"
    ],
    "label": "House User"
  },
  {
    "name": "houzz",
    "search": [
      "architecture",
      "decor",
      "home design",
      "home improvement",
      "housing",
      "houzz",
      "interior design",
      "real estate",
      "remodeling",
      "renovation"
    ],
    "styles": [
      "brands"
    ],
    "label": "Houzz"
  },
  {
    "name": "hryvnia-sign",
    "search": [
      "UAH",
      "Ukrainian currency",
      "cash",
      "currency",
      "currency symbol",
      "finance",
      "hryvnia",
      "hryvnia sign",
      "money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hryvnia Sign"
  },
  {
    "name": "html5",
    "search": [
      "coding",
      "frontend",
      "html",
      "html5",
      "internet",
      "markup",
      "programming",
      "web",
      "web design",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Html5"
  },
  {
    "name": "hubspot",
    "search": [
      "business growth",
      "crm",
      "customer relationship management",
      "email marketing",
      "hubspot",
      "inbound marketing",
      "lead generation",
      "marketing automation",
      "marketing platform",
      "sales software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Hubspot"
  },
  {
    "name": "hugging-face",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Hugging Face"
  },
  {
    "name": "hurricane",
    "search": [
      "coriolis effect",
      "cyclone",
      "eye",
      "hurricane",
      "natural disaster",
      "severe weather",
      "storm",
      "tropical cyclone",
      "typhoon",
      "weather",
      "wind"
    ],
    "styles": [
      "solid"
    ],
    "label": "Hurricane"
  },
  {
    "name": "i",
    "search": [
      "alphabet",
      "capital i",
      "character",
      "letter i",
      "lowercase i",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "I"
  },
  {
    "name": "i-cursor",
    "search": [
      "cursor",
      "editing",
      "i-beam",
      "insertion",
      "text",
      "text-caret",
      "text-editing",
      "typing",
      "write",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "I Cursor"
  },
  {
    "name": "ice-cream",
    "search": [
      "chocolate",
      "cold",
      "cone",
      "dessert",
      "frozen",
      "frozen yogurt",
      "gelato",
      "ice cream",
      "scoop",
      "snack",
      "sorbet",
      "summer",
      "sweet",
      "treat",
      "vanilla"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ice Cream"
  },
  {
    "name": "icicles",
    "search": [
      "chilly",
      "cold",
      "drip",
      "freeze",
      "frost",
      "frozen",
      "hanging",
      "ice",
      "icicle",
      "sharp",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Icicles"
  },
  {
    "name": "icons",
    "search": [
      "bolt",
      "electricity",
      "emoji",
      "energy",
      "flash",
      "icon",
      "lightning",
      "power",
      "sign",
      "symbol",
      "heart-music-camera-bolt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Icons"
  },
  {
    "name": "id-badge",
    "search": [
      "badge",
      "card",
      "contact",
      "credential",
      "id",
      "identification",
      "identity",
      "license",
      "name tag",
      "profile",
      "user",
      "username"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Id Badge"
  },
  {
    "name": "id-card",
    "search": [
      "badge",
      "card",
      "contact",
      "credentials",
      "demographics",
      "document",
      "id",
      "identification",
      "identity",
      "license",
      "personal",
      "profile",
      "registration",
      "user",
      "username",
      "drivers-license"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Id Card"
  },
  {
    "name": "id-card-clip",
    "search": [
      "badge",
      "card",
      "contact",
      "credentials",
      "demographics",
      "document",
      "id",
      "identification",
      "identity",
      "license",
      "pass",
      "profile",
      "user",
      "username",
      "id-card-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Id Card Clip"
  },
  {
    "name": "ideal",
    "search": [
      "banking",
      "digital wallet",
      "ecommerce",
      "finance",
      "ideal",
      "ideal logo",
      "money transfer",
      "online payment",
      "payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ideal"
  },
  {
    "name": "igloo",
    "search": [
      "arctic",
      "cold",
      "dome",
      "home",
      "house",
      "ice",
      "igloo",
      "inuit",
      "shelter",
      "snow",
      "snow house",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Igloo"
  },
  {
    "name": "image",
    "search": [
      "gallery",
      "image",
      "image file",
      "landscape",
      "photo",
      "photo album",
      "photograph",
      "picture",
      "picture frame",
      "snapshot"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Image"
  },
  {
    "name": "image-portrait",
    "search": [
      "avatar",
      "id",
      "image",
      "img",
      "photo",
      "picture",
      "portrait",
      "profile",
      "selfie",
      "user",
      "username"
    ],
    "styles": [
      "solid"
    ],
    "label": "Image Portrait"
  },
  {
    "name": "images",
    "search": [
      "album",
      "gallery",
      "image",
      "landscape",
      "media",
      "photo",
      "photo album",
      "photo gallery",
      "photograph",
      "picture",
      "picture frame",
      "snapshot"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Images"
  },
  {
    "name": "imdb",
    "search": [
      "entertainment",
      "films",
      "imdb",
      "internet movie database",
      "movies",
      "ratings",
      "reviews",
      "tv"
    ],
    "styles": [
      "brands"
    ],
    "label": "Imdb"
  },
  {
    "name": "inbox",
    "search": [
      "archive",
      "box",
      "delivery",
      "email",
      "folder",
      "inbox",
      "incoming",
      "letters",
      "mail",
      "message",
      "post",
      "tray"
    ],
    "styles": [
      "solid"
    ],
    "label": "Inbox"
  },
  {
    "name": "indent",
    "search": [
      "align",
      "format",
      "indent",
      "justify",
      "layout",
      "margin",
      "paragraph",
      "spacing",
      "tab",
      "text-indent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Indent"
  },
  {
    "name": "indian-rupee-sign",
    "search": [
      "INR",
      "Indian Rupee",
      "Indian currency",
      "currency",
      "financial",
      "money",
      "payment",
      "price",
      "rupee",
      "rupee symbol",
      "indian-rupee",
      "inr"
    ],
    "styles": [
      "solid"
    ],
    "label": "Indian Rupee Sign"
  },
  {
    "name": "industry",
    "search": [
      "assembly",
      "building",
      "facility",
      "factory",
      "industrial",
      "industry",
      "manufacturing",
      "mill",
      "plant",
      "production",
      "warehouse",
      "workshop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Industry"
  },
  {
    "name": "infinity",
    "search": [
      "continuous",
      "endless",
      "eternity",
      "forever",
      "infinite",
      "infinity",
      "loop",
      "math",
      "symbol",
      "timeless",
      "unbounded",
      "universal"
    ],
    "styles": [
      "solid"
    ],
    "label": "Infinity"
  },
  {
    "name": "info",
    "search": [
      "about",
      "data",
      "details",
      "explanation",
      "facts",
      "guidance",
      "help",
      "info",
      "information",
      "more",
      "support"
    ],
    "styles": [
      "solid"
    ],
    "label": "Info"
  },
  {
    "name": "instagram",
    "search": [
      "IG",
      "Instagram",
      "app",
      "feed",
      "filter",
      "influencer",
      "photo sharing",
      "reels",
      "social media",
      "social network",
      "stories"
    ],
    "styles": [
      "brands"
    ],
    "label": "Instagram"
  },
  {
    "name": "instalod",
    "search": [
      "app",
      "download",
      "file transfer",
      "installation",
      "instaload",
      "instalod",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Instalod"
  },
  {
    "name": "intercom",
    "search": [
      "chat",
      "communication",
      "customer service",
      "customer support",
      "helpdesk",
      "intercom",
      "live chat",
      "messaging"
    ],
    "styles": [
      "brands"
    ],
    "label": "Intercom"
  },
  {
    "name": "internet-archive",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Internet Archive"
  },
  {
    "name": "internet-explorer",
    "search": [
      "browser",
      "explorer",
      "ie",
      "internet explorer",
      "legacy browser",
      "microsoft",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Internet Explorer"
  },
  {
    "name": "invision",
    "search": [
      "app",
      "collaboration",
      "design",
      "interface",
      "invision",
      "prototyping",
      "ui",
      "ux"
    ],
    "styles": [
      "brands"
    ],
    "label": "Invision"
  },
  {
    "name": "ioxhost",
    "search": [
      "cloud hosting",
      "hosting",
      "internet service",
      "ioxhost",
      "server",
      "web hosting",
      "web services"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ioxhost"
  },
  {
    "name": "italic",
    "search": [
      "emphasis",
      "emphasis-style",
      "font",
      "format",
      "formatting",
      "italic",
      "slant",
      "style",
      "text",
      "type",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "Italic"
  },
  {
    "name": "itch-io",
    "search": [
      "digital games",
      "game marketplace",
      "game store",
      "gaming platform",
      "indie developer",
      "indie games",
      "itch.io"
    ],
    "styles": [
      "brands"
    ],
    "label": "Itch Io"
  },
  {
    "name": "itunes",
    "search": [
      "apple",
      "apple music",
      "audio player",
      "digital music",
      "itunes",
      "media player",
      "music app",
      "music download",
      "music library",
      "music store"
    ],
    "styles": [
      "brands"
    ],
    "label": "Itunes"
  },
  {
    "name": "itunes-note",
    "search": [
      "apple music",
      "audio",
      "itunes",
      "melody",
      "music",
      "note",
      "song",
      "sound"
    ],
    "styles": [
      "brands"
    ],
    "label": "Itunes Note"
  },
  {
    "name": "j",
    "search": [
      "Latin letter",
      "alphabet",
      "capital j",
      "character",
      "letter j",
      "lowercase j",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "J"
  },
  {
    "name": "jar",
    "search": [
      "bottle",
      "canning",
      "container",
      "food",
      "glass",
      "jam",
      "jar",
      "jelly",
      "preserve",
      "storage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jar"
  },
  {
    "name": "jar-wheat",
    "search": [
      "baking",
      "cereal",
      "flour",
      "food container",
      "grain",
      "harvest",
      "ingredient",
      "jar",
      "pantry",
      "storage",
      "wheat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jar Wheat"
  },
  {
    "name": "java",
    "search": [
      "coding",
      "coffee",
      "java",
      "java language",
      "java platform",
      "java programming",
      "jvm",
      "programming",
      "software development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Java"
  },
  {
    "name": "jedi",
    "search": [
      "fantasy",
      "force",
      "galactic republic",
      "jedi",
      "jedi council",
      "jedi knight",
      "jedi master",
      "jedi order",
      "lightsaber",
      "padawan",
      "sci-fi",
      "skywalker",
      "space opera",
      "star wars",
      "yoda"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jedi"
  },
  {
    "name": "jedi-order",
    "search": [
      "jedi",
      "jedi emblem",
      "jedi order",
      "jedi symbol",
      "star wars",
      "star wars emblem",
      "star wars logo",
      "star wars symbol",
      "starwars"
    ],
    "styles": [
      "brands"
    ],
    "label": "Jedi Order"
  },
  {
    "name": "jenkins",
    "search": [
      "automation",
      "automation server",
      "build server",
      "ci",
      "continuous integration",
      "devops",
      "jenkins",
      "open source",
      "pipeline",
      "software development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Jenkins"
  },
  {
    "name": "jet-fighter",
    "search": [
      "aircraft",
      "airforce",
      "airplane",
      "aviation",
      "combat",
      "fast",
      "fighter",
      "fly",
      "jet",
      "maverick",
      "military",
      "pilot",
      "plane",
      "top gun",
      "warplane",
      "fighter-jet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jet Fighter"
  },
  {
    "name": "jet-fighter-up",
    "search": [
      "aircraft",
      "airforce",
      "airplane",
      "aviation",
      "combat",
      "fast",
      "fighter",
      "fly",
      "jet",
      "military",
      "pilot",
      "plane",
      "top gun",
      "travel",
      "warplane"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jet Fighter Up"
  },
  {
    "name": "jira",
    "search": [
      "agile",
      "atlassian",
      "bug tracking",
      "issue tracker",
      "jira",
      "kanban",
      "project management",
      "scrum",
      "software development",
      "task management"
    ],
    "styles": [
      "brands"
    ],
    "label": "Jira"
  },
  {
    "name": "joget",
    "search": [
      "app builder",
      "business process management",
      "joget",
      "joget workflow",
      "low code",
      "no code",
      "workflow automation"
    ],
    "styles": [
      "brands"
    ],
    "label": "Joget"
  },
  {
    "name": "joint",
    "search": [
      "blunt",
      "cannabis",
      "doobie",
      "ganja",
      "herb",
      "joint cigarette",
      "marijuana",
      "pot",
      "reefer",
      "roach",
      "rolled cigarette",
      "smoke",
      "smoking",
      "spliff",
      "weed"
    ],
    "styles": [
      "solid"
    ],
    "label": "Joint"
  },
  {
    "name": "joomla",
    "search": [
      "cms",
      "content management system",
      "joomla",
      "joomla cms",
      "joomla logo",
      "open source",
      "php",
      "web platform",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Joomla"
  },
  {
    "name": "js",
    "search": [
      "coding",
      "developer",
      "javascript",
      "js",
      "language",
      "programming",
      "script",
      "web",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Js"
  },
  {
    "name": "jsfiddle",
    "search": [
      "code editor",
      "code snippet",
      "coding sandbox",
      "frontend playground",
      "javascript playground",
      "js",
      "js fiddle",
      "jsfiddle",
      "online editor",
      "programming tool",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Jsfiddle"
  },
  {
    "name": "jug-detergent",
    "search": [
      "bottle",
      "cleaning",
      "detergent",
      "fabric softener",
      "jug",
      "laundry",
      "liquid detergent",
      "soap",
      "stain remover",
      "wash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Jug Detergent"
  },
  {
    "name": "julia",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Julia"
  },
  {
    "name": "jxl",
    "search": [
      "codec",
      "graphics",
      "image format",
      "jpeg xl",
      "jxl",
      "photo",
      "picture"
    ],
    "styles": [
      "brands"
    ],
    "label": "Jxl"
  },
  {
    "name": "k",
    "search": [
      "alphabet",
      "capital k",
      "character",
      "letter k",
      "lowercase k",
      "symbol",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "K"
  },
  {
    "name": "kaaba",
    "search": [
      "cube",
      "hajj",
      "holy site",
      "islam",
      "kaaba",
      "mecca",
      "mosque",
      "muslim",
      "pilgrimage",
      "religion",
      "sacred",
      "worship"
    ],
    "styles": [
      "solid"
    ],
    "label": "Kaaba"
  },
  {
    "name": "kaggle",
    "search": [
      "AI",
      "analytics",
      "competitions",
      "data analysis",
      "data platform",
      "data science",
      "datasets",
      "kaggle",
      "machine learning"
    ],
    "styles": [
      "brands"
    ],
    "label": "Kaggle"
  },
  {
    "name": "kakao-talk",
    "search": [
      "chat",
      "instant messaging",
      "kakao",
      "kakao talk",
      "kakaotalk",
      "korean messenger",
      "messaging",
      "messenger",
      "mobile chat",
      "social app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Kakao Talk"
  },
  {
    "name": "key",
    "search": [
      "access",
      "authentication",
      "credential",
      "key",
      "keyhole",
      "lock",
      "passcode",
      "password",
      "private",
      "secret",
      "secure",
      "security",
      "unlock"
    ],
    "styles": [
      "solid"
    ],
    "label": "Key"
  },
  {
    "name": "keybase",
    "search": [
      "chat",
      "cryptography",
      "encryption",
      "identity",
      "keybase",
      "messaging",
      "security",
      "verification"
    ],
    "styles": [
      "brands"
    ],
    "label": "Keybase"
  },
  {
    "name": "keyboard",
    "search": [
      "accessory",
      "computer",
      "data entry",
      "device",
      "hardware",
      "input",
      "keyboard",
      "keypad",
      "keys",
      "text",
      "type",
      "typing",
      "write"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Keyboard"
  },
  {
    "name": "keycdn",
    "search": [
      "caching",
      "cdn",
      "cloud",
      "content delivery network",
      "hosting",
      "internet",
      "keycdn",
      "web performance"
    ],
    "styles": [
      "brands"
    ],
    "label": "Keycdn"
  },
  {
    "name": "khanda",
    "search": [
      "Adi Shakti",
      "Sikh emblem",
      "Sikh symbol",
      "chakkar",
      "double-edged sword",
      "emblem",
      "faith",
      "khanda",
      "religion",
      "sikh",
      "sikhism",
      "spiritual",
      "sword",
      "symbol",
      "warrior emblem"
    ],
    "styles": [
      "solid"
    ],
    "label": "Khanda"
  },
  {
    "name": "kickstarter",
    "search": [
      "backer",
      "campaign",
      "creative",
      "crowdfunding",
      "fundraising",
      "kickstarter",
      "pledge",
      "projects",
      "startup",
      "support",
      "square-kickstarter"
    ],
    "styles": [
      "brands"
    ],
    "label": "Kickstarter"
  },
  {
    "name": "kickstarter-k",
    "search": [
      "creative",
      "crowdfunding",
      "fundraising",
      "kickstarter",
      "ks",
      "projects",
      "startup"
    ],
    "styles": [
      "brands"
    ],
    "label": "Kickstarter K"
  },
  {
    "name": "kip-sign",
    "search": [
      "cash",
      "currency",
      "currency symbol",
      "kip",
      "kip sign",
      "laos",
      "laos kip",
      "laotian currency",
      "laotian kip",
      "money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Kip Sign"
  },
  {
    "name": "kit-medical",
    "search": [
      "aid",
      "doctor",
      "emergency",
      "emt",
      "first aid",
      "health",
      "healthcare",
      "hospital",
      "kit",
      "medical",
      "medicine",
      "nurse",
      "rescue",
      "treatment",
      "first-aid"
    ],
    "styles": [
      "solid"
    ],
    "label": "Kit Medical"
  },
  {
    "name": "kitchen-set",
    "search": [
      "bake",
      "chef",
      "cook",
      "cooking utensils",
      "cookware",
      "frying pan",
      "kitchen",
      "kitchenware",
      "meal prep",
      "pan",
      "pot",
      "skillet",
      "stove"
    ],
    "styles": [
      "solid"
    ],
    "label": "Kitchen Set"
  },
  {
    "name": "kiwi-bird",
    "search": [
      "animal",
      "bird",
      "birdwatching",
      "endangered",
      "fauna",
      "flightless",
      "kiwi",
      "native",
      "new zealand",
      "wildlife"
    ],
    "styles": [
      "solid"
    ],
    "label": "Kiwi Bird"
  },
  {
    "name": "ko-fi",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Ko Fi"
  },
  {
    "name": "korvue",
    "search": [
      "korvue",
      "korvue app",
      "korvue brand",
      "korvue logo",
      "korvue software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Korvue"
  },
  {
    "name": "kubernetes",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Kubernetes"
  },
  {
    "name": "l",
    "search": [
      "Latin letter",
      "alphabet",
      "capital L",
      "character",
      "letter L",
      "lowercase L",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "L"
  },
  {
    "name": "land-mine-on",
    "search": [
      "battlefield",
      "bomb",
      "danger",
      "explosion",
      "explosive",
      "hazard",
      "landmine",
      "military",
      "mine",
      "threat",
      "war",
      "weapon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Land Mine On"
  },
  {
    "name": "landmark",
    "search": [
      "architecture",
      "attraction",
      "building",
      "culture",
      "famous",
      "heritage",
      "historic",
      "memorial",
      "monument",
      "notable",
      "politics",
      "site",
      "society",
      "tourist"
    ],
    "styles": [
      "solid"
    ],
    "label": "Landmark"
  },
  {
    "name": "landmark-dome",
    "search": [
      "architecture",
      "building",
      "capitol",
      "dome",
      "government",
      "heritage",
      "historic",
      "landmark",
      "monument",
      "parliament",
      "political",
      "structure",
      "landmark-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Landmark Dome"
  },
  {
    "name": "landmark-flag",
    "search": [
      "building",
      "capitol",
      "flag",
      "government",
      "historic",
      "landmark",
      "memorial",
      "monument",
      "national",
      "patriotic",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Landmark Flag"
  },
  {
    "name": "language",
    "search": [
      "alphabet",
      "communication",
      "dialect",
      "idiom",
      "language",
      "linguistics",
      "localization",
      "localize",
      "speech",
      "text",
      "translate",
      "translation",
      "vernacular",
      "words"
    ],
    "styles": [
      "solid"
    ],
    "label": "Language"
  },
  {
    "name": "laptop",
    "search": [
      "computer",
      "dell",
      "device",
      "electronics",
      "laptop",
      "mac",
      "macbook",
      "notebook",
      "pc",
      "personal computer",
      "portable",
      "technology"
    ],
    "styles": [
      "solid"
    ],
    "label": "Laptop"
  },
  {
    "name": "laptop-code",
    "search": [
      "code",
      "coding",
      "computer",
      "developer",
      "development",
      "device",
      "laptop",
      "mac",
      "macbook",
      "machine",
      "pc",
      "programming",
      "programming language",
      "software",
      "tech"
    ],
    "styles": [
      "solid"
    ],
    "label": "Laptop Code"
  },
  {
    "name": "laptop-file",
    "search": [
      "computer",
      "digital file",
      "document",
      "education",
      "file",
      "laptop",
      "learning",
      "online learning",
      "remote work",
      "report",
      "screen",
      "technology",
      "work from home"
    ],
    "styles": [
      "solid"
    ],
    "label": "Laptop File"
  },
  {
    "name": "laptop-medical",
    "search": [
      "computer",
      "device",
      "digital health",
      "ehr",
      "electronic health records",
      "health",
      "healthcare",
      "history",
      "laptop",
      "medical",
      "medical records",
      "patient",
      "telemedicine"
    ],
    "styles": [
      "solid"
    ],
    "label": "Laptop Medical"
  },
  {
    "name": "laravel",
    "search": [
      "artisan",
      "backend",
      "developer",
      "eloquent",
      "laravel",
      "mvc",
      "open source",
      "php",
      "php framework",
      "web framework"
    ],
    "styles": [
      "brands"
    ],
    "label": "Laravel"
  },
  {
    "name": "lari-sign",
    "search": [
      "Georgian currency",
      "cash",
      "currency",
      "currency sign",
      "financial",
      "lari",
      "money",
      "payment",
      "price",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lari Sign"
  },
  {
    "name": "lastfm",
    "search": [
      "artist",
      "audio",
      "band",
      "last.fm",
      "lastfm",
      "music",
      "playlist",
      "radio",
      "scrobble",
      "social music",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Lastfm"
  },
  {
    "name": "layer-group",
    "search": [
      "arrangement",
      "category",
      "cluster",
      "collection",
      "group",
      "layers",
      "map",
      "organize",
      "overlay",
      "panel",
      "set",
      "stack"
    ],
    "styles": [
      "solid"
    ],
    "label": "Layer Group"
  },
  {
    "name": "leaf",
    "search": [
      "botany",
      "eco",
      "environment",
      "flora",
      "foliage",
      "garden",
      "green",
      "herb",
      "leaf",
      "natural",
      "nature",
      "organic",
      "plant",
      "sustainable",
      "vegan"
    ],
    "styles": [
      "solid"
    ],
    "label": "Leaf"
  },
  {
    "name": "leanpub",
    "search": [
      "author platform",
      "book platform",
      "digital publishing",
      "ebooks",
      "leanpub",
      "online books",
      "publishing",
      "self-publishing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Leanpub"
  },
  {
    "name": "leetcode",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Leetcode"
  },
  {
    "name": "left-long",
    "search": [
      "arrow-left",
      "back",
      "go back",
      "left",
      "long arrow",
      "previous",
      "return",
      "rewind",
      "undo",
      "long-arrow-alt-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Left Long"
  },
  {
    "name": "left-right",
    "search": [
      "adjust",
      "arrow",
      "arrows-h",
      "direction",
      "drag",
      "expand",
      "horizontal",
      "left arrow",
      "left-right",
      "move",
      "resize",
      "right arrow",
      "slider",
      "wide",
      "arrows-alt-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Left Right"
  },
  {
    "name": "lemon",
    "search": [
      "citrus",
      "citrus fruit",
      "fruit",
      "lemon",
      "lemonade",
      "refreshing",
      "sour",
      "summer",
      "tart",
      "vitamin C",
      "yellow"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Lemon"
  },
  {
    "name": "leo",
    "search": [
      "astrology",
      "august",
      "constellation",
      "fire sign",
      "horoscope",
      "july",
      "leo",
      "lion",
      "sign",
      "stars",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Leo"
  },
  {
    "name": "less",
    "search": [
      "coding",
      "css",
      "design",
      "frontend",
      "less",
      "lesscss",
      "preprocessor",
      "style",
      "stylesheet",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Less"
  },
  {
    "name": "less-than",
    "search": [
      "arithmetic",
      "comparison",
      "comparison operator",
      "inequality",
      "less than",
      "less-than sign",
      "math",
      "math symbol",
      "operator",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Less Than"
  },
  {
    "name": "less-than-equal",
    "search": [
      "arithmetic",
      "compare",
      "comparison",
      "inequality",
      "less than or equal",
      "math",
      "math operator",
      "relational operator",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Less Than Equal"
  },
  {
    "name": "lets-encrypt",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Lets Encrypt"
  },
  {
    "name": "letterboxd",
    "search": [
      "cinema",
      "film community",
      "films",
      "letterboxd",
      "movie",
      "movies app",
      "ratings",
      "reviews",
      "social network",
      "watchlist"
    ],
    "styles": [
      "brands"
    ],
    "label": "Letterboxd"
  },
  {
    "name": "libra",
    "search": [
      "air sign",
      "astrology",
      "constellation",
      "horoscope",
      "libra",
      "october",
      "scales",
      "september",
      "sign",
      "stars",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Libra"
  },
  {
    "name": "life-ring",
    "search": [
      "coast guard",
      "emergency",
      "flotation",
      "help",
      "life preserver",
      "lifebuoy",
      "lifesaver",
      "overboard",
      "rescue",
      "safety",
      "save",
      "support"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Life Ring"
  },
  {
    "name": "lightbulb",
    "search": [
      "bright",
      "bulb",
      "concept",
      "creativity",
      "electric",
      "electricity",
      "energy",
      "idea",
      "innovation",
      "inspiration",
      "invention",
      "lamp",
      "light",
      "light bulb",
      "thinking"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Lightbulb"
  },
  {
    "name": "line",
    "search": [
      "border",
      "divider",
      "line",
      "lines",
      "path",
      "rule",
      "separator",
      "stroke"
    ],
    "styles": [
      "brands"
    ],
    "label": "Line"
  },
  {
    "name": "lines-leaning",
    "search": [
      "angled",
      "canted",
      "diagonal",
      "domino",
      "falling",
      "imbalance",
      "leaning",
      "leaning tower",
      "slanted",
      "sloping",
      "tilted",
      "tipped"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lines Leaning"
  },
  {
    "name": "link",
    "search": [
      "attach",
      "attachment",
      "bond",
      "chain",
      "connect",
      "connection",
      "fasten",
      "hyperlink",
      "join",
      "link",
      "url"
    ],
    "styles": [
      "solid"
    ],
    "label": "Link"
  },
  {
    "name": "link-slash",
    "search": [
      "attachment",
      "broken",
      "broken link",
      "cancel",
      "chain",
      "disable",
      "disabled",
      "disconnect",
      "link",
      "remove",
      "slash",
      "unlink",
      "chain-broken",
      "chain-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Link Slash"
  },
  {
    "name": "linkedin",
    "search": [
      "business",
      "career",
      "jobs",
      "linkedin",
      "linkedin-square",
      "professional network",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Linkedin"
  },
  {
    "name": "linkedin-in",
    "search": [
      "business networking",
      "linkedin",
      "linkedin icon",
      "linkedin logo",
      "linkin",
      "professional network",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Linkedin In"
  },
  {
    "name": "linktree",
    "search": [
      "bio link",
      "link aggregator",
      "link landing page",
      "link tree",
      "links",
      "linktree",
      "profile links",
      "social links"
    ],
    "styles": [
      "brands"
    ],
    "label": "Linktree"
  },
  {
    "name": "linode",
    "search": [
      "VPS",
      "cloud computing",
      "cloud hosting",
      "cloud infrastructure",
      "cloud server",
      "hosting provider",
      "linode",
      "linode cloud",
      "virtual server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Linode"
  },
  {
    "name": "linux",
    "search": [
      "distro",
      "kernel",
      "linux",
      "open source",
      "operating system",
      "penguin",
      "tux"
    ],
    "styles": [
      "brands"
    ],
    "label": "Linux"
  },
  {
    "name": "lira-sign",
    "search": [
      "cash",
      "currency",
      "finance",
      "lira",
      "money",
      "payment",
      "symbol",
      "turkish currency",
      "turkish lira",
      "turkish money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lira Sign"
  },
  {
    "name": "list",
    "search": [
      "bullet",
      "checklist",
      "completed",
      "done",
      "finished",
      "items",
      "list",
      "ol",
      "ordered",
      "outline",
      "points",
      "summary",
      "tasks",
      "todo",
      "ul",
      "unordered",
      "list-squares"
    ],
    "styles": [
      "solid"
    ],
    "label": "List"
  },
  {
    "name": "list-check",
    "search": [
      "approve",
      "checklist",
      "completed",
      "done",
      "mark",
      "progress",
      "project management",
      "summary",
      "task list",
      "tick",
      "to do",
      "verify",
      "tasks"
    ],
    "styles": [
      "solid"
    ],
    "label": "List Check"
  },
  {
    "name": "list-ol",
    "search": [
      "checklist",
      "items",
      "list",
      "numbered list",
      "numbers",
      "ol",
      "ordered list",
      "outline",
      "sequence",
      "steps",
      "tasks",
      "todo",
      "list-1-2",
      "list-numeric"
    ],
    "styles": [
      "solid"
    ],
    "label": "List Ol"
  },
  {
    "name": "list-ul",
    "search": [
      "bullet",
      "checklist",
      "items",
      "list",
      "points",
      "summary",
      "survey",
      "tasks",
      "todo",
      "ul",
      "unordered",
      "unordered list",
      "list-dots"
    ],
    "styles": [
      "solid"
    ],
    "label": "List Ul"
  },
  {
    "name": "litecoin-sign",
    "search": [
      "LTC",
      "blockchain",
      "coin",
      "crypto",
      "cryptocurrency",
      "currency",
      "digital currency",
      "litecoin",
      "token"
    ],
    "styles": [
      "solid"
    ],
    "label": "Litecoin Sign"
  },
  {
    "name": "location-arrow",
    "search": [
      "address",
      "arrow",
      "compass",
      "coordinate",
      "direction",
      "gps",
      "location",
      "map",
      "navigation",
      "place",
      "pointer",
      "route",
      "travel",
      "waypoint"
    ],
    "styles": [
      "solid"
    ],
    "label": "Location Arrow"
  },
  {
    "name": "location-crosshairs",
    "search": [
      "coordinate",
      "crosshairs",
      "find",
      "geolocation",
      "gps",
      "location",
      "map",
      "navigation",
      "pinpoint",
      "place",
      "position",
      "target",
      "tracking",
      "where"
    ],
    "styles": [
      "solid"
    ],
    "label": "Location Crosshairs"
  },
  {
    "name": "location-dot",
    "search": [
      "address",
      "coordinates",
      "destination",
      "geotag",
      "gps",
      "location",
      "map",
      "map marker",
      "marker",
      "navigation",
      "pin",
      "place",
      "point of interest",
      "position",
      "route",
      "spot",
      "travel",
      "waypoint",
      "map-marker-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Location Dot"
  },
  {
    "name": "location-pin",
    "search": [
      "address",
      "coordinates",
      "destination",
      "drop",
      "gps",
      "location",
      "map",
      "map marker",
      "marker",
      "navigation",
      "pin",
      "place",
      "point of interest",
      "position",
      "route",
      "spot",
      "travel",
      "waypoint",
      "map-marker"
    ],
    "styles": [
      "solid"
    ],
    "label": "Location Pin"
  },
  {
    "name": "location-pin-lock",
    "search": [
      "location",
      "lock",
      "lockdown",
      "locked",
      "map",
      "padlock",
      "pin",
      "privacy",
      "protected",
      "quarantine",
      "restricted",
      "secure"
    ],
    "styles": [
      "solid"
    ],
    "label": "Location Pin Lock"
  },
  {
    "name": "lock",
    "search": [
      "access",
      "authentication",
      "closed",
      "lock",
      "locked",
      "padlock",
      "password",
      "privacy",
      "private",
      "protect",
      "safety",
      "secure",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lock"
  },
  {
    "name": "lock-open",
    "search": [
      "access",
      "authorized",
      "lock",
      "open",
      "open lock",
      "padlock",
      "permission",
      "privacy",
      "protection",
      "safe",
      "security",
      "unlock",
      "unlocked"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lock Open"
  },
  {
    "name": "locust",
    "search": [
      "biblical plague",
      "crop damage",
      "grasshopper",
      "horde",
      "infestation",
      "insect",
      "locust",
      "outbreak",
      "pest",
      "plague",
      "swarm"
    ],
    "styles": [
      "solid"
    ],
    "label": "Locust"
  },
  {
    "name": "lumon",
    "search": [
      "lumon",
      "lumon balcony",
      "lumon brand",
      "lumon company",
      "lumon glass",
      "lumon logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Lumon"
  },
  {
    "name": "lumon-drop",
    "search": [
      "brand",
      "company",
      "drop",
      "logo",
      "lumon",
      "lumon drop"
    ],
    "styles": [
      "brands"
    ],
    "label": "Lumon Drop"
  },
  {
    "name": "lungs",
    "search": [
      "air",
      "anatomy",
      "breath",
      "breathing",
      "covid-19",
      "exhale",
      "health",
      "inhale",
      "lung",
      "lungs",
      "medicine",
      "organ",
      "pulmonary",
      "respiration",
      "respiratory"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lungs"
  },
  {
    "name": "lungs-virus",
    "search": [
      "breath",
      "coronavirus",
      "covid-19",
      "disease",
      "flu",
      "health",
      "illness",
      "infection",
      "lungs",
      "pandemic",
      "respiratory",
      "respiratory illness",
      "sickness",
      "virus",
      "virus infection"
    ],
    "styles": [
      "solid"
    ],
    "label": "Lungs Virus"
  },
  {
    "name": "lyft",
    "search": [
      "app",
      "car service",
      "lyft",
      "mobility",
      "ride",
      "rideshare",
      "taxi",
      "transportation",
      "travel"
    ],
    "styles": [
      "brands"
    ],
    "label": "Lyft"
  },
  {
    "name": "m",
    "search": [
      "alphabet",
      "capital M",
      "character",
      "initial",
      "letter M",
      "lowercase m",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "M"
  },
  {
    "name": "magento",
    "search": [
      "adobe magento",
      "cms",
      "ecommerce",
      "magento",
      "marketplace",
      "online store",
      "platform",
      "shopping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Magento"
  },
  {
    "name": "magnet",
    "search": [
      "attract",
      "attraction",
      "force",
      "horseshoe",
      "iron",
      "lodestone",
      "magnet",
      "magnetic",
      "metal",
      "north pole",
      "polarity",
      "pull",
      "south pole",
      "tool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnet"
  },
  {
    "name": "magnifying-glass",
    "search": [
      "bigger",
      "enlarge",
      "find",
      "glass",
      "inspect",
      "inspection",
      "magnifier",
      "magnify",
      "magnifying glass",
      "preview",
      "search",
      "tool",
      "zoom"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass"
  },
  {
    "name": "magnifying-glass-arrow-right",
    "search": [
      "arrow",
      "explore",
      "find",
      "forward",
      "go",
      "lookup",
      "magnifier",
      "next",
      "proceed",
      "search"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Arrow Right"
  },
  {
    "name": "magnifying-glass-chart",
    "search": [
      "analysis",
      "analytics",
      "chart",
      "data",
      "graph",
      "inspect",
      "magnifier",
      "magnifying glass",
      "market",
      "overview",
      "report",
      "revenue",
      "search",
      "statistics",
      "trends"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Chart"
  },
  {
    "name": "magnifying-glass-dollar",
    "search": [
      "analyze",
      "budget",
      "cost",
      "currency",
      "dollar",
      "finance",
      "find",
      "inspect",
      "magnifier",
      "magnify",
      "money",
      "price",
      "search",
      "zoom",
      "search-dollar"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Dollar"
  },
  {
    "name": "magnifying-glass-location",
    "search": [
      "area",
      "detect",
      "explore",
      "find",
      "location",
      "magnifier",
      "magnify",
      "map",
      "navigation",
      "pinpoint",
      "place",
      "search",
      "spot",
      "zoom",
      "search-location"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Location"
  },
  {
    "name": "magnifying-glass-minus",
    "search": [
      "decrease",
      "magnifier",
      "minimize",
      "minus",
      "reduce",
      "search less",
      "shrink",
      "smaller",
      "zoom out",
      "zoom-out icon",
      "search-minus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Minus"
  },
  {
    "name": "magnifying-glass-plus",
    "search": [
      "add",
      "bigger",
      "enlarge",
      "find",
      "magnify",
      "magnifying glass",
      "plus",
      "positive",
      "search",
      "zoom",
      "zoom in",
      "search-plus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Magnifying Glass Plus"
  },
  {
    "name": "mailchimp",
    "search": [
      "automation",
      "campaign",
      "chimp",
      "email marketing",
      "email service",
      "mail service",
      "mailchimp",
      "marketing",
      "marketing platform",
      "newsletter"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mailchimp"
  },
  {
    "name": "manat-sign",
    "search": [
      "Azerbaijan currency",
      "Turkmenistan currency",
      "currency",
      "currency symbol",
      "financial symbol",
      "manat",
      "manat sign",
      "money"
    ],
    "styles": [
      "solid"
    ],
    "label": "Manat Sign"
  },
  {
    "name": "mandalorian",
    "search": [
      "armor",
      "beskar",
      "bounty hunter",
      "din djarin",
      "disney plus",
      "helmet",
      "mandalorian",
      "sci-fi",
      "star wars",
      "tv show",
      "warrior"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mandalorian"
  },
  {
    "name": "map",
    "search": [
      "address",
      "atlas",
      "chart",
      "coordinates",
      "destination",
      "directions",
      "gps",
      "guide",
      "location",
      "map",
      "navigation",
      "pin",
      "place",
      "point of interest",
      "position",
      "route",
      "travel",
      "world",
      "world map"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Map"
  },
  {
    "name": "map-location",
    "search": [
      "address",
      "coordinates",
      "destination",
      "geolocation",
      "gps",
      "location",
      "map",
      "map marker",
      "marker",
      "navigation",
      "pin",
      "place",
      "point of interest",
      "position",
      "route",
      "spot",
      "travel",
      "waypoint",
      "map-marked"
    ],
    "styles": [
      "solid"
    ],
    "label": "Map Location"
  },
  {
    "name": "map-location-dot",
    "search": [
      "address",
      "coordinates",
      "destination",
      "drop pin",
      "find",
      "geolocation",
      "gps",
      "location",
      "map",
      "map marker",
      "marker",
      "navigation",
      "pin",
      "place",
      "point of interest",
      "position",
      "route",
      "spot",
      "travel",
      "waypoint",
      "map-marked-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Map Location Dot"
  },
  {
    "name": "map-pin",
    "search": [
      "address",
      "coordinates",
      "destination",
      "droppin",
      "geo",
      "gps",
      "location",
      "location marker",
      "map",
      "map marker",
      "map pin",
      "marker",
      "navigation",
      "pin",
      "place",
      "position",
      "pushpin",
      "spot",
      "travel",
      "waypoint"
    ],
    "styles": [
      "solid"
    ],
    "label": "Map Pin"
  },
  {
    "name": "markdown",
    "search": [
      "developer",
      "documentation",
      "formatting",
      "markdown",
      "markup",
      "md",
      "readme",
      "syntax",
      "text",
      "writing"
    ],
    "styles": [
      "brands"
    ],
    "label": "Markdown"
  },
  {
    "name": "marker",
    "search": [
      "annotate",
      "coloring",
      "draw",
      "edit",
      "highlight",
      "marker",
      "marker pen",
      "marker tip",
      "modify",
      "pen",
      "sharpie",
      "sketch",
      "update",
      "write"
    ],
    "styles": [
      "solid"
    ],
    "label": "Marker"
  },
  {
    "name": "mars",
    "search": [
      "gender",
      "male",
      "male gender",
      "male gender symbol",
      "male icon",
      "male sex",
      "male sign",
      "male symbol",
      "man",
      "mars",
      "masculinity"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars"
  },
  {
    "name": "mars-and-venus",
    "search": [
      "Mars and Venus",
      "female",
      "gender",
      "gender diversity",
      "gender equality",
      "gender identity",
      "gender signs",
      "gender symbols",
      "intersex",
      "male",
      "male and female",
      "transgender"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars And Venus"
  },
  {
    "name": "mars-and-venus-burst",
    "search": [
      "astrology",
      "burst",
      "conflict",
      "female",
      "gender",
      "love",
      "male",
      "mars",
      "relationship",
      "symbols",
      "venus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars And Venus Burst"
  },
  {
    "name": "mars-double",
    "search": [
      "LGBTQ",
      "double male",
      "gay",
      "gender",
      "male",
      "male couple",
      "male gender",
      "male symbol",
      "masculinity",
      "men",
      "same-sex male"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars Double"
  },
  {
    "name": "mars-stroke",
    "search": [
      "accessibility",
      "disability",
      "gender",
      "health",
      "male",
      "medical",
      "sign",
      "stroke",
      "symbol",
      "transgender"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars Stroke"
  },
  {
    "name": "mars-stroke-right",
    "search": [
      "gender",
      "gender male",
      "gender symbol",
      "horizontal male",
      "male",
      "male sign",
      "male symbol",
      "mars",
      "masculinity",
      "right stroke",
      "mars-stroke-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars Stroke Right"
  },
  {
    "name": "mars-stroke-up",
    "search": [
      "Mars",
      "arrow",
      "gender",
      "gender symbol",
      "male",
      "male gender",
      "masculine",
      "stroke",
      "symbol",
      "up",
      "mars-stroke-v"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mars Stroke Up"
  },
  {
    "name": "martini-glass",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "celebration",
      "cocktail",
      "cocktail glass",
      "drink",
      "drinkware",
      "glass",
      "happy hour",
      "liquor",
      "martini",
      "party",
      "glass-martini-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Martini Glass"
  },
  {
    "name": "martini-glass-citrus",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "citrus",
      "cocktail",
      "drink",
      "gin",
      "glass",
      "lemon",
      "lime",
      "margarita",
      "martini",
      "party",
      "refreshment",
      "vodka"
    ],
    "styles": [
      "solid"
    ],
    "label": "Martini Glass Citrus"
  },
  {
    "name": "martini-glass-empty",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "celebration",
      "cocktail",
      "drink",
      "glass",
      "liquor",
      "martini",
      "nightlife",
      "party",
      "spirits",
      "glass-martini"
    ],
    "styles": [
      "solid"
    ],
    "label": "Martini Glass Empty"
  },
  {
    "name": "mask",
    "search": [
      "carnival",
      "costume",
      "costume party",
      "disguise",
      "disguise accessory",
      "festival",
      "halloween",
      "mask",
      "masquerade",
      "party",
      "secret",
      "superhero"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mask"
  },
  {
    "name": "mask-face",
    "search": [
      "breath",
      "coronavirus",
      "covid-19",
      "face mask",
      "filter",
      "flu",
      "health",
      "infection",
      "mask",
      "medical mask",
      "pandemic",
      "protection",
      "respirator",
      "safety",
      "surgical mask",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mask Face"
  },
  {
    "name": "mask-ventilator",
    "search": [
      "airway",
      "breathing",
      "breathing apparatus",
      "gas mask",
      "life support",
      "medical mask",
      "oxygen",
      "respirator",
      "respiratory support",
      "ventilation",
      "ventilator"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mask Ventilator"
  },
  {
    "name": "masks-theater",
    "search": [
      "acting",
      "arts",
      "comedy",
      "drama",
      "masks",
      "performance",
      "performance art",
      "play",
      "stage",
      "theater",
      "theatre",
      "theatrical",
      "tragedy",
      "theater-masks"
    ],
    "styles": [
      "solid"
    ],
    "label": "Masks Theater"
  },
  {
    "name": "mastodon",
    "search": [
      "decentralized",
      "federated",
      "fediverse",
      "mastodon",
      "microblogging",
      "network",
      "open source",
      "platform",
      "social",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mastodon"
  },
  {
    "name": "matrix",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Matrix"
  },
  {
    "name": "mattermost",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Mattermost"
  },
  {
    "name": "mattress-pillow",
    "search": [
      "bed",
      "bedding",
      "comfort",
      "mattress",
      "mattress pad",
      "nap",
      "pillow",
      "rest",
      "sleep",
      "sleeping pad"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mattress Pillow"
  },
  {
    "name": "maxcdn",
    "search": [
      "caching",
      "cdn",
      "cloudflare alternative",
      "content delivery network",
      "hosting",
      "internet service",
      "maxcdn",
      "web performance"
    ],
    "styles": [
      "brands"
    ],
    "label": "Maxcdn"
  },
  {
    "name": "maximize",
    "search": [
      "arrows",
      "bigger",
      "enlarge",
      "expand",
      "full screen",
      "fullscreen",
      "grow",
      "increase",
      "maximize",
      "open",
      "resize",
      "scale",
      "stretch",
      "zoom in",
      "expand-arrows-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Maximize"
  },
  {
    "name": "mdb",
    "search": [
      "backend",
      "cloud database",
      "data storage",
      "database",
      "database service",
      "document database",
      "mdb",
      "mongo",
      "mongodb",
      "nosql"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mdb"
  },
  {
    "name": "medal",
    "search": [
      "achievement",
      "award",
      "badge",
      "bronze medal",
      "champion",
      "gold medal",
      "honor",
      "medal",
      "prize",
      "quality",
      "ribbon",
      "silver medal",
      "sports medal",
      "trophy",
      "winner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Medal"
  },
  {
    "name": "medapps",
    "search": [
      "health services",
      "health technology",
      "healthcare apps",
      "medapps",
      "medical apps",
      "medical software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Medapps"
  },
  {
    "name": "medium",
    "search": [
      "articles",
      "blog",
      "blogging",
      "content",
      "medium",
      "platform",
      "publishing",
      "social media",
      "stories",
      "writing",
      "medium-m"
    ],
    "styles": [
      "brands"
    ],
    "label": "Medium"
  },
  {
    "name": "medrt",
    "search": [
      "arbitration",
      "conflict management",
      "dispute resolution",
      "legal",
      "mediation",
      "medrt"
    ],
    "styles": [
      "brands"
    ],
    "label": "Medrt"
  },
  {
    "name": "meetup",
    "search": [
      "community",
      "event",
      "gathering",
      "group",
      "meetup",
      "meetup.com",
      "network",
      "social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Meetup"
  },
  {
    "name": "megaport",
    "search": [
      "cloud",
      "connectivity",
      "data center",
      "interconnection",
      "megaport",
      "network",
      "service provider",
      "telecommunications"
    ],
    "styles": [
      "brands"
    ],
    "label": "Megaport"
  },
  {
    "name": "memory",
    "search": [
      "DIMM",
      "RAM",
      "chip",
      "computer",
      "hardware",
      "memory",
      "memory card",
      "memory module",
      "module",
      "stick",
      "technology",
      "volatile"
    ],
    "styles": [
      "solid"
    ],
    "label": "Memory"
  },
  {
    "name": "mendeley",
    "search": [
      "academic",
      "bibliography",
      "citation",
      "library",
      "literature",
      "mendeley",
      "papers",
      "reference manager",
      "research",
      "scholarly"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mendeley"
  },
  {
    "name": "menorah",
    "search": [
      "candle",
      "candles",
      "celebration",
      "festival of lights",
      "hanukkah",
      "jewish",
      "jewish holiday",
      "judaism",
      "light",
      "menorah",
      "menorah candleholder",
      "oil lamp",
      "religious"
    ],
    "styles": [
      "solid"
    ],
    "label": "Menorah"
  },
  {
    "name": "mercury",
    "search": [
      "alchemy",
      "astrology",
      "gender",
      "hybrid",
      "mercury",
      "messenger",
      "planet",
      "roman god",
      "symbol",
      "transgender"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mercury"
  },
  {
    "name": "message",
    "search": [
      "bubble",
      "chat",
      "comment",
      "conversation",
      "discussion",
      "feedback",
      "message",
      "note",
      "notification",
      "reply",
      "sms",
      "speech",
      "talk",
      "text",
      "texting",
      "comment-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Message"
  },
  {
    "name": "meta",
    "search": [
      "meta",
      "meta brand",
      "meta data",
      "meta information",
      "meta tag",
      "metadata"
    ],
    "styles": [
      "brands"
    ],
    "label": "Meta"
  },
  {
    "name": "meteor",
    "search": [
      "asteroid",
      "blaze",
      "comet",
      "falling star",
      "fireball",
      "impact",
      "meteor",
      "meteor shower",
      "meteorite",
      "shooting star",
      "sky",
      "space",
      "streak"
    ],
    "styles": [
      "solid"
    ],
    "label": "Meteor"
  },
  {
    "name": "microblog",
    "search": [
      "blogging platform",
      "content sharing",
      "microblog",
      "microblogging",
      "online journal",
      "short posts",
      "social media",
      "social network",
      "status update"
    ],
    "styles": [
      "brands"
    ],
    "label": "Microblog"
  },
  {
    "name": "microchip",
    "search": [
      "chip",
      "circuit",
      "computer",
      "cpu",
      "device",
      "electronic",
      "hardware",
      "microprocessor",
      "motherboard",
      "processor",
      "semiconductor",
      "silicon",
      "technology"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microchip"
  },
  {
    "name": "microphone",
    "search": [
      "audio",
      "broadcast",
      "karaoke",
      "microphone",
      "music",
      "podcast",
      "record",
      "recording",
      "sing",
      "sound",
      "speech",
      "talk",
      "talking",
      "vocal",
      "voice"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microphone"
  },
  {
    "name": "microphone-lines",
    "search": [
      "audio",
      "broadcast",
      "karaoke",
      "mic",
      "microphone",
      "music",
      "podcast",
      "recording",
      "sing",
      "sound",
      "speech",
      "studio",
      "talking",
      "vocal",
      "voice",
      "microphone-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microphone Lines"
  },
  {
    "name": "microphone-lines-slash",
    "search": [
      "audio",
      "disabled",
      "microphone",
      "mute",
      "muted",
      "no sound",
      "off",
      "podcast",
      "record",
      "silence",
      "sing",
      "sound",
      "voice",
      "microphone-alt-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microphone Lines Slash"
  },
  {
    "name": "microphone-slash",
    "search": [
      "audio off",
      "disable",
      "disabled",
      "microphone",
      "mute",
      "muted",
      "no sound",
      "podcast",
      "record",
      "silence",
      "sing",
      "sound off",
      "voice off"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microphone Slash"
  },
  {
    "name": "microscope",
    "search": [
      "analysis",
      "biology",
      "chemistry",
      "experiment",
      "investigation",
      "laboratory",
      "lens",
      "magnification",
      "magnify",
      "microscope",
      "optics",
      "research",
      "science",
      "study",
      "tool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Microscope"
  },
  {
    "name": "microsoft",
    "search": [
      "azure",
      "microsoft",
      "ms",
      "msft",
      "office",
      "software",
      "technology",
      "windows",
      "windows logo",
      "xbox"
    ],
    "styles": [
      "brands"
    ],
    "label": "Microsoft"
  },
  {
    "name": "mill-sign",
    "search": [
      "currency",
      "finance",
      "financial symbol",
      "measurement",
      "mill sign",
      "monetary unit",
      "money",
      "symbol",
      "unit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mill Sign"
  },
  {
    "name": "minimize",
    "search": [
      "collapse",
      "contract",
      "downsize",
      "hide",
      "minimize",
      "reduce",
      "screen",
      "shrink",
      "smaller",
      "window",
      "compress-arrows-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Minimize"
  },
  {
    "name": "mintbit",
    "search": [
      "blockchain",
      "crypto",
      "cryptocurrency",
      "digital currency",
      "mint bit",
      "mintbit",
      "token"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mintbit"
  },
  {
    "name": "minus",
    "search": [
      "collapse",
      "dash",
      "delete",
      "hide",
      "math",
      "minimize",
      "minus",
      "minus sign",
      "negative",
      "reduce",
      "remove",
      "shrink",
      "sign",
      "subtract",
      "−"
    ],
    "styles": [
      "solid"
    ],
    "label": "Minus"
  },
  {
    "name": "mitten",
    "search": [
      "clothing",
      "cold",
      "cozy",
      "frost",
      "glove",
      "handwear",
      "knitted",
      "mitten",
      "protection",
      "seasonal",
      "snow",
      "warmth",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mitten"
  },
  {
    "name": "mix",
    "search": [
      "audio",
      "blend",
      "combine",
      "dj",
      "media",
      "mix",
      "mixer",
      "mixing",
      "music",
      "sound"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mix"
  },
  {
    "name": "mixcloud",
    "search": [
      "DJ mixes",
      "audio platform",
      "mixcloud",
      "music sharing",
      "music streaming",
      "online radio",
      "podcasts",
      "radio shows",
      "streaming service"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mixcloud"
  },
  {
    "name": "mixer",
    "search": [
      "DJ mixer",
      "audio control",
      "audio mixer",
      "mixer",
      "mixing console",
      "mixing desk",
      "music mixer",
      "sound mixer",
      "soundboard"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mixer"
  },
  {
    "name": "mizuni",
    "search": [
      "mizuni",
      "mizuni brand",
      "mizuni company",
      "mizuni logo",
      "mizuni software",
      "mizuni technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Mizuni"
  },
  {
    "name": "mobile",
    "search": [
      "android",
      "call",
      "cell",
      "cell phone",
      "cellular",
      "device",
      "handset",
      "mobile",
      "mobile phone",
      "number",
      "phone",
      "screen",
      "smartphone",
      "telephone",
      "text",
      "mobile-android",
      "mobile-phone"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile"
  },
  {
    "name": "mobile-button",
    "search": [
      "apple",
      "call",
      "cell phone",
      "contact",
      "device",
      "dial",
      "handset",
      "iphone",
      "mobile",
      "number",
      "phone",
      "screen",
      "smartphone",
      "telephone"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile Button"
  },
  {
    "name": "mobile-retro",
    "search": [
      "call",
      "cellphone",
      "cellular",
      "classic phone",
      "communication",
      "handset",
      "mobile",
      "old-fashioned",
      "phone",
      "retro phone",
      "vintage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile Retro"
  },
  {
    "name": "mobile-screen",
    "search": [
      "android",
      "call",
      "cell phone",
      "communication",
      "device",
      "digital device",
      "handset",
      "ios",
      "mobile",
      "mobile device",
      "phone",
      "screen",
      "smartphone",
      "text",
      "touchscreen",
      "mobile-android-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile Screen"
  },
  {
    "name": "mobile-screen-button",
    "search": [
      "apple",
      "call",
      "cell phone",
      "communication",
      "device",
      "handset",
      "iphone",
      "mobile",
      "number",
      "phone",
      "screen",
      "smartphone",
      "telephone",
      "touchscreen",
      "mobile-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile Screen Button"
  },
  {
    "name": "mobile-vibrate",
    "search": [
      "alert",
      "call",
      "cell phone",
      "device",
      "haptic",
      "message",
      "mobile",
      "notification",
      "phone",
      "ring",
      "silent",
      "smartphone",
      "text",
      "vibrate",
      "vibration"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mobile Vibrate"
  },
  {
    "name": "modx",
    "search": [
      "cms",
      "content management",
      "content management system",
      "modx",
      "modx cms",
      "open source",
      "web platform",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Modx"
  },
  {
    "name": "monero",
    "search": [
      "altcoin",
      "blockchain",
      "crypto",
      "cryptocurrency",
      "decentralized",
      "digital currency",
      "monero",
      "privacy coin",
      "xmr"
    ],
    "styles": [
      "brands"
    ],
    "label": "Monero"
  },
  {
    "name": "money-bill",
    "search": [
      "bill",
      "buy",
      "cash",
      "currency",
      "earnings",
      "finance",
      "funds",
      "income",
      "money",
      "payment",
      "price",
      "purchase",
      "revenue",
      "salary",
      "wallet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill"
  },
  {
    "name": "money-bill-1",
    "search": [
      "bill",
      "buy",
      "cash",
      "checkout",
      "currency",
      "dollar",
      "finance",
      "money",
      "paycheck",
      "payment",
      "premium",
      "price",
      "purchase",
      "salary",
      "money-bill-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Money Bill 1"
  },
  {
    "name": "money-bill-1-wave",
    "search": [
      "banknote",
      "bill",
      "cash",
      "currency",
      "earnings",
      "finance",
      "funds",
      "income",
      "money",
      "pay",
      "payment",
      "price",
      "purchase",
      "salary",
      "wallet",
      "money-bill-wave-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill 1 Wave"
  },
  {
    "name": "money-bill-transfer",
    "search": [
      "bank",
      "currency",
      "deposit",
      "exchange",
      "funds",
      "money",
      "payment",
      "receive",
      "salary",
      "send",
      "transaction",
      "transfer",
      "wire",
      "withdrawal"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill Transfer"
  },
  {
    "name": "money-bill-trend-up",
    "search": [
      "bank",
      "bonds",
      "earnings",
      "finance",
      "growth",
      "income",
      "inflation",
      "investment",
      "market",
      "money",
      "profit",
      "revenue",
      "salary",
      "stocks",
      "trade"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill Trend Up"
  },
  {
    "name": "money-bill-wave",
    "search": [
      "bills",
      "buy",
      "cash",
      "currency",
      "earnings",
      "finance",
      "funds",
      "money",
      "paycheck",
      "payment",
      "price",
      "purchase",
      "salary",
      "transaction",
      "wallet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill Wave"
  },
  {
    "name": "money-bill-wheat",
    "search": [
      "agribusiness",
      "agriculture",
      "crops",
      "economy",
      "farming",
      "finance",
      "food",
      "grain",
      "harvest",
      "income",
      "investment",
      "money",
      "payment",
      "subsidy",
      "wheat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bill Wheat"
  },
  {
    "name": "money-bills",
    "search": [
      "atm",
      "bills",
      "cash",
      "currency",
      "dollars",
      "finance",
      "funds",
      "income",
      "investment",
      "money",
      "payment",
      "revenue",
      "salary"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Bills"
  },
  {
    "name": "money-check",
    "search": [
      "bank check",
      "billing",
      "buy",
      "check",
      "checkout",
      "cheque",
      "finance",
      "invoice",
      "money",
      "paycheck",
      "payment",
      "paystub",
      "purchase",
      "salary",
      "transaction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Check"
  },
  {
    "name": "money-check-dollar",
    "search": [
      "bank check",
      "billing",
      "cash",
      "checkbook",
      "cheque",
      "dollar",
      "finance",
      "funds",
      "invoice",
      "money",
      "pay",
      "paycheck",
      "payment",
      "salary",
      "transaction",
      "money-check-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Money Check Dollar"
  },
  {
    "name": "monument",
    "search": [
      "building",
      "commemorative",
      "famous",
      "heritage",
      "historic",
      "iconic",
      "landmark",
      "memorial",
      "monument",
      "monumental",
      "notable",
      "statue",
      "tourist attraction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Monument"
  },
  {
    "name": "moon",
    "search": [
      "crescent",
      "crescent moon",
      "dark",
      "dark mode",
      "evening",
      "lunar",
      "moon",
      "moonlight",
      "night",
      "night mode",
      "nighttime",
      "nighttime symbol",
      "sleep"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Moon"
  },
  {
    "name": "mortar-pestle",
    "search": [
      "apothecary",
      "cooking",
      "crush",
      "grind",
      "herbal",
      "herbs",
      "kitchen",
      "medical",
      "medicine",
      "mix",
      "pharmacy",
      "prescription",
      "spices"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mortar Pestle"
  },
  {
    "name": "mosque",
    "search": [
      "Islam",
      "Islamic architecture",
      "Muslim",
      "building",
      "dome",
      "landmark",
      "minaret",
      "mosque",
      "prayer",
      "religion",
      "worship"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mosque"
  },
  {
    "name": "mosquito",
    "search": [
      "West Nile",
      "Zika",
      "bite",
      "bloodsucker",
      "bug",
      "dengue",
      "disease",
      "insect",
      "malaria",
      "mosquito",
      "mosquito bite",
      "nuisance",
      "pest"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mosquito"
  },
  {
    "name": "mosquito-net",
    "search": [
      "bug net",
      "bug screen",
      "camping",
      "insect net",
      "insect screen",
      "malaria prevention",
      "mosquito",
      "mosquito bite",
      "mosquito net",
      "net",
      "outdoor gear",
      "pest control",
      "protection",
      "sleeping net"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mosquito Net"
  },
  {
    "name": "motorcycle",
    "search": [
      "bike",
      "chopper",
      "cruiser",
      "motorbike",
      "motorcycle",
      "motorized bike",
      "racing",
      "scooter",
      "transportation",
      "two-wheeler",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Motorcycle"
  },
  {
    "name": "mound",
    "search": [
      "barrier",
      "dirt",
      "earth",
      "embankment",
      "heap",
      "hill",
      "mound",
      "pile",
      "soil",
      "speedbump"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mound"
  },
  {
    "name": "mountain",
    "search": [
      "climbing",
      "glacier",
      "hiking",
      "hill",
      "landscape",
      "mountain",
      "nature",
      "outdoor",
      "peak",
      "snow",
      "snow-capped",
      "summit",
      "travel",
      "view"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mountain"
  },
  {
    "name": "mountain-city",
    "search": [
      "adventure",
      "city",
      "landscape",
      "mountain",
      "nature",
      "outdoors",
      "rural",
      "skyline",
      "town",
      "travel",
      "urban",
      "village"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mountain City"
  },
  {
    "name": "mountain-sun",
    "search": [
      "adventure",
      "hiking",
      "landscape",
      "mountain",
      "nature",
      "outdoors",
      "scenic",
      "sun",
      "sunrise",
      "sunset",
      "travel",
      "view",
      "wilderness"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mountain Sun"
  },
  {
    "name": "mug-hot",
    "search": [
      "beverage",
      "cappuccino",
      "cocoa",
      "coffee",
      "cozy",
      "cup",
      "drink",
      "hot",
      "hot beverage",
      "hot chocolate",
      "latte",
      "morning",
      "mug",
      "steam",
      "steaming",
      "tea",
      "warm drink",
      "warmth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mug Hot"
  },
  {
    "name": "mug-saucer",
    "search": [
      "autumn",
      "beverage",
      "breakfast",
      "cafe",
      "coffee",
      "cozy",
      "cup",
      "drink",
      "fall",
      "hot drink",
      "morning",
      "mug",
      "saucer",
      "seasonal",
      "tea",
      "warm"
    ],
    "styles": [
      "solid"
    ],
    "label": "Mug Saucer"
  },
  {
    "name": "music",
    "search": [
      "audio",
      "lyrics",
      "melody",
      "music",
      "musical note",
      "note",
      "sing",
      "song",
      "sound",
      "tune"
    ],
    "styles": [
      "solid"
    ],
    "label": "Music"
  },
  {
    "name": "n",
    "search": [
      "Latin letter",
      "alphabet",
      "character",
      "letter",
      "lowercase n",
      "nay",
      "no",
      "uppercase n"
    ],
    "styles": [
      "solid"
    ],
    "label": "N"
  },
  {
    "name": "naira-sign",
    "search": [
      "Nigerian currency",
      "cash",
      "currency",
      "currency symbol",
      "financial",
      "money",
      "naira",
      "naira sign",
      "payment",
      "₦"
    ],
    "styles": [
      "solid"
    ],
    "label": "Naira Sign"
  },
  {
    "name": "napster",
    "search": [
      "audio",
      "brand",
      "logo",
      "media",
      "mp3",
      "music",
      "napster",
      "playlist",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Napster"
  },
  {
    "name": "neos",
    "search": [
      "blockchain",
      "crypto",
      "crypto coin",
      "crypto token",
      "cryptocurrency",
      "digital currency",
      "neos",
      "neos wallet"
    ],
    "styles": [
      "brands"
    ],
    "label": "Neos"
  },
  {
    "name": "network-wired",
    "search": [
      "cable",
      "communication",
      "computer",
      "connection",
      "data",
      "ethernet",
      "internet",
      "intranet",
      "lan",
      "network",
      "router",
      "switch",
      "wired"
    ],
    "styles": [
      "solid"
    ],
    "label": "Network Wired"
  },
  {
    "name": "neuter",
    "search": [
      "gender",
      "gender icon",
      "gender neutral",
      "gender symbol",
      "genderless",
      "neuter",
      "neutral gender",
      "no gender",
      "non-binary",
      "unisex"
    ],
    "styles": [
      "solid"
    ],
    "label": "Neuter"
  },
  {
    "name": "newspaper",
    "search": [
      "article",
      "bulletin",
      "editorial",
      "gazette",
      "headline",
      "journalism",
      "media",
      "news",
      "newsletter",
      "newspaper",
      "paper",
      "periodical",
      "press",
      "publication",
      "report"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Newspaper"
  },
  {
    "name": "nextcloud",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Nextcloud"
  },
  {
    "name": "nfc-directional",
    "search": [
      "connect",
      "contactless",
      "data transfer",
      "near field communication",
      "nfc",
      "proximity",
      "scan",
      "signal",
      "tap",
      "transfer",
      "wireless",
      "wireless payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Nfc Directional"
  },
  {
    "name": "nfc-symbol",
    "search": [
      "connect",
      "contactless",
      "data",
      "near field communication",
      "nfc",
      "scan",
      "signal",
      "tap",
      "transfer",
      "wireless",
      "wireless payment"
    ],
    "styles": [
      "brands"
    ],
    "label": "Nfc Symbol"
  },
  {
    "name": "nimblr",
    "search": [
      "nimblr",
      "nimblr app",
      "nimblr brand",
      "nimblr logo",
      "nimblr platform",
      "nimblr social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Nimblr"
  },
  {
    "name": "node",
    "search": [
      "JavaScript",
      "Node",
      "Node.js",
      "backend",
      "development",
      "programming",
      "runtime",
      "server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Node"
  },
  {
    "name": "node-js",
    "search": [
      "backend",
      "development",
      "event-driven",
      "javascript",
      "js",
      "node.js",
      "nodejs",
      "npm",
      "programming",
      "runtime",
      "server"
    ],
    "styles": [
      "brands"
    ],
    "label": "Node Js"
  },
  {
    "name": "non-binary",
    "search": [
      "LGBTQ",
      "gender",
      "gender identity",
      "genderfluid",
      "genderqueer",
      "identity",
      "nb",
      "non-binary",
      "nonbinary",
      "queer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Non Binary"
  },
  {
    "name": "not-equal",
    "search": [
      "arithmetic",
      "compare",
      "comparison",
      "difference",
      "inequality",
      "math",
      "math symbol",
      "not equal",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Not Equal"
  },
  {
    "name": "notdef",
    "search": [
      "404",
      "absent",
      "broken",
      "close",
      "error",
      "fail",
      "invalid",
      "missing",
      "not found",
      "unavailable"
    ],
    "styles": [
      "solid"
    ],
    "label": "Notdef"
  },
  {
    "name": "note-sticky",
    "search": [
      "annotation",
      "label",
      "memo",
      "message",
      "note",
      "paper",
      "post-it",
      "reminder",
      "sticker",
      "sticky note",
      "sticky-note"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Note Sticky"
  },
  {
    "name": "notes-medical",
    "search": [
      "chart",
      "clinic",
      "clipboard",
      "doctor",
      "ehr",
      "health",
      "healthcare",
      "history",
      "hospital",
      "medical",
      "notes",
      "patient",
      "prescription",
      "records",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Notes Medical"
  },
  {
    "name": "notion",
    "search": [
      "collaboration",
      "knowledge base",
      "note-taking",
      "notes",
      "notion",
      "notion.so",
      "organization",
      "productivity",
      "project management",
      "workspace"
    ],
    "styles": [
      "brands"
    ],
    "label": "Notion"
  },
  {
    "name": "npm",
    "search": [
      "JavaScript",
      "Node Package Manager",
      "Node.js",
      "libraries",
      "modules",
      "node modules",
      "npm",
      "package manager",
      "packages"
    ],
    "styles": [
      "brands"
    ],
    "label": "Npm"
  },
  {
    "name": "ns8",
    "search": [
      "NS8",
      "cybersecurity",
      "fraud prevention",
      "ns8",
      "online protection",
      "risk management",
      "security",
      "website security"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ns8"
  },
  {
    "name": "nutritionix",
    "search": [
      "app",
      "calories",
      "database",
      "diet",
      "fitness",
      "food",
      "health",
      "nutrition",
      "nutritionix",
      "tracking"
    ],
    "styles": [
      "brands"
    ],
    "label": "Nutritionix"
  },
  {
    "name": "o",
    "search": [
      "alphabet",
      "character",
      "latin letter",
      "letter",
      "letter o",
      "symbol",
      "text",
      "typeface",
      "typography",
      "vowel"
    ],
    "styles": [
      "solid"
    ],
    "label": "O"
  },
  {
    "name": "object-group",
    "search": [
      "cluster",
      "collection",
      "combine",
      "copy",
      "design",
      "group",
      "layers",
      "merge",
      "objects",
      "select"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Object Group"
  },
  {
    "name": "object-ungroup",
    "search": [
      "break apart",
      "design",
      "divide",
      "layers",
      "objects",
      "select",
      "separate",
      "split",
      "ungroup"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Object Ungroup"
  },
  {
    "name": "obs-studio",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Obs Studio"
  },
  {
    "name": "obsidian",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Obsidian"
  },
  {
    "name": "octagon",
    "search": [
      "geometric",
      "octagon",
      "octagonal",
      "polygon",
      "road sign",
      "shape",
      "stop",
      "stop sign",
      "symbol",
      "traffic",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Octagon"
  },
  {
    "name": "octopus-deploy",
    "search": [
      "automation",
      "cd",
      "ci",
      "cloud deployment",
      "continuous delivery",
      "continuous integration",
      "deploy",
      "deployment",
      "devops",
      "octopus",
      "octopus deploy",
      "release management",
      "software release"
    ],
    "styles": [
      "brands"
    ],
    "label": "Octopus Deploy"
  },
  {
    "name": "odnoklassniki",
    "search": [
      "odnoklassniki",
      "odnoklassniki.ru",
      "ok",
      "ok.ru",
      "russian social network",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Odnoklassniki"
  },
  {
    "name": "odysee",
    "search": [
      "blockchain video",
      "content sharing",
      "decentralized video",
      "odysee",
      "video hosting",
      "video platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Odysee"
  },
  {
    "name": "oil-can",
    "search": [
      "automotive",
      "engine oil",
      "grease",
      "lubricant",
      "maintenance",
      "motor oil",
      "oil",
      "oil bottle",
      "oil can",
      "oil change",
      "oil container",
      "oil dispenser",
      "petroleum"
    ],
    "styles": [
      "solid"
    ],
    "label": "Oil Can"
  },
  {
    "name": "oil-well",
    "search": [
      "drilling",
      "energy",
      "extraction",
      "fossil fuel",
      "oil",
      "oil drilling",
      "oil rig",
      "oil well",
      "petroleum",
      "rig"
    ],
    "styles": [
      "solid"
    ],
    "label": "Oil Well"
  },
  {
    "name": "old-republic",
    "search": [
      "galactic republic",
      "jedi",
      "old republic",
      "republic",
      "sith",
      "star wars",
      "star wars the old republic",
      "swtor"
    ],
    "styles": [
      "brands"
    ],
    "label": "Old Republic"
  },
  {
    "name": "om",
    "search": [
      "Buddhism",
      "Hindu",
      "Hinduism",
      "Jainism",
      "chant",
      "mantra",
      "meditation",
      "om",
      "religion",
      "sacred",
      "spirituality",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Om"
  },
  {
    "name": "openai",
    "search": [
      "ai",
      "ai research",
      "artificial intelligence",
      "chatgpt",
      "dall-e",
      "gpt",
      "language model",
      "machine learning",
      "open ai",
      "openai"
    ],
    "styles": [
      "brands"
    ],
    "label": "Openai"
  },
  {
    "name": "opencart",
    "search": [
      "cart",
      "ecommerce",
      "marketplace",
      "online store",
      "open source",
      "opencart",
      "retail",
      "shopping",
      "shopping cart",
      "web store"
    ],
    "styles": [
      "brands"
    ],
    "label": "Opencart"
  },
  {
    "name": "openid",
    "search": [
      "authentication",
      "identity",
      "login",
      "open id",
      "openid",
      "sign in",
      "single sign-on",
      "sso"
    ],
    "styles": [
      "brands"
    ],
    "label": "Openid"
  },
  {
    "name": "openstreetmap",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Openstreetmap"
  },
  {
    "name": "opensuse",
    "search": [
      "green chameleon",
      "linux",
      "linux distribution",
      "linux distro",
      "openSUSE",
      "opensource",
      "opensuse",
      "operating system",
      "suse"
    ],
    "styles": [
      "brands"
    ],
    "label": "Opensuse"
  },
  {
    "name": "opera",
    "search": [
      "browser",
      "browsing",
      "fast browser",
      "internet",
      "opera",
      "opera browser",
      "secure browser",
      "web",
      "web browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Opera"
  },
  {
    "name": "optin-monster",
    "search": [
      "conversion optimization",
      "email marketing",
      "lead generation",
      "marketing tool",
      "optin monster",
      "optinmonster",
      "popup builder"
    ],
    "styles": [
      "brands"
    ],
    "label": "Optin Monster"
  },
  {
    "name": "orcid",
    "search": [
      "academic id",
      "orcid",
      "research profile",
      "researcher",
      "researcher id",
      "researcher identifier",
      "scholarly id"
    ],
    "styles": [
      "brands"
    ],
    "label": "Orcid"
  },
  {
    "name": "osi",
    "search": [
      "communication",
      "layers",
      "network model",
      "networking",
      "open systems interconnection",
      "osi",
      "protocol"
    ],
    "styles": [
      "brands"
    ],
    "label": "Osi"
  },
  {
    "name": "otter",
    "search": [
      "animal",
      "aquatic",
      "cute",
      "fishing",
      "fur",
      "mammal",
      "nature",
      "otter",
      "playful",
      "river",
      "wildlife"
    ],
    "styles": [
      "solid"
    ],
    "label": "Otter"
  },
  {
    "name": "outdent",
    "search": [
      "align left",
      "decrease indent",
      "formatting",
      "indent less",
      "margin",
      "outdent",
      "paragraph",
      "tab",
      "text",
      "dedent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Outdent"
  },
  {
    "name": "p",
    "search": [
      "alphabet p",
      "capital p",
      "character p",
      "letter p",
      "lowercase p",
      "text p"
    ],
    "styles": [
      "solid"
    ],
    "label": "P"
  },
  {
    "name": "padlet",
    "search": [
      "classroom tool",
      "digital board",
      "education",
      "note sharing",
      "online collaboration",
      "padlet",
      "virtual bulletin"
    ],
    "styles": [
      "brands"
    ],
    "label": "Padlet"
  },
  {
    "name": "page4",
    "search": [
      "brand",
      "logo",
      "p4",
      "page 4",
      "page4",
      "pagefour"
    ],
    "styles": [
      "brands"
    ],
    "label": "Page4"
  },
  {
    "name": "pagelines",
    "search": [
      "eco",
      "environment",
      "green",
      "leaf",
      "leaves",
      "nature",
      "organic",
      "pagelines",
      "plant",
      "sustainable",
      "tree"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pagelines"
  },
  {
    "name": "pager",
    "search": [
      "alert",
      "beeper",
      "communication",
      "message",
      "notification",
      "old technology",
      "page",
      "pager",
      "pager device",
      "wireless device"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pager"
  },
  {
    "name": "paint-roller",
    "search": [
      "DIY",
      "brush",
      "coating",
      "color",
      "decoration",
      "home improvement",
      "paint",
      "paintbrush",
      "painting",
      "renovation",
      "roller",
      "tool",
      "wall"
    ],
    "styles": [
      "solid"
    ],
    "label": "Paint Roller"
  },
  {
    "name": "paintbrush",
    "search": [
      "acrylic",
      "art",
      "artist",
      "brush",
      "color",
      "creativity",
      "design",
      "drawing",
      "fill",
      "paint",
      "paintbrush",
      "painting",
      "pigment",
      "tool",
      "watercolor",
      "paint-brush"
    ],
    "styles": [
      "solid"
    ],
    "label": "Paintbrush"
  },
  {
    "name": "palette",
    "search": [
      "acrylic",
      "art",
      "artist palette",
      "brush",
      "color",
      "colors",
      "creativity",
      "design",
      "drawing",
      "paint",
      "paintbrush",
      "painting",
      "palette",
      "pigment",
      "watercolor"
    ],
    "styles": [
      "solid"
    ],
    "label": "Palette"
  },
  {
    "name": "palfed",
    "search": [
      "palestine",
      "palestine federation",
      "palestinian",
      "palestinian federation",
      "palfed"
    ],
    "styles": [
      "brands"
    ],
    "label": "Palfed"
  },
  {
    "name": "pallet",
    "search": [
      "boxes",
      "cargo",
      "crates",
      "delivery",
      "freight",
      "inventory",
      "loading",
      "logistics",
      "packaging",
      "pallet",
      "shipping",
      "storage",
      "supply chain",
      "transport",
      "warehouse"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pallet"
  },
  {
    "name": "pandora",
    "search": [
      "audio",
      "brand",
      "entertainment",
      "internet radio",
      "music",
      "pandora",
      "pandora radio",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pandora"
  },
  {
    "name": "panorama",
    "search": [
      "horizon",
      "image",
      "landscape",
      "nature",
      "outdoors",
      "panorama",
      "photo",
      "picture",
      "scenic",
      "view",
      "wide",
      "wide-angle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Panorama"
  },
  {
    "name": "paper-plane",
    "search": [
      "air",
      "communication",
      "delivery",
      "flight",
      "float",
      "folded paper",
      "mail",
      "message",
      "paper",
      "paper aeroplane",
      "paper airplane",
      "plane",
      "send",
      "send message"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Paper Plane"
  },
  {
    "name": "paperclip",
    "search": [
      "attach",
      "attachment",
      "binder",
      "clip",
      "document",
      "fasten",
      "file",
      "hold",
      "office",
      "paperclip",
      "paperclip icon",
      "pin"
    ],
    "styles": [
      "solid"
    ],
    "label": "Paperclip"
  },
  {
    "name": "parachute-box",
    "search": [
      "aid",
      "airlift",
      "assistance",
      "delivery",
      "drop",
      "emergency",
      "humanitarian",
      "package",
      "parachute",
      "relief",
      "rescue",
      "supplies"
    ],
    "styles": [
      "solid"
    ],
    "label": "Parachute Box"
  },
  {
    "name": "paragraph",
    "search": [
      "edit",
      "formatting",
      "mark",
      "paragraph",
      "paragraph break",
      "pilcrow",
      "symbol",
      "text",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Paragraph"
  },
  {
    "name": "passport",
    "search": [
      "border",
      "citizenship",
      "document",
      "id",
      "identification",
      "immigration",
      "international",
      "passport",
      "passport control",
      "travel",
      "travel document",
      "visa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Passport"
  },
  {
    "name": "paste",
    "search": [
      "clipboard",
      "clipboard-insert",
      "clipboard-paste",
      "content",
      "document",
      "input",
      "insert",
      "paper",
      "paste",
      "text",
      "file-clipboard"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Paste"
  },
  {
    "name": "patreon",
    "search": [
      "content creator",
      "creator",
      "crowdfunding",
      "donations",
      "fan funding",
      "membership",
      "patreon",
      "patron",
      "subscription",
      "support"
    ],
    "styles": [
      "brands"
    ],
    "label": "Patreon"
  },
  {
    "name": "pause",
    "search": [
      "break",
      "double bar",
      "freeze",
      "hold",
      "interrupt",
      "pause",
      "pause button",
      "stop",
      "vertical bars",
      "wait"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pause"
  },
  {
    "name": "paw",
    "search": [
      "animal",
      "cat",
      "claw",
      "dog",
      "footprint",
      "mammal",
      "paw",
      "paw pad",
      "paw print",
      "pawprint",
      "pet",
      "print"
    ],
    "styles": [
      "solid"
    ],
    "label": "Paw"
  },
  {
    "name": "paypal",
    "search": [
      "checkout",
      "digital wallet",
      "ecommerce",
      "finance",
      "merchant",
      "money transfer",
      "online payment",
      "pay",
      "payment",
      "payments",
      "paypal",
      "transaction"
    ],
    "styles": [
      "brands"
    ],
    "label": "Paypal"
  },
  {
    "name": "peace",
    "search": [
      "antiwar",
      "calm",
      "ceasefire",
      "harmony",
      "nonviolence",
      "pacifism",
      "peace",
      "peace symbol",
      "protest",
      "serenity",
      "tranquility"
    ],
    "styles": [
      "solid"
    ],
    "label": "Peace"
  },
  {
    "name": "pen",
    "search": [
      "ballpoint",
      "compose",
      "drawing",
      "edit",
      "handwriting",
      "modify",
      "note",
      "pen",
      "signature",
      "sketch",
      "update",
      "write"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pen"
  },
  {
    "name": "pen-clip",
    "search": [
      "annotate",
      "compose",
      "create",
      "draw",
      "edit",
      "modify",
      "note",
      "pen",
      "pencil",
      "update",
      "write",
      "pen-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pen Clip"
  },
  {
    "name": "pen-fancy",
    "search": [
      "black nib",
      "calligraphy",
      "design",
      "drawing",
      "edit",
      "fountain pen",
      "handwriting",
      "ink",
      "modify",
      "nib",
      "pen",
      "signature",
      "stylus",
      "update",
      "write"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pen Fancy"
  },
  {
    "name": "pen-nib",
    "search": [
      "calligraphy",
      "design",
      "drawing",
      "edit",
      "handwriting",
      "modify",
      "nib",
      "pen",
      "sketch",
      "update",
      "write"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pen Nib"
  },
  {
    "name": "pen-ruler",
    "search": [
      "architecture",
      "creativity",
      "design",
      "draft",
      "draw",
      "edit",
      "measurement",
      "modify",
      "pencil",
      "plan",
      "ruler",
      "sketch",
      "pencil-ruler"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pen Ruler"
  },
  {
    "name": "pen-to-square",
    "search": [
      "annotate",
      "change",
      "compose",
      "document",
      "draft",
      "edit",
      "form",
      "input",
      "modify",
      "note",
      "pen",
      "pencil",
      "signature",
      "update",
      "write"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Pen To Square"
  },
  {
    "name": "pencil",
    "search": [
      "annotate",
      "compose",
      "design",
      "draft",
      "draw",
      "edit",
      "modify",
      "note",
      "pencil",
      "sketch",
      "update",
      "write",
      "pencil-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pencil"
  },
  {
    "name": "pentagon",
    "search": [
      "5",
      "figure",
      "five",
      "geometric",
      "pentagon",
      "pentagonal",
      "polygon",
      "shape",
      "sided shape"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pentagon"
  },
  {
    "name": "people-arrows",
    "search": [
      "arrows",
      "communication",
      "connection",
      "conversation",
      "discussion",
      "exchange",
      "group",
      "interaction",
      "isolation",
      "people",
      "separate",
      "social distancing",
      "users",
      "people-arrows-left-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Arrows"
  },
  {
    "name": "people-carry-box",
    "search": [
      "box",
      "carrying",
      "collaboration",
      "group",
      "help",
      "moving",
      "people",
      "support",
      "teamwork",
      "transport",
      "people-carry"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Carry Box"
  },
  {
    "name": "people-group",
    "search": [
      "community",
      "crowd",
      "family",
      "gathering",
      "group",
      "members",
      "people",
      "social",
      "team",
      "together",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Group"
  },
  {
    "name": "people-line",
    "search": [
      "community",
      "crowd",
      "group",
      "people",
      "team",
      "together",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Line"
  },
  {
    "name": "people-pulling",
    "search": [
      "cooperation",
      "effort",
      "forced return",
      "group",
      "pulling",
      "struggle",
      "teamwork",
      "tugging",
      "yanking"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Pulling"
  },
  {
    "name": "people-robbery",
    "search": [
      "burglary",
      "criminal",
      "hands up",
      "hold up",
      "looting",
      "mugging",
      "robbery",
      "robbery suspect",
      "steal",
      "theft"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Robbery"
  },
  {
    "name": "people-roof",
    "search": [
      "community",
      "crowd",
      "family",
      "group",
      "home",
      "housing",
      "manage",
      "people",
      "protection",
      "safe",
      "shelter",
      "support",
      "together"
    ],
    "styles": [
      "solid"
    ],
    "label": "People Roof"
  },
  {
    "name": "pepper-hot",
    "search": [
      "capsicum",
      "cayenne",
      "chili",
      "chili pepper",
      "chilli",
      "fiery",
      "habanero",
      "heat",
      "hot",
      "hot pepper",
      "jalapeno",
      "pepper",
      "peppercorn",
      "red pepper",
      "spicy",
      "spicy food",
      "tabasco"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pepper Hot"
  },
  {
    "name": "perbyte",
    "search": [
      "digital",
      "perbyte",
      "perbyte brand",
      "perbyte logo",
      "software",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Perbyte"
  },
  {
    "name": "percent",
    "search": [
      "discount",
      "fraction",
      "interest rate",
      "percent",
      "percent off",
      "percent sign",
      "percent symbol",
      "percent value",
      "percentage",
      "proportion",
      "rate",
      "ratio",
      "tax rate"
    ],
    "styles": [
      "solid"
    ],
    "label": "Percent"
  },
  {
    "name": "periscope",
    "search": [
      "app",
      "broadcast",
      "camera",
      "live streaming",
      "live video",
      "mobile app",
      "periscope",
      "social media",
      "streaming",
      "video"
    ],
    "styles": [
      "brands"
    ],
    "label": "Periscope"
  },
  {
    "name": "person",
    "search": [
      "avatar",
      "figure",
      "human",
      "individual",
      "man",
      "person",
      "profile",
      "standing",
      "user",
      "woman",
      "male"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person"
  },
  {
    "name": "person-arrow-down-to-line",
    "search": [
      "access",
      "arrow down",
      "arrow to line",
      "download",
      "enter",
      "insert",
      "login",
      "person",
      "sign in",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Arrow Down To Line"
  },
  {
    "name": "person-arrow-up-from-line",
    "search": [
      "arrow",
      "growth",
      "increase",
      "person",
      "profile",
      "promotion",
      "rise",
      "upgrade",
      "upward",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Arrow Up From Line"
  },
  {
    "name": "person-biking",
    "search": [
      "bicycle",
      "bike",
      "biking",
      "cycling",
      "cyclist",
      "exercise",
      "fitness",
      "outdoors",
      "pedal",
      "person biking",
      "recreation",
      "wheel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Biking"
  },
  {
    "name": "person-booth",
    "search": [
      "ballot",
      "changing room",
      "curtain",
      "election",
      "polling",
      "privacy",
      "vote",
      "voter",
      "voting",
      "voting booth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Booth"
  },
  {
    "name": "person-breastfeeding",
    "search": [
      "baby",
      "breastfeeding",
      "child",
      "feeding",
      "infant",
      "lactation",
      "mother",
      "nursing",
      "nutrition",
      "parent",
      "sustenance"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Breastfeeding"
  },
  {
    "name": "person-burst",
    "search": [
      "abuse",
      "accident",
      "burst",
      "crash",
      "danger",
      "emergency",
      "explode",
      "harm",
      "impact",
      "injury",
      "shock",
      "trauma",
      "violence"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Burst"
  },
  {
    "name": "person-cane",
    "search": [
      "aging",
      "assistance",
      "cane",
      "disabled",
      "elderly",
      "mobility",
      "old",
      "senior",
      "staff",
      "support",
      "walking stick"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Cane"
  },
  {
    "name": "person-chalkboard",
    "search": [
      "blackboard",
      "chalkboard",
      "classroom",
      "education",
      "instructor",
      "lecture",
      "lesson",
      "presentation",
      "seminar",
      "speaker",
      "teacher",
      "teaching",
      "training"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Chalkboard"
  },
  {
    "name": "person-circle-check",
    "search": [
      "account",
      "active",
      "approved",
      "check",
      "confirmed",
      "enabled",
      "ok",
      "okay",
      "profile",
      "success",
      "user",
      "validated",
      "verified",
      "verified user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Check"
  },
  {
    "name": "person-circle-exclamation",
    "search": [
      "account",
      "alert",
      "attention",
      "error",
      "exclamation",
      "failed",
      "issue",
      "missing",
      "person",
      "problem",
      "profile",
      "user",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Exclamation"
  },
  {
    "name": "person-circle-minus",
    "search": [
      "account removal",
      "delete",
      "delete user",
      "minus",
      "person",
      "profile",
      "remove",
      "remove account",
      "remove user",
      "subtract",
      "user",
      "user minus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Minus"
  },
  {
    "name": "person-circle-plus",
    "search": [
      "account",
      "add",
      "contact",
      "create",
      "friend",
      "member",
      "new",
      "person",
      "plus",
      "profile",
      "register",
      "sign up",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Plus"
  },
  {
    "name": "person-circle-question",
    "search": [
      "account",
      "assistance",
      "faq",
      "help",
      "inquiry",
      "profile",
      "question",
      "support",
      "unknown",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Question"
  },
  {
    "name": "person-circle-xmark",
    "search": [
      "avatar",
      "ban",
      "block",
      "cancel",
      "circle",
      "close",
      "delete",
      "disable",
      "person",
      "profile",
      "remove",
      "user",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Circle Xmark"
  },
  {
    "name": "person-digging",
    "search": [
      "construction",
      "digging",
      "digging site",
      "digging worker",
      "excavation",
      "labor",
      "maintenance",
      "manual labor",
      "shovel",
      "site work",
      "work",
      "worker"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Digging"
  },
  {
    "name": "person-dots-from-line",
    "search": [
      "allergy",
      "connection",
      "diagnosis",
      "dots",
      "linked",
      "network",
      "person",
      "profile",
      "user",
      "diagnoses"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Dots From Line"
  },
  {
    "name": "person-dress",
    "search": [
      "clothing",
      "dress",
      "female",
      "female avatar",
      "person",
      "skirt",
      "user",
      "woman"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Dress"
  },
  {
    "name": "person-dress-burst",
    "search": [
      "accident",
      "blast",
      "burst",
      "crash",
      "danger",
      "dress",
      "explosion",
      "hazard",
      "injury",
      "person",
      "violence"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Dress Burst"
  },
  {
    "name": "person-drowning",
    "search": [
      "danger",
      "distress",
      "drown",
      "drowning",
      "emergency",
      "hazard",
      "help",
      "lifesaver",
      "swim",
      "water rescue"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Drowning"
  },
  {
    "name": "person-falling",
    "search": [
      "accident",
      "danger",
      "fall",
      "falling person",
      "hazard",
      "injury",
      "slip",
      "trip",
      "tumble"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Falling"
  },
  {
    "name": "person-falling-burst",
    "search": [
      "accident",
      "collapse",
      "danger",
      "emergency",
      "fall",
      "hazard",
      "injury",
      "slip",
      "trip",
      "tumble"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Falling Burst"
  },
  {
    "name": "person-half-dress",
    "search": [
      "clothing",
      "gender",
      "gender fluid",
      "gender identity",
      "half dress",
      "man",
      "nonbinary",
      "person",
      "restroom",
      "transgender",
      "unisex",
      "woman"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Half Dress"
  },
  {
    "name": "person-harassing",
    "search": [
      "abuse",
      "attack",
      "bully",
      "harass",
      "harassment",
      "insult",
      "intimidation",
      "mistreat",
      "scream",
      "shout",
      "verbal abuse",
      "yell"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Harassing"
  },
  {
    "name": "person-hiking",
    "search": [
      "adventure",
      "autumn",
      "backpack",
      "exercise",
      "fall",
      "hike",
      "hiking",
      "mountain",
      "nature",
      "outdoors",
      "summer",
      "trail",
      "trekking",
      "walk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Hiking"
  },
  {
    "name": "person-military-pointing",
    "search": [
      "army",
      "commander",
      "guard",
      "military",
      "officer",
      "pointing",
      "salute",
      "service",
      "soldier",
      "troops"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Military Pointing"
  },
  {
    "name": "person-military-rifle",
    "search": [
      "armed forces",
      "army",
      "combat",
      "gun",
      "infantry",
      "military",
      "rifle",
      "soldier",
      "war",
      "weapon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Military Rifle"
  },
  {
    "name": "person-military-to-person",
    "search": [
      "change",
      "civilian",
      "identity",
      "military",
      "person",
      "role",
      "service member",
      "soldier",
      "transfer",
      "transition",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Military To Person"
  },
  {
    "name": "person-praying",
    "search": [
      "devotion",
      "faith",
      "gratitude",
      "kneel",
      "meditate",
      "place of worship",
      "prayer",
      "praying",
      "religion",
      "spiritual",
      "thank",
      "worship",
      "pray"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Praying"
  },
  {
    "name": "person-pregnant",
    "search": [
      "baby",
      "birth",
      "expecting",
      "maternity",
      "parent",
      "pregnant",
      "pregnant woman",
      "woman"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Pregnant"
  },
  {
    "name": "person-rays",
    "search": [
      "affected",
      "focus",
      "highlight",
      "person",
      "rays",
      "shine",
      "spotlight",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Rays"
  },
  {
    "name": "person-rifle",
    "search": [
      "army",
      "combatant",
      "firearm",
      "gun",
      "infantry",
      "military",
      "rifle",
      "shooter",
      "soldier",
      "war"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Rifle"
  },
  {
    "name": "person-running",
    "search": [
      "athletic",
      "escape",
      "exercise",
      "fitness",
      "flee",
      "jogging",
      "marathon",
      "person running",
      "race",
      "run",
      "runner",
      "running",
      "sprint",
      "track",
      "workout"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Running"
  },
  {
    "name": "person-shelter",
    "search": [
      "home",
      "house",
      "indoors",
      "occupant",
      "person",
      "protection",
      "refuge",
      "roof",
      "safe",
      "safety",
      "shelter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Shelter"
  },
  {
    "name": "person-skating",
    "search": [
      "figure skating",
      "ice skating",
      "olympics",
      "rink",
      "skater",
      "skating",
      "winter sports"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Skating"
  },
  {
    "name": "person-skiing",
    "search": [
      "alpine",
      "cold weather",
      "downhill",
      "mountain",
      "olympics",
      "ski",
      "skier",
      "skiing",
      "slope",
      "snow",
      "snow sport",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Skiing"
  },
  {
    "name": "person-skiing-nordic",
    "search": [
      "athlete",
      "cold weather",
      "cross country",
      "nordic skiing",
      "olympics",
      "outdoor",
      "ski",
      "snow",
      "winter sports",
      "skiing-nordic"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Skiing Nordic"
  },
  {
    "name": "person-snowboarding",
    "search": [
      "athlete",
      "olympics",
      "snow",
      "snow sport",
      "snowboard",
      "snowboarder",
      "snowboarding",
      "sport",
      "winter",
      "winter sports"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Snowboarding"
  },
  {
    "name": "person-swimming",
    "search": [
      "aquatic",
      "exercise",
      "freestyle",
      "lap swimming",
      "ocean",
      "pool",
      "sea",
      "sport",
      "swim",
      "swimmer",
      "swimming",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Swimming"
  },
  {
    "name": "person-through-window",
    "search": [
      "break-in",
      "burglary",
      "door",
      "exit",
      "forced entry",
      "intrusion",
      "leave",
      "looking",
      "peeking",
      "person",
      "through",
      "window"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Through Window"
  },
  {
    "name": "person-walking",
    "search": [
      "crosswalk",
      "exercise",
      "hike",
      "move",
      "pedestrian",
      "person walking",
      "stroll",
      "walk",
      "walking",
      "walking activity",
      "workout"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking"
  },
  {
    "name": "person-walking-arrow-loop-left",
    "search": [
      "arrow",
      "back",
      "follow",
      "go back",
      "loop",
      "person",
      "return",
      "reverse",
      "rewind",
      "undo",
      "walking"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking Arrow Loop Left"
  },
  {
    "name": "person-walking-arrow-right",
    "search": [
      "arrow",
      "continue",
      "direction",
      "exit",
      "forward",
      "leave",
      "move",
      "next",
      "person",
      "proceed",
      "right",
      "walk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking Arrow Right"
  },
  {
    "name": "person-walking-dashed-line-arrow-right",
    "search": [
      "arrow",
      "dashed line",
      "direction",
      "exit",
      "follow",
      "forward",
      "move",
      "next",
      "path",
      "pedestrian",
      "proceed",
      "route",
      "walking"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking Dashed Line Arrow Right"
  },
  {
    "name": "person-walking-luggage",
    "search": [
      "bag",
      "baggage",
      "briefcase",
      "carry-on",
      "luggage",
      "rolling",
      "suitcase",
      "travel",
      "traveler",
      "walking"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking Luggage"
  },
  {
    "name": "person-walking-with-cane",
    "search": [
      "accessibility",
      "blind",
      "cane",
      "disabled",
      "elderly",
      "mobility aid",
      "person",
      "senior",
      "visually impaired",
      "walking",
      "walking stick"
    ],
    "styles": [
      "solid"
    ],
    "label": "Person Walking With Cane"
  },
  {
    "name": "peseta-sign",
    "search": [
      "cash",
      "currency",
      "finance",
      "money",
      "old currency",
      "payment",
      "peseta",
      "peseta sign",
      "spanish currency",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Peseta Sign"
  },
  {
    "name": "peso-sign",
    "search": [
      "currency",
      "currency sign",
      "currency symbol",
      "money",
      "peso",
      "peso coin",
      "peso currency",
      "peso peso currency",
      "peso peso moneda",
      "peso sign",
      "peso symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Peso Sign"
  },
  {
    "name": "phabricator",
    "search": [
      "code review",
      "collaboration",
      "development",
      "open source",
      "phabricator",
      "project management",
      "repository",
      "software",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Phabricator"
  },
  {
    "name": "phoenix-framework",
    "search": [
      "backend",
      "development",
      "elixir",
      "open source",
      "phoenix",
      "phoenix framework",
      "programming",
      "server",
      "software",
      "web framework"
    ],
    "styles": [
      "brands"
    ],
    "label": "Phoenix Framework"
  },
  {
    "name": "phoenix-squadron",
    "search": [
      "phoenix",
      "phoenix squadron",
      "pilot",
      "rebellion",
      "resistance",
      "sci-fi",
      "space battle",
      "squadron",
      "star wars",
      "starfighter"
    ],
    "styles": [
      "brands"
    ],
    "label": "Phoenix Squadron"
  },
  {
    "name": "phone",
    "search": [
      "call",
      "communication",
      "contact",
      "dial",
      "earphone",
      "handset",
      "landline",
      "mobile",
      "phone",
      "receiver",
      "support",
      "talk",
      "telephone",
      "voice"
    ],
    "styles": [
      "solid"
    ],
    "label": "Phone"
  },
  {
    "name": "phone-flip",
    "search": [
      "call",
      "communication",
      "flip phone",
      "handset",
      "mobile",
      "phone",
      "receiver",
      "support",
      "telephone",
      "voice",
      "phone-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Phone Flip"
  },
  {
    "name": "phone-slash",
    "search": [
      "block",
      "call",
      "cancel",
      "disabled",
      "disconnect",
      "end-call",
      "handset",
      "mute",
      "no-sound",
      "off",
      "phone",
      "reject",
      "silent",
      "telephone",
      "voice"
    ],
    "styles": [
      "solid"
    ],
    "label": "Phone Slash"
  },
  {
    "name": "phone-volume",
    "search": [
      "audio",
      "call",
      "communication",
      "handset",
      "phone",
      "ringing",
      "ringtone",
      "sound",
      "speaker",
      "support",
      "talk",
      "telephone",
      "voice",
      "volume",
      "volume-control-phone"
    ],
    "styles": [
      "solid"
    ],
    "label": "Phone Volume"
  },
  {
    "name": "photo-film",
    "search": [
      "camera",
      "film",
      "gallery",
      "image",
      "media",
      "movie",
      "photo",
      "photograph",
      "picture",
      "reel",
      "snapshot",
      "video",
      "photo-video"
    ],
    "styles": [
      "solid"
    ],
    "label": "Photo Film"
  },
  {
    "name": "php",
    "search": [
      "php",
      "php code",
      "php developer",
      "php framework",
      "php language",
      "php logo",
      "php programming",
      "php script"
    ],
    "styles": [
      "brands"
    ],
    "label": "Php"
  },
  {
    "name": "picture-in-picture",
    "search": [
      "floating",
      "media",
      "minimize",
      "multitasking",
      "overlay",
      "picture-in-picture",
      "pip",
      "popout",
      "resize",
      "screen",
      "secondary window",
      "small screen",
      "video",
      "window"
    ],
    "styles": [
      "solid"
    ],
    "label": "Picture In Picture"
  },
  {
    "name": "pied-piper",
    "search": [
      "brand",
      "fable",
      "flute",
      "legend",
      "music",
      "pied piper",
      "piper",
      "story"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pied Piper"
  },
  {
    "name": "pied-piper-alt",
    "search": [
      "alt",
      "brand",
      "company",
      "logo",
      "pied piper",
      "pied-piper",
      "piper",
      "software",
      "startup",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pied Piper Alt"
  },
  {
    "name": "pied-piper-hat",
    "search": [
      "clothing",
      "costume",
      "folklore",
      "hat",
      "jester",
      "mascot",
      "medieval",
      "pied piper"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pied Piper Hat"
  },
  {
    "name": "pied-piper-pp",
    "search": [
      "brand",
      "logo",
      "pied piper",
      "pied-piper",
      "piper",
      "software",
      "startup",
      "technology"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pied Piper Pp"
  },
  {
    "name": "piggy-bank",
    "search": [
      "budget",
      "cash",
      "coin",
      "deposit",
      "finance",
      "money",
      "piggy",
      "piggy bank",
      "save",
      "savings"
    ],
    "styles": [
      "solid"
    ],
    "label": "Piggy Bank"
  },
  {
    "name": "pills",
    "search": [
      "capsules",
      "drugs",
      "health",
      "medication",
      "medicine",
      "pharmaceuticals",
      "pharmacy",
      "pills",
      "prescription",
      "supplements",
      "tablets",
      "vitamins"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pills"
  },
  {
    "name": "pinterest",
    "search": [
      "boards",
      "ideas",
      "image sharing",
      "inspiration",
      "pin",
      "pins",
      "pinterest",
      "social media",
      "social network",
      "visual discovery"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pinterest"
  },
  {
    "name": "pinterest-p",
    "search": [
      "boards",
      "ideas",
      "image sharing",
      "inspiration",
      "pin",
      "pinterest",
      "social media",
      "visual discovery"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pinterest P"
  },
  {
    "name": "pisces",
    "search": [
      "astrology",
      "constellation",
      "february",
      "fish",
      "horoscope",
      "march",
      "pisces",
      "sign",
      "stars",
      "water sign",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pisces"
  },
  {
    "name": "pix",
    "search": [
      "free images",
      "images",
      "media",
      "photo sharing",
      "photography",
      "photos",
      "pictures",
      "pix",
      "pixabay",
      "stock photos"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pix"
  },
  {
    "name": "pixelfed",
    "search": [
      "decentralized",
      "fediverse",
      "image hosting",
      "open source",
      "photo sharing",
      "pixel fed",
      "pixelfed",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pixelfed"
  },
  {
    "name": "pixiv",
    "search": [
      "anime",
      "art sharing",
      "creative community",
      "digital art platform",
      "illustration site",
      "japanese art community",
      "manga",
      "pixiv",
      "pixiv logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pixiv"
  },
  {
    "name": "pizza-slice",
    "search": [
      "cheese",
      "chicago",
      "dinner",
      "fast food",
      "food",
      "italian",
      "lunch",
      "mozzarella",
      "new york",
      "pepperoni",
      "pie",
      "pizza",
      "slice",
      "snack",
      "teenage mutant ninja turtles",
      "tomato"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pizza Slice"
  },
  {
    "name": "place-of-worship",
    "search": [
      "building",
      "chapel",
      "church",
      "faith",
      "holy place",
      "mosque",
      "religion",
      "sanctuary",
      "spiritual",
      "synagogue",
      "temple",
      "worship"
    ],
    "styles": [
      "solid"
    ],
    "label": "Place Of Worship"
  },
  {
    "name": "plane",
    "search": [
      "aircraft",
      "airplane",
      "airport",
      "arrival",
      "departure",
      "flight",
      "fly",
      "journey",
      "plane",
      "transportation",
      "travel",
      "trip"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane"
  },
  {
    "name": "plane-arrival",
    "search": [
      "aeroplane",
      "airplane",
      "airport",
      "arrival",
      "arrivals",
      "destination",
      "flight",
      "fly",
      "incoming",
      "land",
      "landing",
      "plane",
      "touch down",
      "travel",
      "trip"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Arrival"
  },
  {
    "name": "plane-circle-check",
    "search": [
      "active",
      "airplane",
      "airport",
      "approved",
      "available",
      "check",
      "confirmed",
      "enabled",
      "flight",
      "fly",
      "ok",
      "okay",
      "travel",
      "validated"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Circle Check"
  },
  {
    "name": "plane-circle-exclamation",
    "search": [
      "affected",
      "airplane",
      "airport",
      "alert",
      "canceled",
      "delay",
      "exclamation",
      "flight",
      "issue",
      "problem",
      "travel",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Circle Exclamation"
  },
  {
    "name": "plane-circle-xmark",
    "search": [
      "airplane",
      "blocked",
      "cancel",
      "delete",
      "flight",
      "no fly",
      "prohibited",
      "reject",
      "remove",
      "stop",
      "travel",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Circle Xmark"
  },
  {
    "name": "plane-departure",
    "search": [
      "aeroplane",
      "airplane",
      "airplane departure",
      "airport",
      "boarding",
      "departing",
      "departure",
      "flight",
      "fly",
      "leaving",
      "plane",
      "takeoff",
      "taking off",
      "terminal",
      "travel",
      "trip"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Departure"
  },
  {
    "name": "plane-lock",
    "search": [
      "airplane",
      "airport",
      "flight",
      "grounded",
      "lockdown",
      "locked",
      "no-fly",
      "padlock",
      "privacy",
      "quarantine",
      "restricted",
      "security",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Lock"
  },
  {
    "name": "plane-slash",
    "search": [
      "airplane mode",
      "airplane off",
      "disabled",
      "flight canceled",
      "flight delayed",
      "flight off",
      "grounded",
      "no airplane",
      "no flights",
      "no plane",
      "no signal",
      "no travel",
      "offline",
      "travel off"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Slash"
  },
  {
    "name": "plane-up",
    "search": [
      "aircraft",
      "airplane",
      "aviation",
      "departure",
      "flight",
      "flying",
      "plane",
      "sky",
      "takeoff",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plane Up"
  },
  {
    "name": "plant-wilt",
    "search": [
      "agriculture",
      "drooping",
      "drought",
      "dry",
      "dying",
      "garden",
      "leaf",
      "plant",
      "shriveled",
      "vegetation",
      "wilt",
      "withered"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plant Wilt"
  },
  {
    "name": "plate-wheat",
    "search": [
      "agriculture",
      "bowl",
      "bread",
      "cereal",
      "crop",
      "farming",
      "food",
      "grain",
      "harvest",
      "hunger",
      "meal",
      "nutrition",
      "plate",
      "rations",
      "wheat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plate Wheat"
  },
  {
    "name": "play",
    "search": [
      "arrow",
      "audio",
      "forward",
      "go",
      "media",
      "music",
      "play",
      "play button",
      "playback",
      "press",
      "right",
      "sound",
      "start",
      "triangle",
      "video"
    ],
    "styles": [
      "solid"
    ],
    "label": "Play"
  },
  {
    "name": "playstation",
    "search": [
      "console",
      "controller",
      "entertainment",
      "game system",
      "gaming",
      "playstation",
      "ps",
      "sony",
      "video game",
      "videogame"
    ],
    "styles": [
      "brands"
    ],
    "label": "Playstation"
  },
  {
    "name": "plug",
    "search": [
      "adapter",
      "cable",
      "charge",
      "charging",
      "connect",
      "connector",
      "electric",
      "electricity",
      "energy",
      "outlet",
      "plug",
      "plug-in",
      "power",
      "power cord",
      "socket"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug"
  },
  {
    "name": "plug-circle-bolt",
    "search": [
      "bolt",
      "charge",
      "current",
      "electric",
      "electricity",
      "energy",
      "lightning",
      "outlet",
      "plug",
      "power",
      "socket"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Bolt"
  },
  {
    "name": "plug-circle-check",
    "search": [
      "active",
      "check",
      "connected",
      "electric",
      "electricity",
      "enabled",
      "ok",
      "okay",
      "plug",
      "power",
      "validate",
      "verified",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Check"
  },
  {
    "name": "plug-circle-exclamation",
    "search": [
      "alert",
      "caution",
      "disconnected",
      "electric",
      "electricity",
      "error",
      "exclamation",
      "failure",
      "issue",
      "outage",
      "plug",
      "power",
      "problem",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Exclamation"
  },
  {
    "name": "plug-circle-minus",
    "search": [
      "disable",
      "disconnect",
      "electric",
      "electricity",
      "minus",
      "outlet",
      "plug",
      "power",
      "power off",
      "remove",
      "socket",
      "unplug"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Minus"
  },
  {
    "name": "plug-circle-plus",
    "search": [
      "add",
      "charging",
      "connect",
      "electric",
      "electricity",
      "energy",
      "insert",
      "plug",
      "plus",
      "power",
      "socket",
      "supply"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Plus"
  },
  {
    "name": "plug-circle-xmark",
    "search": [
      "cancel",
      "close",
      "disable",
      "disconnect",
      "electric",
      "electricity",
      "error",
      "outage",
      "plug",
      "power",
      "remove",
      "stop",
      "unplug",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plug Circle Xmark"
  },
  {
    "name": "plus",
    "search": [
      "add",
      "create",
      "expand",
      "icon",
      "increase",
      "math",
      "more",
      "new",
      "plus",
      "plus sign",
      "positive",
      "sign",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plus"
  },
  {
    "name": "plus-minus",
    "search": [
      "add",
      "adjust",
      "arithmetic",
      "math",
      "plus minus",
      "plus-minus",
      "positive negative",
      "sign",
      "subtract",
      "symbol",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Plus Minus"
  },
  {
    "name": "podcast",
    "search": [
      "audio",
      "broadcast",
      "conversation",
      "episode",
      "interview",
      "media",
      "music",
      "radio",
      "recording",
      "show",
      "sound",
      "streaming",
      "talk"
    ],
    "styles": [
      "solid"
    ],
    "label": "Podcast"
  },
  {
    "name": "poo",
    "search": [
      "crap",
      "dung",
      "emoji",
      "excrement",
      "feces",
      "funny",
      "pile of poo",
      "poo",
      "poop",
      "poop emoji",
      "shit",
      "smelly",
      "stink",
      "turd",
      "waste"
    ],
    "styles": [
      "solid"
    ],
    "label": "Poo"
  },
  {
    "name": "poo-storm",
    "search": [
      "bad smell",
      "chaos",
      "cloud",
      "disaster",
      "euphemism",
      "foul",
      "lightning",
      "mess",
      "poop",
      "shit",
      "storm",
      "turd",
      "poo-bolt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Poo Storm"
  },
  {
    "name": "poop",
    "search": [
      "brown",
      "cartoon",
      "crap",
      "dung",
      "excrement",
      "feces",
      "funny",
      "pile",
      "poop",
      "poop emoji",
      "shit",
      "stink",
      "turd"
    ],
    "styles": [
      "solid"
    ],
    "label": "Poop"
  },
  {
    "name": "postgresql",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Postgresql"
  },
  {
    "name": "power-off",
    "search": [
      "button",
      "computer",
      "device",
      "off",
      "power",
      "power symbol",
      "reboot",
      "restart",
      "shutdown",
      "toggle",
      "turn off"
    ],
    "styles": [
      "solid"
    ],
    "label": "Power Off"
  },
  {
    "name": "prescription",
    "search": [
      "doctor",
      "dosage",
      "drugs",
      "healthcare",
      "medical",
      "medication",
      "medicine",
      "pharmacy",
      "pill",
      "prescription",
      "rx",
      "script",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Prescription"
  },
  {
    "name": "prescription-bottle",
    "search": [
      "bottle",
      "drugs",
      "drugstore",
      "healthcare",
      "medical",
      "medication",
      "medicine",
      "pharmacy",
      "pill",
      "prescription",
      "rx",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Prescription Bottle"
  },
  {
    "name": "prescription-bottle-medical",
    "search": [
      "bottle",
      "drugs",
      "healthcare",
      "medical",
      "medication",
      "medicine",
      "pharmacy",
      "pills",
      "prescription",
      "rx",
      "prescription-bottle-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Prescription Bottle Medical"
  },
  {
    "name": "print",
    "search": [
      "business",
      "computer",
      "copy",
      "document",
      "hard copy",
      "office",
      "output",
      "paper",
      "print",
      "print icon",
      "print screen",
      "printer",
      "printer icon",
      "printing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Print"
  },
  {
    "name": "product-hunt",
    "search": [
      "app discovery",
      "community",
      "innovation",
      "launch",
      "new apps",
      "ph",
      "product hunt",
      "products",
      "startup",
      "tech"
    ],
    "styles": [
      "brands"
    ],
    "label": "Product Hunt"
  },
  {
    "name": "pump-medical",
    "search": [
      "anti-bacterial",
      "clean",
      "covid-19",
      "disinfect",
      "dispenser",
      "hand sanitizer",
      "hand soap",
      "hand wash",
      "hygiene",
      "medical",
      "pump bottle",
      "sanitizer",
      "soap"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pump Medical"
  },
  {
    "name": "pump-soap",
    "search": [
      "antibacterial",
      "clean",
      "covid-19",
      "disinfect",
      "germ protection",
      "hand sanitizer",
      "hand soap",
      "handwash",
      "hygiene",
      "pump bottle",
      "sanitizer",
      "soap"
    ],
    "styles": [
      "solid"
    ],
    "label": "Pump Soap"
  },
  {
    "name": "pushed",
    "search": [
      "action",
      "button",
      "click",
      "interaction",
      "press",
      "push",
      "pushed"
    ],
    "styles": [
      "brands"
    ],
    "label": "Pushed"
  },
  {
    "name": "puzzle-piece",
    "search": [
      "add-on",
      "addon",
      "block",
      "clue",
      "connect",
      "fitting",
      "game",
      "interlocking",
      "jigsaw",
      "part",
      "piece",
      "puzzle",
      "puzzle piece",
      "section",
      "segment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Puzzle Piece"
  },
  {
    "name": "python",
    "search": [
      "coding",
      "development",
      "programming",
      "python",
      "python brand",
      "python language",
      "python logo",
      "python programming",
      "scripting",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Python"
  },
  {
    "name": "q",
    "search": [
      "alphabet",
      "capital q",
      "character",
      "glyph",
      "letter q",
      "lowercase q",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "Q"
  },
  {
    "name": "qq",
    "search": [
      "chat",
      "chinese messenger",
      "communication",
      "instant messaging",
      "qq",
      "social media",
      "tencent"
    ],
    "styles": [
      "brands"
    ],
    "label": "Qq"
  },
  {
    "name": "qrcode",
    "search": [
      "barcode",
      "code",
      "data",
      "info",
      "information",
      "matrix",
      "qr",
      "qr-code",
      "qrcode",
      "quick response",
      "scan",
      "scanner",
      "tag"
    ],
    "styles": [
      "solid"
    ],
    "label": "Qrcode"
  },
  {
    "name": "question",
    "search": [
      "ask",
      "faq",
      "help",
      "information",
      "inquiry",
      "punctuation",
      "query",
      "question",
      "question mark",
      "request",
      "support",
      "symbol",
      "unknown"
    ],
    "styles": [
      "solid"
    ],
    "label": "Question"
  },
  {
    "name": "quinscape",
    "search": [
      "quinscape",
      "quinscape brand",
      "quinscape company",
      "quinscape icon",
      "quinscape logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Quinscape"
  },
  {
    "name": "quora",
    "search": [
      "answers",
      "community",
      "discussion",
      "forum",
      "knowledge",
      "q&a",
      "questions",
      "quora",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Quora"
  },
  {
    "name": "quote-left",
    "search": [
      "citation",
      "dialogue",
      "left quote",
      "mention",
      "note",
      "phrase",
      "quotation",
      "quotation mark",
      "quote",
      "speech",
      "text",
      "quote-left-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Quote Left"
  },
  {
    "name": "quote-right",
    "search": [
      "citation",
      "double quote",
      "mention",
      "note",
      "phrase",
      "quotation",
      "quote",
      "right quote",
      "speech",
      "text",
      "type",
      "quote-right-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Quote Right"
  },
  {
    "name": "r",
    "search": [
      "alphabet",
      "capital r",
      "character",
      "latin r",
      "letter r",
      "lowercase r",
      "symbol",
      "text",
      "typeface",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "R"
  },
  {
    "name": "r-project",
    "search": [
      "R",
      "R language",
      "R programming",
      "R software",
      "R-project",
      "data analysis",
      "data science",
      "programming language",
      "statistical computing"
    ],
    "styles": [
      "brands"
    ],
    "label": "R Project"
  },
  {
    "name": "radiation",
    "search": [
      "biohazard",
      "contamination",
      "danger",
      "deadly",
      "fallout",
      "hazard",
      "nuclear",
      "radiation",
      "radioactive",
      "toxic",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Radiation"
  },
  {
    "name": "radio",
    "search": [
      "am",
      "antenna",
      "audio",
      "broadcast",
      "fm",
      "frequency",
      "music",
      "news",
      "radio",
      "receiver",
      "signal",
      "station",
      "transmission",
      "tuner",
      "wave"
    ],
    "styles": [
      "solid"
    ],
    "label": "Radio"
  },
  {
    "name": "rainbow",
    "search": [
      "arc",
      "colors",
      "hope",
      "leprechaun",
      "nature",
      "pot of gold",
      "prism",
      "rain",
      "rainbow",
      "sky",
      "spectrum",
      "sunlight",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rainbow"
  },
  {
    "name": "ranking-star",
    "search": [
      "achievement",
      "award",
      "best",
      "first place",
      "medal",
      "podium",
      "prize",
      "quality",
      "ranking",
      "rating",
      "star",
      "success",
      "top",
      "win",
      "winner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ranking Star"
  },
  {
    "name": "raspberry-pi",
    "search": [
      "SBC",
      "diy",
      "electronics",
      "maker",
      "pi",
      "raspberry pi",
      "raspberry pi foundation",
      "raspberry-pi",
      "raspberrypi",
      "single board computer"
    ],
    "styles": [
      "brands"
    ],
    "label": "Raspberry Pi"
  },
  {
    "name": "ravelry",
    "search": [
      "crafts",
      "crochet",
      "fiber arts",
      "knitting",
      "patterns",
      "ravelry",
      "yarn"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ravelry"
  },
  {
    "name": "react",
    "search": [
      "component",
      "facebook",
      "framework",
      "frontend",
      "javascript",
      "jsx",
      "library",
      "react",
      "reactjs",
      "ui",
      "web app",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "React"
  },
  {
    "name": "reacteurope",
    "search": [
      "developer event",
      "frontend",
      "javascript",
      "programming",
      "react conference",
      "react europe",
      "reactjs",
      "tech conference",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Reacteurope"
  },
  {
    "name": "readme",
    "search": [
      "documentation",
      "guide",
      "help",
      "info",
      "information",
      "instructions",
      "manual",
      "readme",
      "tutorial"
    ],
    "styles": [
      "brands"
    ],
    "label": "Readme"
  },
  {
    "name": "rebel",
    "search": [
      "alliance",
      "fighter",
      "freedom",
      "insurgent",
      "rebel",
      "rebellion",
      "resistance",
      "sci-fi",
      "star wars",
      "symbol"
    ],
    "styles": [
      "brands"
    ],
    "label": "Rebel"
  },
  {
    "name": "receipt",
    "search": [
      "accounting",
      "bill",
      "bookkeeping",
      "check",
      "coupon",
      "expense",
      "invoice",
      "money",
      "payment",
      "proof",
      "receipt",
      "record",
      "transaction"
    ],
    "styles": [
      "solid"
    ],
    "label": "Receipt"
  },
  {
    "name": "record-vinyl",
    "search": [
      "LP",
      "album",
      "analog",
      "audio",
      "classic",
      "disc",
      "groove",
      "music",
      "phonograph",
      "record",
      "retro",
      "sound",
      "turntable",
      "vinyl"
    ],
    "styles": [
      "solid"
    ],
    "label": "Record Vinyl"
  },
  {
    "name": "rectangle-ad",
    "search": [
      "ad",
      "advertisement",
      "announcement",
      "banner",
      "commercial",
      "flyer",
      "marketing",
      "media",
      "newspaper",
      "poster",
      "promotion",
      "publicity"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rectangle Ad"
  },
  {
    "name": "rectangle-list",
    "search": [
      "checklist",
      "completed",
      "done",
      "finished",
      "items",
      "list",
      "notes",
      "outline",
      "summary",
      "tasks",
      "todo",
      "list-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Rectangle List"
  },
  {
    "name": "rectangle-xmark",
    "search": [
      "cancel",
      "clear",
      "close",
      "delete",
      "dismiss",
      "exit",
      "rectangle",
      "reject",
      "remove",
      "stop",
      "window",
      "xmark",
      "rectangle-times",
      "times-rectangle",
      "window-close"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Rectangle Xmark"
  },
  {
    "name": "recycle",
    "search": [
      "compost",
      "eco-friendly",
      "environmental",
      "garbage",
      "recycle",
      "recycle bin",
      "recycling",
      "recycling logo",
      "recycling symbol",
      "reuse",
      "sustainability",
      "trash",
      "waste"
    ],
    "styles": [
      "solid"
    ],
    "label": "Recycle"
  },
  {
    "name": "red-river",
    "search": [
      "environment",
      "nature",
      "outdoors",
      "red river",
      "redriver",
      "river",
      "water"
    ],
    "styles": [
      "brands"
    ],
    "label": "Red River"
  },
  {
    "name": "reddit",
    "search": [
      "community",
      "discussion",
      "forum",
      "karma",
      "meme",
      "online community",
      "reddit",
      "reddit logo",
      "social media",
      "social network",
      "subreddit",
      "upvote"
    ],
    "styles": [
      "brands"
    ],
    "label": "Reddit"
  },
  {
    "name": "reddit-alien",
    "search": [
      "alien",
      "community",
      "forum",
      "mascot",
      "reddit",
      "snoo",
      "social media",
      "subreddit",
      "upvote"
    ],
    "styles": [
      "brands"
    ],
    "label": "Reddit Alien"
  },
  {
    "name": "redhat",
    "search": [
      "enterprise linux",
      "linux",
      "open source",
      "operating system",
      "os",
      "red hat",
      "redhat",
      "rhel",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Redhat"
  },
  {
    "name": "registered",
    "search": [
      "copyright-related",
      "intellectual property",
      "legal",
      "mark",
      "r",
      "registered",
      "symbol",
      "trademark"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Registered"
  },
  {
    "name": "renren",
    "search": [
      "chinese social media",
      "renren",
      "renren brand",
      "renren network",
      "social network",
      "social platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Renren"
  },
  {
    "name": "repeat",
    "search": [
      "arrow",
      "clockwise",
      "cycle",
      "loop",
      "refresh",
      "reload",
      "repeat",
      "replay",
      "retry",
      "switch"
    ],
    "styles": [
      "solid"
    ],
    "label": "Repeat"
  },
  {
    "name": "reply",
    "search": [
      "answer",
      "chat",
      "comment",
      "conversation",
      "email",
      "feedback",
      "mail",
      "message",
      "reply",
      "respond",
      "respond to",
      "response",
      "mail-reply"
    ],
    "styles": [
      "solid"
    ],
    "label": "Reply"
  },
  {
    "name": "reply-all",
    "search": [
      "answer",
      "conversation",
      "email",
      "inbox",
      "mail",
      "message",
      "reply",
      "reply all",
      "respond",
      "send",
      "mail-reply-all"
    ],
    "styles": [
      "solid"
    ],
    "label": "Reply All"
  },
  {
    "name": "replyd",
    "search": [
      "Replyd",
      "brand",
      "communication",
      "messaging",
      "replyd",
      "social"
    ],
    "styles": [
      "brands"
    ],
    "label": "Replyd"
  },
  {
    "name": "republican",
    "search": [
      "GOP",
      "america",
      "conservative",
      "election",
      "elephant",
      "political party",
      "politics",
      "red party",
      "republican",
      "republican party",
      "right",
      "right side",
      "right-wing",
      "usa"
    ],
    "styles": [
      "solid"
    ],
    "label": "Republican"
  },
  {
    "name": "researchgate",
    "search": [
      "RG",
      "academic",
      "collaboration",
      "network",
      "publications",
      "research",
      "researchers",
      "researchgate",
      "scholarly",
      "scientists"
    ],
    "styles": [
      "brands"
    ],
    "label": "Researchgate"
  },
  {
    "name": "resolving",
    "search": [
      "brand",
      "company",
      "corporate",
      "logo",
      "resolving",
      "resolving icon"
    ],
    "styles": [
      "brands"
    ],
    "label": "Resolving"
  },
  {
    "name": "restroom",
    "search": [
      "bathroom",
      "facilities",
      "john",
      "lavatory",
      "loo",
      "powder room",
      "restroom",
      "toilet",
      "washroom",
      "water closet",
      "wc"
    ],
    "styles": [
      "solid"
    ],
    "label": "Restroom"
  },
  {
    "name": "retweet",
    "search": [
      "cycle",
      "exchange",
      "forward",
      "refresh",
      "reload",
      "renew",
      "repeat",
      "repost",
      "retry",
      "retweet",
      "share",
      "swap",
      "twitter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Retweet"
  },
  {
    "name": "rev",
    "search": [
      "audio",
      "captions",
      "dictation",
      "rev",
      "rev.com",
      "speech to text",
      "subtitles",
      "transcription",
      "transcription service",
      "video"
    ],
    "styles": [
      "brands"
    ],
    "label": "Rev"
  },
  {
    "name": "ribbon",
    "search": [
      "achievement",
      "award",
      "awareness",
      "badge",
      "cause",
      "celebration",
      "decoration",
      "honor",
      "lapel",
      "medal",
      "pin",
      "prize",
      "reminder",
      "ribbon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ribbon"
  },
  {
    "name": "right-from-bracket",
    "search": [
      "arrow",
      "exit",
      "forward",
      "leave",
      "log off",
      "log out",
      "logoff",
      "logout",
      "next",
      "outbox",
      "quit",
      "send",
      "sign out",
      "sign-out",
      "sign-out-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Right From Bracket"
  },
  {
    "name": "right-left",
    "search": [
      "arrow",
      "arrows",
      "bidirectional",
      "exchange",
      "flip",
      "horizontal",
      "left-right",
      "reverse",
      "swap",
      "switch",
      "transfer",
      "exchange-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Right Left"
  },
  {
    "name": "right-long",
    "search": [
      "arrow",
      "arrow-right",
      "continue",
      "direction",
      "forward",
      "move right",
      "navigation",
      "next",
      "next step",
      "proceed",
      "right arrow",
      "rightward",
      "long-arrow-alt-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Right Long"
  },
  {
    "name": "right-to-bracket",
    "search": [
      "arrow",
      "arrow right",
      "bracket",
      "enter",
      "enter bracket",
      "join",
      "log in",
      "login",
      "login arrow",
      "sign in",
      "sign up",
      "sign-in",
      "sign-in arrow",
      "signin",
      "signup",
      "sign-in-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Right To Bracket"
  },
  {
    "name": "ring",
    "search": [
      "Dungeons & Dragons",
      "Gollum",
      "band",
      "binding",
      "circle",
      "commitment",
      "d&d",
      "dnd",
      "engagement",
      "fantasy",
      "gold",
      "jewelry",
      "loop",
      "magic",
      "marriage",
      "precious",
      "promise",
      "ring",
      "treasure",
      "wedding"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ring"
  },
  {
    "name": "road",
    "search": [
      "avenue",
      "boulevard",
      "drive",
      "highway",
      "lane",
      "motorway",
      "path",
      "pavement",
      "road",
      "roadway",
      "route",
      "street",
      "street map",
      "traffic",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road"
  },
  {
    "name": "road-barrier",
    "search": [
      "barricade",
      "barrier",
      "block",
      "caution",
      "closed",
      "construction",
      "detour",
      "no entry",
      "obstacle",
      "roadblock",
      "traffic control"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Barrier"
  },
  {
    "name": "road-bridge",
    "search": [
      "bridge",
      "crossing",
      "highway",
      "infrastructure",
      "overpass",
      "road",
      "roadway",
      "transportation",
      "travel",
      "viaduct"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Bridge"
  },
  {
    "name": "road-circle-check",
    "search": [
      "accessible",
      "active",
      "check",
      "clear",
      "confirm",
      "enabled",
      "freeway",
      "highway",
      "ok",
      "okay",
      "open",
      "pavement",
      "road",
      "validate",
      "verify",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Circle Check"
  },
  {
    "name": "road-circle-exclamation",
    "search": [
      "affected",
      "alert",
      "caution",
      "construction",
      "danger",
      "detour",
      "exclamation",
      "freeway",
      "highway",
      "incident",
      "pavement",
      "road",
      "sign",
      "traffic",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Circle Exclamation"
  },
  {
    "name": "road-circle-xmark",
    "search": [
      "blocked",
      "cancel",
      "closed",
      "deny",
      "forbidden",
      "freeway",
      "highway",
      "no entry",
      "pavement",
      "remove",
      "restrict",
      "road",
      "route",
      "street",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Circle Xmark"
  },
  {
    "name": "road-lock",
    "search": [
      "barrier",
      "blocked",
      "closed",
      "freeway",
      "highway",
      "lock",
      "lockdown",
      "padlock",
      "pavement",
      "privacy",
      "quarantine",
      "restricted",
      "road",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Lock"
  },
  {
    "name": "road-spikes",
    "search": [
      "barrier",
      "law enforcement",
      "police",
      "road spikes",
      "roadblock",
      "security",
      "spike strip",
      "spike strip roadblock",
      "tire spikes",
      "traffic control",
      "vehicle stop"
    ],
    "styles": [
      "solid"
    ],
    "label": "Road Spikes"
  },
  {
    "name": "roblox-creator-studio",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Roblox Creator Studio"
  },
  {
    "name": "robot",
    "search": [
      "ai",
      "android",
      "android face",
      "artificial intelligence",
      "automate",
      "automation",
      "bot",
      "computer",
      "cyborg",
      "futuristic",
      "machine",
      "robot",
      "technology"
    ],
    "styles": [
      "solid"
    ],
    "label": "Robot"
  },
  {
    "name": "rocket",
    "search": [
      "astronaut",
      "booster",
      "exploration",
      "flight",
      "launch",
      "missile",
      "nasa",
      "orbit",
      "propulsion",
      "rocket",
      "shuttle",
      "space",
      "spacecraft"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rocket"
  },
  {
    "name": "rocketchat",
    "search": [
      "chat",
      "chat app",
      "chat platform",
      "chat service",
      "collaboration",
      "communication",
      "messaging",
      "rocket chat",
      "rocketchat",
      "team chat"
    ],
    "styles": [
      "brands"
    ],
    "label": "Rocketchat"
  },
  {
    "name": "rockrms",
    "search": [
      "church administration",
      "church management",
      "church software",
      "donation tracking",
      "event management",
      "membership management",
      "nonprofit software",
      "rock church",
      "rock rms",
      "rockrms"
    ],
    "styles": [
      "brands"
    ],
    "label": "Rockrms"
  },
  {
    "name": "ror",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Ror"
  },
  {
    "name": "rotate",
    "search": [
      "arrow",
      "clockwise",
      "counterclockwise",
      "cycle",
      "exchange",
      "refresh",
      "reload",
      "reset",
      "retry",
      "rotate",
      "rotation",
      "spin",
      "swap",
      "turn",
      "update",
      "sync-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rotate"
  },
  {
    "name": "rotate-left",
    "search": [
      "back",
      "cancel",
      "counterclockwise",
      "reset",
      "reverse",
      "revert",
      "rewind",
      "rotate",
      "turn left",
      "undo",
      "rotate-back",
      "rotate-backward",
      "undo-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rotate Left"
  },
  {
    "name": "rotate-right",
    "search": [
      "clockwise",
      "forward",
      "refresh",
      "reload",
      "renew",
      "repeat",
      "retry",
      "right",
      "rotate",
      "rotate-clockwise",
      "spin",
      "turn",
      "redo-alt",
      "rotate-forward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rotate Right"
  },
  {
    "name": "route",
    "search": [
      "course",
      "directions",
      "itinerary",
      "journey",
      "map",
      "navigation",
      "path",
      "route planning",
      "travel",
      "wayfinding"
    ],
    "styles": [
      "solid"
    ],
    "label": "Route"
  },
  {
    "name": "rss",
    "search": [
      "blog",
      "broadcast",
      "channel",
      "feed",
      "headlines",
      "journal",
      "news",
      "podcast",
      "rss",
      "subscribe",
      "updates"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rss"
  },
  {
    "name": "ruble-sign",
    "search": [
      "currency",
      "currency symbol",
      "money",
      "rouble",
      "ruble",
      "ruble sign",
      "ruble symbol",
      "russian currency",
      "russian ruble",
      "₽",
      "rub"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ruble Sign"
  },
  {
    "name": "rug",
    "search": [
      "area rug",
      "carpet",
      "decorative rug",
      "floor covering",
      "mat",
      "rug",
      "tapestry",
      "textile",
      "throw",
      "woven rug"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rug"
  },
  {
    "name": "ruler",
    "search": [
      "design",
      "draft",
      "drawing tool",
      "geometry",
      "length",
      "measure",
      "measurement",
      "planning",
      "ruler",
      "ruler icon",
      "ruler tool",
      "scale",
      "straight edge",
      "straight ruler"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ruler"
  },
  {
    "name": "ruler-combined",
    "search": [
      "blueprint",
      "design",
      "dimensions",
      "draft",
      "drawing",
      "length",
      "measure",
      "measurement",
      "planning",
      "ruler",
      "scale",
      "size"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ruler Combined"
  },
  {
    "name": "ruler-horizontal",
    "search": [
      "design",
      "dimensions",
      "draft",
      "horizontal ruler",
      "layout",
      "length",
      "measure",
      "measurement",
      "planning",
      "ruler",
      "ruler tool",
      "scale"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ruler Horizontal"
  },
  {
    "name": "ruler-vertical",
    "search": [
      "design",
      "dimension",
      "draft",
      "length",
      "measure",
      "measurement",
      "planning",
      "ruler",
      "ruler tool",
      "scale",
      "size",
      "vertical"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ruler Vertical"
  },
  {
    "name": "rupee-sign",
    "search": [
      "INR",
      "cash",
      "cost",
      "currency",
      "finance",
      "financial",
      "indian currency",
      "money",
      "payment",
      "price",
      "rupee",
      "rupee sign",
      "rupees"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rupee Sign"
  },
  {
    "name": "rupiah-sign",
    "search": [
      "IDR",
      "Indonesian rupiah",
      "cash",
      "currency",
      "currency sign",
      "finance",
      "money",
      "payment",
      "rupiah",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Rupiah Sign"
  },
  {
    "name": "rust",
    "search": [
      "coding",
      "developer",
      "fast",
      "programming language",
      "rust",
      "rust language",
      "rust programming",
      "safe",
      "software",
      "systems programming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Rust"
  },
  {
    "name": "s",
    "search": [
      "alphabet",
      "character",
      "initial",
      "letter",
      "letter s",
      "lowercase s",
      "symbol",
      "text",
      "typography",
      "uppercase s"
    ],
    "styles": [
      "solid"
    ],
    "label": "S"
  },
  {
    "name": "sack-dollar",
    "search": [
      "bag",
      "burlap",
      "cash",
      "currency",
      "dollar",
      "finance",
      "money",
      "money bag",
      "moneybag",
      "payment",
      "salary",
      "savings",
      "usd",
      "wealth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sack Dollar"
  },
  {
    "name": "sack-xmark",
    "search": [
      "bag",
      "block",
      "cancel",
      "close",
      "delete",
      "deny",
      "money bag",
      "no entry",
      "reject",
      "remove",
      "sack",
      "sack with x",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sack Xmark"
  },
  {
    "name": "safari",
    "search": [
      "apple",
      "browser",
      "internet",
      "ios",
      "mac",
      "safari",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Safari"
  },
  {
    "name": "sagittarius",
    "search": [
      "archer",
      "astrology",
      "centaur",
      "constellation",
      "december",
      "fire sign",
      "horoscope",
      "november",
      "sagittarius",
      "sign",
      "stars",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sagittarius"
  },
  {
    "name": "sailboat",
    "search": [
      "boat",
      "dinghy",
      "marine",
      "mast",
      "nautical",
      "regatta",
      "sail",
      "sailboat",
      "sailing",
      "vessel",
      "watercraft",
      "yacht"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sailboat"
  },
  {
    "name": "salesforce",
    "search": [
      "business",
      "cloud",
      "crm",
      "customer relationship management",
      "enterprise",
      "marketing",
      "saas",
      "sales",
      "sales force",
      "salesforce"
    ],
    "styles": [
      "brands"
    ],
    "label": "Salesforce"
  },
  {
    "name": "sass",
    "search": [
      "css preprocessor",
      "frontend",
      "sass",
      "sass brand",
      "sass logo",
      "sass-lang",
      "style language",
      "stylesheet",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sass"
  },
  {
    "name": "satellite",
    "search": [
      "GPS",
      "broadcast",
      "communications",
      "orbit",
      "satellite",
      "satellite antenna",
      "satellite dish",
      "satellite network",
      "signal",
      "space",
      "telemetry",
      "transmission"
    ],
    "styles": [
      "solid"
    ],
    "label": "Satellite"
  },
  {
    "name": "satellite-dish",
    "search": [
      "SETI",
      "antenna",
      "broadcast",
      "communications",
      "dish",
      "radar",
      "receiver",
      "satellite",
      "satellite antenna",
      "satellite dish",
      "saucer",
      "signal",
      "space",
      "telecom",
      "transmission",
      "wireless"
    ],
    "styles": [
      "solid"
    ],
    "label": "Satellite Dish"
  },
  {
    "name": "scale-balanced",
    "search": [
      "Libra",
      "balance",
      "courtroom",
      "equality",
      "equilibrium",
      "fairness",
      "judge",
      "justice",
      "law",
      "legal",
      "measurement",
      "scales",
      "weight",
      "zodiac",
      "balance-scale"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scale Balanced"
  },
  {
    "name": "scale-unbalanced",
    "search": [
      "balance",
      "fairness",
      "imbalance",
      "inequality",
      "judgment",
      "justice",
      "law",
      "legal",
      "measure",
      "scale",
      "unbalanced",
      "uneven",
      "weight",
      "balance-scale-left"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scale Unbalanced"
  },
  {
    "name": "scale-unbalanced-flip",
    "search": [
      "balance",
      "court",
      "fairness",
      "inequality",
      "judge",
      "justice",
      "law",
      "legal",
      "measurement",
      "scale",
      "unbalanced",
      "uneven",
      "weight",
      "balance-scale-right"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scale Unbalanced Flip"
  },
  {
    "name": "scaleway",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Scaleway"
  },
  {
    "name": "schlix",
    "search": [
      "blogging",
      "cms",
      "content management",
      "schlix",
      "schlix cms",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Schlix"
  },
  {
    "name": "school",
    "search": [
      "academic",
      "campus",
      "classroom",
      "college",
      "education",
      "institution",
      "learning",
      "lecture",
      "school",
      "school building",
      "schoolhouse",
      "student",
      "study",
      "teacher",
      "university"
    ],
    "styles": [
      "solid"
    ],
    "label": "School"
  },
  {
    "name": "school-circle-check",
    "search": [
      "approved",
      "check",
      "checkmark",
      "confirm",
      "education",
      "enable",
      "ok",
      "okay",
      "school",
      "schoolhouse",
      "success",
      "validated",
      "verified",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "School Circle Check"
  },
  {
    "name": "school-circle-exclamation",
    "search": [
      "alert",
      "attention",
      "caution",
      "error",
      "exclamation",
      "issue",
      "problem",
      "school",
      "schoolhouse",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "School Circle Exclamation"
  },
  {
    "name": "school-circle-xmark",
    "search": [
      "cancel",
      "close",
      "delete",
      "dismiss",
      "education",
      "error",
      "reject",
      "remove",
      "school",
      "schoolhouse",
      "xmark"
    ],
    "styles": [
      "solid"
    ],
    "label": "School Circle Xmark"
  },
  {
    "name": "school-flag",
    "search": [
      "academic",
      "campus",
      "classroom",
      "education",
      "flag",
      "learning",
      "school",
      "schoolhouse",
      "student",
      "teaching"
    ],
    "styles": [
      "solid"
    ],
    "label": "School Flag"
  },
  {
    "name": "school-lock",
    "search": [
      "closed",
      "lock",
      "lockdown",
      "locked",
      "padlock",
      "privacy",
      "quarantine",
      "restricted",
      "safety",
      "school",
      "schoolhouse",
      "security"
    ],
    "styles": [
      "solid"
    ],
    "label": "School Lock"
  },
  {
    "name": "scissors",
    "search": [
      "clip",
      "craft",
      "cut",
      "cutting",
      "modify",
      "office",
      "safety scissors",
      "school",
      "scissors",
      "scissors tool",
      "shear",
      "snip",
      "tool",
      "trim"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scissors"
  },
  {
    "name": "scorpio",
    "search": [
      "astrology",
      "constellation",
      "horoscope",
      "november",
      "october",
      "scorpio",
      "scorpion",
      "sign",
      "stars",
      "water sign",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scorpio"
  },
  {
    "name": "screenpal",
    "search": [
      "Recording software",
      "Screen capture tool",
      "Screen recording",
      "Screen sharing",
      "Screen video",
      "ScreenPal",
      "Screencast",
      "Screencastify",
      "Video capture",
      "Video tutorial"
    ],
    "styles": [
      "brands"
    ],
    "label": "Screenpal"
  },
  {
    "name": "screwdriver",
    "search": [
      "DIY",
      "adjust",
      "configuration",
      "construction",
      "equipment",
      "fix",
      "hardware",
      "loosen",
      "maintenance",
      "mechanic",
      "repair",
      "screwdriver",
      "settings",
      "tighten",
      "tool",
      "toolset"
    ],
    "styles": [
      "solid"
    ],
    "label": "Screwdriver"
  },
  {
    "name": "screwdriver-wrench",
    "search": [
      "adjust",
      "admin",
      "build",
      "configuration",
      "equipment",
      "fix",
      "fix-it",
      "handyman",
      "hardware",
      "maintenance",
      "repair",
      "screwdriver",
      "service",
      "settings",
      "tools",
      "wrench"
    ],
    "styles": [
      "solid"
    ],
    "label": "Screwdriver Wrench"
  },
  {
    "name": "scribd",
    "search": [
      "audiobooks",
      "digital library",
      "documents",
      "ebooks",
      "literature",
      "online books",
      "publishing",
      "reading",
      "scribd",
      "subscription"
    ],
    "styles": [
      "brands"
    ],
    "label": "Scribd"
  },
  {
    "name": "scroll",
    "search": [
      "Dungeons & Dragons",
      "announcement",
      "d&d",
      "dnd",
      "document",
      "fantasy",
      "letter",
      "manuscript",
      "message",
      "paper",
      "parchment",
      "scholar",
      "script",
      "scroll"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scroll"
  },
  {
    "name": "scroll-torah",
    "search": [
      "hebrew",
      "holy book",
      "jewish",
      "judaism",
      "law",
      "old testament",
      "parchment",
      "religion",
      "scripture",
      "scroll",
      "synagogue",
      "text",
      "torah"
    ],
    "styles": [
      "solid"
    ],
    "label": "Scroll Torah"
  },
  {
    "name": "sd-card",
    "search": [
      "backup",
      "data",
      "flash card",
      "image",
      "img",
      "memory card",
      "micro sd",
      "photo",
      "portable storage",
      "save",
      "sd card",
      "storage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sd Card"
  },
  {
    "name": "searchengin",
    "search": [
      "SEO",
      "analytics",
      "digital marketing",
      "marketing",
      "online marketing",
      "search",
      "search engine",
      "searchengin",
      "web search"
    ],
    "styles": [
      "brands"
    ],
    "label": "Searchengin"
  },
  {
    "name": "section",
    "search": [
      "citation",
      "document",
      "law",
      "legal",
      "paragraph",
      "reference",
      "section sign",
      "silcrow",
      "symbol",
      "text",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Section"
  },
  {
    "name": "seedling",
    "search": [
      "agriculture",
      "eco",
      "environment",
      "farming",
      "garden",
      "green",
      "growth",
      "nature",
      "plant",
      "sapling",
      "seedling",
      "sprout",
      "vegan",
      "young"
    ],
    "styles": [
      "solid"
    ],
    "label": "Seedling"
  },
  {
    "name": "sellcast",
    "search": [
      "broadcast",
      "media",
      "sell cast",
      "sellcast",
      "streaming",
      "video"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sellcast"
  },
  {
    "name": "sellsy",
    "search": [
      "CRM",
      "SaaS",
      "Sellsy",
      "billing",
      "business management",
      "invoicing",
      "sales",
      "software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sellsy"
  },
  {
    "name": "septagon",
    "search": [
      "7",
      "figure",
      "geometric",
      "heptagon",
      "polygon",
      "septagonal",
      "seven",
      "shape",
      "sided"
    ],
    "styles": [
      "solid"
    ],
    "label": "Septagon"
  },
  {
    "name": "server",
    "search": [
      "backend",
      "cloud",
      "computer",
      "cpu",
      "data center",
      "database",
      "hardware",
      "hosting",
      "mysql",
      "network",
      "rack",
      "server",
      "sql",
      "storage",
      "web server"
    ],
    "styles": [
      "solid"
    ],
    "label": "Server"
  },
  {
    "name": "servicestack",
    "search": [
      ".net",
      "api framework",
      "backend",
      "cloud services",
      "dotnet",
      "microservices",
      "service stack",
      "servicestack",
      "software development",
      "web services"
    ],
    "styles": [
      "brands"
    ],
    "label": "Servicestack"
  },
  {
    "name": "shapes",
    "search": [
      "blocks",
      "build",
      "circle",
      "figures",
      "forms",
      "geometric",
      "polygons",
      "shapes",
      "square",
      "triangle",
      "triangle-circle-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shapes"
  },
  {
    "name": "share",
    "search": [
      "broadcast",
      "communicate",
      "distribute",
      "export",
      "forward",
      "link",
      "post",
      "send",
      "share",
      "social",
      "upload",
      "mail-forward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Share"
  },
  {
    "name": "share-from-square",
    "search": [
      "arrow",
      "distribute",
      "export",
      "forward",
      "link",
      "send",
      "send-to",
      "share",
      "social",
      "upload",
      "share-square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Share From Square"
  },
  {
    "name": "share-nodes",
    "search": [
      "broadcast",
      "communication",
      "connect",
      "distribute",
      "forward",
      "link",
      "network",
      "nodes",
      "send",
      "share",
      "social",
      "share-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Share Nodes"
  },
  {
    "name": "sheet-plastic",
    "search": [
      "barrier",
      "clear cover",
      "film",
      "plastic",
      "plastic wrap",
      "protective cover",
      "sheet",
      "shield",
      "tarp",
      "tarpaulin",
      "waterproof",
      "wrap"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sheet Plastic"
  },
  {
    "name": "shekel-sign",
    "search": [
      "currency",
      "finance",
      "ils",
      "israeli currency",
      "israeli shekel",
      "money",
      "new shekel",
      "nis",
      "shekel",
      "sheqel",
      "symbol",
      "sheqel-sign"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shekel Sign"
  },
  {
    "name": "shield",
    "search": [
      "achievement",
      "armor",
      "award",
      "block",
      "cleric",
      "defend",
      "defense",
      "holy",
      "paladin",
      "protect",
      "safety",
      "security",
      "shield",
      "weapon",
      "winner",
      "shield-blank"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield"
  },
  {
    "name": "shield-cat",
    "search": [
      "animal",
      "cat",
      "defense",
      "feline",
      "guard",
      "pet",
      "protection",
      "safety",
      "shield",
      "veterinary"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield Cat"
  },
  {
    "name": "shield-dog",
    "search": [
      "animal",
      "canine",
      "dog",
      "guard",
      "pet",
      "protection",
      "safety",
      "security",
      "shield",
      "veterinary"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield Dog"
  },
  {
    "name": "shield-halved",
    "search": [
      "achievement",
      "armor",
      "award",
      "barrier",
      "block",
      "cleric",
      "defense",
      "guard",
      "holy",
      "paladin",
      "privacy",
      "protect",
      "security",
      "shield",
      "weapon",
      "winner",
      "shield-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield Halved"
  },
  {
    "name": "shield-heart",
    "search": [
      "favorite",
      "heart",
      "love",
      "protect",
      "protection",
      "safe",
      "safety",
      "secure",
      "shield",
      "wishlist"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield Heart"
  },
  {
    "name": "shield-virus",
    "search": [
      "antibodies",
      "barrier",
      "coronavirus",
      "covid-19",
      "disease",
      "flu",
      "health",
      "infection",
      "pandemic",
      "protect",
      "protection",
      "safety",
      "shield",
      "vaccine",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shield Virus"
  },
  {
    "name": "ship",
    "search": [
      "boat",
      "cargo",
      "cruise",
      "ferry",
      "maritime",
      "nautical",
      "ocean",
      "passenger",
      "sailing",
      "sea",
      "ship",
      "transport",
      "vessel",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ship"
  },
  {
    "name": "shirt",
    "search": [
      "apparel",
      "casual wear",
      "clothing",
      "garment",
      "outfit",
      "shirt",
      "short sleeve",
      "t-shirt",
      "top",
      "tshirt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shirt"
  },
  {
    "name": "shirtsinbulk",
    "search": [
      "apparel supplier",
      "bulk apparel",
      "bulk clothing",
      "bulk orders",
      "bulk t-shirts",
      "clothing wholesale",
      "shirts in bulk",
      "shirtsinbulk",
      "wholesale fashion",
      "wholesale shirts"
    ],
    "styles": [
      "brands"
    ],
    "label": "Shirtsinbulk"
  },
  {
    "name": "shoe-prints",
    "search": [
      "footpath",
      "footprints",
      "footsteps",
      "shoeprints",
      "steps",
      "tracks",
      "trail",
      "trail marks",
      "walking"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shoe Prints"
  },
  {
    "name": "shoelace",
    "search": [
      "boot",
      "footwear",
      "lace",
      "shoelace",
      "shoelaces",
      "shoes",
      "sneaker",
      "string",
      "tie"
    ],
    "styles": [
      "brands"
    ],
    "label": "Shoelace"
  },
  {
    "name": "shop",
    "search": [
      "bodega",
      "boutique",
      "building",
      "buy",
      "commerce",
      "mall",
      "market",
      "outlet",
      "purchase",
      "retail",
      "shop",
      "shopping",
      "store",
      "store-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shop"
  },
  {
    "name": "shop-lock",
    "search": [
      "buy",
      "closed",
      "lock",
      "lockdown",
      "market",
      "padlock",
      "privacy",
      "purchase",
      "retail",
      "secure",
      "security",
      "shop",
      "shopping",
      "store",
      "storefront"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shop Lock"
  },
  {
    "name": "shop-slash",
    "search": [
      "blocked",
      "buy",
      "closed",
      "disabled",
      "forbidden",
      "no shopping",
      "purchase",
      "retail",
      "shop",
      "shopping",
      "slash",
      "store",
      "storefront",
      "unavailable",
      "store-alt-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shop Slash"
  },
  {
    "name": "shopify",
    "search": [
      "ecommerce",
      "marketplace",
      "online shop",
      "online store",
      "retail",
      "sales",
      "shopify",
      "shopping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Shopify"
  },
  {
    "name": "shopware",
    "search": [
      "e-commerce",
      "ecommerce software",
      "online shop",
      "online store",
      "retail software",
      "shopping platform",
      "shopware",
      "webshop"
    ],
    "styles": [
      "brands"
    ],
    "label": "Shopware"
  },
  {
    "name": "shower",
    "search": [
      "bath",
      "bathroom",
      "clean",
      "faucet",
      "hygiene",
      "rinse",
      "shower",
      "spray",
      "water",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shower"
  },
  {
    "name": "shrimp",
    "search": [
      "allergy",
      "crustacean",
      "edible",
      "fishing",
      "marine",
      "ocean",
      "prawn",
      "seafood",
      "seafood allergy",
      "shellfish",
      "shellfish allergy",
      "shrimp",
      "tail"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shrimp"
  },
  {
    "name": "shuffle",
    "search": [
      "arrows",
      "crossed",
      "mix",
      "music",
      "playlist",
      "random",
      "randomize",
      "reorder",
      "shuffle",
      "shuffle tracks",
      "swap",
      "switch",
      "tracks",
      "transfer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shuffle"
  },
  {
    "name": "shuttle-space",
    "search": [
      "NASA",
      "aerospace",
      "astronaut",
      "launch",
      "orbit",
      "rocket",
      "shuttlecraft",
      "space",
      "space shuttle",
      "space travel",
      "spacecraft",
      "transportation",
      "space-shuttle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Shuttle Space"
  },
  {
    "name": "sign-hanging",
    "search": [
      "announcement",
      "directions",
      "display",
      "hanging sign",
      "notice",
      "placard",
      "real estate",
      "shop sign",
      "signage",
      "signpost",
      "storefront",
      "wayfinding",
      "sign"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sign Hanging"
  },
  {
    "name": "signal",
    "search": [
      "antenna",
      "cell",
      "cellular",
      "connectivity",
      "coverage",
      "mobile",
      "network",
      "online",
      "phone",
      "reception",
      "signal",
      "signal bars",
      "status",
      "strength",
      "wireless",
      "signal-5",
      "signal-perfect"
    ],
    "styles": [
      "solid"
    ],
    "label": "Signal"
  },
  {
    "name": "signal-messenger",
    "search": [
      "app",
      "calls",
      "chat",
      "communication",
      "encrypted",
      "messaging",
      "messenger",
      "private",
      "secure",
      "signal",
      "text"
    ],
    "styles": [
      "brands"
    ],
    "label": "Signal Messenger"
  },
  {
    "name": "signature",
    "search": [
      "John Hancock",
      "approval",
      "autograph",
      "cursive",
      "document",
      "endorsement",
      "handwriting",
      "name",
      "sign",
      "signature",
      "signature line",
      "signing",
      "written name"
    ],
    "styles": [
      "solid"
    ],
    "label": "Signature"
  },
  {
    "name": "signs-post",
    "search": [
      "directions",
      "directory",
      "guide",
      "map",
      "marker",
      "navigation",
      "pointer",
      "route",
      "sign",
      "signage",
      "signpost",
      "street sign",
      "trail",
      "wayfinding",
      "map-signs"
    ],
    "styles": [
      "solid"
    ],
    "label": "Signs Post"
  },
  {
    "name": "sim-card",
    "search": [
      "card",
      "cellular",
      "chip",
      "data",
      "hardware",
      "mobile",
      "network",
      "phone",
      "portable",
      "sim",
      "sim card",
      "simcard",
      "technology",
      "tiny"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sim Card"
  },
  {
    "name": "simplybuilt",
    "search": [
      "building company",
      "construction",
      "home builder",
      "housing",
      "real estate",
      "simply built",
      "simplybuilt"
    ],
    "styles": [
      "brands"
    ],
    "label": "Simplybuilt"
  },
  {
    "name": "single-quote-left",
    "search": [
      "apostrophe-like",
      "citation",
      "dialogue",
      "left single quotation mark",
      "opening quote",
      "punctuation",
      "quotation",
      "quote",
      "speech",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "Single Quote Left"
  },
  {
    "name": "single-quote-right",
    "search": [
      "apostrophe",
      "citation",
      "dialogue",
      "note",
      "phrase",
      "punctuation",
      "quotation",
      "quote",
      "right single quotation mark",
      "single quote",
      "speech",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "Single Quote Right"
  },
  {
    "name": "sink",
    "search": [
      "basin",
      "bathroom",
      "faucet",
      "handwashing",
      "hygiene",
      "kitchen",
      "plumbing",
      "tap",
      "wash",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sink"
  },
  {
    "name": "sistrix",
    "search": [
      "analytics",
      "digital marketing",
      "marketing",
      "search engine optimization",
      "seo",
      "seo software",
      "seo tool",
      "sistrix",
      "website analysis"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sistrix"
  },
  {
    "name": "sitemap",
    "search": [
      "directory",
      "flowchart",
      "hierarchy",
      "information architecture",
      "map",
      "navigation",
      "organization",
      "outline",
      "site map",
      "sitemap",
      "structure",
      "web structure"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sitemap"
  },
  {
    "name": "sith",
    "search": [
      "dark lord",
      "dark side",
      "darth",
      "force user",
      "sith",
      "star wars",
      "star wars villain",
      "starwars",
      "villain"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sith"
  },
  {
    "name": "sitrox",
    "search": [
      "Sitrox",
      "Sitrox brand",
      "Sitrox company",
      "Sitrox logo",
      "Sitrox technology",
      "sitrox"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sitrox"
  },
  {
    "name": "sketch",
    "search": [
      "app",
      "design",
      "illustration",
      "mac",
      "macos",
      "prototyping",
      "sketch",
      "software",
      "ui",
      "ux",
      "vector"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sketch"
  },
  {
    "name": "skull",
    "search": [
      "bones",
      "danger",
      "death",
      "face",
      "halloween",
      "horror",
      "monster",
      "poison",
      "skeleton",
      "skull",
      "spooky",
      "x-ray",
      "yorick"
    ],
    "styles": [
      "solid"
    ],
    "label": "Skull"
  },
  {
    "name": "skull-crossbones",
    "search": [
      "alert",
      "bones",
      "crossbones",
      "danger",
      "danger symbol",
      "deadly",
      "death",
      "halloween",
      "hazard",
      "jolly-roger",
      "pirate",
      "poison",
      "skull",
      "skull and crossbones",
      "skull icon",
      "toxic",
      "warning",
      "warning sign"
    ],
    "styles": [
      "solid"
    ],
    "label": "Skull Crossbones"
  },
  {
    "name": "skyatlas",
    "search": [
      "astronomy",
      "atlas",
      "celestial",
      "constellation",
      "map",
      "navigation",
      "sky atlas",
      "skyatlas",
      "space",
      "star chart"
    ],
    "styles": [
      "brands"
    ],
    "label": "Skyatlas"
  },
  {
    "name": "skype",
    "search": [
      "calling",
      "chat",
      "communication",
      "conference",
      "messaging",
      "microsoft",
      "online meeting",
      "skype",
      "video call",
      "voip"
    ],
    "styles": [
      "brands"
    ],
    "label": "Skype"
  },
  {
    "name": "slack",
    "search": [
      "chat",
      "collaboration",
      "communication",
      "hashtag",
      "messaging",
      "slack",
      "team",
      "workspace",
      "slack-hash"
    ],
    "styles": [
      "brands"
    ],
    "label": "Slack"
  },
  {
    "name": "slash",
    "search": [
      "block",
      "cancel",
      "close",
      "cross",
      "disable",
      "forbidden",
      "mute",
      "negate",
      "no",
      "off",
      "prohibit",
      "remove",
      "stop",
      "x"
    ],
    "styles": [
      "solid"
    ],
    "label": "Slash"
  },
  {
    "name": "sleigh",
    "search": [
      "christmas",
      "claus",
      "festive",
      "flying sleigh",
      "gift",
      "holiday",
      "north pole",
      "present",
      "reindeer",
      "santa",
      "sled",
      "snow",
      "winter",
      "xmas",
      "yuletide"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sleigh"
  },
  {
    "name": "sliders",
    "search": [
      "adjust",
      "configuration",
      "controls",
      "customize",
      "dashboard",
      "equalizer",
      "filter",
      "interface",
      "mixer",
      "modify",
      "options",
      "panel",
      "preferences",
      "settings",
      "sliders",
      "tuning",
      "volume",
      "sliders-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sliders"
  },
  {
    "name": "slideshare",
    "search": [
      "content sharing",
      "document sharing",
      "presentation",
      "professional presentations",
      "slide deck",
      "slide hosting",
      "slide share",
      "slideshare",
      "slideshow"
    ],
    "styles": [
      "brands"
    ],
    "label": "Slideshare"
  },
  {
    "name": "smog",
    "search": [
      "air quality",
      "dirty air",
      "environmental",
      "exhaust",
      "fog",
      "haze",
      "pollution",
      "smog",
      "smoggy",
      "smoke",
      "smokescreen",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Smog"
  },
  {
    "name": "smoking",
    "search": [
      "addiction",
      "cigarette",
      "cigarette smoke",
      "health risk",
      "lung cancer",
      "nicotine",
      "no smoking",
      "smoke",
      "smoker",
      "smoking",
      "smoking area",
      "smoking ban",
      "tobacco"
    ],
    "styles": [
      "solid"
    ],
    "label": "Smoking"
  },
  {
    "name": "snapchat",
    "search": [
      "app",
      "chat",
      "filters",
      "ghost",
      "messaging",
      "snap",
      "snapchat",
      "snaps",
      "social media",
      "stories",
      "snapchat-ghost"
    ],
    "styles": [
      "brands"
    ],
    "label": "Snapchat"
  },
  {
    "name": "snowflake",
    "search": [
      "blizzard",
      "cold",
      "freeze",
      "frost",
      "ice",
      "precipitation",
      "snow",
      "snowfall",
      "snowflake",
      "winter"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Snowflake"
  },
  {
    "name": "snowman",
    "search": [
      "cold",
      "decoration",
      "frost",
      "frosty",
      "holiday",
      "snow",
      "snow figure",
      "snow sculpture",
      "snowman",
      "snowman face",
      "snowman icon",
      "snowman without snow",
      "winter",
      "winter fun"
    ],
    "styles": [
      "solid"
    ],
    "label": "Snowman"
  },
  {
    "name": "snowplow",
    "search": [
      "clean up",
      "cold",
      "plow",
      "road clearing",
      "snow",
      "snow clearing",
      "snow removal",
      "snowplow",
      "storm",
      "vehicle",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Snowplow"
  },
  {
    "name": "soap",
    "search": [
      "bar",
      "bathing",
      "bubbles",
      "clean",
      "cleaning",
      "disinfect",
      "foam",
      "germ",
      "hygiene",
      "hygiene product",
      "lather",
      "sanitizer",
      "soap",
      "suds",
      "wash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Soap"
  },
  {
    "name": "socks",
    "search": [
      "ankle socks",
      "clothing",
      "cotton socks",
      "cozy",
      "crew socks",
      "feet",
      "flight of the conchords",
      "footwear",
      "hosiery",
      "socks",
      "socks and shoes",
      "stockings",
      "warm",
      "wednesday",
      "wool socks"
    ],
    "styles": [
      "solid"
    ],
    "label": "Socks"
  },
  {
    "name": "solana",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Solana"
  },
  {
    "name": "solar-panel",
    "search": [
      "clean",
      "eco-friendly",
      "electricity",
      "energy",
      "environment",
      "green",
      "panel",
      "photovoltaic",
      "power",
      "renewable",
      "solar",
      "sun",
      "sustainable"
    ],
    "styles": [
      "solid"
    ],
    "label": "Solar Panel"
  },
  {
    "name": "sort",
    "search": [
      "arrange",
      "filter",
      "order",
      "organize",
      "prioritize",
      "ranking",
      "sequence",
      "sort",
      "sort ascending",
      "sort descending",
      "unsorted"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sort"
  },
  {
    "name": "sort-down",
    "search": [
      "arrow",
      "arrow down",
      "decrease",
      "descending",
      "down",
      "down arrow",
      "filter",
      "order",
      "sort",
      "sort down",
      "sort-desc"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sort Down"
  },
  {
    "name": "sort-up",
    "search": [
      "arrow",
      "arrow-up",
      "ascending",
      "filter",
      "growth",
      "increase",
      "order",
      "rise",
      "sort",
      "sort-asc",
      "up",
      "upgrade",
      "upward"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sort Up"
  },
  {
    "name": "soundcloud",
    "search": [
      "audio",
      "music",
      "online music",
      "platform",
      "podcast",
      "social audio",
      "songs",
      "soundcloud",
      "streaming",
      "tracks"
    ],
    "styles": [
      "brands"
    ],
    "label": "Soundcloud"
  },
  {
    "name": "sourcetree",
    "search": [
      "atlassian",
      "code management",
      "git",
      "git client",
      "repository",
      "scm",
      "software development",
      "source code",
      "sourcetree",
      "version control"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sourcetree"
  },
  {
    "name": "spa",
    "search": [
      "aromatherapy",
      "calm",
      "flora",
      "health",
      "lotus",
      "massage",
      "mindfulness",
      "plant",
      "rejuvenation",
      "relaxation",
      "self-care",
      "spa",
      "therapy",
      "wellness"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spa"
  },
  {
    "name": "space-awesome",
    "search": [
      "adventure",
      "astronautics",
      "exploration",
      "launch",
      "rocket",
      "shuttle",
      "space",
      "spaceship"
    ],
    "styles": [
      "brands"
    ],
    "label": "Space Awesome"
  },
  {
    "name": "spaghetti-monster-flying",
    "search": [
      "agnosticism",
      "atheism",
      "flying spaghetti monster",
      "fsm",
      "noodly appendage",
      "parody religion",
      "pasta",
      "pastafarian",
      "satire",
      "skeptic",
      "pastafarianism"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spaghetti Monster Flying"
  },
  {
    "name": "speakap",
    "search": [
      "corporate social network",
      "employee app",
      "internal communication",
      "speakap",
      "team collaboration",
      "workplace chat"
    ],
    "styles": [
      "brands"
    ],
    "label": "Speakap"
  },
  {
    "name": "speaker-deck",
    "search": [
      "conferences",
      "presentations",
      "presentations platform",
      "sharing",
      "slide deck",
      "slides",
      "speakerdeck",
      "talks"
    ],
    "styles": [
      "brands"
    ],
    "label": "Speaker Deck"
  },
  {
    "name": "spell-check",
    "search": [
      "check",
      "correction",
      "dictionary",
      "editing",
      "editor",
      "grammar",
      "language",
      "proofreading",
      "spell check",
      "spellcheck",
      "text",
      "validate",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spell Check"
  },
  {
    "name": "spider",
    "search": [
      "arachnid",
      "bug",
      "charlotte",
      "crawl",
      "creepy",
      "eight legs",
      "halloween",
      "insect-like",
      "pest",
      "spider",
      "web"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spider"
  },
  {
    "name": "spinner",
    "search": [
      "buffering",
      "busy",
      "circle",
      "hourglass",
      "loading",
      "pending",
      "processing",
      "progress",
      "spinner",
      "wait",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spinner"
  },
  {
    "name": "spiral",
    "search": [
      "circular",
      "coil",
      "curl",
      "dizzy",
      "helix",
      "loop",
      "rotate",
      "spin",
      "spiral",
      "spiral staircase",
      "swirl",
      "twist",
      "vortex"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spiral"
  },
  {
    "name": "splotch",
    "search": [
      "blob",
      "blotch",
      "drop",
      "ink",
      "mark",
      "paint",
      "smudge",
      "spill",
      "splash",
      "stain"
    ],
    "styles": [
      "solid"
    ],
    "label": "Splotch"
  },
  {
    "name": "spoon",
    "search": [
      "cutlery",
      "dining",
      "eating",
      "food",
      "kitchen",
      "scoop",
      "silverware",
      "spoon",
      "tableware",
      "utensil",
      "utensil-spoon"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spoon"
  },
  {
    "name": "spotify",
    "search": [
      "album",
      "artist",
      "audio",
      "music",
      "playlist",
      "podcast",
      "songs",
      "sound",
      "spotify",
      "streaming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Spotify"
  },
  {
    "name": "spray-can",
    "search": [
      "aerosol",
      "art",
      "can",
      "coloring",
      "graffiti",
      "paint",
      "spray",
      "spray bottle",
      "spray paint",
      "stencil",
      "street art",
      "tag"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spray Can"
  },
  {
    "name": "spray-can-sparkles",
    "search": [
      "aerosol",
      "air freshener",
      "clean",
      "deodorize",
      "fragrance",
      "fresh",
      "mist",
      "perfume",
      "pine",
      "scent",
      "shine",
      "sparkle",
      "spray",
      "spray can",
      "air-freshener"
    ],
    "styles": [
      "solid"
    ],
    "label": "Spray Can Sparkles"
  },
  {
    "name": "square",
    "search": [
      "black square",
      "block",
      "box",
      "geometric",
      "quadrilateral",
      "rectangle",
      "shape",
      "solid square",
      "square",
      "square shape",
      "white square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square"
  },
  {
    "name": "square-arrow-up-right",
    "search": [
      "arrow",
      "diagonal",
      "direction",
      "export",
      "external",
      "link",
      "navigate",
      "new",
      "open",
      "out",
      "send",
      "share",
      "up-right",
      "external-link-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Arrow Up Right"
  },
  {
    "name": "square-behance",
    "search": [
      "adobe behance",
      "art",
      "behance",
      "creative",
      "design",
      "portfolio",
      "projects",
      "showcase",
      "behance-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Behance"
  },
  {
    "name": "square-binary",
    "search": [
      "ai",
      "algorithm",
      "binary",
      "code",
      "computing",
      "data",
      "digital",
      "language",
      "llm",
      "model",
      "programming",
      "token"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Binary"
  },
  {
    "name": "square-bluesky",
    "search": [
      "app",
      "bluesky",
      "decentralized",
      "platform",
      "social media",
      "social network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Bluesky"
  },
  {
    "name": "square-build-awesome-stroke",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Square Build Awesome Stroke"
  },
  {
    "name": "square-caret-down",
    "search": [
      "arrow",
      "caret",
      "down",
      "dropdown",
      "expand",
      "indicator",
      "menu",
      "more",
      "navigation",
      "pointer",
      "square",
      "toggle",
      "triangle",
      "caret-square-down"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Caret Down"
  },
  {
    "name": "square-caret-left",
    "search": [
      "arrow",
      "back",
      "caret",
      "direction",
      "left",
      "navigation",
      "pointer",
      "previous",
      "square",
      "triangle",
      "caret-square-left"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Caret Left"
  },
  {
    "name": "square-caret-right",
    "search": [
      "arrow",
      "arrowhead",
      "caret",
      "forward",
      "navigation",
      "next",
      "play",
      "pointer",
      "right",
      "skip",
      "square",
      "triangle",
      "caret-square-right"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Caret Right"
  },
  {
    "name": "square-caret-up",
    "search": [
      "arrow",
      "arrow-up",
      "arrowhead",
      "caret",
      "caret-square-o-up",
      "collapse",
      "expand",
      "increase",
      "pointer",
      "square",
      "triangle",
      "up",
      "up arrow",
      "up caret",
      "upload",
      "caret-square-up"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Caret Up"
  },
  {
    "name": "square-check",
    "search": [
      "accept",
      "agree",
      "box",
      "button",
      "check",
      "check mark",
      "checkbox",
      "checkmark",
      "confirm",
      "correct",
      "done",
      "enable",
      "mark",
      "ok",
      "select",
      "success",
      "tick",
      "validate",
      "yes",
      "check-square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Check"
  },
  {
    "name": "square-deskpro",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Square Deskpro"
  },
  {
    "name": "square-dribbble",
    "search": [
      "art",
      "branding",
      "community",
      "creative",
      "design",
      "designer",
      "dribbble",
      "dribble",
      "portfolio",
      "social",
      "dribbble-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Dribbble"
  },
  {
    "name": "square-envelope",
    "search": [
      "communication",
      "contact",
      "correspondence",
      "e-mail",
      "email",
      "envelope",
      "inbox",
      "letter",
      "mail",
      "message",
      "message alert",
      "notification",
      "support",
      "envelope-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Envelope"
  },
  {
    "name": "square-facebook",
    "search": [
      "facebook",
      "facebook app",
      "facebook logo",
      "fb",
      "fb icon",
      "social media",
      "social network",
      "social platform",
      "facebook-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Facebook"
  },
  {
    "name": "square-figma",
    "search": [
      "app",
      "collaboration",
      "design",
      "figma",
      "interface",
      "prototyping",
      "software",
      "ui",
      "ux",
      "vector"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Figma"
  },
  {
    "name": "square-font-awesome",
    "search": [
      "brand",
      "fa",
      "font awesome",
      "fontawesome",
      "icon set",
      "logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Font Awesome"
  },
  {
    "name": "square-font-awesome-stroke",
    "search": [
      "brand",
      "fa",
      "font-awesome",
      "icon",
      "logo",
      "square",
      "typeface",
      "font-awesome-alt"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Font Awesome Stroke"
  },
  {
    "name": "square-full",
    "search": [
      "block",
      "color block",
      "colored square",
      "filled square",
      "geometric shape",
      "shape",
      "solid square",
      "square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Full"
  },
  {
    "name": "square-git",
    "search": [
      "code",
      "development",
      "git",
      "git square",
      "repository",
      "software",
      "source control",
      "version control",
      "git-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Git"
  },
  {
    "name": "square-github",
    "search": [
      "code",
      "development",
      "git",
      "github",
      "octocat",
      "programming",
      "repository",
      "software",
      "version control",
      "github-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Github"
  },
  {
    "name": "square-gitlab",
    "search": [
      "ci",
      "code",
      "collaboration",
      "continuous integration",
      "devops",
      "git",
      "gitlab",
      "repository",
      "software",
      "version control",
      "gitlab-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Gitlab"
  },
  {
    "name": "square-google-plus",
    "search": [
      "google plus",
      "google social",
      "google+",
      "gplus",
      "social media",
      "social network",
      "google-plus-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Google Plus"
  },
  {
    "name": "square-h",
    "search": [
      "aid",
      "clinic",
      "directions",
      "emergency",
      "health",
      "healthcare",
      "hospital",
      "letter h",
      "map",
      "medical",
      "sign",
      "wayfinding",
      "h-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square H"
  },
  {
    "name": "square-hacker-news",
    "search": [
      "community",
      "developer",
      "hacker news",
      "hn",
      "news",
      "programming",
      "social",
      "startup",
      "tech",
      "technology",
      "hacker-news-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Hacker News"
  },
  {
    "name": "square-instagram",
    "search": [
      "app",
      "brand",
      "camera",
      "insta",
      "instagram",
      "photo",
      "social media",
      "instagram-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Instagram"
  },
  {
    "name": "square-js",
    "search": [
      "api",
      "developer",
      "ecommerce",
      "fintech",
      "javascript",
      "js",
      "payments",
      "programming",
      "sdk",
      "square",
      "js-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Js"
  },
  {
    "name": "square-lastfm",
    "search": [
      "audio",
      "brand",
      "last.fm",
      "lastfm",
      "media",
      "music",
      "social",
      "streaming",
      "lastfm-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Lastfm"
  },
  {
    "name": "square-letterboxd",
    "search": [
      "cinema",
      "film",
      "letterboxd",
      "movie",
      "movies",
      "rating",
      "reviews",
      "social",
      "streaming",
      "watchlist"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Letterboxd"
  },
  {
    "name": "square-linkedin",
    "search": [
      "business",
      "linkedin",
      "linkedin-logo",
      "linkedin-square",
      "network",
      "professional network",
      "social",
      "social media"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Linkedin"
  },
  {
    "name": "square-minus",
    "search": [
      "close",
      "collapse",
      "hide",
      "hide-content",
      "minimize",
      "minus",
      "negative",
      "reduce",
      "remove",
      "shrink",
      "square",
      "subtract",
      "minus-square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Minus"
  },
  {
    "name": "square-nfi",
    "search": [
      "aid",
      "essentials",
      "goods",
      "humanitarian",
      "materials",
      "non-food item",
      "provisions",
      "relief",
      "supplies",
      "support items"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Nfi"
  },
  {
    "name": "square-odnoklassniki",
    "search": [
      "odnoklassniki",
      "odnoklassniki.ru",
      "ok",
      "russian internet",
      "russian social network",
      "social media",
      "social network",
      "odnoklassniki-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Odnoklassniki"
  },
  {
    "name": "square-parking",
    "search": [
      "automobile",
      "car",
      "garage",
      "lot",
      "meter",
      "park",
      "parking",
      "parking-lot",
      "parking-space",
      "space",
      "square",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Parking"
  },
  {
    "name": "square-pen",
    "search": [
      "annotate",
      "compose",
      "document",
      "draft",
      "edit",
      "form",
      "modify",
      "note",
      "pen",
      "pencil",
      "signature",
      "update",
      "write",
      "pen-square",
      "pencil-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Pen"
  },
  {
    "name": "square-person-confined",
    "search": [
      "captivity",
      "confined",
      "detained",
      "enclosed",
      "isolated",
      "locked-in",
      "prisoner",
      "restricted",
      "trapped"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Person Confined"
  },
  {
    "name": "square-phone",
    "search": [
      "call",
      "communication",
      "contact",
      "device",
      "handset",
      "mobile",
      "phone",
      "support",
      "telephone",
      "voice",
      "phone-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Phone"
  },
  {
    "name": "square-phone-flip",
    "search": [
      "call",
      "cell",
      "communication",
      "device",
      "flip phone",
      "handset",
      "mobile",
      "phone",
      "support",
      "telephone",
      "voice",
      "phone-square-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Phone Flip"
  },
  {
    "name": "square-pied-piper",
    "search": [
      "brand",
      "pied piper",
      "piedpiper",
      "piper",
      "software",
      "startup",
      "tech",
      "pied-piper-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Pied Piper"
  },
  {
    "name": "square-pinterest",
    "search": [
      "board",
      "ideas",
      "image sharing",
      "inspiration",
      "pin",
      "pinterest",
      "social media",
      "pinterest-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Pinterest"
  },
  {
    "name": "square-plus",
    "search": [
      "add",
      "box",
      "create",
      "expand",
      "increase",
      "more",
      "new",
      "plus",
      "positive",
      "shape",
      "square",
      "plus-square"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Square Plus"
  },
  {
    "name": "square-poll-horizontal",
    "search": [
      "chart",
      "comparison",
      "data",
      "feedback",
      "graph",
      "horizontal bars",
      "options",
      "poll",
      "questionnaire",
      "rating",
      "results",
      "statistics",
      "survey",
      "vote",
      "voting",
      "poll-h"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Poll Horizontal"
  },
  {
    "name": "square-poll-vertical",
    "search": [
      "analysis",
      "bar chart",
      "chart",
      "comparison",
      "data",
      "feedback",
      "graph",
      "metrics",
      "poll",
      "results",
      "statistics",
      "survey",
      "vertical bars",
      "vote",
      "voting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Poll Vertical"
  },
  {
    "name": "square-reddit",
    "search": [
      "community",
      "discussion",
      "forum",
      "reddit",
      "reddit logo",
      "rslash",
      "social media",
      "subreddit",
      "upvote",
      "reddit-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Reddit"
  },
  {
    "name": "square-root-variable",
    "search": [
      "algebra",
      "arithmetic",
      "calculation",
      "equation",
      "formula",
      "math",
      "mathematics",
      "radical",
      "root symbol",
      "square root",
      "variable",
      "square-root-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Root Variable"
  },
  {
    "name": "square-rss",
    "search": [
      "atom",
      "blog",
      "broadcast",
      "channel",
      "feed",
      "journal",
      "news",
      "podcast",
      "rss",
      "subscription",
      "syndication",
      "updates",
      "writing",
      "xml",
      "rss-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Rss"
  },
  {
    "name": "square-share-nodes",
    "search": [
      "connect",
      "distribute",
      "export",
      "forward",
      "link",
      "network",
      "send",
      "share",
      "social",
      "upload",
      "share-alt-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Share Nodes"
  },
  {
    "name": "square-snapchat",
    "search": [
      "app",
      "chat",
      "filter",
      "ghost",
      "messaging",
      "snap",
      "snapchat",
      "snapcode",
      "social",
      "stories",
      "snapchat-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Snapchat"
  },
  {
    "name": "square-steam",
    "search": [
      "digital",
      "distribution",
      "games",
      "gaming",
      "online",
      "pc",
      "platform",
      "steam",
      "store",
      "valve",
      "video games",
      "steam-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Steam"
  },
  {
    "name": "square-threads",
    "search": [
      "meta",
      "microblogging",
      "online community",
      "social media",
      "social network",
      "square threads",
      "threads"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Threads"
  },
  {
    "name": "square-tumblr",
    "search": [
      "blog",
      "blogging",
      "microblog",
      "platform",
      "post",
      "social",
      "tmb",
      "tumblr",
      "tumblr-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Tumblr"
  },
  {
    "name": "square-twitter",
    "search": [
      "bird",
      "message",
      "microblogging",
      "post",
      "social media",
      "social network",
      "tweet",
      "tweetbird",
      "twitter",
      "twitter-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Twitter"
  },
  {
    "name": "square-up-right",
    "search": [
      "arrow",
      "diagonal",
      "direction",
      "exit",
      "external-link",
      "external-link-square",
      "forward",
      "launch",
      "link",
      "navigate",
      "northeast",
      "open",
      "share",
      "shortcut",
      "up-right arrow",
      "external-link-square-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Up Right"
  },
  {
    "name": "square-upwork",
    "search": [
      "contract",
      "freelance",
      "freelancer",
      "gig economy",
      "jobs",
      "marketplace",
      "online work",
      "remote work",
      "upwork",
      "work platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Upwork"
  },
  {
    "name": "square-viadeo",
    "search": [
      "brand",
      "business",
      "networking",
      "professional network",
      "social network",
      "viadeo",
      "viadeo-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Viadeo"
  },
  {
    "name": "square-vimeo",
    "search": [
      "brand",
      "media",
      "social",
      "streaming",
      "video",
      "vimeo",
      "vimeo-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Vimeo"
  },
  {
    "name": "square-virus",
    "search": [
      "contagion",
      "coronavirus",
      "covid-19",
      "disease",
      "germ",
      "illness",
      "infection",
      "outbreak",
      "pandemic",
      "pathogen",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Virus"
  },
  {
    "name": "square-web-awesome",
    "search": [
      "UI",
      "awesome",
      "coding",
      "components",
      "crown",
      "front-end",
      "programming",
      "user interface",
      "web",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Web Awesome"
  },
  {
    "name": "square-web-awesome-stroke",
    "search": [
      "awesome",
      "coding",
      "components",
      "crown",
      "design",
      "developer",
      "programming",
      "software",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Web Awesome Stroke"
  },
  {
    "name": "square-whatsapp",
    "search": [
      "chat",
      "communication",
      "instant messaging",
      "message",
      "messaging",
      "mobile app",
      "social",
      "whatsapp",
      "whatsapp logo",
      "whatsapp-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Whatsapp"
  },
  {
    "name": "square-x-twitter",
    "search": [
      "elon musk",
      "microblogging",
      "social media",
      "social network",
      "tweet",
      "twitter",
      "x",
      "x app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square X Twitter"
  },
  {
    "name": "square-xing",
    "search": [
      "business networking",
      "careers",
      "jobs",
      "networking site",
      "professional network",
      "social network",
      "xing",
      "xing brand",
      "xing logo",
      "xing-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Xing"
  },
  {
    "name": "square-xmark",
    "search": [
      "cancel",
      "close",
      "cross",
      "cross mark",
      "dismiss",
      "error",
      "exit",
      "incorrect",
      "mark",
      "problem",
      "remove",
      "square",
      "stop",
      "wrong",
      "x",
      "times-square",
      "xmark-square"
    ],
    "styles": [
      "solid"
    ],
    "label": "Square Xmark"
  },
  {
    "name": "square-youtube",
    "search": [
      "brand",
      "media",
      "play",
      "social",
      "square",
      "streaming",
      "video",
      "youtube",
      "youtube-square"
    ],
    "styles": [
      "brands"
    ],
    "label": "Square Youtube"
  },
  {
    "name": "squarespace",
    "search": [
      "blogging",
      "cms",
      "content management",
      "ecommerce",
      "online store",
      "sqsp",
      "squarespace",
      "web design",
      "website builder",
      "website hosting",
      "website platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Squarespace"
  },
  {
    "name": "stack-exchange",
    "search": [
      "Q&A",
      "answers",
      "community",
      "developer",
      "forum",
      "knowledge sharing",
      "programming",
      "questions",
      "stack exchange",
      "stackexchange"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stack Exchange"
  },
  {
    "name": "stack-overflow",
    "search": [
      "Q&A",
      "answers",
      "coding",
      "community",
      "developer",
      "forum",
      "programming",
      "questions",
      "stack overflow",
      "stackoverflow",
      "tech"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stack Overflow"
  },
  {
    "name": "stackpath",
    "search": [
      "cdn",
      "cloud security",
      "cloud services",
      "content delivery network",
      "cybersecurity",
      "edge computing",
      "internet security",
      "network services",
      "stackpath",
      "web performance"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stackpath"
  },
  {
    "name": "staff-snake",
    "search": [
      "asclepius",
      "asklepian",
      "caduceus",
      "healing",
      "health",
      "healthcare",
      "medical",
      "medicine",
      "pharmacy",
      "serpent",
      "snake",
      "wellness",
      "rod-asclepius",
      "rod-snake",
      "staff-aesculapius"
    ],
    "styles": [
      "solid"
    ],
    "label": "Staff Snake"
  },
  {
    "name": "stairs",
    "search": [
      "ascent",
      "climb",
      "exit",
      "staircase",
      "stairs",
      "stairway",
      "steps",
      "up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stairs"
  },
  {
    "name": "stamp",
    "search": [
      "approval",
      "certification",
      "endorsement",
      "imprint",
      "mark",
      "official",
      "rubber stamp",
      "seal",
      "stamp",
      "validation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stamp"
  },
  {
    "name": "stapler",
    "search": [
      "binder",
      "clip",
      "desktop",
      "document",
      "fastening",
      "office",
      "paper",
      "staple",
      "stapler",
      "stationery"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stapler"
  },
  {
    "name": "star",
    "search": [
      "achievement",
      "award",
      "bookmark",
      "favorite",
      "favorite item",
      "highlight",
      "important",
      "night",
      "premium",
      "quality",
      "rating",
      "score",
      "star",
      "top",
      "vip"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Star"
  },
  {
    "name": "star-and-crescent",
    "search": [
      "Islam",
      "Islamic symbol",
      "Muslim",
      "Muslim faith",
      "crescent and star",
      "crescent moon",
      "faith",
      "religion",
      "star and crescent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Star And Crescent"
  },
  {
    "name": "star-half",
    "search": [
      "achievement",
      "award",
      "feedback",
      "half star",
      "half-filled star",
      "partial rating",
      "rating",
      "review",
      "score",
      "star half",
      "star outline"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Star Half"
  },
  {
    "name": "star-half-stroke",
    "search": [
      "achievement",
      "award",
      "favorite",
      "feedback",
      "half star",
      "partial rating",
      "rating",
      "review",
      "score",
      "star half",
      "star half empty",
      "star half full",
      "star-half-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Star Half Stroke"
  },
  {
    "name": "star-of-david",
    "search": [
      "David",
      "Israel",
      "Jewish",
      "Jewish star",
      "Judaism",
      "faith",
      "heritage",
      "hexagram",
      "religion",
      "star of David",
      "symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Star Of David"
  },
  {
    "name": "star-of-life",
    "search": [
      "ambulance",
      "emergency",
      "emergency medical services",
      "emt",
      "first aid",
      "health",
      "healthcare",
      "lifesaver",
      "medical",
      "paramedic",
      "rescue",
      "star of life"
    ],
    "styles": [
      "solid"
    ],
    "label": "Star Of Life"
  },
  {
    "name": "staylinked",
    "search": [
      "barcode scanning",
      "enterprise mobility",
      "linkin",
      "mobile computing",
      "staylinked",
      "warehouse software"
    ],
    "styles": [
      "brands"
    ],
    "label": "Staylinked"
  },
  {
    "name": "steam",
    "search": [
      "digital distribution",
      "game launcher",
      "games",
      "gaming",
      "online store",
      "pc games",
      "platform",
      "steam",
      "valve",
      "video games"
    ],
    "styles": [
      "brands"
    ],
    "label": "Steam"
  },
  {
    "name": "steam-symbol",
    "search": [
      "PC games",
      "digital distribution",
      "game launcher",
      "game store",
      "gaming",
      "online gaming",
      "platform",
      "steam",
      "valve",
      "video games"
    ],
    "styles": [
      "brands"
    ],
    "label": "Steam Symbol"
  },
  {
    "name": "sterling-sign",
    "search": [
      "GBP",
      "british pound",
      "currency",
      "currency symbol",
      "finance",
      "money",
      "pound",
      "sterling",
      "gbp",
      "pound-sign"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sterling Sign"
  },
  {
    "name": "stethoscope",
    "search": [
      "auscultation",
      "clinic",
      "diagnosis",
      "doctor",
      "examination",
      "health",
      "healthcare",
      "heart",
      "hospital",
      "medical",
      "medical equipment",
      "medicine",
      "nurse",
      "physician",
      "stethoscope"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stethoscope"
  },
  {
    "name": "sticker-mule",
    "search": [
      "Sticker Mule",
      "branded stickers",
      "custom labels",
      "custom stickers",
      "decal",
      "label printing",
      "printing service",
      "promotional stickers",
      "stickers"
    ],
    "styles": [
      "brands"
    ],
    "label": "Sticker Mule"
  },
  {
    "name": "stop",
    "search": [
      "block",
      "cancel",
      "end",
      "forbidden",
      "halt",
      "no entry",
      "pause",
      "prohibition",
      "red square",
      "square",
      "stop",
      "stop button",
      "stop sign",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stop"
  },
  {
    "name": "stopwatch",
    "search": [
      "chronometer",
      "clock",
      "countdown",
      "stopwatch",
      "stopwatch clock",
      "stopwatch device",
      "stopwatch icon",
      "stopwatch measurement",
      "stopwatch symbol",
      "stopwatch timer",
      "stopwatch tracking",
      "stopwatch watch",
      "time",
      "timer",
      "timing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stopwatch"
  },
  {
    "name": "stopwatch-20",
    "search": [
      "chronometer",
      "clock",
      "countdown",
      "reminder",
      "seconds",
      "stopwatch",
      "stopwatch clock",
      "stopwatch countdown",
      "stopwatch reminder",
      "stopwatch timer",
      "time",
      "timer",
      "timing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stopwatch 20"
  },
  {
    "name": "store",
    "search": [
      "bodega",
      "boutique",
      "building",
      "business",
      "buy",
      "commerce",
      "mall",
      "market",
      "outlet",
      "purchase",
      "retail",
      "shop",
      "shopping",
      "store",
      "storefront"
    ],
    "styles": [
      "solid"
    ],
    "label": "Store"
  },
  {
    "name": "store-slash",
    "search": [
      "blocked",
      "building",
      "buy",
      "cancel",
      "closed",
      "disabled",
      "forbidden",
      "no entry",
      "purchase",
      "shop",
      "shopping",
      "slash",
      "stop",
      "store",
      "unavailable"
    ],
    "styles": [
      "solid"
    ],
    "label": "Store Slash"
  },
  {
    "name": "storybook",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Storybook"
  },
  {
    "name": "strava",
    "search": [
      "cycling",
      "exercise",
      "fitness",
      "gps",
      "running",
      "sports",
      "strava",
      "tracking",
      "training",
      "workout"
    ],
    "styles": [
      "brands"
    ],
    "label": "Strava"
  },
  {
    "name": "street-view",
    "search": [
      "directions",
      "explore",
      "gps",
      "location",
      "map",
      "navigation",
      "panorama",
      "route",
      "street",
      "street-level",
      "travel",
      "view"
    ],
    "styles": [
      "solid"
    ],
    "label": "Street View"
  },
  {
    "name": "strikethrough",
    "search": [
      "cancel",
      "cross out",
      "delete",
      "edit",
      "font",
      "format",
      "line-through",
      "modify",
      "remove",
      "strike",
      "strikethrough",
      "text",
      "type"
    ],
    "styles": [
      "solid"
    ],
    "label": "Strikethrough"
  },
  {
    "name": "stripe",
    "search": [
      "billing",
      "credit card",
      "ecommerce",
      "fintech",
      "gateway",
      "merchant",
      "online payment",
      "payment",
      "payments",
      "stripe",
      "subscription"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stripe"
  },
  {
    "name": "stripe-s",
    "search": [
      "billing",
      "credit card",
      "ecommerce",
      "financial",
      "fintech",
      "online payments",
      "payment",
      "payments",
      "stripe",
      "subscription"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stripe S"
  },
  {
    "name": "stroopwafel",
    "search": [
      "Dutch",
      "biscuit",
      "caramel",
      "cookie",
      "dessert",
      "snack",
      "stroopwafel",
      "sweets",
      "syrup",
      "treat",
      "waffle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Stroopwafel"
  },
  {
    "name": "stubber",
    "search": [
      "admission",
      "coupon",
      "event ticket",
      "receipt",
      "stub",
      "stub ticket",
      "stubber",
      "ticket",
      "voucher"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stubber"
  },
  {
    "name": "studiovinari",
    "search": [
      "brand",
      "company",
      "logo",
      "studio vinari",
      "studiovinari",
      "vinari"
    ],
    "styles": [
      "brands"
    ],
    "label": "Studiovinari"
  },
  {
    "name": "stumbleupon",
    "search": [
      "bookmarking",
      "content",
      "discovery",
      "internet",
      "network",
      "sharing",
      "social",
      "stumble",
      "stumbleupon",
      "web"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stumbleupon"
  },
  {
    "name": "stumbleupon-circle",
    "search": [
      "bookmark",
      "discovery",
      "network",
      "sharing",
      "social",
      "stumble",
      "stumbleupon",
      "su"
    ],
    "styles": [
      "brands"
    ],
    "label": "Stumbleupon Circle"
  },
  {
    "name": "subscript",
    "search": [
      "character",
      "edit",
      "font",
      "formatting",
      "script",
      "style",
      "subscript",
      "text",
      "type",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "Subscript"
  },
  {
    "name": "substack",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Substack"
  },
  {
    "name": "suitcase",
    "search": [
      "bag",
      "baggage",
      "briefcase",
      "carry-on",
      "holiday",
      "journey",
      "luggage",
      "moving",
      "packing",
      "suitcase",
      "suitcase icon",
      "travel",
      "travel bag",
      "trip",
      "vacation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Suitcase"
  },
  {
    "name": "suitcase-medical",
    "search": [
      "aid",
      "case",
      "emergency",
      "first aid",
      "firstaid",
      "health",
      "help",
      "kit",
      "medical",
      "medical bag",
      "medical kit",
      "supplies",
      "support",
      "medkit"
    ],
    "styles": [
      "solid"
    ],
    "label": "Suitcase Medical"
  },
  {
    "name": "suitcase-rolling",
    "search": [
      "baggage",
      "carry-on",
      "journey",
      "luggage",
      "packing",
      "rolling suitcase",
      "suitcase",
      "suitcase with wheels",
      "travel",
      "travel bag",
      "trip",
      "trolley bag",
      "vacation",
      "wheeled luggage"
    ],
    "styles": [
      "solid"
    ],
    "label": "Suitcase Rolling"
  },
  {
    "name": "sun",
    "search": [
      "bright",
      "daylight",
      "daytime",
      "rays",
      "sol",
      "solar",
      "star",
      "sun",
      "sunlight",
      "sunny",
      "sunshine",
      "warmth",
      "weather"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Sun"
  },
  {
    "name": "sun-plant-wilt",
    "search": [
      "arid",
      "droop",
      "drought",
      "dry",
      "heat damage",
      "plant stress",
      "sun damage",
      "thirsty",
      "wilt",
      "wither"
    ],
    "styles": [
      "solid"
    ],
    "label": "Sun Plant Wilt"
  },
  {
    "name": "superpowers",
    "search": [
      "abilities",
      "comic",
      "fantasy",
      "hero",
      "powers",
      "special abilities",
      "strength",
      "superhero",
      "superhuman",
      "superpowers"
    ],
    "styles": [
      "brands"
    ],
    "label": "Superpowers"
  },
  {
    "name": "superscript",
    "search": [
      "edit",
      "exponent",
      "font",
      "format",
      "math",
      "power",
      "raised",
      "script",
      "superscript",
      "text",
      "typing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Superscript"
  },
  {
    "name": "supple",
    "search": [
      "Supple",
      "Supple brand",
      "Supple company",
      "Supple logo",
      "supple"
    ],
    "styles": [
      "brands"
    ],
    "label": "Supple"
  },
  {
    "name": "supportnow",
    "search": [
      "customer support",
      "helpdesk",
      "online support",
      "support brand",
      "support now",
      "support platform",
      "support service",
      "supportnow",
      "tech support"
    ],
    "styles": [
      "brands"
    ],
    "label": "Supportnow"
  },
  {
    "name": "suse",
    "search": [
      "enterprise linux",
      "linux",
      "linux distribution",
      "open source",
      "operating system",
      "os",
      "sle",
      "suse",
      "suse linux"
    ],
    "styles": [
      "brands"
    ],
    "label": "Suse"
  },
  {
    "name": "svelte",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Svelte"
  },
  {
    "name": "swatchbook",
    "search": [
      "Pantone",
      "color",
      "color chart",
      "color picker",
      "colors",
      "design",
      "hue",
      "paint",
      "palette",
      "sample",
      "shades",
      "swatch",
      "tint",
      "tone"
    ],
    "styles": [
      "solid"
    ],
    "label": "Swatchbook"
  },
  {
    "name": "swift",
    "search": [
      "app development",
      "apple swift",
      "code",
      "developer",
      "ios",
      "macos",
      "programming language",
      "software",
      "swift",
      "swift programming"
    ],
    "styles": [
      "brands"
    ],
    "label": "Swift"
  },
  {
    "name": "symfony",
    "search": [
      "backend",
      "mvc",
      "open source",
      "php",
      "php framework",
      "php library",
      "symfony",
      "symfony framework",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Symfony"
  },
  {
    "name": "symfonycasts",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Symfonycasts"
  },
  {
    "name": "synagogue",
    "search": [
      "Jewish",
      "Judaism",
      "Star of David",
      "community center",
      "faith",
      "house of worship",
      "religion",
      "synagogue",
      "synagogue building",
      "temple"
    ],
    "styles": [
      "solid"
    ],
    "label": "Synagogue"
  },
  {
    "name": "syringe",
    "search": [
      "covid-19",
      "doctor",
      "flu shot",
      "immunization",
      "immunizations",
      "injection",
      "inoculation",
      "medical",
      "medicine",
      "needle",
      "shot",
      "syringe",
      "vaccinate",
      "vaccination",
      "vaccine"
    ],
    "styles": [
      "solid"
    ],
    "label": "Syringe"
  },
  {
    "name": "t",
    "search": [
      "alphabet",
      "capital t",
      "character",
      "letter t",
      "lowercase t",
      "symbol",
      "text"
    ],
    "styles": [
      "solid"
    ],
    "label": "T"
  },
  {
    "name": "table",
    "search": [
      "chart",
      "columns",
      "data",
      "database",
      "excel",
      "grid",
      "report",
      "rows",
      "sheet",
      "spreadsheet",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table"
  },
  {
    "name": "table-cells",
    "search": [
      "blocks",
      "boxes",
      "cells",
      "chart",
      "columns",
      "data",
      "excel",
      "grid",
      "layout",
      "matrix",
      "organize",
      "rows",
      "spreadsheet",
      "squares",
      "table",
      "th"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Cells"
  },
  {
    "name": "table-cells-column-lock",
    "search": [
      "block",
      "cells",
      "column",
      "data",
      "excel",
      "grid",
      "lock",
      "locked-column",
      "protected",
      "restricted",
      "secure",
      "sheet",
      "spreadsheet",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Cells Column Lock"
  },
  {
    "name": "table-cells-large",
    "search": [
      "blocks",
      "boxes",
      "category",
      "cells",
      "columns",
      "data",
      "excel",
      "grid",
      "layout",
      "matrix",
      "rows",
      "spreadsheet",
      "squares",
      "table",
      "th-large"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Cells Large"
  },
  {
    "name": "table-cells-row-lock",
    "search": [
      "block",
      "boxes",
      "cells",
      "column",
      "data",
      "excel",
      "grid",
      "lock",
      "locked",
      "protected",
      "row",
      "secure",
      "spreadsheet",
      "table"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Cells Row Lock"
  },
  {
    "name": "table-cells-row-unlock",
    "search": [
      "access",
      "blocks",
      "boxes",
      "cells",
      "column",
      "data",
      "edit",
      "grid",
      "open",
      "row",
      "spreadsheet",
      "table",
      "unlock",
      "unlocked"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Cells Row Unlock"
  },
  {
    "name": "table-columns",
    "search": [
      "browser",
      "columns",
      "dashboard",
      "data",
      "grid",
      "layout",
      "organize",
      "panes",
      "sections",
      "split",
      "spreadsheet",
      "table",
      "view"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Columns"
  },
  {
    "name": "table-list",
    "search": [
      "category",
      "checklist",
      "columns",
      "completed",
      "data",
      "done",
      "finished",
      "items",
      "list",
      "organized",
      "rows",
      "summary",
      "table",
      "tasks",
      "todo",
      "th-list"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table List"
  },
  {
    "name": "table-tennis-paddle-ball",
    "search": [
      "ball",
      "bat",
      "game",
      "paddle",
      "ping pong",
      "ping-pong ball",
      "ping-pong paddle",
      "racket",
      "sport",
      "table tennis",
      "ping-pong-paddle-ball",
      "table-tennis"
    ],
    "styles": [
      "solid"
    ],
    "label": "Table Tennis Paddle Ball"
  },
  {
    "name": "tablet",
    "search": [
      "device",
      "e-reader",
      "gadget",
      "kindle",
      "mobile",
      "portable",
      "screen",
      "slate",
      "tablet",
      "touchscreen",
      "tablet-android"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tablet"
  },
  {
    "name": "tablet-button",
    "search": [
      "device",
      "digital reader",
      "electronic",
      "gadget",
      "ipad",
      "kindle",
      "mobile",
      "screen",
      "slate",
      "tablet",
      "touchscreen"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tablet Button"
  },
  {
    "name": "tablet-screen-button",
    "search": [
      "device",
      "digital reader",
      "gadget",
      "ipad",
      "kindle",
      "mobile",
      "screen",
      "slate",
      "tablet",
      "touchscreen",
      "tablet-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tablet Screen Button"
  },
  {
    "name": "tablets",
    "search": [
      "capsules",
      "drugs",
      "health",
      "medication",
      "medicine",
      "pharmaceutical",
      "pills",
      "prescription",
      "remedy",
      "tablets",
      "treatment"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tablets"
  },
  {
    "name": "tachograph-digital",
    "search": [
      "dashboard",
      "data",
      "digital",
      "distance",
      "driving",
      "gauge",
      "instrument",
      "meter",
      "speed",
      "speedometer",
      "tachograph",
      "vehicle",
      "digital-tachograph"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tachograph Digital"
  },
  {
    "name": "tag",
    "search": [
      "badge",
      "coupon",
      "discount",
      "label",
      "marker",
      "price",
      "price tag",
      "sale",
      "shopping",
      "sticker",
      "tag",
      "tag price",
      "ticket"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tag"
  },
  {
    "name": "tags",
    "search": [
      "clearance",
      "coupon",
      "deal",
      "discount",
      "label",
      "markdown",
      "offer",
      "price",
      "price tag",
      "sale",
      "shopping",
      "tag",
      "tag price"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tags"
  },
  {
    "name": "tailwind-css",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Tailwind Css"
  },
  {
    "name": "tape",
    "search": [
      "adhesive",
      "duct tape",
      "masking tape",
      "packaging",
      "roll",
      "sealing",
      "sticky",
      "sticky tape",
      "tape",
      "tape dispenser",
      "tape measure",
      "tape roll"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tape"
  },
  {
    "name": "tarp",
    "search": [
      "canopy",
      "cover",
      "groundsheet",
      "outdoor",
      "protection",
      "rain cover",
      "shelter",
      "tarp",
      "tarp tent",
      "waterproof"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tarp"
  },
  {
    "name": "tarp-droplet",
    "search": [
      "cover",
      "droplet",
      "moisture",
      "outdoor",
      "protection",
      "rain",
      "shelter",
      "tarp",
      "water",
      "waterproof"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tarp Droplet"
  },
  {
    "name": "taurus",
    "search": [
      "april",
      "astrology",
      "bull",
      "constellation",
      "earth sign",
      "horoscope",
      "may",
      "sign",
      "stars",
      "taurus",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Taurus"
  },
  {
    "name": "taxi",
    "search": [
      "cab",
      "cabbie",
      "car",
      "car service",
      "dropoff",
      "fare",
      "pickup",
      "ride",
      "rideshare",
      "taxi",
      "taxi cab",
      "taxi driver",
      "transportation",
      "travel",
      "vehicle",
      "yellow cab"
    ],
    "styles": [
      "solid"
    ],
    "label": "Taxi"
  },
  {
    "name": "teamspeak",
    "search": [
      "VoIP",
      "chat app",
      "communication",
      "gaming voice",
      "online gaming",
      "teamspeak",
      "ts",
      "voice chat"
    ],
    "styles": [
      "brands"
    ],
    "label": "Teamspeak"
  },
  {
    "name": "teeth",
    "search": [
      "bite",
      "braces",
      "chewing",
      "dental",
      "dentist",
      "enamel",
      "gums",
      "hygiene",
      "incisor",
      "molar",
      "mouth",
      "oral",
      "plaque",
      "smile",
      "tooth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Teeth"
  },
  {
    "name": "teeth-open",
    "search": [
      "bite",
      "canines",
      "chewing",
      "dental",
      "dentist",
      "gums",
      "jaw",
      "molars",
      "mouth",
      "oral",
      "smile",
      "teeth",
      "tooth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Teeth Open"
  },
  {
    "name": "telegram",
    "search": [
      "app",
      "chat",
      "communication",
      "instant messaging",
      "messaging",
      "messenger app",
      "mobile app",
      "social media",
      "telegram",
      "telegram messenger",
      "telegram-plane"
    ],
    "styles": [
      "brands"
    ],
    "label": "Telegram"
  },
  {
    "name": "temperature-arrow-down",
    "search": [
      "air conditioner",
      "arrow down",
      "chill",
      "cold",
      "cooling",
      "decrease",
      "drop",
      "temperature",
      "thermometer",
      "winter",
      "temperature-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Arrow Down"
  },
  {
    "name": "temperature-arrow-up",
    "search": [
      "air conditioner",
      "climate",
      "heat",
      "heat increase",
      "heater",
      "heating",
      "hot",
      "mercury",
      "rising temperature",
      "temperature",
      "temperature rise",
      "thermometer",
      "warmer",
      "weather",
      "temperature-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Arrow Up"
  },
  {
    "name": "temperature-empty",
    "search": [
      "chilly",
      "climate",
      "cold",
      "empty",
      "freeze",
      "frost",
      "gauge",
      "indicator",
      "low",
      "temperature",
      "thermometer",
      "weather",
      "temperature-0",
      "thermometer-0",
      "thermometer-empty"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Empty"
  },
  {
    "name": "temperature-full",
    "search": [
      "climate",
      "fever",
      "heat",
      "hot",
      "mercury",
      "status",
      "temperature",
      "thermometer",
      "warmth",
      "weather",
      "temperature-4",
      "thermometer-4",
      "thermometer-full"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Full"
  },
  {
    "name": "temperature-half",
    "search": [
      "climate",
      "cold",
      "degree",
      "gauge",
      "heat",
      "measurement",
      "mercury",
      "sensor",
      "status",
      "temperature",
      "thermometer",
      "weather",
      "temperature-2",
      "thermometer-2",
      "thermometer-half"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Half"
  },
  {
    "name": "temperature-high",
    "search": [
      "cook",
      "fever",
      "heat",
      "hot",
      "mercury",
      "summer",
      "temperature",
      "thermometer",
      "warm",
      "weather"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature High"
  },
  {
    "name": "temperature-low",
    "search": [
      "chilly",
      "cold",
      "cold weather",
      "cool",
      "freeze",
      "frost",
      "icy",
      "low temperature",
      "thermometer",
      "winter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Low"
  },
  {
    "name": "temperature-quarter",
    "search": [
      "climate",
      "cold",
      "gauge",
      "heat",
      "level",
      "mercury",
      "status",
      "temperature",
      "thermometer",
      "weather",
      "temperature-1",
      "thermometer-1",
      "thermometer-quarter"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Quarter"
  },
  {
    "name": "temperature-three-quarters",
    "search": [
      "climate",
      "degree",
      "gauge",
      "heat",
      "mercury",
      "status",
      "temperature",
      "thermometer",
      "warm",
      "weather",
      "temperature-3",
      "thermometer-3",
      "thermometer-three-quarters"
    ],
    "styles": [
      "solid"
    ],
    "label": "Temperature Three Quarters"
  },
  {
    "name": "tencent-weibo",
    "search": [
      "chinese social media",
      "messaging",
      "microblog",
      "platform",
      "social",
      "tencent",
      "weibo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tencent Weibo"
  },
  {
    "name": "tenge-sign",
    "search": [
      "KZT",
      "Kazakhstani currency",
      "Kazakhstani tenge",
      "Tenge",
      "currency",
      "currency symbol",
      "financial symbol",
      "money",
      "payment",
      "price",
      "tenge"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tenge Sign"
  },
  {
    "name": "tent",
    "search": [
      "backpacking",
      "bivouac",
      "campground",
      "camping",
      "camping equipment",
      "camping gear",
      "camping shelter",
      "camping tent",
      "camping trip",
      "campsite",
      "hiking",
      "outdoor",
      "shelter",
      "temporary shelter",
      "tent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tent"
  },
  {
    "name": "tent-arrow-down-to-line",
    "search": [
      "arrow down",
      "arrow down to line",
      "bivouac",
      "campground",
      "camping",
      "camping gear",
      "camping site",
      "campsite",
      "outdoor",
      "pitched tent",
      "shelter",
      "temporary shelter",
      "tent",
      "tent setup"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tent Arrow Down To Line"
  },
  {
    "name": "tent-arrow-left-right",
    "search": [
      "arrows",
      "bivouac",
      "campground",
      "camping",
      "campsite",
      "direction",
      "left-right",
      "move",
      "navigation",
      "outdoor",
      "shelter",
      "tent",
      "transition",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tent Arrow Left Right"
  },
  {
    "name": "tent-arrow-turn-left",
    "search": [
      "arrow",
      "bivouac",
      "campground",
      "camping",
      "campsite",
      "direction",
      "left",
      "navigation",
      "outdoor",
      "shelter",
      "temporary",
      "tent",
      "turn"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tent Arrow Turn Left"
  },
  {
    "name": "tent-arrows-down",
    "search": [
      "arrows-down",
      "bivouac",
      "campground",
      "camping",
      "campsite",
      "insert",
      "outdoor",
      "refugee",
      "shelter",
      "tent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tent Arrows Down"
  },
  {
    "name": "tents",
    "search": [
      "bivouac",
      "campground",
      "camping",
      "camping gear",
      "camping shelter",
      "camping site",
      "camping tent",
      "campsite",
      "outdoor",
      "outdoor shelter",
      "shelter",
      "temporary shelter",
      "tent"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tents"
  },
  {
    "name": "terminal",
    "search": [
      "cli",
      "code",
      "coding",
      "command",
      "command line",
      "command prompt",
      "console",
      "developer",
      "development",
      "programming",
      "prompt",
      "script",
      "shell",
      "terminal"
    ],
    "styles": [
      "solid"
    ],
    "label": "Terminal"
  },
  {
    "name": "tesla",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Tesla"
  },
  {
    "name": "tex",
    "search": [
      "document",
      "formula",
      "latex",
      "markup",
      "math",
      "scientific",
      "tex",
      "typesetting"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tex"
  },
  {
    "name": "text-height",
    "search": [
      "edit",
      "font",
      "format",
      "formatting",
      "height",
      "resize",
      "size",
      "style",
      "text",
      "type",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "Text Height"
  },
  {
    "name": "text-slash",
    "search": [
      "block",
      "cancel",
      "disabled",
      "font",
      "forbidden",
      "format",
      "no-text",
      "remove",
      "strike",
      "strikethrough",
      "style",
      "text",
      "remove-format"
    ],
    "styles": [
      "solid"
    ],
    "label": "Text Slash"
  },
  {
    "name": "text-width",
    "search": [
      "adjust",
      "alignment",
      "edit",
      "format",
      "layout",
      "paragraph",
      "resize",
      "text",
      "type",
      "typography",
      "width"
    ],
    "styles": [
      "solid"
    ],
    "label": "Text Width"
  },
  {
    "name": "the-red-yeti",
    "search": [
      "brand",
      "content creator",
      "esports",
      "gaming",
      "red yeti",
      "streamer",
      "the red",
      "the red yeti",
      "yeti"
    ],
    "styles": [
      "brands"
    ],
    "label": "The Red Yeti"
  },
  {
    "name": "themeco",
    "search": [
      "brand",
      "builder",
      "creative",
      "digital products",
      "page builder",
      "templates",
      "theme",
      "themeco",
      "themes",
      "web design",
      "website",
      "wordpress"
    ],
    "styles": [
      "brands"
    ],
    "label": "Themeco"
  },
  {
    "name": "themeisle",
    "search": [
      "theme isle",
      "themeisle",
      "website templates",
      "website themes",
      "wordpress",
      "wordpress plugins",
      "wordpress themes"
    ],
    "styles": [
      "brands"
    ],
    "label": "Themeisle"
  },
  {
    "name": "thermometer",
    "search": [
      "cold",
      "covid-19",
      "fever",
      "health",
      "heat",
      "medical",
      "mercury",
      "status",
      "temperature",
      "thermometer"
    ],
    "styles": [
      "solid"
    ],
    "label": "Thermometer"
  },
  {
    "name": "think-peaks",
    "search": [
      "analytics",
      "business intelligence",
      "charts",
      "data",
      "graphs",
      "peaks",
      "think peaks",
      "thinkpeaks",
      "visualization"
    ],
    "styles": [
      "brands"
    ],
    "label": "Think Peaks"
  },
  {
    "name": "threads",
    "search": [
      "chat",
      "communication",
      "conversation",
      "messaging",
      "meta",
      "social media",
      "social network",
      "threads"
    ],
    "styles": [
      "brands"
    ],
    "label": "Threads"
  },
  {
    "name": "threema",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Threema"
  },
  {
    "name": "thumbs-down",
    "search": [
      "disagree",
      "disapprove",
      "dislike",
      "dislike button",
      "downvote",
      "hand gesture",
      "negative",
      "no",
      "thumb down",
      "thumbs down",
      "thumbs-o-down"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Thumbs Down"
  },
  {
    "name": "thumbs-up",
    "search": [
      "+1",
      "agree",
      "approve",
      "endorsement",
      "good",
      "hand",
      "like",
      "ok",
      "okay",
      "positive",
      "recommend",
      "social",
      "success",
      "support",
      "thumb",
      "thumbs up",
      "vote",
      "yes"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Thumbs Up"
  },
  {
    "name": "thumbtack",
    "search": [
      "drop",
      "location",
      "map",
      "map-pin",
      "marker",
      "office",
      "pin",
      "place",
      "pushpin",
      "stationery",
      "tack",
      "thumbtack",
      "thumb-tack"
    ],
    "styles": [
      "solid"
    ],
    "label": "Thumbtack"
  },
  {
    "name": "thumbtack-slash",
    "search": [
      "block pin",
      "cancel location",
      "disable location",
      "location",
      "map pin off",
      "marker",
      "no pin",
      "pin",
      "pushpin",
      "remove pin",
      "thumbtack",
      "unpin",
      "thumb-tack-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "Thumbtack Slash"
  },
  {
    "name": "ticket",
    "search": [
      "admission",
      "admission ticket",
      "boarding pass",
      "concert",
      "coupon",
      "entry",
      "event",
      "movie",
      "pass",
      "show",
      "ticket",
      "voucher"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ticket"
  },
  {
    "name": "ticket-simple",
    "search": [
      "admission",
      "boarding",
      "concert",
      "coupon",
      "entry",
      "event",
      "movie",
      "pass",
      "stub",
      "support",
      "ticket",
      "voucher",
      "ticket-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Ticket Simple"
  },
  {
    "name": "tidal",
    "search": [
      "album",
      "artist",
      "audio",
      "hi-fi",
      "music",
      "playlist",
      "songs",
      "streaming",
      "tidal"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tidal"
  },
  {
    "name": "tiktok",
    "search": [
      "app",
      "dance",
      "lip sync",
      "music",
      "short video",
      "social media",
      "tik tok",
      "tiktok",
      "trends",
      "video",
      "viral"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tiktok"
  },
  {
    "name": "timeline",
    "search": [
      "agenda",
      "chronological",
      "deadline",
      "events",
      "history",
      "linear",
      "milestones",
      "progress",
      "roadmap",
      "schedule",
      "sequence",
      "timeline chart"
    ],
    "styles": [
      "solid"
    ],
    "label": "Timeline"
  },
  {
    "name": "toggle-off",
    "search": [
      "UI",
      "button",
      "control",
      "disable",
      "inactive",
      "off",
      "option",
      "power",
      "setting",
      "slider",
      "switch",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toggle Off"
  },
  {
    "name": "toggle-on",
    "search": [
      "active",
      "button",
      "control",
      "enabled",
      "on",
      "power",
      "setting",
      "slider",
      "switch",
      "toggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toggle On"
  },
  {
    "name": "toilet",
    "search": [
      "bathroom",
      "bathroom fixture",
      "commode",
      "flush",
      "john",
      "lavatory",
      "loo",
      "pee",
      "plumbing",
      "poop",
      "porcelain",
      "potty",
      "restroom",
      "restroom fixture",
      "sanitary",
      "throne",
      "toilet",
      "washroom",
      "waste",
      "water closet",
      "wc"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toilet"
  },
  {
    "name": "toilet-paper",
    "search": [
      "bathroom",
      "bathroom roll",
      "bathroom tissue",
      "bidet",
      "clean-up",
      "hygiene",
      "lavatory",
      "paper roll",
      "restroom",
      "restroom essentials",
      "roll",
      "sanitary",
      "tissue",
      "toilet",
      "toilet paper",
      "wipe",
      "toilet-paper-alt",
      "toilet-paper-blank"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toilet Paper"
  },
  {
    "name": "toilet-paper-slash",
    "search": [
      "bathroom",
      "blocked",
      "covid-19",
      "disabled",
      "lavatory",
      "no toilet paper",
      "no wipe",
      "out of toilet paper",
      "paperless",
      "prank",
      "restroom",
      "roll",
      "shortage",
      "toilet paper",
      "wipe"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toilet Paper Slash"
  },
  {
    "name": "toilet-portable",
    "search": [
      "mobile restroom",
      "outdoor toilet",
      "outhouse",
      "porta john",
      "porta potty",
      "porta-potty",
      "portable restroom",
      "portable toilet",
      "temporary toilet",
      "toilet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toilet Portable"
  },
  {
    "name": "toilets-portable",
    "search": [
      "chemical toilet",
      "event restroom",
      "mobile toilet",
      "outdoor toilet",
      "outhouse",
      "porta-john",
      "porta-potty",
      "portable restroom",
      "portable toilet",
      "toilet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toilets Portable"
  },
  {
    "name": "toolbox",
    "search": [
      "box",
      "chest",
      "configuration",
      "container",
      "equipment",
      "fix",
      "hardware",
      "kit",
      "maintenance",
      "mechanic",
      "modify",
      "repair",
      "settings",
      "tool",
      "toolbox",
      "tools"
    ],
    "styles": [
      "solid"
    ],
    "label": "Toolbox"
  },
  {
    "name": "tooth",
    "search": [
      "bicuspid",
      "canine",
      "cavity",
      "dental",
      "dentist",
      "enamel",
      "hygiene",
      "incisor",
      "molar",
      "mouth",
      "oral",
      "root",
      "smile",
      "teeth",
      "tooth"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tooth"
  },
  {
    "name": "tor-browser",
    "search": [
      "anonymity",
      "anonymous browsing",
      "censorship circumvention",
      "dark web",
      "internet privacy",
      "onion",
      "privacy",
      "secure browsing",
      "tor",
      "tor browser"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tor Browser"
  },
  {
    "name": "torii-gate",
    "search": [
      "archway",
      "entrance",
      "gate",
      "japan",
      "japanese",
      "religion",
      "shinto",
      "shinto shrine",
      "shrine",
      "spiritual",
      "temple",
      "torii",
      "traditional"
    ],
    "styles": [
      "solid"
    ],
    "label": "Torii Gate"
  },
  {
    "name": "tornado",
    "search": [
      "cloud",
      "cyclone",
      "funnel",
      "landspout",
      "storm",
      "tornado",
      "twister",
      "vortex",
      "waterspout",
      "weather",
      "whirlwind"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tornado"
  },
  {
    "name": "tower-broadcast",
    "search": [
      "antenna",
      "broadcast",
      "broadcast-tower",
      "communication",
      "emergency-alert",
      "network",
      "radio",
      "reception",
      "signal",
      "tower",
      "transmission",
      "waves",
      "wifi"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tower Broadcast"
  },
  {
    "name": "tower-cell",
    "search": [
      "antenna",
      "broadcast",
      "cell tower",
      "cellphone",
      "communication",
      "mobile",
      "network",
      "radio",
      "reception",
      "signal",
      "tower",
      "transmission",
      "waves",
      "wireless"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tower Cell"
  },
  {
    "name": "tower-observation",
    "search": [
      "fire tower",
      "lookout",
      "lookout point",
      "observation deck",
      "observation tower",
      "panorama",
      "scenic view",
      "tower",
      "viewing platform",
      "watchtower"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tower Observation"
  },
  {
    "name": "tractor",
    "search": [
      "agriculture",
      "cultivation",
      "farm",
      "farm machinery",
      "farming",
      "farming equipment",
      "rural",
      "tractor",
      "tractor vehicle",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tractor"
  },
  {
    "name": "trade-federation",
    "search": [
      "clone wars",
      "federation",
      "galactic",
      "sci-fi",
      "separatists",
      "space",
      "star wars",
      "star wars logo",
      "starship",
      "trade federation"
    ],
    "styles": [
      "brands"
    ],
    "label": "Trade Federation"
  },
  {
    "name": "trademark",
    "search": [
      "brand",
      "copyright",
      "intellectual property",
      "legal",
      "logo",
      "mark",
      "protection",
      "registered",
      "symbol",
      "tm",
      "trade mark",
      "trademark"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trademark"
  },
  {
    "name": "traffic-light",
    "search": [
      "control",
      "go",
      "intersection",
      "light",
      "lights",
      "road",
      "safety",
      "signal",
      "slow",
      "stop",
      "street",
      "traffic",
      "vertical traffic light",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Traffic Light"
  },
  {
    "name": "trailer",
    "search": [
      "camper",
      "caravan",
      "cargo",
      "carry",
      "haul",
      "moving",
      "towing",
      "trailer",
      "trailer hitch",
      "trailer truck",
      "transport",
      "travel",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trailer"
  },
  {
    "name": "train",
    "search": [
      "bullet",
      "commute",
      "locomotive",
      "metro",
      "passenger",
      "rail",
      "railway",
      "subway",
      "train",
      "transit",
      "transportation",
      "travel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Train"
  },
  {
    "name": "train-subway",
    "search": [
      "commuter",
      "metro",
      "public transport",
      "railway",
      "subway",
      "train",
      "transit",
      "transportation",
      "underground",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Train Subway"
  },
  {
    "name": "train-tram",
    "search": [
      "commute",
      "light rail",
      "public transit",
      "rails",
      "streetcar",
      "train",
      "tram",
      "transportation",
      "trolleybus",
      "urban transit",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Train Tram"
  },
  {
    "name": "transgender",
    "search": [
      "LGBTQ",
      "female",
      "gender",
      "gender identity",
      "gender symbol",
      "intersex",
      "male",
      "nonbinary",
      "queer",
      "trans",
      "transgender",
      "transgender symbol",
      "transgender-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Transgender"
  },
  {
    "name": "trash",
    "search": [
      "bin",
      "delete",
      "discard",
      "garbage",
      "recycle",
      "remove",
      "rubbish",
      "trash",
      "trashcan",
      "waste"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trash"
  },
  {
    "name": "trash-arrow-up",
    "search": [
      "back",
      "delete",
      "garbage",
      "oops",
      "recover",
      "recycle",
      "remove",
      "restore",
      "retrieve",
      "revert",
      "trash",
      "undo",
      "trash-restore"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trash Arrow Up"
  },
  {
    "name": "trash-can",
    "search": [
      "bin",
      "delete",
      "discard",
      "dumpster",
      "garbage",
      "recycle",
      "remove",
      "rubbish",
      "trash",
      "trashcan",
      "waste",
      "trash-alt"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Trash Can"
  },
  {
    "name": "trash-can-arrow-up",
    "search": [
      "back",
      "delete",
      "garbage",
      "recover",
      "recycle",
      "restore",
      "retrieve",
      "revert",
      "trash",
      "trash can",
      "undelete",
      "undo",
      "trash-restore-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trash Can Arrow Up"
  },
  {
    "name": "tree",
    "search": [
      "autumn",
      "bark",
      "deciduous",
      "environment",
      "evergreen",
      "foliage",
      "forest",
      "growth",
      "leaf",
      "nature",
      "outdoors",
      "plant",
      "seasonal",
      "tree",
      "wood"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tree"
  },
  {
    "name": "tree-city",
    "search": [
      "architecture",
      "buildings",
      "city",
      "cityscape",
      "downtown",
      "environment",
      "green",
      "metropolis",
      "nature",
      "skyline",
      "tree",
      "urban"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tree City"
  },
  {
    "name": "trello",
    "search": [
      "atlassian",
      "boards",
      "collaboration",
      "kanban",
      "productivity",
      "project management",
      "task management",
      "trello",
      "workflow"
    ],
    "styles": [
      "brands"
    ],
    "label": "Trello"
  },
  {
    "name": "triangle-exclamation",
    "search": [
      "alert",
      "alert-triangle",
      "attention",
      "caution",
      "danger",
      "error",
      "exclamation",
      "failed",
      "hazard",
      "important",
      "notice",
      "notification",
      "notify",
      "problem",
      "required",
      "warning",
      "warning-sign",
      "exclamation-triangle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Triangle Exclamation"
  },
  {
    "name": "trophy",
    "search": [
      "achievement",
      "award",
      "champion",
      "competition",
      "cup",
      "honor",
      "prize",
      "reward",
      "success",
      "trophy",
      "victory",
      "winner"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trophy"
  },
  {
    "name": "trowel",
    "search": [
      "bricklaying",
      "building",
      "cement",
      "construction",
      "equipment",
      "gardening",
      "hand tool",
      "masonry",
      "plastering",
      "tool",
      "trowel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trowel"
  },
  {
    "name": "trowel-bricks",
    "search": [
      "bricklaying",
      "build",
      "cement",
      "construction",
      "labor",
      "masonry",
      "mortar",
      "renovation",
      "repair",
      "tool",
      "trowel"
    ],
    "styles": [
      "solid"
    ],
    "label": "Trowel Bricks"
  },
  {
    "name": "truck",
    "search": [
      "cargo",
      "delivery",
      "delivery truck",
      "freight",
      "hauler",
      "lorry",
      "pickup",
      "shipping",
      "transport",
      "truck",
      "truck icon",
      "vehicle"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Truck"
  },
  {
    "name": "truck-arrow-right",
    "search": [
      "arrow",
      "cargo",
      "delivery",
      "dispatch",
      "fast",
      "forward",
      "freight",
      "logistics",
      "move",
      "send",
      "shipping",
      "transport",
      "truck"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Arrow Right"
  },
  {
    "name": "truck-droplet",
    "search": [
      "delivery",
      "droplet",
      "fluid",
      "hydration",
      "liquid",
      "supply",
      "tanker",
      "transport",
      "truck",
      "water"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Droplet"
  },
  {
    "name": "truck-fast",
    "search": [
      "courier",
      "delivery",
      "express",
      "fast",
      "fedex",
      "freight",
      "logistics",
      "mail",
      "overnight",
      "package",
      "quick",
      "shipping",
      "transport",
      "truck",
      "ups",
      "shipping-fast"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Fast"
  },
  {
    "name": "truck-field",
    "search": [
      "agriculture",
      "cargo",
      "delivery",
      "farm",
      "farming",
      "field",
      "pickup",
      "supply",
      "transport",
      "truck"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Field"
  },
  {
    "name": "truck-field-un",
    "search": [
      "UN",
      "United Nations",
      "aid",
      "delivery",
      "field truck",
      "humanitarian",
      "logistics",
      "supplies",
      "transport",
      "truck",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Field Un"
  },
  {
    "name": "truck-front",
    "search": [
      "cargo",
      "delivery",
      "freight",
      "front view",
      "lorry",
      "shipping",
      "shuttle",
      "transport",
      "truck",
      "van",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Front"
  },
  {
    "name": "truck-medical",
    "search": [
      "aid",
      "ambulance",
      "clinic",
      "emergency",
      "emt",
      "er",
      "health",
      "hospital",
      "medical",
      "mobile",
      "paramedic",
      "rescue",
      "support",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Medical"
  },
  {
    "name": "truck-monster",
    "search": [
      "4x4",
      "dirt",
      "large tires",
      "monster truck",
      "offroad",
      "racing",
      "stunt",
      "truck",
      "vehicle",
      "wheels"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Monster"
  },
  {
    "name": "truck-moving",
    "search": [
      "cargo",
      "delivery",
      "freight",
      "inventory",
      "load",
      "logistics",
      "moving",
      "relocation",
      "rental",
      "shipping",
      "transport",
      "truck",
      "van",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Moving"
  },
  {
    "name": "truck-pickup",
    "search": [
      "cargo",
      "light truck",
      "pickup",
      "pickup truck",
      "pickup truck bed",
      "pickup truck cab",
      "pickup truck icon",
      "pickup truck vehicle",
      "truck",
      "utility truck",
      "vehicle",
      "work truck"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Pickup"
  },
  {
    "name": "truck-plane",
    "search": [
      "air freight",
      "airplane",
      "cargo",
      "delivery",
      "freight",
      "logistics",
      "plane",
      "shipping",
      "transport",
      "transport truck",
      "transport vehicle",
      "truck",
      "vehicle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Plane"
  },
  {
    "name": "truck-ramp-box",
    "search": [
      "box",
      "cargo",
      "delivery",
      "freight",
      "inventory",
      "loading",
      "logistics",
      "moving",
      "package",
      "ramp",
      "rental",
      "shipping",
      "transport",
      "truck",
      "vehicle",
      "truck-loading"
    ],
    "styles": [
      "solid"
    ],
    "label": "Truck Ramp Box"
  },
  {
    "name": "tty",
    "search": [
      "TTY",
      "accessibility",
      "assistive device",
      "communication",
      "communication device",
      "deaf",
      "relay service",
      "telephone",
      "teletypewriter",
      "text",
      "text phone",
      "teletype"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tty"
  },
  {
    "name": "tumblr",
    "search": [
      "blogging",
      "microblogging",
      "social media",
      "social network",
      "tmb",
      "tumblr",
      "tumblr logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Tumblr"
  },
  {
    "name": "turkish-lira-sign",
    "search": [
      "TRY",
      "Turkish Lira",
      "Turkish Lira Sign",
      "Turkish currency",
      "cash",
      "currency",
      "financial",
      "lira",
      "money",
      "payment",
      "try",
      "turkish-lira"
    ],
    "styles": [
      "solid"
    ],
    "label": "Turkish Lira Sign"
  },
  {
    "name": "turn-down",
    "search": [
      "arrow",
      "arrow bend",
      "arrow turning",
      "curve down",
      "curved arrow",
      "direction",
      "down",
      "navigation",
      "rotate down",
      "turn down",
      "level-down-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Turn Down"
  },
  {
    "name": "turn-up",
    "search": [
      "arrow",
      "boost",
      "increase",
      "level-up",
      "raise",
      "right arrow curving up",
      "turn up",
      "upward curve",
      "volume up",
      "level-up-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Turn Up"
  },
  {
    "name": "tv",
    "search": [
      "broadcast",
      "display",
      "entertainment",
      "flat screen",
      "home theater",
      "monitor",
      "screen",
      "smart tv",
      "television",
      "tv",
      "tv set",
      "video",
      "tv-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Tv"
  },
  {
    "name": "twitch",
    "search": [
      "broadcast",
      "chat",
      "esports",
      "gaming",
      "live",
      "platform",
      "streamer",
      "streaming",
      "twitch",
      "twitch.tv",
      "video game"
    ],
    "styles": [
      "brands"
    ],
    "label": "Twitch"
  },
  {
    "name": "twitter",
    "search": [
      "bird",
      "microblogging",
      "social media",
      "social network",
      "tweet",
      "tweets",
      "twitter",
      "x platform"
    ],
    "styles": [
      "brands"
    ],
    "label": "Twitter"
  },
  {
    "name": "typescript",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Typescript"
  },
  {
    "name": "typo3",
    "search": [
      "cms",
      "content management",
      "content management system",
      "open source",
      "php",
      "typo",
      "typo3",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Typo3"
  },
  {
    "name": "u",
    "search": [
      "alphabet",
      "character",
      "latin letter u",
      "letter u",
      "lowercase u",
      "symbol",
      "uppercase u"
    ],
    "styles": [
      "solid"
    ],
    "label": "U"
  },
  {
    "name": "uber",
    "search": [
      "Uber",
      "app",
      "car service",
      "driver",
      "mobility",
      "ride",
      "rideshare",
      "taxi",
      "transportation",
      "travel"
    ],
    "styles": [
      "brands"
    ],
    "label": "Uber"
  },
  {
    "name": "ubuntu",
    "search": [
      "canonical",
      "distro",
      "linux",
      "linux distribution",
      "open source",
      "operating system",
      "os",
      "ubuntu"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ubuntu"
  },
  {
    "name": "uikit",
    "search": [
      "components",
      "design system",
      "framework",
      "frontend",
      "toolkit",
      "ui kit",
      "uikit",
      "user interface",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Uikit"
  },
  {
    "name": "ultralytics",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Ultralytics"
  },
  {
    "name": "ultralytics-hub",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Ultralytics Hub"
  },
  {
    "name": "ultralytics-yolo",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Ultralytics Yolo"
  },
  {
    "name": "umbraco",
    "search": [
      ".net",
      "cms",
      "content management",
      "dotnet",
      "open source",
      "platform",
      "umbraco",
      "web development",
      "website"
    ],
    "styles": [
      "brands"
    ],
    "label": "Umbraco"
  },
  {
    "name": "umbrella",
    "search": [
      "drizzle",
      "protection",
      "rain",
      "shade",
      "shelter",
      "storm",
      "umbrella",
      "waterproof",
      "weather",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Umbrella"
  },
  {
    "name": "umbrella-beach",
    "search": [
      "beach",
      "holiday",
      "protection",
      "recreation",
      "resort",
      "sand",
      "seaside",
      "shade",
      "summer",
      "sun",
      "sunshade",
      "tropical",
      "umbrella",
      "vacation"
    ],
    "styles": [
      "solid"
    ],
    "label": "Umbrella Beach"
  },
  {
    "name": "uncharted",
    "search": [
      "action game",
      "adventure game",
      "naughty dog",
      "playstation",
      "ps4",
      "ps5",
      "treasure hunt",
      "uncharted",
      "uncharted game",
      "uncharted series"
    ],
    "styles": [
      "brands"
    ],
    "label": "Uncharted"
  },
  {
    "name": "underline",
    "search": [
      "edit",
      "emphasis",
      "emphasize",
      "formatting",
      "highlight",
      "style",
      "text",
      "typography",
      "underline",
      "writing"
    ],
    "styles": [
      "solid"
    ],
    "label": "Underline"
  },
  {
    "name": "uniregistry",
    "search": [
      "domain marketplace",
      "domain name",
      "domain registrar",
      "domain registration",
      "uniregistry",
      "web domains"
    ],
    "styles": [
      "brands"
    ],
    "label": "Uniregistry"
  },
  {
    "name": "unison",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Unison"
  },
  {
    "name": "unity",
    "search": [
      "3d",
      "cross-platform",
      "developer",
      "game development",
      "game engine",
      "gaming",
      "interactive",
      "real-time",
      "unity",
      "unity3d"
    ],
    "styles": [
      "brands"
    ],
    "label": "Unity"
  },
  {
    "name": "universal-access",
    "search": [
      "access",
      "accessibility",
      "assistive",
      "disability",
      "disabled",
      "handicap",
      "inclusive",
      "people",
      "universal access",
      "users",
      "wheelchair"
    ],
    "styles": [
      "solid"
    ],
    "label": "Universal Access"
  },
  {
    "name": "unlock",
    "search": [
      "access",
      "admin",
      "key",
      "lock",
      "open",
      "padlock",
      "password",
      "permission",
      "privacy",
      "protect",
      "security",
      "unlock",
      "unlocked"
    ],
    "styles": [
      "solid"
    ],
    "label": "Unlock"
  },
  {
    "name": "unlock-keyhole",
    "search": [
      "access",
      "admin",
      "authentication",
      "key",
      "keyhole",
      "open lock",
      "password",
      "privacy",
      "protect",
      "security",
      "unlock",
      "unlocked",
      "unlock-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Unlock Keyhole"
  },
  {
    "name": "unreal-engine",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Unreal Engine"
  },
  {
    "name": "unsplash",
    "search": [
      "free images",
      "images",
      "photo platform",
      "photo sharing",
      "photography",
      "photos",
      "pictures",
      "stock photos",
      "unsplash"
    ],
    "styles": [
      "brands"
    ],
    "label": "Unsplash"
  },
  {
    "name": "untappd",
    "search": [
      "app",
      "beer",
      "beer lover",
      "brewery",
      "check-in",
      "craft beer",
      "drinks",
      "rating",
      "social",
      "untappd"
    ],
    "styles": [
      "brands"
    ],
    "label": "Untappd"
  },
  {
    "name": "up-down",
    "search": [
      "adjust",
      "arrow",
      "arrows-v",
      "direction",
      "down arrow",
      "expand",
      "height",
      "move",
      "resize",
      "scroll",
      "tall",
      "up arrow",
      "up-down",
      "vertical",
      "arrows-alt-v"
    ],
    "styles": [
      "solid"
    ],
    "label": "Up Down"
  },
  {
    "name": "up-down-left-right",
    "search": [
      "adjust",
      "arrow",
      "arrows",
      "compass",
      "directions",
      "drag",
      "enlarge",
      "expand",
      "four-way",
      "move",
      "navigation",
      "pointer",
      "position",
      "reorder",
      "resize",
      "arrows-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Up Down Left Right"
  },
  {
    "name": "up-long",
    "search": [
      "arrow",
      "arrow-up",
      "direction",
      "increase",
      "long-arrow-up",
      "move up",
      "rise",
      "up",
      "upgrade",
      "upload",
      "upward",
      "long-arrow-alt-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Up Long"
  },
  {
    "name": "up-right-and-down-left-from-center",
    "search": [
      "arrows",
      "diagonal",
      "enlarge",
      "expand",
      "fullscreen",
      "grow",
      "increase",
      "maximize",
      "resize",
      "scale",
      "zoom",
      "expand-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Up Right And Down Left From Center"
  },
  {
    "name": "up-right-from-square",
    "search": [
      "arrow-up-right",
      "export",
      "external-link",
      "launch",
      "link",
      "new",
      "open",
      "outside",
      "redirect",
      "share",
      "window",
      "external-link-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Up Right From Square"
  },
  {
    "name": "upload",
    "search": [
      "arrow up",
      "backup",
      "cloud",
      "data transfer",
      "import",
      "publish",
      "save",
      "send",
      "send file",
      "transfer",
      "upload"
    ],
    "styles": [
      "solid"
    ],
    "label": "Upload"
  },
  {
    "name": "ups",
    "search": [
      "UPS",
      "United Parcel Service",
      "courier",
      "delivery",
      "freight",
      "logistics",
      "package",
      "parcel",
      "shipping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ups"
  },
  {
    "name": "upwork",
    "search": [
      "contract work",
      "freelance",
      "freelancer",
      "freelancing platform",
      "gig economy",
      "online jobs",
      "remote work",
      "upwork",
      "work marketplace"
    ],
    "styles": [
      "brands"
    ],
    "label": "Upwork"
  },
  {
    "name": "usb",
    "search": [
      "connector",
      "data transfer",
      "external drive",
      "flash drive",
      "memory stick",
      "port",
      "storage",
      "thumb drive",
      "universal serial bus",
      "usb"
    ],
    "styles": [
      "brands"
    ],
    "label": "Usb"
  },
  {
    "name": "user",
    "search": [
      "account",
      "avatar",
      "default",
      "employee",
      "gender-neutral",
      "identity",
      "individual",
      "member",
      "person",
      "profile",
      "silhouette",
      "user",
      "username",
      "user-alt",
      "user-large"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "User"
  },
  {
    "name": "user-astronaut",
    "search": [
      "astronaut",
      "avatar",
      "cosmonaut",
      "explorer",
      "helmet",
      "nasa",
      "space",
      "space suit",
      "space traveler",
      "spaceman",
      "suit"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Astronaut"
  },
  {
    "name": "user-check",
    "search": [
      "active",
      "approve",
      "check",
      "confirm",
      "employee",
      "enabled",
      "person",
      "user",
      "validate",
      "verified",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Check"
  },
  {
    "name": "user-clock",
    "search": [
      "attendance",
      "clock",
      "employee",
      "login-time",
      "person",
      "profile",
      "punctuality",
      "schedule",
      "shift",
      "time",
      "timer",
      "user",
      "working-hours"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Clock"
  },
  {
    "name": "user-doctor",
    "search": [
      "covid-19",
      "doctor",
      "health",
      "healthcare",
      "medical",
      "nurse",
      "occupation",
      "physician",
      "profile",
      "surgeon",
      "worker",
      "user-md"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Doctor"
  },
  {
    "name": "user-gear",
    "search": [
      "account",
      "employee",
      "gear",
      "people",
      "person",
      "preferences",
      "profile",
      "settings",
      "user",
      "user-management",
      "users",
      "user-cog"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Gear"
  },
  {
    "name": "user-graduate",
    "search": [
      "academic",
      "cap",
      "diploma",
      "education",
      "graduate",
      "graduation",
      "learner",
      "mortarboard",
      "person",
      "student",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Graduate"
  },
  {
    "name": "user-group",
    "search": [
      "community",
      "crowd",
      "employees",
      "group",
      "members",
      "people",
      "silhouettes",
      "team",
      "together",
      "user",
      "users",
      "user-friends"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Group"
  },
  {
    "name": "user-injured",
    "search": [
      "accident",
      "accident victim",
      "disabled",
      "emergency",
      "employee",
      "health",
      "hurt",
      "injured",
      "injury",
      "medical",
      "person",
      "safety",
      "user",
      "worker"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Injured"
  },
  {
    "name": "user-lock",
    "search": [
      "access",
      "account",
      "employee",
      "lock",
      "login",
      "padlock",
      "privacy",
      "profile",
      "protected",
      "secure",
      "security",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Lock"
  },
  {
    "name": "user-minus",
    "search": [
      "delete",
      "employee",
      "minus",
      "negative",
      "remove",
      "remove-account",
      "remove-person",
      "remove-user",
      "subtract",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Minus"
  },
  {
    "name": "user-ninja",
    "search": [
      "assassin",
      "avatar",
      "covert",
      "deadly",
      "fighter",
      "hidden",
      "ninja",
      "shadow",
      "silent",
      "sneaky",
      "spy",
      "stealth",
      "stealthy",
      "warrior"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Ninja"
  },
  {
    "name": "user-nurse",
    "search": [
      "caregiver",
      "covid-19",
      "doctor",
      "health",
      "healthcare",
      "hospital",
      "medical",
      "midwife",
      "nurse",
      "physician",
      "practitioner",
      "surgeon",
      "worker"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Nurse"
  },
  {
    "name": "user-pen",
    "search": [
      "account",
      "avatar",
      "edit",
      "employee",
      "modify",
      "people",
      "person",
      "profile",
      "user",
      "users",
      "user-edit"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Pen"
  },
  {
    "name": "user-plus",
    "search": [
      "add",
      "add user",
      "avatar",
      "create user",
      "employee",
      "follow",
      "join",
      "member",
      "new user",
      "person",
      "plus",
      "positive",
      "profile",
      "sign up",
      "signup",
      "team",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Plus"
  },
  {
    "name": "user-secret",
    "search": [
      "anonymous",
      "detective",
      "disguise",
      "hidden",
      "identity",
      "incognito",
      "person",
      "privacy",
      "secret",
      "sleuth",
      "spy",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Secret"
  },
  {
    "name": "user-shield",
    "search": [
      "account",
      "employee",
      "guard",
      "privacy",
      "profile",
      "protect",
      "protection",
      "safety",
      "security",
      "shield",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Shield"
  },
  {
    "name": "user-slash",
    "search": [
      "ban",
      "block",
      "disable",
      "disconnect",
      "employee",
      "forbidden",
      "no user",
      "remove",
      "user disabled",
      "user off",
      "user-alt-slash",
      "user-large-slash"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Slash"
  },
  {
    "name": "user-tag",
    "search": [
      "account",
      "avatar",
      "contact",
      "employee",
      "identity",
      "member",
      "people",
      "person",
      "profile",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Tag"
  },
  {
    "name": "user-tie",
    "search": [
      "administrator",
      "avatar",
      "business",
      "clothing",
      "employee",
      "executive",
      "formal",
      "manager",
      "office",
      "person",
      "professional",
      "profile",
      "suit",
      "tie",
      "user"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Tie"
  },
  {
    "name": "user-xmark",
    "search": [
      "block",
      "cancel",
      "close",
      "delete",
      "deny",
      "employee",
      "reject",
      "remove",
      "uncheck",
      "user",
      "x",
      "user-times"
    ],
    "styles": [
      "solid"
    ],
    "label": "User Xmark"
  },
  {
    "name": "users",
    "search": [
      "accounts",
      "collaboration",
      "community",
      "contacts",
      "employees",
      "group",
      "members",
      "people",
      "persons",
      "profiles",
      "team",
      "user",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users"
  },
  {
    "name": "users-between-lines",
    "search": [
      "crowd",
      "employees",
      "group",
      "multiple",
      "people",
      "team",
      "together",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Between Lines"
  },
  {
    "name": "users-gear",
    "search": [
      "administration",
      "employee",
      "gear",
      "group",
      "manage",
      "people",
      "settings",
      "team",
      "user management",
      "users",
      "users-cog"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Gear"
  },
  {
    "name": "users-line",
    "search": [
      "community",
      "crowd",
      "employee",
      "group",
      "members",
      "people",
      "team",
      "together",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Line"
  },
  {
    "name": "users-rays",
    "search": [
      "audience",
      "community",
      "crowd",
      "employees",
      "focused",
      "group",
      "people",
      "rays",
      "team",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Rays"
  },
  {
    "name": "users-rectangle",
    "search": [
      "community",
      "contacts",
      "crowd",
      "employees",
      "group",
      "members",
      "people",
      "profile",
      "team",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Rectangle"
  },
  {
    "name": "users-slash",
    "search": [
      "banned",
      "blocked",
      "disabled",
      "disconnect",
      "employee",
      "group",
      "no access",
      "people",
      "removed",
      "slash",
      "user",
      "users"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Slash"
  },
  {
    "name": "users-viewfinder",
    "search": [
      "audience",
      "crowd",
      "focus",
      "group",
      "highlight",
      "identify",
      "people",
      "selection",
      "spotlight",
      "targeted",
      "user",
      "zoom"
    ],
    "styles": [
      "solid"
    ],
    "label": "Users Viewfinder"
  },
  {
    "name": "usps",
    "search": [
      "American",
      "USA",
      "USPS",
      "United States Postal Service",
      "delivery",
      "mail",
      "package",
      "postal",
      "shipping"
    ],
    "styles": [
      "brands"
    ],
    "label": "Usps"
  },
  {
    "name": "ussunnah",
    "search": [
      "brand",
      "islamic",
      "muslim",
      "sunnah",
      "us sunnah",
      "ussunnah"
    ],
    "styles": [
      "brands"
    ],
    "label": "Ussunnah"
  },
  {
    "name": "utensils",
    "search": [
      "cooking",
      "cutlery",
      "dining",
      "dinner",
      "eat",
      "eating utensils",
      "food",
      "fork",
      "knife",
      "meal",
      "restaurant",
      "silverware",
      "spoon",
      "tableware"
    ],
    "styles": [
      "solid"
    ],
    "label": "Utensils"
  },
  {
    "name": "v",
    "search": [
      "alphabet",
      "capital v",
      "character",
      "letter v",
      "lowercase v",
      "symbol",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "V"
  },
  {
    "name": "vaadin",
    "search": [
      "frontend framework",
      "java web framework",
      "open source",
      "ui toolkit",
      "vaadin",
      "vaadin framework",
      "web components"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vaadin"
  },
  {
    "name": "van-shuttle",
    "search": [
      "airport",
      "commute",
      "minibus",
      "passenger",
      "public-transportation",
      "ride",
      "shuttle",
      "transit",
      "transportation",
      "travel",
      "van",
      "vehicle",
      "shuttle-van"
    ],
    "styles": [
      "solid"
    ],
    "label": "Van Shuttle"
  },
  {
    "name": "vault",
    "search": [
      "bank",
      "deposit",
      "finance",
      "investment",
      "lock",
      "money",
      "premium",
      "privacy",
      "protection",
      "safe",
      "salary",
      "savings",
      "secure",
      "treasure",
      "vault"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vault"
  },
  {
    "name": "venmo",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Venmo"
  },
  {
    "name": "venmo-v",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Venmo V"
  },
  {
    "name": "venus",
    "search": [
      "female",
      "female gender",
      "female gender symbol",
      "female icon",
      "female sex",
      "female sign",
      "female symbol",
      "feminism",
      "gender",
      "girl",
      "woman",
      "woman symbol"
    ],
    "styles": [
      "solid"
    ],
    "label": "Venus"
  },
  {
    "name": "venus-double",
    "search": [
      "LGBTQ",
      "double venus",
      "female",
      "female couple",
      "female symbol",
      "feminism",
      "gender",
      "gender identity",
      "lesbian",
      "queer",
      "womanhood",
      "women"
    ],
    "styles": [
      "solid"
    ],
    "label": "Venus Double"
  },
  {
    "name": "venus-mars",
    "search": [
      "female",
      "gender",
      "gender identity",
      "gender signs",
      "gender symbols",
      "heterosexual",
      "interlocked",
      "male",
      "male and female",
      "relationship",
      "sex"
    ],
    "styles": [
      "solid"
    ],
    "label": "Venus Mars"
  },
  {
    "name": "vest",
    "search": [
      "apparel",
      "biker",
      "clothing",
      "fashion",
      "outerwear",
      "sleeveless",
      "style",
      "vest",
      "waistcoat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vest"
  },
  {
    "name": "vest-patches",
    "search": [
      "biker",
      "club",
      "emblem",
      "fashion",
      "insignia",
      "jacket",
      "motorcycle",
      "patches",
      "style",
      "vest"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vest Patches"
  },
  {
    "name": "viacoin",
    "search": [
      "altcoin",
      "blockchain",
      "crypto",
      "cryptocurrency",
      "digital currency",
      "viacoin",
      "vtc"
    ],
    "styles": [
      "brands"
    ],
    "label": "Viacoin"
  },
  {
    "name": "viadeo",
    "search": [
      "business networking",
      "career",
      "jobs",
      "professional network",
      "professional profile",
      "social network",
      "viadeo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Viadeo"
  },
  {
    "name": "vial",
    "search": [
      "ampule",
      "chemistry",
      "container",
      "drug",
      "experiment",
      "flask",
      "lab",
      "laboratory",
      "medicine",
      "pharmaceutical",
      "sample",
      "science",
      "test",
      "test tube",
      "vial"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vial"
  },
  {
    "name": "vial-circle-check",
    "search": [
      "ampule",
      "approved",
      "check",
      "chemical",
      "chemistry",
      "confirmed",
      "health",
      "lab",
      "laboratory",
      "medicine",
      "ok",
      "success",
      "test tube",
      "vaccine",
      "validate",
      "vial",
      "working"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vial Circle Check"
  },
  {
    "name": "vial-virus",
    "search": [
      "ampule",
      "coronavirus",
      "covid-19",
      "flu",
      "immunization",
      "infection",
      "lab",
      "laboratory",
      "medicine",
      "pandemic",
      "syringe",
      "test",
      "test tube",
      "vaccine",
      "vial",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vial Virus"
  },
  {
    "name": "vials",
    "search": [
      "ampule",
      "chemistry",
      "experiment",
      "lab",
      "laboratory",
      "medical",
      "research",
      "sample",
      "science",
      "test tube",
      "testing",
      "vial"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vials"
  },
  {
    "name": "viber",
    "search": [
      "calls",
      "chat",
      "communication",
      "instant message",
      "messaging",
      "mobile app",
      "text",
      "viber",
      "viber messenger",
      "voip"
    ],
    "styles": [
      "brands"
    ],
    "label": "Viber"
  },
  {
    "name": "video",
    "search": [
      "camcorder",
      "camera",
      "clip",
      "film",
      "footage",
      "media",
      "movie",
      "playback",
      "record",
      "recording",
      "streaming",
      "video",
      "video-camera"
    ],
    "styles": [
      "solid"
    ],
    "label": "Video"
  },
  {
    "name": "video-slash",
    "search": [
      "block",
      "camera off",
      "disabled",
      "disconnect",
      "film",
      "hide",
      "mute",
      "no video",
      "off",
      "record",
      "stop",
      "video"
    ],
    "styles": [
      "solid"
    ],
    "label": "Video Slash"
  },
  {
    "name": "vihara",
    "search": [
      "buddhism",
      "buddhist",
      "meditation",
      "monastery",
      "religious building",
      "sanctuary",
      "shrine",
      "spiritual center",
      "temple"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vihara"
  },
  {
    "name": "vim",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Vim"
  },
  {
    "name": "vimeo",
    "search": [
      "film",
      "media",
      "movies",
      "online video",
      "streaming",
      "video",
      "video platform",
      "videos",
      "vimeo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vimeo"
  },
  {
    "name": "vimeo-v",
    "search": [
      "platform",
      "social media",
      "streaming",
      "video",
      "vimeo",
      "vimeo logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vimeo V"
  },
  {
    "name": "vine",
    "search": [
      "app",
      "brand",
      "looping video",
      "platform",
      "short video",
      "six seconds",
      "social media",
      "video",
      "vine",
      "vineapp"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vine"
  },
  {
    "name": "virgo",
    "search": [
      "astrology",
      "august",
      "constellation",
      "earth sign",
      "horoscope",
      "maiden",
      "september",
      "sign",
      "stars",
      "virgin",
      "virgo",
      "zodiac"
    ],
    "styles": [
      "solid"
    ],
    "label": "Virgo"
  },
  {
    "name": "virus",
    "search": [
      "bug",
      "contagion",
      "coronavirus",
      "covid-19",
      "disease",
      "flu",
      "illness",
      "infection",
      "outbreak",
      "pandemic",
      "pathogen",
      "sick",
      "vaccine",
      "viral",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Virus"
  },
  {
    "name": "virus-covid",
    "search": [
      "contagion",
      "coronavirus",
      "covid",
      "covid-19",
      "disease",
      "epidemic",
      "health",
      "infection",
      "outbreak",
      "pandemic",
      "vaccine",
      "viral",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Virus Covid"
  },
  {
    "name": "virus-covid-slash",
    "search": [
      "blocked",
      "bug",
      "covid-19",
      "disabled",
      "disease",
      "health",
      "infection",
      "no virus",
      "pandemic",
      "quarantine",
      "stop virus",
      "viral",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Virus Covid Slash"
  },
  {
    "name": "virus-slash",
    "search": [
      "antivirus",
      "blocked",
      "bug",
      "coronavirus",
      "covid-19",
      "cure",
      "disabled",
      "eliminate",
      "flu",
      "health",
      "infection",
      "no virus",
      "pandemic",
      "protection",
      "sick",
      "vaccine",
      "viral",
      "virus"
    ],
    "styles": [
      "solid"
    ],
    "label": "Virus Slash"
  },
  {
    "name": "viruses",
    "search": [
      "bugs",
      "contagious",
      "coronavirus",
      "covid-19",
      "disease",
      "flu",
      "illness",
      "infection",
      "pandemic",
      "pathogen",
      "sick",
      "spread",
      "vaccine",
      "viral",
      "virus",
      "viruses"
    ],
    "styles": [
      "solid"
    ],
    "label": "Viruses"
  },
  {
    "name": "visual-studio",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Visual Studio"
  },
  {
    "name": "vk",
    "search": [
      "chat",
      "community",
      "messaging",
      "network",
      "russian",
      "social",
      "social media",
      "vk",
      "vkontakte"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vk"
  },
  {
    "name": "vnv",
    "search": [
      "vnv",
      "vnv brand",
      "vnv logo",
      "vnv network"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vnv"
  },
  {
    "name": "voicemail",
    "search": [
      "answering machine",
      "audio message",
      "inbox",
      "message",
      "missed call",
      "phone",
      "phone message",
      "recorded message",
      "voice message",
      "voicemail"
    ],
    "styles": [
      "solid"
    ],
    "label": "Voicemail"
  },
  {
    "name": "volcano",
    "search": [
      "caldera",
      "crater",
      "eruption",
      "eruption cloud",
      "geology",
      "lava",
      "magma",
      "mountain",
      "natural disaster",
      "smoke",
      "volcanic activity",
      "volcanic ash",
      "volcanic mountain",
      "volcano"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volcano"
  },
  {
    "name": "volleyball",
    "search": [
      "ball",
      "beach",
      "court",
      "game",
      "indoor",
      "net",
      "olympics",
      "outdoor",
      "serve",
      "spike",
      "sport",
      "team sport",
      "volleyball",
      "volleyball-ball"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volleyball"
  },
  {
    "name": "volume",
    "search": [
      "audio",
      "audio level",
      "media",
      "music",
      "sound",
      "sound control",
      "speaker",
      "speaker medium",
      "volume",
      "volume control",
      "volume-medium"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volume"
  },
  {
    "name": "volume-high",
    "search": [
      "audio",
      "audio on",
      "high volume",
      "increase volume",
      "loud",
      "louder",
      "max volume",
      "music",
      "sound",
      "sound up",
      "speaker",
      "speaker on",
      "volume",
      "volume-up"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volume High"
  },
  {
    "name": "volume-low",
    "search": [
      "audio",
      "audio control",
      "decrease",
      "low volume",
      "mute",
      "quiet",
      "quieter",
      "reduce",
      "soft",
      "sound",
      "sound level",
      "speaker",
      "volume",
      "volume-down"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volume Low"
  },
  {
    "name": "volume-off",
    "search": [
      "audio off",
      "disable sound",
      "music off",
      "mute",
      "no sound",
      "quiet",
      "silent",
      "sound off",
      "speaker off",
      "volume mute"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volume Off"
  },
  {
    "name": "volume-xmark",
    "search": [
      "audio",
      "audio off",
      "disable sound",
      "mute",
      "mute speaker",
      "no sound",
      "off",
      "silent",
      "sound",
      "speaker",
      "volume",
      "volume-mute",
      "volume-times"
    ],
    "styles": [
      "solid"
    ],
    "label": "Volume Xmark"
  },
  {
    "name": "vr-cardboard",
    "search": [
      "3d",
      "augmented reality",
      "cardboard",
      "goggles",
      "google",
      "headset",
      "immersive",
      "virtual reality",
      "vr",
      "vr headset"
    ],
    "styles": [
      "solid"
    ],
    "label": "Vr Cardboard"
  },
  {
    "name": "vsco",
    "search": [
      "image editing",
      "photo editor",
      "photo filter",
      "photo sharing",
      "photography",
      "social media",
      "vsco",
      "vsco app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vsco"
  },
  {
    "name": "vuejs",
    "search": [
      "MVVM",
      "SPA",
      "UI",
      "framework",
      "frontend",
      "javascript",
      "js",
      "progressive framework",
      "vue",
      "vue.js",
      "web development"
    ],
    "styles": [
      "brands"
    ],
    "label": "Vuejs"
  },
  {
    "name": "w",
    "search": [
      "alphabet",
      "capital w",
      "character",
      "letter w",
      "lowercase w",
      "symbol",
      "text",
      "typography"
    ],
    "styles": [
      "solid"
    ],
    "label": "W"
  },
  {
    "name": "w3c",
    "search": [
      "internet standards",
      "w3c",
      "web accessibility",
      "web design",
      "web development",
      "web standards",
      "web technologies",
      "world wide web consortium"
    ],
    "styles": [
      "brands"
    ],
    "label": "W3c"
  },
  {
    "name": "walkie-talkie",
    "search": [
      "communication",
      "emergency radio",
      "field radio",
      "handheld radio",
      "intercom",
      "portable",
      "radio",
      "receiver",
      "talkie",
      "transmitter",
      "two-way radio",
      "walkie-talkie",
      "wireless"
    ],
    "styles": [
      "solid"
    ],
    "label": "Walkie Talkie"
  },
  {
    "name": "wallet",
    "search": [
      "billfold",
      "bills",
      "budget",
      "cash",
      "coins",
      "currency",
      "finance",
      "funds",
      "money",
      "payment",
      "pocketbook",
      "purse",
      "salary",
      "spending",
      "wallet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wallet"
  },
  {
    "name": "wand-magic",
    "search": [
      "casting",
      "charm",
      "enchantment",
      "fantasy",
      "mage",
      "magic",
      "mystical",
      "sorcery",
      "spell",
      "supernatural",
      "wand",
      "witch",
      "wizard"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wand Magic"
  },
  {
    "name": "wand-magic-sparkles",
    "search": [
      "enchantment",
      "fantasy",
      "magic",
      "magic wand",
      "sorcery",
      "sparkle",
      "spell",
      "trick",
      "wand",
      "witch",
      "wizard",
      "magic-wand-sparkles"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wand Magic Sparkles"
  },
  {
    "name": "wand-sparkles",
    "search": [
      "charm",
      "enchantment",
      "fantasy",
      "halloween",
      "holiday",
      "magic",
      "mystical",
      "sorcery",
      "sparkles",
      "spell",
      "supernatural",
      "wand",
      "witch",
      "wizard"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wand Sparkles"
  },
  {
    "name": "warehouse",
    "search": [
      "building",
      "depot",
      "distribution",
      "facility",
      "inventory",
      "logistics",
      "stockroom",
      "storage",
      "supply",
      "warehouse"
    ],
    "styles": [
      "solid"
    ],
    "label": "Warehouse"
  },
  {
    "name": "watchman-monitoring",
    "search": [
      "IT monitoring",
      "brand",
      "monitoring",
      "network monitoring",
      "server monitoring",
      "system monitoring",
      "watchman",
      "watchman monitoring"
    ],
    "styles": [
      "brands"
    ],
    "label": "Watchman Monitoring"
  },
  {
    "name": "water",
    "search": [
      "aqua",
      "drop",
      "fluid",
      "hydration",
      "lake",
      "liquid",
      "ocean",
      "refreshment",
      "river",
      "sea",
      "stream",
      "swim",
      "water",
      "wave",
      "wet"
    ],
    "styles": [
      "solid"
    ],
    "label": "Water"
  },
  {
    "name": "water-ladder",
    "search": [
      "aquatic",
      "boat",
      "climb",
      "dock",
      "ladder",
      "marine",
      "pool",
      "recreation",
      "safety",
      "swimming",
      "water",
      "ladder-water",
      "swimming-pool"
    ],
    "styles": [
      "solid"
    ],
    "label": "Water Ladder"
  },
  {
    "name": "wave-square",
    "search": [
      "audio",
      "data",
      "equalizer",
      "frequency",
      "graph",
      "monitor",
      "music",
      "oscillation",
      "pulse",
      "signal",
      "sound",
      "vibration",
      "wave",
      "waveform"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wave Square"
  },
  {
    "name": "waze",
    "search": [
      "commute",
      "directions",
      "driving",
      "gps",
      "maps",
      "navigation",
      "route",
      "traffic",
      "travel",
      "waze"
    ],
    "styles": [
      "brands"
    ],
    "label": "Waze"
  },
  {
    "name": "web-awesome",
    "search": [
      "award",
      "awesome",
      "badge",
      "coding",
      "components",
      "crown",
      "developer",
      "frontend",
      "programming",
      "web"
    ],
    "styles": [
      "solid",
      "brands"
    ],
    "label": "Web Awesome"
  },
  {
    "name": "webflow",
    "search": [
      "no-code",
      "web design",
      "web development",
      "web platform",
      "webflow",
      "webflow logo",
      "website builder"
    ],
    "styles": [
      "brands"
    ],
    "label": "Webflow"
  },
  {
    "name": "weebly",
    "search": [
      "drag and drop",
      "ecommerce",
      "online store",
      "site builder",
      "small business",
      "web design",
      "web hosting",
      "website builder",
      "website platform",
      "weebly"
    ],
    "styles": [
      "brands"
    ],
    "label": "Weebly"
  },
  {
    "name": "weibo",
    "search": [
      "chinese social media",
      "microblog",
      "sina weibo",
      "social media",
      "social network",
      "weibo",
      "weibo logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Weibo"
  },
  {
    "name": "weight-hanging",
    "search": [
      "anvil",
      "balance",
      "exercise",
      "gym",
      "hanging",
      "heavy",
      "load",
      "measurement",
      "scale",
      "strength",
      "weight",
      "weightlifting"
    ],
    "styles": [
      "solid"
    ],
    "label": "Weight Hanging"
  },
  {
    "name": "weight-scale",
    "search": [
      "balance",
      "bathroom",
      "body",
      "fitness",
      "health",
      "mass",
      "measurement",
      "monitor",
      "scale",
      "tracking",
      "weigh",
      "weight"
    ],
    "styles": [
      "solid"
    ],
    "label": "Weight Scale"
  },
  {
    "name": "weixin",
    "search": [
      "chat",
      "chinese messenger",
      "instant messaging",
      "messaging",
      "mobile app",
      "social media",
      "wechat",
      "weixin",
      "weixin app"
    ],
    "styles": [
      "brands"
    ],
    "label": "Weixin"
  },
  {
    "name": "whatsapp",
    "search": [
      "call",
      "chat",
      "communication",
      "instant message",
      "messaging",
      "mobile chat",
      "social media",
      "text",
      "video call",
      "voice call",
      "whatsapp",
      "whatsapp messenger"
    ],
    "styles": [
      "brands"
    ],
    "label": "Whatsapp"
  },
  {
    "name": "wheat-awn",
    "search": [
      "agriculture",
      "autumn",
      "cereal",
      "crop",
      "fall",
      "farming",
      "grain",
      "harvest",
      "wheat",
      "wheat-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wheat Awn"
  },
  {
    "name": "wheat-awn-circle-exclamation",
    "search": [
      "agriculture",
      "alert",
      "allergy",
      "crop",
      "famine",
      "food",
      "gluten",
      "grain",
      "hunger",
      "starvation",
      "straw",
      "warning",
      "wheat"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wheat Awn Circle Exclamation"
  },
  {
    "name": "wheelchair",
    "search": [
      "accessibility",
      "accessible",
      "disabled",
      "handicap",
      "mobility",
      "people",
      "users",
      "wheelchair"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wheelchair"
  },
  {
    "name": "wheelchair-move",
    "search": [
      "access",
      "accessibility",
      "disabled",
      "handicap",
      "impairment",
      "mobility",
      "move",
      "physical disability",
      "transport",
      "wheelchair",
      "wheelchair symbol",
      "wheelchair-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wheelchair Move"
  },
  {
    "name": "whiskey-glass",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "bourbon",
      "drink",
      "glass",
      "liquor",
      "neat",
      "rye",
      "scotch",
      "spirit",
      "tumbler",
      "tumbler glass",
      "whiskey",
      "whisky",
      "glass-whiskey"
    ],
    "styles": [
      "solid"
    ],
    "label": "Whiskey Glass"
  },
  {
    "name": "whmcs",
    "search": [
      "automation",
      "billing",
      "client management",
      "hosting automation",
      "hosting control panel",
      "web hosting",
      "web services",
      "whmcs"
    ],
    "styles": [
      "brands"
    ],
    "label": "Whmcs"
  },
  {
    "name": "wifi",
    "search": [
      "access point",
      "connection",
      "connectivity",
      "hotspot",
      "internet",
      "network",
      "online",
      "router",
      "signal",
      "wifi",
      "wifi network",
      "wifi signal",
      "wireless",
      "wireless internet",
      "wireless signal",
      "wifi-3",
      "wifi-strong"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wifi"
  },
  {
    "name": "wikipedia-w",
    "search": [
      "encyclopedia",
      "information",
      "knowledge",
      "online encyclopedia",
      "reference",
      "wiki",
      "wiki logo",
      "wikipedia"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wikipedia W"
  },
  {
    "name": "wind",
    "search": [
      "air",
      "airflow",
      "blow",
      "breeze",
      "cyclone",
      "draft",
      "gust",
      "seasonal",
      "tornado",
      "ventilation",
      "weather",
      "windstorm",
      "windy"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wind"
  },
  {
    "name": "window-maximize",
    "search": [
      "UI",
      "browser",
      "computer",
      "enlarge",
      "expand",
      "fullscreen",
      "interface",
      "maximize",
      "screen",
      "window"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Window Maximize"
  },
  {
    "name": "window-minimize",
    "search": [
      "UI",
      "collapse",
      "desktop",
      "hide",
      "interface",
      "minimize",
      "reduce",
      "screen",
      "shrink",
      "window"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Window Minimize"
  },
  {
    "name": "window-restore",
    "search": [
      "application",
      "browser",
      "computer",
      "desktop",
      "interface",
      "maximize",
      "resize",
      "restore",
      "screen",
      "window"
    ],
    "styles": [
      "solid",
      "regular"
    ],
    "label": "Window Restore"
  },
  {
    "name": "windows",
    "search": [
      "desktop",
      "laptop",
      "microsoft",
      "microsoft windows",
      "operating system",
      "os",
      "pc",
      "software",
      "windows"
    ],
    "styles": [
      "brands"
    ],
    "label": "Windows"
  },
  {
    "name": "wine-bottle",
    "search": [
      "alcohol",
      "beverage",
      "bottle",
      "cabernet",
      "cork",
      "drink",
      "grapes",
      "merlot",
      "red wine",
      "sauvignon",
      "vineyard",
      "vintage",
      "white wine",
      "wine",
      "winery"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wine Bottle"
  },
  {
    "name": "wine-glass",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "cabernet",
      "celebration",
      "cocktail",
      "drink",
      "glass",
      "grapes",
      "merlot",
      "red wine",
      "sauvignon",
      "toast",
      "white wine",
      "wine",
      "wine glass"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wine Glass"
  },
  {
    "name": "wine-glass-empty",
    "search": [
      "alcohol",
      "bar",
      "beverage",
      "cheers",
      "cocktail",
      "drink",
      "empty",
      "glass",
      "grapes",
      "red wine",
      "toast",
      "white wine",
      "wine",
      "wine-glass-alt"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wine Glass Empty"
  },
  {
    "name": "wirsindhandwerk",
    "search": [
      "artisan",
      "craftsman",
      "german craftsmanship",
      "handwerk",
      "skilled worker",
      "trade",
      "wir sind handwerk",
      "wsh"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wirsindhandwerk"
  },
  {
    "name": "wix",
    "search": [
      "online platform",
      "site builder",
      "web design",
      "web hosting",
      "website builder",
      "website platform",
      "wix",
      "wix.com"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wix"
  },
  {
    "name": "wizards-of-the-coast",
    "search": [
      "Dungeons & Dragons",
      "Wizards of the Coast",
      "collectible card game",
      "d&d",
      "dnd",
      "fantasy",
      "gaming",
      "magic the gathering",
      "mtg",
      "role-playing game",
      "rpg",
      "tabletop"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wizards Of The Coast"
  },
  {
    "name": "wodu",
    "search": [
      "Wodu",
      "Wodu app",
      "Wodu brand",
      "Wodu logo",
      "Wodu platform",
      "Wodu service"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wodu"
  },
  {
    "name": "wolf-pack-battalion",
    "search": [
      "battalion",
      "group",
      "military unit",
      "pack",
      "squad",
      "tactical",
      "team",
      "unit",
      "wolf",
      "wolf pack"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wolf Pack Battalion"
  },
  {
    "name": "won-sign",
    "search": [
      "KRW",
      "Korean currency",
      "South Korea",
      "currency",
      "currency symbol",
      "financial",
      "money",
      "symbol",
      "won",
      "won sign",
      "krw"
    ],
    "styles": [
      "solid"
    ],
    "label": "Won Sign"
  },
  {
    "name": "wordpress",
    "search": [
      "blog",
      "blogging platform",
      "cms",
      "content management",
      "open source",
      "php",
      "publishing",
      "website",
      "wordpress",
      "wp"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wordpress"
  },
  {
    "name": "wordpress-simple",
    "search": [
      "blog",
      "cms",
      "content management",
      "platform",
      "publishing",
      "website",
      "wordpress",
      "wp"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wordpress Simple"
  },
  {
    "name": "worm",
    "search": [
      "bug",
      "compost",
      "crawl",
      "dirt",
      "earthworm",
      "garden",
      "insect",
      "nature",
      "pest",
      "slimy",
      "soil",
      "worm",
      "wriggle"
    ],
    "styles": [
      "solid"
    ],
    "label": "Worm"
  },
  {
    "name": "wpbeginner",
    "search": [
      "wordpress beginner",
      "wordpress guide",
      "wordpress help",
      "wordpress learning",
      "wordpress tips",
      "wordpress tutorial",
      "wpbeginner"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wpbeginner"
  },
  {
    "name": "wpexplorer",
    "search": [
      "blog",
      "tech blog",
      "tutorials",
      "web development",
      "website",
      "wordpress",
      "wp explorer",
      "wpexplorer"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wpexplorer"
  },
  {
    "name": "wpforms",
    "search": [
      "contact form",
      "form builder",
      "form creation",
      "form plugin",
      "form software",
      "form tool",
      "online forms",
      "wordpress forms",
      "wordpress plugin",
      "wpforms"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wpforms"
  },
  {
    "name": "wpressr",
    "search": [
      "blogging",
      "cms",
      "content management",
      "website",
      "wordpress",
      "wpressr",
      "rendact"
    ],
    "styles": [
      "brands"
    ],
    "label": "Wpressr"
  },
  {
    "name": "wrench",
    "search": [
      "adjust",
      "configuration",
      "construction",
      "equipment",
      "fix",
      "maintenance",
      "mechanic",
      "modify",
      "plumbing",
      "repair",
      "settings",
      "spanner",
      "tool",
      "update",
      "wrench"
    ],
    "styles": [
      "solid"
    ],
    "label": "Wrench"
  },
  {
    "name": "x",
    "search": [
      "cancel",
      "clear",
      "close",
      "cross",
      "delete",
      "dismiss",
      "exit",
      "letter x",
      "multiply",
      "remove",
      "uncheck",
      "x"
    ],
    "styles": [
      "solid"
    ],
    "label": "X"
  },
  {
    "name": "x-ray",
    "search": [
      "bone scan",
      "bones",
      "clinic",
      "diagnostic",
      "fracture",
      "health",
      "hospital",
      "imaging",
      "medical",
      "radiology",
      "scan",
      "skeleton",
      "transparent",
      "x-ray",
      "xray"
    ],
    "styles": [
      "solid"
    ],
    "label": "X Ray"
  },
  {
    "name": "x-twitter",
    "search": [
      "blue bird",
      "microblogging",
      "social",
      "social media",
      "social network",
      "tweet",
      "tweets",
      "twitter",
      "x"
    ],
    "styles": [
      "brands"
    ],
    "label": "X Twitter"
  },
  {
    "name": "xbox",
    "search": [
      "microsoft xbox",
      "xbox",
      "xbox brand",
      "xbox console",
      "xbox controller",
      "xbox game",
      "xbox gaming",
      "xbox series"
    ],
    "styles": [
      "brands"
    ],
    "label": "Xbox"
  },
  {
    "name": "xing",
    "search": [
      "business networking",
      "career",
      "jobs",
      "networking site",
      "professional network",
      "professional profile",
      "social network",
      "xing",
      "xing logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Xing"
  },
  {
    "name": "xmark",
    "search": [
      "cancel",
      "cancel sign",
      "close",
      "cross",
      "cross mark",
      "delete",
      "deny",
      "dismissal",
      "error",
      "exit",
      "incorrect",
      "multiplication",
      "multiply",
      "no",
      "problem",
      "reject",
      "remove",
      "stop",
      "wrong",
      "x",
      "times"
    ],
    "styles": [
      "solid"
    ],
    "label": "Xmark"
  },
  {
    "name": "xmarks-lines",
    "search": [
      "barricade",
      "barrier",
      "block",
      "caution",
      "closed",
      "danger",
      "fence",
      "no entry",
      "restricted",
      "roadblock",
      "stop",
      "warning"
    ],
    "styles": [
      "solid"
    ],
    "label": "Xmarks Lines"
  },
  {
    "name": "xmpp",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Xmpp"
  },
  {
    "name": "xrp",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Xrp"
  },
  {
    "name": "xrpl",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Xrpl"
  },
  {
    "name": "y",
    "search": [
      "alphabet",
      "capital y",
      "character",
      "letter y",
      "lowercase y",
      "symbol",
      "text",
      "typography",
      "yay",
      "yes"
    ],
    "styles": [
      "solid"
    ],
    "label": "Y"
  },
  {
    "name": "y-combinator",
    "search": [
      "accelerator",
      "entrepreneurship",
      "seed funding",
      "startup",
      "tech incubator",
      "venture capital",
      "y combinator",
      "yc"
    ],
    "styles": [
      "brands"
    ],
    "label": "Y Combinator"
  },
  {
    "name": "yahoo",
    "search": [
      "internet company",
      "verizon",
      "yahoo",
      "yahoo brand",
      "yahoo finance",
      "yahoo logo",
      "yahoo mail",
      "yahoo messenger",
      "yahoo search",
      "yahoo sports"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yahoo"
  },
  {
    "name": "yammer",
    "search": [
      "collaboration tool",
      "corporate messaging",
      "enterprise social network",
      "microsoft 365",
      "microsoft yammer",
      "office 365",
      "team communication",
      "workplace chat",
      "yammer"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yammer"
  },
  {
    "name": "yandex",
    "search": [
      "internet",
      "russian search engine",
      "search",
      "technology",
      "web",
      "yandex",
      "yandex browser",
      "yandex mail",
      "yandex maps",
      "yandex taxi"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yandex"
  },
  {
    "name": "yandex-international",
    "search": [
      "internet",
      "russian tech",
      "search engine",
      "technology",
      "web",
      "yandex",
      "yandex international",
      "yandex logo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yandex International"
  },
  {
    "name": "yarn",
    "search": [
      "craft",
      "crochet",
      "fabric",
      "fiber",
      "knitting",
      "sewing",
      "textile",
      "thread",
      "wool",
      "yarn"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yarn"
  },
  {
    "name": "yelp",
    "search": [
      "business",
      "food",
      "local",
      "places",
      "ratings",
      "recommendations",
      "restaurant",
      "reviews",
      "services",
      "yelp"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yelp"
  },
  {
    "name": "yen-sign",
    "search": [
      "Japanese currency",
      "Japanese yen",
      "currency",
      "finance",
      "money",
      "payment",
      "price",
      "symbol",
      "yen",
      "yen sign",
      "cny",
      "jpy",
      "rmb"
    ],
    "styles": [
      "solid"
    ],
    "label": "Yen Sign"
  },
  {
    "name": "yin-yang",
    "search": [
      "balance",
      "daoism",
      "duality",
      "eastern religion",
      "harmony",
      "opposites",
      "philosophy",
      "spirituality",
      "symbol",
      "tao",
      "taoism",
      "taoist",
      "yang",
      "yin",
      "yin yang"
    ],
    "styles": [
      "solid"
    ],
    "label": "Yin Yang"
  },
  {
    "name": "yoast",
    "search": [
      "content optimization",
      "plugin",
      "search engine optimization",
      "seo",
      "seo tool",
      "website ranking",
      "wordpress",
      "yoast",
      "yoast seo"
    ],
    "styles": [
      "brands"
    ],
    "label": "Yoast"
  },
  {
    "name": "youtube",
    "search": [
      "broadcast",
      "channel",
      "media",
      "online video",
      "play",
      "streaming",
      "video",
      "video platform",
      "vlog",
      "youtube"
    ],
    "styles": [
      "brands"
    ],
    "label": "Youtube"
  },
  {
    "name": "youtube-shorts",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Youtube Shorts"
  },
  {
    "name": "z",
    "search": [
      "alphabet z",
      "character z",
      "latin letter",
      "letter z",
      "lowercase z",
      "symbol z",
      "uppercase z"
    ],
    "styles": [
      "solid"
    ],
    "label": "Z"
  },
  {
    "name": "zhihu",
    "search": [
      "answers",
      "chinese q&a",
      "community",
      "knowledge sharing",
      "question",
      "social network",
      "zhihu",
      "知乎"
    ],
    "styles": [
      "brands"
    ],
    "label": "Zhihu"
  },
  {
    "name": "zoom",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Zoom"
  },
  {
    "name": "zulip",
    "search": [],
    "styles": [
      "brands"
    ],
    "label": "Zulip"
  }
];

const simpleIconEntries = simpleIcons.map((icon) => ({
  name: icon.slug,
  label: icon.title,
  search: [icon.slug.replaceAll('-', ' '), ...(icon.aliases?.aka || [])],
  styles: ['simple-icons']
}));

export const fontawesome = [...fontAwesomeIcons, ...simpleIconEntries];
