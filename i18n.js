/* Bilingual support (Greek / English) for Vrettos Computers.
   Greek is the default text in the HTML. English lives in the table below.
   A text node is translated only when its text matches a key exactly. */
(function () {
  "use strict";

  var DICT = {
  "Υπηρεσίες": "Services",
  "Διαδικασία": "Process",
  "Γιατί εμάς": "Why us",
  "Επικοινωνία": "Contact",
  "Λευκάδα · 20+ χρόνια εμπειρίας στην πληροφορική": "Lefkada · 20+ years of IT experience",
  "Η τεχνολογία σου": "Your technology",
  "δουλεύει. Πάντα.": "always works.",
  "Επισκευάζουμε, αναβαθμίζουμε και συντηρούμε υπολογιστές και laptop, στήνουμε ασύρματα δίκτυα WiFi και συστήματα ασφαλείας CCTV — με άμεση, υπεύθυνη εξυπηρέτηση και τις πιο ανταγωνιστικές τιμές της αγοράς.": "We repair, upgrade and maintain computers and laptops, set up wireless WiFi networks and CCTV security systems — with fast, responsible service and the most competitive prices on the market.",
  "Κλείσε ραντεβού": "Book an appointment",
  "Δες τις υπηρεσίες": "See our services",
  "Παραλαβή & επιστροφή από τον χώρο σου": "Pickup & return from your place",
  "Δωρεάν ενημέρωση πριν την επισκευή": "Free update before the repair",
  "Εγγυημένα refurbished PC & laptop": "Guaranteed refurbished PCs & laptops",
  "χρόνια εμπειρίας": "years of experience",
  "βασικοί τομείς": "key areas",
  "// ΥΠΗΡΕΣΙΕΣ": "// SERVICES",
  "Ό,τι χρειάζεται το μηχάνημά σου,": "Everything your machine needs,",
  "σε ένα σημείο.": "in one place.",
  "Από μία αλλαγή δίσκου μέχρι ολόκληρο δίκτυο καταστήματος — αναλαμβάνουμε την εγκατάσταση, τη συντήρηση και την υποστήριξη.": "From a single disk change to a whole shop network — we handle installation, maintenance and support.",
  "Σταθεροί υπολογιστές": "Desktop computers",
  "Επισκευή, ανίχνευση και αφαίρεση ιών, εγκατάσταση Windows και εφαρμογών, ανάκτηση δεδομένων και αναβαθμίσεις.": "Repair, virus detection and removal, Windows and app installation, data recovery and upgrades.",
  "Φορητοί υπολογιστές": "Laptop computers",
  "Αντικατάσταση οθόνης, δίσκου, πληκτρολογίου, βύσματος τροφοδοσίας και motherboard, με αναβαθμίσεις μνήμης και SSD.": "Screen, disk, keyboard, power jack and motherboard replacement, with RAM and SSD upgrades.",
  "Οθόνες": "Screens",
  "Καταγραφικά CCTV": "CCTV recorders",
  "Αξιόπιστα συστήματα ασφαλείας με άμεση πρόσβαση από οποιαδήποτε συσκευή — PC, tablet, iPhone ή Android.": "Reliable security systems with direct access from any device — PC, tablet, iPhone or Android.",
  "Κάμερες": "Cameras",
  "Εγκατάσταση": "Installation",
  "Ασύρματα δίκτυα WiFi": "Wireless WiFi networks",
  "Δημιουργία ή επέκταση του δικτύου σου για τη μεγαλύτερη δυνατή κάλυψη — σε σπίτι, κατάστημα ή επαγγελματικό χώρο.": "A new network or an extension for the best possible coverage — at home, in a shop or an office.",
  "Κάλυψη": "Coverage",
  "Ανακατασκευασμένα PC": "Refurbished PCs",
  "Refurbished υπολογιστές και laptop εγγυημένης ποιότητας, ελεγμένα ένα προς ένα, σε ασυναγώνιστες τιμές.": "Refurbished computers and laptops of guaranteed quality, checked one by one, at unbeatable prices.",
  "Εγγύηση": "Warranty",
  "Έτοιμα για χρήση": "Ready to use",
  "Κατασκευή ιστοσελίδων και υποστήριξη σε smartphones, tablet και access points για ιδιώτες και επιχειρήσεις.": "Websites, plus support for smartphones, tablets and access points for home users and businesses.",
  "Καινούργια απόδοση.": "New-machine speed.",
  "Μισή τιμή.": "Half the price.",
  "Στο Vrettos Computers θα βρεις ανακατασκευασμένα PC και laptop": "At Vrettos Computers you will find refurbished PCs and laptops",
  "εγγυημένης ποιότητας": "of guaranteed quality",
  ", πλήρως ελεγμένα και έτοιμα για χρήση — ιδανικά για δουλειά, σχολείο ή το κατάστημά σου.": ", fully checked and ready to use — ideal for work, school or your shop.",
  "Ρώτα για διαθεσιμότητα": "Ask about availability",
  "Στείλε email": "Send an email",
  "01 / Έλεγχος": "01 / Check",
  "Κάθε μηχάνημα tested": "Every machine tested",
  "Δίσκος, μνήμη, μπαταρία και θερμοκρασίες ελέγχονται πριν την πώληση.": "Disk, memory, battery and temperatures are checked before the sale.",
  "02 / Εγγύηση": "02 / Warranty",
  "Εγγυημένη ποιότητα": "Guaranteed quality",
  "Καθαρή εγκατάσταση λειτουργικού και εφαρμογών, έτοιμο από την πρώτη μέρα.": "Clean operating system and app installation, ready from day one.",
  "03 / Τιμή": "03 / Price",
  "Ασυναγώνιστες τιμές": "Unbeatable prices",
  "Επαγγελματική απόδοση χωρίς το κόστος ενός ολοκαίνουργιου συστήματος.": "Professional performance without the cost of a brand-new system.",
  "// ΔΙΑΔΙΚΑΣΙΑ": "// PROCESS",
  "Χωρίς ταλαιπωρία.": "No hassle.",
  "Σε τρία βήματα.": "In three steps.",
  "Έρχεσαι σε εμάς ή ερχόμαστε εμείς σε εσένα. Εσύ συνεχίζεις τη μέρα σου, εμείς φροντίζουμε το μηχάνημα.": "Come to us or we come to you. You get on with your day, we take care of the machine.",
  "Τηλεφωνείς στο": "Call",
  "ή στέλνεις email και περιγράφεις το πρόβλημα. Κλείνουμε ραντεβού.": "or send an email and describe the problem. We book an appointment.",
  "Παραλαβή & διάγνωση": "Pickup & diagnosis",
  "Παραλαμβάνουμε τη συσκευή από τον χώρο σου, εντοπίζουμε την αιτία και σου προτείνουμε λύση με ξεκάθαρο κόστος.": "We collect the device from your place, find the cause and propose a solution with a clear price.",
  "Επισκευή & επιστροφή": "Repair & return",
  "Ολοκληρώνουμε την επισκευή ή αναβάθμιση, ελέγχουμε τη λειτουργία και επιστρέφουμε το μηχάνημα έτοιμο για χρήση.": "We finish the repair or upgrade, test it and return the machine ready to use.",
  "// ΓΙΑΤΙ ΕΜΑΣ": "// WHY US",
  "Δύο δεκαετίες": "Two decades",
  "στον χώρο. Όχι στα λόγια.": "in the field. Not just words.",
  "Με 20ετή εμπειρία στην παροχή υπηρεσιών πληροφορικής, παρέχουμε άμεση και υπεύθυνη επίλυση τεχνικών προβλημάτων, με σεβασμό στα δεδομένα και στον χρόνο σου.": "With 20 years of experience in IT services, we solve technical problems fast and responsibly, with respect for your data and your time.",
  "Μίλα μας": "Talk to us",
  "Άμεση απόκριση": "Fast response",
  "Ραντεβού χωρίς αναμονές και ενημέρωση σε κάθε βήμα της επισκευής.": "Appointments without waiting, and an update at every step of the repair.",
  "Υπεύθυνη δουλειά": "Responsible work",
  "Αντιμετώπιση του προβλήματος στη ρίζα του, όχι προσωρινές λύσεις.": "We fix the problem at its root, not with temporary solutions.",
  "Παραλαβή και επιστροφή της συσκευής από τον δικό σου χώρο.": "We collect and return the device from your own place.",
  "Τοπική παρουσία": "Local presence",
  "Με έδρα τη Λευκάδα, εξυπηρετούμε ιδιώτες, καταστήματα και επιχειρήσεις.": "Based in Lefkada, we serve home users, shops and businesses.",
  "// ΕΠΙΚΟΙΝΩΝΙΑ": "// CONTACT",
  "Πες μας τι συμβαίνει.": "Tell us what is happening.",
  "Το αναλαμβάνουμε.": "We take it from there.",
  "Μην διστάσεις να επικοινωνήσεις μαζί μας για ραντεβού.": "Do not hesitate to contact us for an appointment.",
  "ΤΗΛΕΦΩΝΟ": "PHONE",
  "Κάλεσε για ραντεβού": "Call for an appointment",
  "Γράψε μας το πρόβλημα": "Write to us about the problem",
  "ΠΕΡΙΟΧΗ": "AREA",
  "Λευκάδα": "Lefkada",
  "Και γύρω περιοχές": "And nearby areas",
  "Επισκευή υπολογιστών & laptop, τεχνικός δικτύων WiFi, συστήματα ασφαλείας. Λευκάδα.": "Computer and laptop repair, WiFi network technician, security systems. Lefkada.",
  "ΥΠΗΡΕΣΙΕΣ": "SERVICES",
  "ΕΠΙΚΟΙΝΩΝΙΑ": "CONTACT",
  "Vrettos Computers. Με επιφύλαξη παντός δικαιώματος.": "Vrettos Computers. All rights reserved.",
  "Λευκάδα, Ελλάδα": "Lefkada, Greece",
  "ΜΟΝΤΕΡΝΑ ΕΚΔΟΣΗ →": "MODERN VERSION →",
  "Έναρξη": "Start",
  "VRETTOS_COMPUTERS.EXE — Λευκάδα · Υπηρεσίες Πληροφορικής": "VRETTOS_COMPUTERS.EXE — Lefkada · IT Services"
};

  var KEY = "vc-lang";
  var entries = [];
  var titleEl = document.querySelector("title");
  var descEl = document.querySelector('meta[name="description"]');
  var btn = document.getElementById("langToggle");
  var titleGr = titleEl ? titleEl.textContent : "";
  var descGr = descEl ? descEl.getAttribute("content") : "";

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function collect() {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = node.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest("[data-no-i18n]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var n, key;
    while ((n = walker.nextNode())) {
      key = norm(n.nodeValue);
      if (Object.prototype.hasOwnProperty.call(DICT, key)) {
        entries.push({ node: n, gr: n.nodeValue, en: DICT[key] });
      }
    }
  }

  function apply(lang) {
    var i, e, lead, trail;
    for (i = 0; i < entries.length; i++) {
      e = entries[i];
      if (lang === "en") {
        lead = /^\s*/.exec(e.gr)[0];
        trail = /\s*$/.exec(e.gr)[0];
        e.node.nodeValue = lead + e.en + trail;
      } else {
        e.node.nodeValue = e.gr;
      }
    }

    if (titleEl) {
      titleEl.textContent = lang === "en" ? (titleEl.getAttribute("data-en") || titleGr) : titleGr;
    }
    if (descEl) {
      descEl.setAttribute("content", lang === "en" ? (descEl.getAttribute("data-en") || descGr) : descGr);
    }

    document.documentElement.lang = lang === "en" ? "en" : "el";
    document.documentElement.setAttribute("data-lang", lang);

    if (btn) {
      btn.textContent = lang === "en" ? "ΕΛ" : "EN";
      btn.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
      btn.setAttribute("aria-label", lang === "en" ? "Αλλαγή γλώσσας σε ελληνικά" : "Switch language to English");
      btn.setAttribute("title", lang === "en" ? "Αλλαγή γλώσσας σε ελληνικά" : "Switch language to English");
    }

    try { localStorage.setItem(KEY, lang); } catch (err) {}
  }

  var saved = "gr";
  try { saved = localStorage.getItem(KEY) || "gr"; } catch (err) {}
  if (saved !== "en") saved = "gr";

  collect();
  apply(saved);

  if (btn) {
    btn.addEventListener("click", function () {
      var next = document.documentElement.lang === "en" ? "gr" : "en";
      apply(next);
    });
  }
})();
