/* ============================================================
   CONFIG: shob data, color, font size ekhane change korun.
   Unit: px (A4 page = 794 x 1123 px)

   Prottek text e:
     text   = lekha
     color  = rong (hex code, jemon "#22a73a")
     size   = font size
     weight = "400" normal, "700" bold
     style  = "normal" ba "italic"
     align  = "left" | "center" | "right"
     top    = upor theke doori
   ============================================================ */
const CONFIG = {

  /* ---------- PAGE ---------- */
  page: {
    width: 1000,
    height: 900,
    background: "#ffffff",
    fontFamily: "Calibri, 'Segoe UI', Arial, sans-serif"
  },

 
  /* ---------- LOGOS ---------- */
  logos: [
    {
      label: "logo-1.png",
      src: "/logo-1.png",
      left: 80,
      top: 4,
      width: 50,
      height: 65,
      borderColor: "#cccccc",
      fontSize: 10,
      color: "#777777"
    },
    {
      label: "logo-2.png",
      src: "/logo-2.png",
      right: 80,
      top: 4,
      width: 50,
      height: 65,
      borderColor: "#cccccc",
      fontSize: 10,
      color: "#777777"
    }
  ],


  /* ---------- HEADER ---------- */
  header: [
    { text: "Government of the People’s Republic of Bangladesh", top: 60,  size: 18, color: "#333333", weight: "500", style: "normal", align: "center" },
    { text: "Prime Minister’s Office", top: 82, size: 24, color: "#22a73a", weight: "600", style: "normal", align: "center" },
    { text: "National Skills Development Authority (NSDA)",   top: 110, size: 24, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- TITLE ---------- */
  title: [
    { text: "National Skills Certificate",             top: 198, size: 30, color: "#222222", weight: "700", style: "normal", align: "center" },
    { text: "On",                                           top: 234, size: 21, color: "#222222", weight: "500", style: "normal", align: "center" },
    { text: "Food Processing, Level-2", top: 258, size: 24, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- STUDENT ---------- */
  student: [
    { text: "is awarded to", top: 368, size: 18, color: "#222222", weight: "500", style: "italic", align: "center" },
    { text: "ABUL KALAM AZAD",  top: 391, size: 24, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- COMPETENCY LIST ---------- */
  competencies: {
    top: 430,
    left: 110,
    introText: "Father's name: MD. HAFIZUR RAHMAN & Mother's name: NUR BANU BEGUM bearing National ID/Birth Registration no. 5556635331 for successful completion of the following competencies under National Skills Qualification Framework; NSQF (BNQF Level 1-6):",
    introSize: 16, introColor: "#222222", introWeight: "550", introStyle: "italic", introGap: 22,

    itemSize: 13, itemColor: "#222222", itemWeight: "550", itemStyle: "italic",
    itemGap: 26,                 // dui item er majher doori

    checkSymbol: "✓",
    checkBoxSize: 18, checkSize: 14, checkColor: "#111111",
    checkBorderColor: "#222222", checkBorderWidth: 2.0, checkRadius: 3,
    textGap: 12,

    // Item add/remove: ekta line add ba delete korun
    items: [
      "Receive and Respond to Workplace Instructions",
      "Work in the Food Industry",
      "Interpret Food Processing, Raw Materials and Ingredients",
      "Perform Basic Food Packaging",
      "Follow Quality and Food Safety Procedure",
      "Perform Process in a Production System",
      "Work in a Team Environment",
      "Apply Occupational Safety and Health (OSH) Practices at Workplace"
    ]
  },

  /* ---------- FOOTER ---------- */
  footerLeft: {
    left: 96, top: 800, gap: 6,
    lines: [
      { text: "Serial No. : NSC-AF-FP-L2-005016",                       size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Registration No : REG-AF-FP-L2-005655",              size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Result Published on : 25-07-2026",      size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Valid until : 24-07-2031",              size: 12, color: "#222222", weight: "500", style: "italic" }
    ]
  },
  footerRight: {
    right: 96, top: 830, width: 240, gap: 8, align: "center",
    lines: [
      { text: "Dr. Nazneen Kawshar Chowdhury", size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Executive Chairman (Secretary)",      size: 15, color: "#222222", weight: "700", style: "italic" }
    ]
  }
};
