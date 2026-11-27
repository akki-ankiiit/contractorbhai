export type Kind = "birthday" | "festival";
export type MessageOptionsValue = {
  language: string;
  tone: string;
  length: string;
  type: string;
};

export const LANGUAGES = ["English", "हिंदी", "Hinglish", "मराठी"];
export const TONES = ["Formal", "Friendly", "Playful"];
export const LENGTHS = ["Short", "Medium", "Long"];
export const GREETINGS = ["With name", "Without name"];

// Older saved drafts used different labels; map them onto the current set.
export function normalizeOptions<T extends MessageOptionsValue>(o: T): T {
  const language = o.language.startsWith("मराठी")
    ? "मराठी"
    : LANGUAGES.includes(o.language)
      ? o.language
      : "English";
  const tone =
    o.tone === "Quirky"
      ? "Playful"
      : TONES.includes(o.tone)
        ? o.tone
        : "Formal";
  const length =
    o.length === "Mid"
      ? "Medium"
      : LENGTHS.includes(o.length)
        ? o.length
        : "Medium";
  const type =
    o.type === "General" || o.type === "Without name"
      ? "Without name"
      : "With name";
  return { ...o, language, tone, length, type };
}

const titleWord = (w: string) =>
  w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();

export function firstNames(name: string) {
  const clean = name.replace(/[“”"]/g, "").split(" - ")[0];
  return clean
    .split("&")
    .map((part) => titleWord(part.trim().split(/\s+/)[0] || ""))
    .filter(Boolean)
    .join(" & ");
}

type Copy = {
  greet: (name: string, couple: boolean) => string;
  plain: string;
  wish: string;
  anniversary?: string;
  lines: [string, string, string];
  close: string;
};
type Tones = Record<"Formal" | "Friendly" | "Playful", Copy>;

const formalEn = "Warm regards,\nNatwar Jha · Kamdhenu";
const formalHi = "सादर,\nनटवर झा · कामधेनु";
const formalHinglish = "Saadar,\nNatwar Jha · Kamdhenu";
const formalMr = "आपला,\nनटवर झा · कामधेनु";

const copy: Record<Kind, Record<string, Tones>> = {
  birthday: {
    English: {
      Formal: {
        greet: (n) => `Namaste ${n} ji,`,
        plain: "Namaste,",
        wish: "Wishing you a very happy birthday.",
        anniversary: "Wishing you both a very happy anniversary.",
        lines: [
          "May the year ahead bring you good health, happiness and continued success.",
          "It has been a privilege working alongside you, and we value the trust you place in us.",
          "We look forward to building many more landmark projects together.",
        ],
        close: formalEn,
      },
      Friendly: {
        greet: (n, c) => (c ? `Hi ${n},` : `Hi ${n} bhai,`),
        plain: "Hi there,",
        wish: "Happy birthday! 🎂",
        anniversary: "Happy anniversary to you both!",
        lines: [
          "Hope today is full of good food, family and plenty of laughs.",
          "Thank you for always being such a dependable partner on site.",
          "Here’s to another great year together.",
        ],
        close: "Cheers,\nNatwar",
      },
      Playful: {
        greet: (n, c) => (c ? `Arre ${n}!` : `Arre ${n} bhai!`),
        plain: "Hey!",
        wish: "Another year stronger, just like our adhesive. Happy birthday! 🎉",
        anniversary:
          "Your bond is stronger than our best adhesive. Happy anniversary! 🎉",
        lines: [
          "May this year be as solid as your finest tile work.",
          "Cake first, site visits later. Enjoy the day!",
          "Here’s to many more milestones together.",
        ],
        close: "— Natwar & the Kamdhenu team",
      },
    },
    Hinglish: {
      Formal: {
        greet: (n) => `Namaste ${n} ji,`,
        plain: "Namaste,",
        wish: "Janamdin ki hardik shubhkamnayein.",
        anniversary:
          "Aap dono ko shaadi ki saalgirah ki hardik shubhkamnayein.",
        lines: [
          "Aane wala saal aapke liye achhi sehat, khushiyan aur nayi kamyabiyan laaye.",
          "Aapke saath kaam karna hamesha garv ki baat rahi hai.",
          "Aage bhi milkar aise hi bade projects banate rahenge.",
        ],
        close: formalHinglish,
      },
      Friendly: {
        greet: (n, c) => (c ? `Hello ${n},` : `Hello ${n} bhai,`),
        plain: "Hello,",
        wish: "Happy birthday! 🎂",
        anniversary: "Aap dono ko happy anniversary!",
        lines: [
          "Aaj ka din family ke saath khoob enjoy kariye.",
          "Site par hamesha saath dene ke liye shukriya.",
          "Aane wala saal aur bhi shaandaar ho.",
        ],
        close: "Aapka,\nNatwar",
      },
      Playful: {
        greet: (n, c) => (c ? `Arre ${n}!` : `Arre ${n} bhai!`),
        plain: "Arre bhai!",
        wish: "Ek saal aur mazboot, bilkul hamare adhesive ki tarah! Happy birthday 🎉",
        anniversary:
          "Aap dono ki bonding hamare adhesive se bhi mazboot hai! Happy anniversary 🎉",
        lines: [
          "Aaj cake pehle, site baad mein!",
          "Saal bhar ki mehnat ke liye dil se shukriya.",
          "Aise hi saath milkar dhamaal karte rahenge.",
        ],
        close: "— Natwar aur Kamdhenu team",
      },
    },
    हिंदी: {
      Formal: {
        greet: (n) => `नमस्ते ${n} जी,`,
        plain: "नमस्ते,",
        wish: "जन्मदिन की हार्दिक शुभकामनाएँ।",
        anniversary: "आप दोनों को विवाह वर्षगाँठ की हार्दिक शुभकामनाएँ।",
        lines: [
          "आने वाला वर्ष आपके लिए अच्छा स्वास्थ्य, खुशियाँ और नई सफलताएँ लेकर आए।",
          "आपके साथ काम करना हमारे लिए सम्मान की बात है।",
          "आगे भी हम मिलकर ऐसे ही बेहतरीन प्रोजेक्ट बनाते रहेंगे।",
        ],
        close: formalHi,
      },
      Friendly: {
        greet: (n, c) => (c ? `नमस्ते ${n},` : `नमस्ते ${n} भाई,`),
        plain: "नमस्ते,",
        wish: "जन्मदिन मुबारक हो! 🎂",
        anniversary: "आप दोनों को सालगिरह मुबारक!",
        lines: [
          "आज का दिन परिवार के साथ खूब मनाइए।",
          "साइट पर हमेशा साथ देने के लिए धन्यवाद।",
          "आने वाला साल और भी शानदार हो।",
        ],
        close: "आपका,\nनटवर",
      },
      Playful: {
        greet: (n, c) => (c ? `अरे ${n}!` : `अरे ${n} भाई!`),
        plain: "अरे भाई!",
        wish: "एक साल और मज़बूत, बिल्कुल हमारे एडहेसिव की तरह! जन्मदिन मुबारक 🎉",
        anniversary:
          "आप दोनों की बॉन्डिंग हमारे एडहेसिव से भी मज़बूत है! सालगिरह मुबारक 🎉",
        lines: [
          "आज पहले केक, साइट बाद में!",
          "साल भर की मेहनत के लिए दिल से शुक्रिया।",
          "ऐसे ही साथ मिलकर धमाल करते रहेंगे।",
        ],
        close: "— नटवर और कामधेनु टीम",
      },
    },
    मराठी: {
      Formal: {
        greet: (n) => `नमस्कार ${n} जी,`,
        plain: "नमस्कार,",
        wish: "वाढदिवसाच्या हार्दिक शुभेच्छा.",
        anniversary: "आपणा दोघांना लग्नाच्या वाढदिवसाच्या हार्दिक शुभेच्छा.",
        lines: [
          "येणारे वर्ष आपल्याला उत्तम आरोग्य, आनंद आणि नवे यश घेऊन येवो.",
          "आपल्यासोबत काम करणे ही आमच्यासाठी अभिमानाची गोष्ट आहे.",
          "पुढेही आपण मिळून असेच उत्तम प्रकल्प उभे करू.",
        ],
        close: formalMr,
      },
      Friendly: {
        greet: (n, c) => (c ? `नमस्कार ${n},` : `नमस्कार ${n} भाऊ,`),
        plain: "नमस्कार,",
        wish: "वाढदिवसाच्या खूप खूप शुभेच्छा! 🎂",
        anniversary: "दोघांनाही लग्नाच्या वाढदिवसाच्या खूप शुभेच्छा!",
        lines: [
          "आजचा दिवस कुटुंबासोबत छान साजरा करा.",
          "साइटवर नेहमी साथ दिल्याबद्दल धन्यवाद.",
          "येणारे वर्ष अजून छान जावो.",
        ],
        close: "तुमचा,\nनटवर",
      },
      Playful: {
        greet: (n, c) => (c ? `अरे ${n}!` : `अरे ${n} भाऊ!`),
        plain: "अरे भाऊ!",
        wish: "अजून एक वर्ष मजबूत, अगदी आमच्या अ‍ॅडहेसिवसारखं! वाढदिवसाच्या शुभेच्छा 🎉",
        anniversary: "तुमचं बॉण्डिंग आमच्या अ‍ॅडहेसिवपेक्षाही मजबूत! शुभेच्छा 🎉",
        lines: [
          "आज आधी केक, साइट नंतर!",
          "वर्षभराच्या मेहनतीसाठी मनापासून धन्यवाद.",
          "असेच सोबत धमाल करत राहू.",
        ],
        close: "— नटवर आणि कामधेनु टीम",
      },
    },
  },
  festival: {
    English: {
      Formal: {
        greet: (n) => `Namaste ${n} ji,`,
        plain: "Namaste,",
        wish: "Wishing you and your family a very happy Diwali.",
        lines: [
          "May this festival of lights bring prosperity, good health and happiness to your home.",
          "Thank you for your trust and partnership through the year.",
          "We look forward to many more successful projects together.",
        ],
        close: formalEn,
      },
      Friendly: {
        greet: (n) => `Hi ${n} bhai,`,
        plain: "Hi there,",
        wish: "Happy Diwali to you and your family! 🪔",
        lines: [
          "Hope your home is full of light, sweets and good company.",
          "Thanks for being such a great partner this year.",
          "Here’s to an even brighter year ahead.",
        ],
        close: "Cheers,\nNatwar",
      },
      Playful: {
        greet: (n) => `Arre ${n} bhai!`,
        plain: "Hey!",
        wish: "Happy Diwali! May your year sparkle brighter than the phuljhadis 🎆",
        lines: [
          "Go easy on the kaju katli (or don’t!).",
          "Thanks for a fantastic year on site together.",
          "Let’s make next year even bigger.",
        ],
        close: "— Natwar & the Kamdhenu team",
      },
    },
    Hinglish: {
      Formal: {
        greet: (n) => `Namaste ${n} ji,`,
        plain: "Namaste,",
        wish: "Aapko aur aapke parivaar ko Diwali ki hardik shubhkamnayein.",
        lines: [
          "Roshni ka yeh tyohaar aapke ghar mein sukh, samriddhi aur achhi sehat laaye.",
          "Saal bhar ke vishwas aur saath ke liye dhanyavaad.",
          "Aane wale saal mein bhi milkar aur bade projects karenge.",
        ],
        close: formalHinglish,
      },
      Friendly: {
        greet: (n) => `Hello ${n} bhai,`,
        plain: "Hello,",
        wish: "Aapko aur poori family ko Happy Diwali! 🪔",
        lines: [
          "Ghar roshni, mithai aur khushiyon se bhara rahe.",
          "Is saal ke saath ke liye bahut shukriya.",
          "Agla saal aur bhi roshan ho.",
        ],
        close: "Aapka,\nNatwar",
      },
      Playful: {
        greet: (n) => `Arre ${n} bhai!`,
        plain: "Arre bhai!",
        wish: "Happy Diwali! Aapka saal phuljhadiyon se bhi zyada chamke 🎆",
        lines: [
          "Kaju katli thodi kam khaana… ya bilkul mat sochna!",
          "Saal bhar site par saath dene ke liye shukriya.",
          "Agle saal aur bada dhamaal karenge.",
        ],
        close: "— Natwar aur Kamdhenu team",
      },
    },
    हिंदी: {
      Formal: {
        greet: (n) => `नमस्ते ${n} जी,`,
        plain: "नमस्ते,",
        wish: "आपको और आपके परिवार को दीपावली की हार्दिक शुभकामनाएँ।",
        lines: [
          "रोशनी का यह पर्व आपके घर में सुख, समृद्धि और अच्छा स्वास्थ्य लाए।",
          "वर्ष भर के विश्वास और साथ के लिए धन्यवाद।",
          "आने वाले वर्ष में भी हम मिलकर और बड़े प्रोजेक्ट करेंगे।",
        ],
        close: formalHi,
      },
      Friendly: {
        greet: (n) => `नमस्ते ${n} भाई,`,
        plain: "नमस्ते,",
        wish: "आपको और पूरे परिवार को दिवाली मुबारक! 🪔",
        lines: [
          "घर रोशनी, मिठाई और खुशियों से भरा रहे।",
          "इस साल साथ देने के लिए बहुत शुक्रिया।",
          "अगला साल और भी रोशन हो।",
        ],
        close: "आपका,\nनटवर",
      },
      Playful: {
        greet: (n) => `अरे ${n} भाई!`,
        plain: "अरे भाई!",
        wish: "दिवाली मुबारक! आपका साल फुलझड़ियों से भी ज़्यादा चमके 🎆",
        lines: [
          "काजू कतली थोड़ी कम खाना… या बिल्कुल मत सोचना!",
          "साल भर साइट पर साथ देने के लिए शुक्रिया।",
          "अगले साल और बड़ा धमाल करेंगे।",
        ],
        close: "— नटवर और कामधेनु टीम",
      },
    },
    मराठी: {
      Formal: {
        greet: (n) => `नमस्कार ${n} जी,`,
        plain: "नमस्कार,",
        wish: "आपणास व आपल्या कुटुंबियांना दीपावलीच्या हार्दिक शुभेच्छा.",
        lines: [
          "हा प्रकाशाचा सण आपल्या घरी सुख, समृद्धी आणि आरोग्य घेऊन येवो.",
          "वर्षभराच्या विश्वासाबद्दल आणि साथीबद्दल धन्यवाद.",
          "येणाऱ्या वर्षातही आपण मिळून मोठे प्रकल्प करू.",
        ],
        close: formalMr,
      },
      Friendly: {
        greet: (n) => `नमस्कार ${n} भाऊ,`,
        plain: "नमस्कार,",
        wish: "तुम्हाला आणि कुटुंबाला दिवाळीच्या खूप शुभेच्छा! 🪔",
        lines: [
          "घर प्रकाश, फराळ आणि आनंदाने भरून जावो.",
          "या वर्षी साथ दिल्याबद्दल खूप धन्यवाद.",
          "पुढचं वर्ष अजून उजळ जावो.",
        ],
        close: "तुमचा,\nनटवर",
      },
      Playful: {
        greet: (n) => `अरे ${n} भाऊ!`,
        plain: "अरे भाऊ!",
        wish: "दिवाळीच्या शुभेच्छा! तुमचं वर्ष फुलबाज्यांपेक्षाही जास्त चमकू दे 🎆",
        lines: [
          "चकल्या थोड्या कमी खा… किंवा अजिबात विचार करू नका!",
          "वर्षभर साइटवर साथ दिल्याबद्दल धन्यवाद.",
          "पुढच्या वर्षी अजून मोठी धमाल करू.",
        ],
        close: "— नटवर आणि कामधेनु टीम",
      },
    },
  },
};

/**
 * Builds the message from the selected options. An empty `name` with the
 * "With name" greeting produces a `{name}` placeholder for bulk messages.
 */
export function composeMessage(
  kind: Kind,
  options: MessageOptionsValue,
  name: string,
) {
  const o = normalizeOptions(options);
  const c = copy[kind][o.language][o.tone as keyof Tones];
  const couple = kind === "birthday" && name.includes("&");
  const shown =
    o.type === "Without name" ? "" : name ? firstNames(name) : "{name}";
  const greeting = shown ? c.greet(shown, couple) : c.plain;
  const wish = couple && c.anniversary ? c.anniversary : c.wish;
  const [first, second, third] = c.lines;
  if (o.length === "Short") return `${greeting}\n\n${wish} ${first}`;
  const body =
    o.length === "Long" ? [wish, first, second, third] : [wish, first, second];
  return `${greeting}\n\n${body.join(" ")}\n\n${c.close}`;
}

export const NAME_TOKEN = "{name}";
