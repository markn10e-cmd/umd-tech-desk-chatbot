"use strict";

const article = (id) => "https://itsupport.umd.edu/itsupport/?id=kb_article_view&sysparm_article=" + id;
const guide = (label, url) => ({ label, url });

const guides = {
  wifi: guide("UMD IT · Connect to eduroam", article("KB0011963")),
  reconnect: guide("UMD Engineering IT · Troubleshoot eduroam", "https://ask.eng.umd.edu/108840"),
  print: guide("UMD Libraries · How do I print?", "https://umd.libanswers.com/faq/66289"),
  floor: guide("UMD Registrar · McKeldin second-floor facilities", "https://registrar.umd.edu/sites/default/files/2025-03/reg-guide-2025-26.pdf#page=31"),
  funds: guide("UMD Libraries · Add funds to Terrapin Express", "https://umd.libanswers.com/faq/66177"),
  password: guide("UMD IT · Account management and passphrase reset", article("KB0020688")),
  duo: guide("UMD IT · Manage your Duo devices", article("KB0013403")),
  newPhone: guide("UMD IT · Reactivate Duo on a new phone", article("KB0013680")),
  courses: guide("UMD IT · Find your ELMS-Canvas course", article("KB0010359")),
  canvasLogin: guide("UMD IT · Log in to ELMS-Canvas", article("KB0011416")),
  canvasItem: guide("UMD IT · ELMS-Canvas student reminders", article("KB0019122")),
  contact: guide("UMD IT · Service Desk", "https://itsupport.umd.edu/itsupport"),
  alerts: guide("UMD IT · Service status", "https://itsupport.umd.edu/itsupport?id=services_status")
};

const topics = {
  printing: {
    label: "Printing", icon: "print",
    question: "Which printer were you using, and what happened when you tried?",
    choices: [
      ["mckeldin", "McKeldin · I sent it, but nothing printed"],
      ["release", "Another library · My job didn’t print"],
      ["funds", "My card or print balance isn’t working"],
      ["firstPrint", "I need to print from a library computer"]
    ]
  },
  wifi: {
    label: "Wi-Fi", icon: "wifi",
    question: "What happens when you try to connect to eduroam?",
    choices: [
      ["setup", "I’m connecting a device for the first time"],
      ["reconnect", "It used to work or keeps asking me to sign in"],
      ["outage", "Other people nearby are also offline"]
    ]
  },
  account: {
    label: "Account", icon: "user",
    question: "What’s stopping you from signing in to your UMD account?",
    choices: [
      ["reset", "I forgot my passphrase and have a recovery method"],
      ["locked", "I can’t access a verified recovery phone or email"],
      ["update", "I know my passphrase and want to change it"]
    ]
  },
  duo: {
    label: "Duo", icon: "shield",
    question: "Which of these best describes your Duo issue?",
    choices: [
      ["samePhone", "I got a new phone and kept the same number"],
      ["addDevice", "I can still verify with another Duo method"],
      ["noDuo", "I can’t use any of my Duo methods"]
    ]
  },
  canvas: {
    label: "ELMS-Canvas", icon: "book",
    question: "Where are you getting stuck in ELMS-Canvas?",
    choices: [
      ["missingCourse", "A course is missing from my dashboard"],
      ["loginCanvas", "I can’t sign in to ELMS-Canvas"],
      ["missingItem", "An assignment, quiz, or page is missing"]
    ]
  },
  other: {
    label: "Something else", icon: "more",
    question: "Which topic sounds closest to your issue?",
    choices: []
  }
};

const printSteps = [
  "Sign in to a library computer with your Directory ID and open the file you want to print.",
  "Send the file to the library printer and give the job a name you’ll recognize.",
  "At the print station, use your UMD ID with a funded Terrapin Express account, select your job, and release it."
];

const fixes = {
  mckeldin: {
    title: "Try a second-floor desktop at McKeldin",
    steps: [
      "At the print station, check whether the original job is still waiting. If it’s there, select it and release it.",
      "If the job is missing, open your document on a desktop in McKeldin’s second-floor Terrapin Learning Commons and send it again.",
      "Return to the print station with your UMD ID, find the new job, and release it."
    ],
    sources: [guides.print, guides.floor]
  },
  release: {
    title: "Check the library print release station",
    steps: [
      "Use your UMD ID at the print station and look for the job name you entered.",
      "If the job is listed, select and release it. If the job is missing, resend it from a library computer and try again."
    ],
    sources: [guides.print]
  },
  funds: {
    title: "Check your Terrapin Express balance",
    steps: [
      "Open the UMD Libraries guide to activate Terrapin Express or add funds to your account.",
      "Return to the print station and use the UMD ID linked to your funded account to release your job."
    ],
    sources: [guides.funds, guides.print]
  },
  firstPrint: { title: "Print from a library computer", steps: printSteps, sources: [guides.print] },
  setup: {
    title: "Set up eduroam with SecureW2",
    steps: [
      "Get online first. On campus, you can temporarily use umd-guest or use a phone hotspot.",
      "Open UMD’s eduroam guide and choose the instructions for your device. Install and run the SecureW2 setup tool.",
      "Use your UMD account when prompted, then connect to eduroam."
    ],
    sources: [guides.wifi]
  },
  reconnect: {
    title: "Remove the saved eduroam network and reconnect",
    steps: [
      "Open your device’s Wi-Fi settings and forget the saved eduroam network.",
      "Reconnect with SecureW2 using your device’s instructions in the UMD guide. Use umd-guest or another connection to get online during setup.",
      "If setup asks for a username, use your Directory ID followed by @umd.edu."
    ],
    sources: [guides.wifi, guides.reconnect]
  },
  outage: {
    title: "Check UMD’s service alerts",
    steps: [
      "Look for a wireless service alert that matches your building or area.",
      "If you can’t find one, note your building, room or floor, and when the issue started. Include those details when contacting the Service Desk."
    ],
    sources: [guides.alerts, guides.contact]
  },
  reset: {
    title: "Reset your Directory ID passphrase",
    steps: [
      "Open the official UMD Password Reset portal and enter your Directory ID.",
      "Choose your verified recovery phone or email and enter the verification code in the UMD portal.",
      "Set a new passphrase, then try signing in again."
    ],
    action: guide("Open UMD Password Reset", "https://account.umd.edu/kiosk/password/forgot"),
    sources: [guides.password]
  },
  locked: {
    title: "Get help recovering your UMD account",
    steps: [
      "If you can’t reach a verified recovery phone or email, contact the UMD IT Service Desk for account recovery.",
      "Tell them which UMD service you’re trying to access and what happened at sign-in. Keep passphrases and verification codes out of your summary."
    ],
    sources: [guides.password, guides.contact]
  },
  update: {
    title: "Change your passphrase in UMD Account Management",
    steps: [
      "Sign in to UMD Account Management and open My Passwords.",
      "Enter your current passphrase, then enter and confirm the new one. Select Reset to apply the change."
    ],
    sources: [guides.password]
  },
  samePhone: {
    title: "Reactivate Duo Mobile on your new phone",
    steps: [
      "Install Duo Mobile on the new phone. In UMD Account Management, open My Security and add the phone under Duo Devices if you can still verify your sign-in.",
      "If you can’t use your existing Duo method, follow the guide’s alternate sign-in steps using a phone call if that option is available.",
      "If the phone-call option is missing and you can’t otherwise verify, contact the Service Desk."
    ],
    sources: [guides.newPhone]
  },
  addDevice: {
    title: "Add your phone under My Security",
    steps: [
      "Sign in to UMD Account Management using your working Duo method.",
      "Open My Security, then select Add a device under Duo Devices.",
      "Enter the device details and follow the activation prompts."
    ],
    sources: [guides.duo]
  },
  noDuo: {
    title: "Get help restoring your Duo access",
    steps: [
      "At the Duo prompt, open Other options to check for an enrolled method you can still use.",
      "If none are available, contact the UMD IT Service Desk and explain that you can’t complete Duo verification."
    ],
    sources: [guides.duo, guides.contact]
  },
  missingCourse: {
    title: "Look for your class under All Courses",
    steps: [
      "Open ELMS-Canvas, select Courses, and open All Courses.",
      "If the course is published and listed, star it to show it on your dashboard. If it’s listed as unpublished, ask your instructor when it will open.",
      "If it’s missing and you just registered, allow time for enrollment to sync. Follow up with your instructor or the Service Desk if you still need help."
    ],
    sources: [guides.courses]
  },
  loginCanvas: {
    title: "Sign in with your UMD Directory ID",
    steps: [
      "Open elms.umd.edu and sign in with your Directory ID and passphrase.",
      "If you’re new to UMD, allow time for your Directory ID and course enrollment to be set up. If your passphrase or Duo is the issue, choose that topic for recovery steps."
    ],
    action: guide("Open ELMS-Canvas", "https://elms.umd.edu/"),
    sources: [guides.canvasLogin]
  },
  missingItem: {
    title: "Check whether your instructor published the item",
    steps: [
      "Open the course and check its Modules or Assignments area for the missing item.",
      "Ask your instructor whether the item has been published. Include the course name and the exact assignment, quiz, or page you’re trying to open."
    ],
    sources: [guides.canvasItem]
  }
};

const categoryRules = {
  printing: [[/\bprint(?:er|ers|ing|ed)?\b|\bpharos\b|\bterrapin express\b/, 5], [/\bprint job\b|\brelease station\b|\bmckeldin\b/, 3]],
  wifi: [[/\beduroam\b|\bwi[ -]?fi\b|\bwireless\b|\bsecurew2\b/, 6], [/\binternet\b|\bnetwork\b|\bhotspot\b/, 3]],
  account: [[/\bpassphrase\b|\bpassword\b|\bdirectory id\b/, 5], [/\baccount\b|\bsign[ -]?in\b|\blog[ -]?in\b|\blocked out\b/, 2]],
  duo: [[/\bduo\b|\bmfa\b|\b2fa\b|\b(?:two|multi)[ -]factor\b/, 8], [/\bnew phone\b|\bpush notification\b/, 3]],
  canvas: [[/\bcanvas\b|\belms\b/, 6], [/\bmissing (?:class|course|assignment)\b|\bcourse dashboard\b/, 5], [/\bassignment\b|\bcourse\b|\bquiz\b/, 2]]
};

function classify(description) {
  const options = Object.entries(categoryRules).map(([topic, rules]) => [
    topic, rules.reduce((score, [pattern, weight]) => score + (pattern.test(description.toLowerCase()) ? weight : 0), 0)
  ]);
  options.sort((a, b) => b[1] - a[1]);
  return options[0][1] > options[1][1] ? options[0][0] : "other";
}

function matchDetail(topic, detail, initial) {
  const text = detail.toLowerCase();
  const context = initial.toLowerCase() + " " + text;
  switch (topic) {
    case "printing":
      if (/balance|no funds|insufficient|terrapin express|rejected.*card|card.*(?:work|declin)/.test(text)) return "funds";
      if (/nothing (?:printed|came out)|(?:won.t|didn.t|doesn.t) print|missing|no (?:job|pages?)|not (?:printing|showing)|sent (?:it|the|my)|stuck|release/.test(text)) {
        return /mckeldin|terrapin learning commons|\btlc\b/.test(context) ? "mckeldin" : "release";
      }
      if (/how (?:do|can) i print|first time|need to print/.test(text)) return "firstPrint";
      break;
    case "wifi":
      if (/everyone|other (?:people|devices|students)|whole (?:floor|building)|outage|all of us/.test(text)) return "outage";
      if (/first time|new (?:phone|laptop|device)|set(?:ting)? up|never connected/.test(text)) return "setup";
      if (/used to|keeps|again|drop|stop|changed|previously|before/.test(text)) return "reconnect";
      break;
    case "account":
      if (/no (?:recovery|verified)|(?:can.t|cannot|don.t) (?:access|use|have|reach).*(?:phone|email|recovery)/.test(text)) return "locked";
      if (/know my|want to change|update my/.test(text)) return "update";
      if (/forgot|recovery|reset|verified/.test(text)) return "reset";
      break;
    case "duo":
      if (/same (?:phone )?number|kept (?:my|the) number/.test(text)) return "samePhone";
      if (/no (?:other |backup )?(?:device|method)|lost|locked out|(?:can.t|cannot) (?:verify|use|approve)/.test(text)) return "noDuo";
      if (/another|backup|still (?:use|have|verify)|old phone works/.test(text)) return "addDevice";
      break;
    case "canvas":
      if (/sign[ -]?in|log[ -]?in/.test(text)) return "loginCanvas";
      if (/assignment|quiz|page/.test(text)) return "missingItem";
      if (/course|class|dashboard/.test(text)) return "missingCourse";
  }
  return null;
}

if (typeof module !== "undefined") module.exports = { classify, matchDetail, topics, guides, fixes };
