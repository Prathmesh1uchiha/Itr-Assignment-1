const learnData = [
  {
    title: "🔐 Phishing",
    description: "Learn how phishing attacks work and how to avoid them.",
    content: {
      what: "Phishing is a cyberattack where attackers impersonate trusted organizations to steal sensitive information such as passwords, OTPs, or banking details.",

      signs: [
        "Urgent or threatening messages",
        "Fake login pages",
        "Suspicious links",
        "Unknown sender",
        "Grammar and spelling mistakes"
      ],

      prevention: [
        "Always verify the website URL",
        "Enable Multi-Factor Authentication",
        "Never share passwords",
        "Hover over links before clicking",
        "Use trusted antivirus software"
      ]
    }
  },

  {
    title: "🔑 Password Security",
    description: "Protect your accounts with strong passwords.",
    content: {
      what: "Strong passwords reduce the chance of unauthorized access.",

      signs: [
        "Weak passwords are easy to guess",
        "Reusing passwords increases risk",
        "Sharing passwords is unsafe"
      ],

      prevention: [
        "Use at least 12 characters",
        "Use upper & lowercase letters",
        "Include numbers and symbols",
        "Use a password manager",
        "Enable MFA"
      ]
    }
  },

  {
    title: "🌐 Safe Browsing",
    description: "Browse the internet safely.",
    content: {
      what: "Safe browsing helps protect your personal information online.",

      signs: [
        "Website doesn't use HTTPS",
        "Too many pop-ups",
        "Unexpected downloads",
        "Suspicious advertisements"
      ],

      prevention: [
        "Visit trusted websites",
        "Keep your browser updated",
        "Avoid clicking unknown links",
        "Download software from official websites"
      ]
    }
  },

  {
    title: "📧 Email Security",
    description: "Recognize malicious emails.",
    content: {
      what: "Cybercriminals often use emails to spread malware or steal credentials.",

      signs: [
        "Unknown sender",
        "Unexpected attachment",
        "Requests for personal information",
        "Suspicious links"
      ],

      prevention: [
        "Verify the sender",
        "Don't open unknown attachments",
        "Check links carefully",
        "Report suspicious emails"
      ]
    }
  },

  {
    title: "🛡 Malware & Ransomware",
    description: "Understand common malware threats.",
    content: {
      what: "Malware is malicious software designed to damage or steal data.",

      signs: [
        "Slow computer",
        "Unexpected pop-ups",
        "Files encrypted",
        "Unknown software installed"
      ],

      prevention: [
        "Install antivirus software",
        "Keep software updated",
        "Avoid pirated software",
        "Backup important files regularly"
      ]
    }
  },

  {
    title: "🎭 Social Engineering",
    description: "Learn how attackers manipulate people.",
    content: {
      what: "Social engineering attacks trick people into revealing sensitive information.",

      signs: [
        "Urgent requests",
        "Pretending to be your bank",
        "Fake technical support",
        "Offers that seem too good to be true"
      ],

      prevention: [
        "Verify identities",
        "Don't trust unexpected calls",
        "Never share OTPs",
        "Think before acting"
      ]
    }
  }
];

export default learnData;