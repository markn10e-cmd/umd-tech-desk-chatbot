"use strict";

const article = (id) => "https://itsupport.umd.edu/itsupport/?id=kb_article_view&sysparm_article=" + id;
const guide = (label, url) => ({ label, url });

const guides = {
  wifi: guide("UMD IT · Connect to eduroam", article("KB0011963")),
  wifiMac: guide("UMD IT · eduroam on macOS", article("KB0018549")),
  wifiWindows: guide("UMD IT · eduroam on Windows", article("KB0018558")),
  wifiIOS: guide("UMD IT · eduroam on iPhone or iPad", article("KB0018559")),
  wifiAndroid: guide("UMD IT · eduroam on Android", article("KB0018590")),
  wifiChromeOS: guide("UMD IT · eduroam on Chromebook", article("KB0018573")),
  wifiLinux: guide("UMD IT · eduroam on Linux", article("KB0020845")),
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
  mail: guide("UMD IT · TERPmail frequently asked questions", article("KB0016507")),
  mailReset: guide("UMD IT · Reset your TERPmail passphrase", article("KB0016504")),
  vpn: guide("UMD IT · Install and connect to GlobalProtect VPN", article("KB0016076")),
  vpnLogin: guide("UMD IT · GlobalProtect browser sign-in", article("KB0017111")),
  vpnError: guide("UMD IT · GlobalProtect service error on Windows", article("KB0018924")),
  zoomAudio: guide("UMD IT · Test your Zoom speaker and microphone", article("KB0016194")),
  zoomLogin: guide("UMD IT · Sign in to Zoom", article("KB0015459")),
  zoomCourse: guide("UMD IT · Student guide to Zoom", article("KB0015394")),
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
  mail: {
    label: "TERPmail", icon: "mail",
    question: "Can you open your TERPmail inbox, or are you stuck at the Google sign-in screen?",
    choices: [
      ["mailLogin", "I need to open my student inbox"],
      ["mailReset", "My TERPmail passphrase isn’t working"],
      ["mailNew", "I’m new and can’t find my TERPmail account"]
    ]
  },
  vpn: {
    label: "Campus VPN", icon: "vpn",
    question: "Are you setting up GlobalProtect, stuck at sign-in, or seeing an error in the app?",
    choices: [
      ["vpnInstall", "I need to set up the VPN"],
      ["vpnBrowser", "The browser sign-in is stuck"],
      ["vpnService", "Windows says it could not connect to the GlobalProtect service"]
    ]
  },
  zoom: {
    label: "Zoom", icon: "zoom",
    question: "Is the problem with audio, signing in, or finding a class meeting?",
    choices: [
      ["zoomAudio", "I can’t hear anyone or they can’t hear me"],
      ["zoomLogin", "I need to sign in to UMD Zoom"],
      ["zoomCourse", "I can’t find the class meeting"]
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
  printAnother: {
    title: "Release the job at a different library printer",
    steps: [
      "If your job appears in the queue but this printer won’t print it, move to another available UMD Libraries print station.",
      "Use your UMD ID and select the existing job. The library printers share a queue, so try the existing job before sending another copy."
    ],
    sources: [guides.print]
  },
  wifiConnection: {
    title: "Get online before running SecureW2",
    steps: [
      "Use umd-guest or a phone hotspot so your device can load the setup page.",
      "Open the UMD guide for your operating system and rerun SecureW2. Note the point at which it stops if setup still fails."
    ],
    sources: [guides.wifi]
  },
  duoOptions: {
    title: "Check for another enrolled Duo method",
    steps: [
      "On the Duo sign-in screen, open Other options and check whether you have an enrolled device or phone option available.",
      "If a method works, use it to sign in and update your devices under My Security. If you’re locked out of every method, contact the Service Desk."
    ],
    sources: [guides.duo, guides.contact]
  },
  canvasEnrollment: {
    title: "Check course publication and enrollment",
    steps: [
      "If the course is unpublished in All Courses, ask your instructor when it will be available.",
      "If the course is absent from All Courses and you registered recently, allow time for enrollment to sync and confirm your registration. Mention the course and when you added it if you contact support."
    ],
    sources: [guides.courses]
  },
  mailLogin: {
    title: "Open your TERPmail inbox using your student address",
    steps: [
      "Open the TERPmail website and select the sign-in option.",
      "If Google opens a personal account, use its account chooser to add your full @terpmail.umd.edu address.",
      "Enter your TERPmail passphrase in Google’s sign-in page."
    ],
    action: guide("Open TERPmail", "https://terpmail.umd.edu/"),
    sources: [guides.mail]
  },
  mailReset: {
    title: "Reset the TERPmail passphrase",
    steps: [
      "Open the My Passwords page linked in the UMD guide and authenticate with your Directory ID.",
      "Choose the reset option for TERPmail and set a new passphrase. Then try your full TERPmail address and the new passphrase again."
    ],
    sources: [guides.mailReset]
  },
  mailNew: {
    title: "Check whether your student inbox has been created",
    steps: [
      "UMD creates TERPmail after you register for at least one class and your Directory ID is established.",
      "If both are in place, use the TERPmail site to set your initial passphrase. If your account is still unavailable, contact the Service Desk."
    ],
    sources: [guides.mail, guides.mailReset]
  },
  vpnInstall: {
    title: "Set up GlobalProtect with the UMD portal",
    steps: [
      "Follow the installation section in UMD’s guide for your device.",
      "Open GlobalProtect and enter access.umd.edu as the portal.",
      "Connect, then sign in through UMD’s sign-in page and complete Duo if prompted."
    ],
    sources: [guides.vpn]
  },
  vpnBrowser: {
    title: "Finish GlobalProtect sign-in in your browser",
    steps: [
      "Select Connect in GlobalProtect and look for the UMD sign-in page in your default browser.",
      "Complete sign-in and Duo. When the browser offers to open GlobalProtect, accept the prompt so the app can finish connecting."
    ],
    sources: [guides.vpnLogin, guides.vpn]
  },
  vpnService: {
    title: "Check UMD’s guide for the Windows GlobalProtect service error",
    steps: [
      "Confirm the message says GlobalProtect could not connect to its service. If you see a different error, note the exact message.",
      "Use the matching UMD guide’s steps if you can manage services on this computer. Contact the Service Desk if you lack access or the error persists."
    ],
    sources: [guides.vpnError, guides.contact]
  },
  zoomAudio: {
    title: "Test the speaker and microphone in Zoom",
    steps: [
      "If Zoom asks you to join audio, select the computer audio option.",
      "Open the menu next to the audio control and run the speaker and microphone test.",
      "Select the headset, speaker, or microphone you want to use. If other people can’t hear you, also check that you’re unmuted."
    ],
    sources: [guides.zoomAudio]
  },
  zoomLogin: {
    title: "Sign in to Zoom with the UMD account",
    steps: [
      "Open the UMD Zoom portal and select Sign in.",
      "In the desktop app, select the SSO option and enter umd as your organization domain. Complete the UMD sign-in prompts."
    ],
    action: guide("Open UMD Zoom", "https://umd.zoom.us/"),
    sources: [guides.zoomLogin]
  },
  zoomCourse: {
    title: "Look for your Zoom meeting inside the Canvas course",
    steps: [
      "Open the course in ELMS-Canvas and check its Zoom area for the scheduled meeting.",
      "If you don’t see it, look for the link your instructor shared or ask them where the meeting is posted."
    ],
    sources: [guides.zoomCourse]
  },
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

const printQueueQuestion = "What did you see at the print station?";

const printQueueAnswers = [
  {
    label: "Job is listed",
    steps: [
      "Check the box beside your job and press Print.",
      "If you can see the job but this printer is jammed or unavailable, use a different UMD Libraries print station. The library printers share a queue."
    ],
    source: guides.print
  },
  {
    label: "Card or balance error",
    steps: [
      "Open the Terrapin Express guide and check that your account is active and funded.",
      "Use the UMD ID tied to that account at the print station, then look for the existing job before sending another copy."
    ],
    source: guides.funds
  }
];

function printQueueWalkthrough(location, quick) {
  return {
    quick,
    steps: [
      "At an available UMD Libraries print station, swipe the UMD ID linked to your Terrapin Express account.",
      "Look for the job name you entered when you sent the document. If you see a different person’s job, leave it alone."
    ],
    question: printQueueQuestion,
    answers: [
      printQueueAnswers[0],
      {
        label: "Job is missing",
        steps: [
          "Open the document " + location + ". Select the library printer and give the job a name you’ll recognize.",
          "Return to the print station, swipe your UMD ID, select that job, and press Print. If it still doesn’t appear, tell me what happened when you sent it."
        ],
        source: guides.print
      },
      printQueueAnswers[1]
    ]
  };
}

const wifiDeviceAnswers = [
  {
    label: "Mac",
    steps: [
      "Open the UMD macOS guide below. Follow its setup link and download the SecureW2 mobile configuration profile.",
      "Open the downloaded profile. In System Settings, go to Device Management and open Profiles. Select the UMD eduroam profile and complete the installation prompts.",
      "On campus, open the Wi-Fi menu and select eduroam. If the profile isn’t listed, use the screenshots in the UMD guide to check where setup stopped."
    ],
    source: guides.wifiMac
  },
  {
    label: "Windows",
    steps: [
      "Open the UMD Windows guide below. Follow its setup link, download the SecureW2 installer, and open it from Downloads.",
      "Complete the installer prompts. When UMD’s sign-in page opens, authenticate with your Directory ID. Wait for setup to finish.",
      "Open the Wi-Fi list on the taskbar, select eduroam, and select Connect. If the installer asks for administrator access you don’t have, contact the Service Desk."
    ],
    source: guides.wifiWindows
  },
  {
    label: "iPhone or iPad",
    steps: [
      "Open the UMD iPhone and iPad guide below in Safari and use its setup link to sign in and download the profile.",
      "Open Settings, tap Profile Downloaded, and follow the prompts to install the UMD profile. Your device may ask for its passcode.",
      "In Settings, open Wi-Fi and tap eduroam. If you don’t see Profile Downloaded, check that Safari finished the download."
    ],
    source: guides.wifiIOS
  },
  {
    label: "Android",
    steps: [
      "Use the UMD Android guide below to open SecureW2 in Google Play. Install the app, open it, and sign in through UMD.",
      "Follow the prompts and save the network when prompted.",
      "In Settings, open Network & internet, then Internet. Check that eduroam shows as connected, or tap it to connect."
    ],
    source: guides.wifiAndroid
  },
  {
    label: "Chromebook",
    steps: [
      "Use the setup link in UMD’s Chromebook guide and follow its Chrome Web Store instructions for the setup extension.",
      "Return to the setup page, sign in through UMD, and download SecureW2.onc. Use the Import ONC File control shown in the guide to select the downloaded file.",
      "On campus, open the Chromebook Wi-Fi list and select eduroam."
    ],
    source: guides.wifiChromeOS
  },
  {
    label: "Linux",
    steps: [
      "Open the Linux guide below. Select Linux on UMD’s network setup page and download the SecureW2 joining script from the guide.",
      "Follow the guide’s terminal instructions from the download directory, then complete the setup prompts.",
      "On campus, select eduroam in your network settings. If the script stops, tell me the error it shows."
    ],
    source: guides.wifiLinux
  }
];

const wifiWalkthrough = {
  quick: "Get online using umd-guest, cellular data, or a hotspot so you can open UMD’s SecureW2 setup.",
  steps: ["Use that connection to open the setup guide. Select your device below for the next steps."],
  question: "Which device are you connecting to eduroam?",
  answers: wifiDeviceAnswers
};

const duoWalkthrough = {
  quick: "Check whether you still have a working Duo device or another enrolled way to verify your sign-in.",
  steps: [
    "If you’re setting up a new phone, install Duo Mobile from your phone’s app store.",
    "When you reach the UMD Duo prompt, open Other options if you need to see the verification methods available to you."
  ],
  question: "Can you still verify your Duo sign-in?",
  answers: [
    {
      label: "Yes, I have a working method",
      steps: [
        "Open UMD Account Management and sign in with the method that still works.",
        "Open My Security. Under Duo Devices, choose Add a device, enter the phone’s details, and submit.",
        "Follow the activation prompts on your new phone. Check that you can verify with it before removing your old device."
      ],
      source: guides.duo
    },
    {
      label: "Same number and I see Phone call",
      steps: [
        "From the Duo prompt, open Other options and choose Manage devices.",
        "Select Phone call to verify with your enrolled number, then choose I have a new phone for that device.",
        "Follow the activation instructions. If Phone call isn’t available, use the Service Desk option."
      ],
      source: guides.newPhone
    },
    {
      label: "No working verification method",
      steps: [
        "If you can’t use any method in Other options, contact the UMD IT Service Desk to recover access.",
        "Tell them whether you replaced or lost the phone and whether you kept the same number. Keep passwords and verification codes out of the chat and support summary."
      ],
      source: guides.contact
    }
  ]
};

const libraryComputer = "on a library computer";
const walkthroughs = {
  mckeldin: printQueueWalkthrough("on a second-floor desktop at McKeldin", "Check the print queue before sending the document again."),
  release: printQueueWalkthrough(libraryComputer, "Check whether your job is already waiting at the print station."),
  printAnother: printQueueWalkthrough(libraryComputer, "If your job is listed but this printer won’t print it, try another library print station."),
  firstPrint: {
    ...printQueueWalkthrough(libraryComputer, "Open your document on a library computer and give the print job a name you’ll recognize."),
    steps: [
      "Sign in to a library computer with your Directory ID and open your document.",
      "Send the document to the library printer. Enter a recognizable job name when prompted.",
      "At the print station, swipe your UMD ID and look for that job name."
    ]
  },
  funds: {
    quick: "Check that your Terrapin Express account is active and has funds.",
    steps: [
      "Use the UMD Libraries guide below to open Terrapin Express and check your balance.",
      "If needed, follow the guide to activate the account or add funds.",
      "At the print station, swipe the UMD ID tied to the account. If the original job is still listed, select it and press Print."
    ]
  },
  setup: wifiWalkthrough,
  reconnect: {
    ...wifiWalkthrough,
    quick: "Forget the saved eduroam network and use SecureW2 to reconnect.",
    steps: [
      "In your device’s Wi-Fi settings, find the saved eduroam network and choose the option to forget it. If it isn’t listed, continue with setup.",
      "Connect temporarily through umd-guest or a hotspot. Select your device below to get the SecureW2 steps."
    ]
  },
  wifiConnection: wifiWalkthrough,
  samePhone: duoWalkthrough,
  addDevice: duoWalkthrough,
  noDuo: duoWalkthrough,
  duoOptions: duoWalkthrough
};

const categoryRules = {
  printing: [[/\bprint(?:s|er|ers|ing|ed)?\b|\bpharos\b|\bterrapin express\b/, 5], [/\bprint job\b|\brelease station\b|\bmckeldin\b/, 3]],
  wifi: [[/\beduroam\b|\bwi[ -]?fi\b|\bwireless\b|\bsecurew2\b/, 6], [/\binternet\b|\bnetwork\b|\bhotspot\b|\bgets? online\b/, 3]],
  account: [[/\bpassphrase\b|\bpassword\b|\bdirectory id\b/, 5], [/\baccount\b|\bsign[ -]?in\b|\blog[ -]?in\b|\blocked out\b/, 2]],
  duo: [[/\bduo\b|\bmfa\b|\b2fa\b|\b(?:two|multi)[ -]factor\b/, 8], [/\bnew phone\b|\bpush notification\b/, 3]],
  canvas: [[/\bcanvas\b|\belms\b/, 6], [/\bmissing (?:class|course|assignment)\b|\bcourse dashboard\b/, 5], [/\bassignment\b|\bcourse\b|\bquiz\b/, 2]],
  mail: [[/\bterp[ -]?mail\b|\bgmail\b|\b(?:student|campus|umd|school) (?:e-?mail|inbox)\b/, 9], [/\binbox\b|\bgoogle account\b/, 3]],
  vpn: [[/\bvpn\b|\bglobal[ -]?protect\b|\baccess\.umd\.edu\b/, 9], [/\bremote access\b|\boff[- ]campus\b/, 2]],
  zoom: [[/\bzoom\b|\b(?:video|online) meeting\b/, 9], [/\bmicrophone\b|\bspeaker\b|\bno audio\b|\b(?:can.t|cannot) hear\b/, 3]]
};

function rankTopics(description) {
  const text = description.toLowerCase();
  return Object.entries(categoryRules)
    .map(([topic, rules]) => [topic, rules.reduce((score, [pattern, weight]) => score + (pattern.test(text) ? weight : 0), 0)])
    .filter(([, score]) => score >= 3)
    .sort((a, b) => b[1] - a[1]);
}

const alternativeChoices = {
  printing: [
    ["printAnother", "I see the job, but the printer won’t print it"],
    ["funds", "The printer rejected my card or balance"],
    ["release", "The job is missing from the queue"]
  ],
  wifi: [
    ["wifiConnection", "I can’t get online to run SecureW2"],
    ["reconnect", "The saved network still won’t connect"],
    ["outage", "Other people nearby are also offline"]
  ],
  account: [["locked", "I can’t verify with my recovery method"]],
  duo: [["duoOptions", "Check for another Duo method"]],
  canvas: [["canvasEnrollment", "The course is missing or unpublished in All Courses"]],
  mail: [["mailReset", "My TERPmail passphrase isn’t working"], ["mailNew", "I still can’t find my inbox"]],
  vpn: [["vpnBrowser", "The browser is stuck during sign-in"], ["vpnService", "I see the Windows GlobalProtect service error"]],
  zoom: [["zoomAudio", "I’m connected, but audio isn’t working"], ["zoomLogin", "I’m stuck signing in"], ["zoomCourse", "I can’t find the meeting"]]
};

function nextChoices(topic, suggested) {
  const related = alternativeChoices[topic] || [];
  const alreadyChecked = new Set(suggested);
  if (alreadyChecked.has("mckeldin")) alreadyChecked.add("release");
  return related.filter(([id]) => !alreadyChecked.has(id));
}

function matchDetail(topic, detail, initial, retry = false) {
  const text = detail.toLowerCase();
  const context = initial.toLowerCase() + " " + text;
  switch (topic) {
    case "printing":
      if (/balance|no funds|insufficient|terrapin express|rejected.*card|card.*(?:work|declin)/.test(text)) return "funds";
      if (retry && !/not (?:visible|there|listed|showing)|can.t see|cannot see|missing/.test(text) && /(?:see|listed|visible|shows? up).*(?:job|document)|(?:job|document).*(?:there|visible|shows? up|listed)|printer.*(?:jam|offline|error)|another printer/.test(text)) return "printAnother";
      if (/nothing (?:printed|came out)|(?:won.t|didn.t|doesn.t) print|missing|no (?:job|pages?)|not (?:printing|showing)|sent (?:it|the|my)|stuck|release/.test(text)) {
        return /mckeldin|terrapin learning commons|\btlc\b/.test(context) ? "mckeldin" : "release";
      }
      if (/how (?:do|can) i print|first time|need to print/.test(text)) return "firstPrint";
      break;
    case "wifi":
      if (/can.t get online|no (?:internet|connection)|can.t (?:open|load|run|download).*securew2/.test(text)) return "wifiConnection";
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
      if (retry && /other options|no (?:push|notification)|never (?:got|received)|won.t send/.test(text)) return "duoOptions";
      if (/same (?:phone )?number|kept (?:my|the) number/.test(text)) return "samePhone";
      if (/no (?:other |backup )?(?:device|method)|lost|locked out|(?:can.t|cannot) (?:verify|use|approve)/.test(text)) return "noDuo";
      if (/another|backup|still (?:use|have|verify)|old phone works/.test(text)) return "addDevice";
      break;
    case "canvas":
      if (/unpublished|just (?:added|registered)|(?:missing|absent|not listed).*all courses/.test(text)) return "canvasEnrollment";
      if (/sign[ -]?in|log[ -]?in/.test(text)) return "loginCanvas";
      if (/assignment|quiz|page/.test(text)) return "missingItem";
      if (/course|class|dashboard/.test(text)) return "missingCourse";
      break;
    case "mail":
      if (/passphrase|password|credentials/.test(text)) return "mailReset";
      if (/new student|just registered|(?:no|missing) account|account.*(?:exist|created)|first (?:semester|year)/.test(text)) return "mailNew";
      if (/sign[ -]?in|log[ -]?in|inbox|personal|open|access/.test(text)) return "mailLogin";
      break;
    case "vpn":
      if (/connect to (?:the )?globalprotect service|service.*(?:error|running)|pangps/.test(text)) return "vpnService";
      if (/browser|sso|cas|sign[ -]?in|log[ -]?in|after duo/.test(text)) return "vpnBrowser";
      if (/install|set[ -]?up|first time|portal/.test(text)) return "vpnInstall";
      break;
    case "zoom":
      if (/audio|mic(?:rophone)?\b|speaker|hear|sound|headset|mute/.test(text)) return "zoomAudio";
      if (/sign[ -]?in|log[ -]?in|sso|wrong account/.test(text)) return "zoomLogin";
      if (/meeting|class|canvas|link/.test(text)) return "zoomCourse";
  }
  return null;
}

if (typeof module !== "undefined") module.exports = { rankTopics, matchDetail, nextChoices, topics, guides, fixes, walkthroughs };
