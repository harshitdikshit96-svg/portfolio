// Free tools (docs/free-tools-research.md). One entry per page: copy, FAQs,
// links and which client widget to mount. components/tools/ToolPage.js renders
// every entry; app/tools/<slug>/page.js is two lines, same pattern as the
// landing pages.
//
// Rules for copy here:
// - Never invent numbers, testimonials or official specifications. Exam and
//   form limits change: tell people to check their notification.
// - Every tool runs in the browser. Say so, because it is true and it is the
//   reason to trust a stranger's tool with a salary slip or a signature.
// - One quiet bridge per business tool. None on the upload-resize tools beyond
//   the footer: those visitors are not buyers (see the research doc).

const BILLING_BRIDGE = {
  heading: "Writing bills by hand every day?",
  text: "We build billing and inventory software for shops, traders and manufacturers: GST worked out for you, the amount in words filled in, stock updated as you sell, and reports your CA can use.",
  href: "/contact",
  label: "Talk to us about billing software",
};

const ONLINE_BRIDGE = {
  heading: "Want customers to find you before they pay you?",
  text: "We set up websites and Google Business Profiles for local businesses, so the people searching for what you sell land on you, not the shop down the road.",
  href: "/contact",
  label: "Get your business online",
};

const DOC_FAQ_COMMON = [
  {
    question: "Is anything I type sent to your server?",
    answer:
      "No. The form, the preview and the PDF are all made inside your browser. Your business details are remembered on this device only (in your browser's local storage) so you don't retype them next time, and you can clear them with one click.",
  },
  {
    question: "How do I save it as a PDF?",
    answer:
      "Press Download PDF. Your browser's print window opens with only the document on the page; choose \"Save as PDF\" as the printer. On a phone, the same option is in the share or print sheet.",
  },
  {
    question: "Can I edit it in Excel or Word?",
    answer:
      "Yes. The Excel and Word buttons give you the same document as a file you can open and change. Excel may say the file format and extension don't match: that is expected for this kind of file, choose Yes to open it.",
  },
];

export const TOOLS = [
  // ---------------------------------------------------------------- documents
  {
    slug: "invoice-format",
    group: "bills",
    widget: "document",
    docType: "invoice",
    navLabel: "Invoice format",
    cardTitle: "Invoice format & generator",
    cardText: "Fill a form, get a print-ready tax invoice with GST split and amount in words.",
    kicker: "// free tool · invoice format",
    h1: "Invoice format, ready to fill and download",
    metaTitle: "Invoice Format: Free Generator, PDF, Excel, Word",
    metaDescription:
      "Free invoice format for Indian businesses. Fill in your items, get CGST/SGST or IGST worked out and the amount in words, then download as PDF, Excel or Word.",
    lede:
      "Type your items once and the invoice fills itself in: the GST split, the totals and the amount in words. Download it as a PDF to send, or as an Excel or Word file to keep editing.",
    steps: ["Add your business and your customer", "List the items with rate and GST %", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "What a GST tax invoice has to show",
        paragraphs: [
          "If you are registered under GST, a tax invoice needs more than an amount. Rule 46 of the CGST Rules lists the details; in practice they come down to the ones below. This format has a place for each of them.",
        ],
        bullets: [
          "Your name, address and GSTIN",
          "An invoice number that is unique for the financial year, and the date",
          "Your customer's name and address, and their GSTIN if they are registered",
          "Place of supply (it decides between CGST + SGST and IGST)",
          "For each item: description, HSN or SAC code, quantity, rate and taxable value",
          "The tax rate and the tax amount, and the invoice total",
          "Signature of the supplier or an authorised person",
        ],
      },
      {
        heading: "CGST + SGST or IGST?",
        paragraphs: [
          "When you and your customer are in the same state, the GST is split half and half into CGST and SGST. When the supply goes to another state, the whole amount is IGST. Pick the option in the form and the invoice changes its columns to match.",
          "Rules change and every business has its own cases, so treat this as a well-made format, not tax advice: your CA has the final word.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "What is the difference between an invoice and a bill?",
        answer:
          "In everyday use they mean the same thing. Under GST, a registered business issues a tax invoice when it charges GST, and a bill of supply when it can't charge GST (for example under the composition scheme or for exempt goods). Use the bill format for those.",
      },
      {
        question: "Do I need an HSN code on every invoice?",
        answer:
          "Registered businesses generally do, and how many digits depends on your turnover. If you're not sure which code or how many digits apply to you, ask your CA once and keep the codes in your item list.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["gst-bill-format", "quotation-format", "amount-in-words"],
  },
  {
    slug: "gst-bill-format",
    group: "bills",
    widget: "document",
    docType: "gst-bill",
    navLabel: "GST bill format",
    cardTitle: "GST bill format",
    cardText: "A GST bill with HSN, CGST/SGST or IGST and totals worked out as you type.",
    kicker: "// free tool · gst bill format",
    h1: "GST bill format that does the tax maths for you",
    metaTitle: "GST Bill Format: Free, Fill Online, PDF & Excel",
    metaDescription:
      "Free GST bill format with HSN codes, CGST/SGST or IGST and amount in words worked out as you type. Download as PDF, or as Excel or Word to edit.",
    lede:
      "A GST bill for shops and traders: enter HSN, quantity, rate and GST %, and the taxable value, tax split and grand total appear by themselves. Nothing to calculate, nothing to retype.",
    steps: ["Enter your GSTIN and the buyer", "Add items with HSN and GST rate", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "Why most GST bill mistakes are maths mistakes",
        paragraphs: [
          "A handwritten or Excel bill goes wrong in the same three places: the tax worked out on the wrong value, CGST and SGST that don't add up to the rate, and an amount in words that doesn't match the figure. All three are worked out here from what you type, so they can't disagree with each other.",
          "Items at different GST rates can sit on the same bill (say, some at 5% and some at 18%); each line is taxed at its own rate and the summary adds them up.",
        ],
      },
      {
        heading: "When to use a bill of supply instead",
        paragraphs: [
          "If you are under the composition scheme or you sell only exempt goods, you can't charge GST, so you issue a bill of supply instead of a tax invoice. Set GST to 0% on every line and change the title in the form to \"Bill of Supply\".",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Can I put items with different GST rates on one bill?",
        answer: "Yes. Each line has its own GST %, and the tax summary adds up each rate separately.",
      },
      {
        question: "Is this bill valid for GST?",
        answer:
          "The format has a place for every detail a tax invoice needs. Whether a particular bill is correct depends on what you fill in, your registration and your kind of supply, so check unusual cases with your CA.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["invoice-format", "bill-format", "amount-in-words"],
  },
  {
    slug: "bill-format",
    group: "bills",
    widget: "document",
    docType: "bill",
    navLabel: "Bill format",
    cardTitle: "Simple bill format",
    cardText: "A plain bill without GST, for shops and service providers.",
    kicker: "// free tool · bill format",
    h1: "Simple bill format, ready to print",
    metaTitle: "Bill Format: Free Simple Bill Maker, PDF & Excel",
    metaDescription:
      "Free simple bill format for shops, services and small businesses. Add items, get the total and the amount in words, then download as PDF, Excel or Word.",
    lede:
      "For a shop, a taxi, a tailor or a repair service that just needs a clean bill: items, quantities, the total and the amount in words. No GST columns unless you want them.",
    steps: ["Add your shop name and the customer", "List what you sold or did", "Download or print the bill"],
    sections: [
      {
        heading: "A bill your customer will keep",
        paragraphs: [
          "A clear bill is the cheapest trust you can build: the customer sees exactly what they paid for, and you have a record when they come back. This one prints on plain A4 and looks the same every time.",
          "If you are not registered under GST, you can't charge GST, and the bill should not show it. Leave every line at 0% and the GST columns stay off the page.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "What is a cash memo?",
        answer:
          "A cash memo is a simple bill given when the customer pays on the spot. There is a cash memo format on its own page: switch to it from the \"Make this a\" row above the form.",
      },
      {
        question: "Can I add my logo?",
        answer: "Yes. Add a logo in the form; it is placed on the bill in your browser and never uploaded anywhere.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["gst-bill-format", "invoice-format", "quotation-format"],
  },
  {
    slug: "quotation-format",
    group: "bills",
    widget: "document",
    docType: "quotation",
    navLabel: "Quotation format",
    cardTitle: "Quotation format",
    cardText: "A professional price quotation with validity and terms, ready to send.",
    kicker: "// free tool · quotation format",
    h1: "Quotation format that looks as serious as your work",
    metaTitle: "Quotation Format: Free Maker, PDF, Excel, Word",
    metaDescription:
      "Free quotation format for contractors, suppliers and service businesses. Add items, tax and terms, set how long the price is valid, download PDF, Excel or Word.",
    lede:
      "A clear quotation wins work that a WhatsApp message with a number in it doesn't. List the items, the tax and your terms, say how long the price holds, and send a PDF that looks like it came from a real business.",
    steps: ["Add your business and the client", "List items, rates and tax", "Set validity and terms, then download"],
    sections: [
      {
        heading: "What a good quotation answers before the client asks",
        paragraphs: ["Most back-and-forth on a quote comes from what it leaves out. Put these on the page and the client can say yes without a phone call:"],
        bullets: [
          "What exactly is included, item by item, and what isn't",
          "Whether the prices include GST",
          "How long the price is valid",
          "Payment terms: advance, on delivery, or in parts",
          "When the work or delivery will happen",
        ],
      },
      {
        heading: "A quotation is not an invoice",
        paragraphs: [
          "A quotation is an offer, so it doesn't count as a tax document and doesn't need an invoice number. When the client accepts, make the invoice from the same items: switch to the invoice format and your details carry over.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "How long should a quotation be valid?",
        answer:
          "It depends on how fast your costs move. Many businesses use 15 or 30 days; if your material prices change weekly, use less. The form lets you set any number of days.",
      },
      {
        question: "Should a quotation include GST?",
        answer:
          "Show it separately if you are registered: the client sees the price and the tax, and there's no argument later about whether a figure was inclusive.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["invoice-format", "gst-bill-format", "amount-in-words"],
  },

  // ---------------------------------------------------------- amount in words
  {
    slug: "amount-in-words",
    group: "bills",
    widget: "amount",
    navLabel: "Amount in words",
    cardTitle: "Amount in words",
    cardText: "Any amount in rupees, written out in English, Hindi and the million system, for cheques and bills.",
    kicker: "// free tool · amount in words",
    h1: "Amount in words, in Indian rupees",
    metaTitle: "Amount in Words: Rupees in English, Hindi & Million",
    metaDescription:
      "Convert any amount to words in rupees: English with lakh and crore, Hindi, and the international million system, all at once. Plus an Excel formula.",
    lede:
      "Type a figure and get it written out three ways at once: English with lakh and crore for Indian cheques and bills, Hindi, and the international million and billion system. Each one is ready to copy.",
    steps: ["Type the amount in figures", "Read it in English, Hindi and millions", "Copy the one you need"],
    sections: [
      {
        heading: "How to write the amount on a cheque",
        paragraphs: [
          "Start the words right at the beginning of the line, leave no gaps between them, and end with \"Only\". The point of all three is the same: nobody can squeeze extra words in later. Draw a line through any space left over.",
          "The figure in the box and the words must match. If they don't, the bank may return the cheque, which is why it helps to copy the words rather than work them out in your head.",
        ],
      },
      {
        heading: "Lakh and crore, not million",
        paragraphs: [
          "Indian amounts are grouped as thousands, lakhs and crores: 12,34,567 is twelve lakh thirty-four thousand five hundred sixty-seven. The international system groups the same figure as 1,234,567: one million two hundred thirty-four thousand five hundred sixty-seven. Use lakh and crore on Indian cheques and bills; the million version is there for invoices to clients abroad and for export paperwork.",
        ],
      },
      {
        heading: "Amount in words in Excel",
        paragraphs: [
          "Excel has no built-in function for this. Paste the macro below once into your workbook (Alt + F11, Insert, Module), save the file as .xlsm, and then =RupeesInWords(A1) works in any cell.",
        ],
        code: `Function RupeesInWords(ByVal Amount As Double) As String
    Dim Rupees As Double, Paise As Long
    Amount = Round(Amount, 2)
    Rupees = Int(Amount)
    Paise = CLng(Round((Amount - Rupees) * 100, 0))
    If Paise = 100 Then Rupees = Rupees + 1: Paise = 0
    If Rupees = 0 Then
        RupeesInWords = "Rupees Zero"
    Else
        RupeesInWords = "Rupees " & IndianWords(Rupees)
    End If
    If Paise > 0 Then RupeesInWords = RupeesInWords & " and " & IndianWords(Paise) & " Paise"
    RupeesInWords = RupeesInWords & " Only"
End Function

Private Function IndianWords(ByVal N As Double) As String
    Dim Crore As Double, Lakh As Long, Thousand As Long, Rest As Long, S As String
    Crore = Int(N / 10000000): N = N - Crore * 10000000
    Lakh = Int(N / 100000): N = N - Lakh * 100000
    Thousand = Int(N / 1000): Rest = N - Thousand * 1000
    If Crore > 0 Then S = S & IndianWords(Crore) & " Crore "
    If Lakh > 0 Then S = S & Below100(Lakh) & " Lakh "
    If Thousand > 0 Then S = S & Below100(Thousand) & " Thousand "
    If Rest >= 100 Then S = S & Below100(Rest \\ 100) & " Hundred "
    If Rest Mod 100 > 0 Then S = S & Below100(Rest Mod 100)
    IndianWords = Trim(S)
End Function

Private Function Below100(ByVal N As Long) As String
    Dim Ones, Tens
    Ones = Array("", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", _
        "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen")
    Tens = Array("", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety")
    If N < 20 Then
        Below100 = Ones(N)
    Else
        Below100 = Tens(N \\ 10)
        If N Mod 10 > 0 Then Below100 = Below100 & "-" & Ones(N Mod 10)
    End If
End Function`,
      },
    ],
    faqs: [
      {
        question: "How do I write paise in words?",
        answer:
          "Write the rupees, then \"and\", then the paise: Rupees Five Hundred and Fifty Paise Only. Type 500.50 above to see it.",
      },
      {
        question: "Should I write \"Only\" at the end?",
        answer: "Yes. \"Only\" closes the amount so nothing can be added after it. It is the standard on Indian cheques and invoices.",
      },
      {
        question: "How do I write 1 lakh in words?",
        answer: "One Lakh. 1,50,000 is One Lakh Fifty Thousand, and 10,00,000 is Ten Lakh.",
      },
      {
        question: "What is 10 lakh in million?",
        answer: "10 lakh is 1 million (10,00,000 = 1,000,000), 1 crore is 10 million, and 100 crore is 1 billion. Type any figure above to see both versions side by side.",
      },
      {
        question: "Can I get the amount in Hindi?",
        answer: "Yes. The Hindi version is always shown, under the English one: 1,25,000 becomes एक लाख पच्चीस हज़ार रुपये मात्र.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["invoice-format", "gst-bill-format", "bill-format"],
  },

  // ------------------------------------------------------------------ resize
  ...[
    { kb: 20, use: "a signature or a small photo for an exam or job form" },
    { kb: 50, use: "a passport-size photo for most online application forms" },
    { kb: 100, use: "a photo or scanned document for an online form" },
    { kb: 200, use: "a scanned certificate, ID or document upload" },
  ].map(({ kb, use }, i, all) => ({
    slug: `resize-image-to-${kb}kb`,
    group: "uploads",
    widget: "resize",
    targetKb: kb,
    navLabel: `Resize image to ${kb}KB`,
    cardTitle: `Resize image to ${kb} KB`,
    cardText: `Bring a photo or scan under ${kb} KB for ${use.split(" for ")[0]}.`,
    kicker: `// free tool · resize to ${kb} kb`,
    h1: `Resize image to ${kb} KB`,
    metaTitle: `Resize Image to ${kb}KB Online, Free`,
    metaDescription: `Reduce a photo or scan to under ${kb} KB in your browser, for ${use}. Nothing is uploaded. Pick the size, download a JPG that fits the limit.`,
    lede: `Online forms reject anything over their size limit. Drop in your photo and get a JPG under ${kb} KB that still looks clear, made on your own device: the image is never uploaded.`,
    steps: ["Choose or drop your image", `Keep ${kb} KB or set your own limit`, "Download the resized JPG"],
    sections: [
      {
        heading: `How the image gets under ${kb} KB`,
        paragraphs: [
          "First the JPG quality is lowered step by step until the file fits; if it still doesn't fit at a sensible quality, the picture is made a little smaller in pixels and tried again. You see the final size and the dimensions before you download.",
          "Forms often ask for exact pixel dimensions as well as a size limit. If yours does, enter the width and height too; the file is resized to those first and then brought under the limit.",
        ],
      },
      {
        heading: "Check the form's own rules",
        paragraphs: [
          "Every exam, job portal and government site sets its own limits for photos and signatures, and they change between notifications. Check the current notification for the size, the dimensions and the format, then set them here.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is my photo uploaded anywhere?",
        answer:
          "No. The resizing happens inside your browser on your own phone or computer. The image never reaches our server or anyone else's.",
      },
      {
        question: `Why is the result a little under ${kb} KB, not exactly ${kb} KB?`,
        answer: `Forms check that the file is at most the limit, so landing just under it is the safe target. Many forms also set a minimum size; if yours does, enter it and the tool keeps the file above it.`,
      },
      {
        question: "Will the photo lose quality?",
        answer:
          "Some, because a smaller file holds less detail. The tool lowers quality only as far as needed to fit, so at normal limits a face or signature stays sharp.",
      },
      {
        question: "Which formats can I use?",
        answer: "JPG, PNG and WebP go in; a JPG comes out, which is the format almost every form accepts.",
      },
    ],
    related: [...all.filter((x) => x.kb !== kb).map((x) => `resize-image-to-${x.kb}kb`), "signature-resize"].slice(0, 4),
  })),
  {
    slug: "signature-resize",
    group: "uploads",
    widget: "resize",
    targetKb: 20,
    signature: true,
    navLabel: "Signature resize",
    cardTitle: "Signature resize",
    cardText: "Crop and shrink a signed photo to the size exam and job forms ask for.",
    kicker: "// free tool · signature resize",
    h1: "Signature resize for online forms",
    metaTitle: "Signature Resize: Under 20KB, Any Size, Free",
    metaDescription:
      "Resize your signature for exam, job and PAN forms: set the KB limit and the pixel size, clean up the background, and download a JPG. Nothing is uploaded.",
    lede:
      "Sign on white paper, take a photo, and turn it into the small, clean signature file a form asks for: the right KB limit, the right size in pixels, and a whiter background. All of it happens on your device.",
    steps: ["Photo of your signature on white paper", "Set the KB limit and size from your form", "Download the clean JPG"],
    sections: [
      {
        heading: "Getting a clean signature photo",
        paragraphs: [
          "Sign with a black or dark blue pen on plain white paper, in daylight, and take the photo from straight above so the line isn't slanted. Crop close to the signature. The \"clean background\" option then pushes the paper towards white so the shadow and the paper texture drop away.",
          "Forms usually give the signature size both in KB and in pixels or centimetres. Enter both from your notification; the tool resizes to the dimensions first and then brings the file under the limit.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is my signature uploaded anywhere?",
        answer: "No. It is processed in your browser on your own device and never sent to any server.",
      },
      {
        question: "The form gives the size in cm. What do I enter?",
        answer:
          "Most forms that give centimetres also give pixels; use those if they are there. If only cm is given, at 200 DPI 1 cm is about 79 pixels, so 6 cm by 2 cm is roughly 472 by 157 pixels.",
      },
      {
        question: "What size do exam forms ask for?",
        answer:
          "It differs by exam and changes between notifications, so check the current one. The KB limit and the dimensions here can be set to whatever it says.",
      },
    ],
    related: ["resize-image-to-20kb", "resize-image-to-50kb", "resize-image-to-100kb"],
  },

  // -------------------------------------------------------------------- shop
  {
    slug: "upi-qr-code-generator",
    group: "shop",
    widget: "upi",
    navLabel: "UPI QR code generator",
    cardTitle: "UPI QR code generator",
    cardText: "Your UPI ID as a QR, with an optional fixed amount and a printable shop standee.",
    kicker: "// free tool · upi qr code",
    h1: "UPI QR code generator, with a printable standee",
    metaTitle: "UPI QR Code Generator: Free, With Amount",
    metaDescription:
      "Make a UPI QR code from your UPI ID, with or without a fixed amount. Works with Google Pay, PhonePe, Paytm and BHIM. Download a PNG or print a counter standee.",
    lede:
      "Turn your UPI ID into a QR code customers can scan with any UPI app. Add a fixed amount for a bill, or leave it open for the counter, then download it or print a standee with your shop's name on it.",
    steps: ["Enter your UPI ID and name", "Add an amount, or leave it open", "Scan to test, then download or print"],
    sections: [
      {
        heading: "How a UPI QR works",
        paragraphs: [
          "A UPI QR is a short link in a standard format: your UPI ID, the name to show, and optionally an amount and a note. Any UPI app reads it, opens the payment screen with your details filled in, and the customer confirms with their own PIN. The money goes straight from their bank to yours.",
          "This page only draws the QR. It never sees, touches or processes a payment, and your UPI ID stays on your device.",
        ],
      },
      {
        heading: "Before you print it",
        paragraphs: [
          "Scan the QR with your own phone and pay yourself a small amount once. If the name and the UPI ID that show up are right, the QR is right. Check again whenever you change your UPI ID.",
          "For a shop with daily sales, the merchant QR from your bank or payment app also gives settlement reports and sound-box alerts. A QR from here is ideal for personal collections, small sellers and one-off bills with a fixed amount.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does it work with Google Pay, PhonePe and Paytm?",
        answer: "Yes. It uses the standard UPI payment format, which every UPI app reads, including BHIM and bank apps.",
      },
      {
        question: "Can I set a fixed amount?",
        answer:
          "Yes. Enter an amount and the customer's app opens with it filled in. Leave it blank for a counter QR where the customer types the amount.",
      },
      {
        question: "Is it safe to share my UPI ID?",
        answer:
          "Your UPI ID only lets people send you money; nobody can take money with it. Never share your UPI PIN, and remember you never need to enter your PIN to receive money.",
      },
      {
        question: "Do you charge anything or take a cut?",
        answer: "No. The QR is free, and payments go directly between the customer's bank and yours. We are not part of the payment.",
      },
    ],
    bridge: ONLINE_BRIDGE,
    related: ["bill-format", "invoice-format", "amount-in-words"],
  },

  // =============================================================== phase 2
  // ------------------------------------------------------- more documents
  {
    slug: "cash-memo-format",
    group: "bills",
    widget: "document",
    docType: "cash-memo",
    navLabel: "Cash memo format",
    cardTitle: "Cash memo format",
    cardText: "A cash memo for counter sales: items, total and amount in words.",
    kicker: "// free tool · cash memo format",
    h1: "Cash memo format for shops",
    metaTitle: "Cash Memo Format: Free, Fill Online, PDF & Excel",
    metaDescription:
      "Free cash memo format for shops and counter sales. Add the items, get the total and the amount in words, and print it or download it as PDF, Excel or Word.",
    lede:
      "The slip a shop hands over when the customer pays on the spot: what was bought, how much, and the total in figures and words. Fill it once, print as many as you need.",
    steps: ["Add your shop name", "List what was sold", "Print it or download the PDF"],
    sections: [
      {
        heading: "Cash memo or GST bill?",
        paragraphs: [
          "A cash memo is the everyday name for a simple bill on a cash sale. If you are registered under GST and charge GST, the document the law asks for is a tax invoice, so use the GST bill format instead. If you are not registered, a cash memo without any GST is what you should give.",
          "Many shops print a pad of cash memos at a press. This does the same job without the pad: the totals add themselves up and the amount in words is never wrong.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Can I add GST to a cash memo?",
        answer:
          "Only if you are registered under GST, and then you should issue a tax invoice rather than a cash memo. Pick a GST rate on any line and the GST columns appear, or switch to the GST bill format from the row above the form.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["bill-format", "gst-bill-format", "payment-receipt-format"],
  },
  {
    slug: "purchase-order-format",
    group: "bills",
    widget: "document",
    docType: "purchase-order",
    navLabel: "Purchase order format",
    cardTitle: "Purchase order format",
    cardText: "Order goods from a vendor in writing: items, rates, GST, delivery date and terms.",
    kicker: "// free tool · purchase order format",
    h1: "Purchase order format with GST",
    metaTitle: "Purchase Order Format: Free PO Maker, PDF & Excel",
    metaDescription:
      "Free purchase order format with GST. List items, rates and taxes, add the delivery date and terms, then download your PO as PDF, Excel or Word.",
    lede:
      "Put an order to a supplier in writing, with the items, the agreed rates, GST, where and when to deliver, and your terms. A clear PO is what you check the supplier's invoice against later.",
    steps: ["Add your business and the vendor", "List items, rates and GST", "Set delivery and terms, then download"],
    sections: [
      {
        heading: "What a purchase order should say",
        paragraphs: [
          "A purchase order is the buyer's written offer: once the vendor accepts it, it is what both sides go back to if the delivery or the bill doesn't match. It isn't a tax document, so there is no fixed legal format, but a good one leaves nothing to memory.",
        ],
        bullets: [
          "A PO number and date, which the vendor quotes on their invoice",
          "Your details and the vendor's, with GSTINs if both are registered",
          "Each item with quantity, agreed rate and GST",
          "Where to deliver and by when",
          "Payment terms, and anything about quality, samples or penalties",
        ],
      },
      {
        heading: "From PO to challan to invoice",
        paragraphs: [
          "The details you type here stay on this device, so the same items can become a delivery challan or an invoice by switching format above the form. Nothing is sent anywhere.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Is a purchase order legally binding?",
        answer:
          "A purchase order is an offer to buy. Once the vendor accepts it, by signing, confirming or delivering, it generally works as the contract for that order. For large or unusual orders, have your terms checked by someone qualified.",
      },
      {
        question: "Should a PO show GST?",
        answer:
          "It helps: showing the GST rate and amount on each line means the vendor's invoice can be matched against it line by line, and there's no argument later about whether a rate was inclusive.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["quotation-format", "delivery-challan-format", "invoice-format"],
  },
  {
    slug: "delivery-challan-format",
    group: "bills",
    widget: "document",
    docType: "delivery-challan",
    navLabel: "Delivery challan format",
    cardTitle: "Delivery challan format",
    cardText: "Send goods with a challan: items and quantities, with or without value.",
    kicker: "// free tool · delivery challan format",
    h1: "Delivery challan format",
    metaTitle: "Delivery Challan Format: Free, PDF, Excel & Word",
    metaDescription:
      "Free delivery challan format for goods sent on approval, for job work or ahead of the bill: items, quantities, vehicle no. and receiver's signature.",
    lede:
      "When goods leave before the bill, or without a sale at all, a delivery challan travels with them: what was sent, how many, in which vehicle, and a place for the receiver to sign. Leave the rates blank and the money columns disappear.",
    steps: ["Add your business and the consignee", "List the goods and quantities", "Add the vehicle, then download and print"],
    sections: [
      {
        heading: "When a delivery challan is used",
        paragraphs: [
          "Under GST, Rule 55 of the CGST Rules lists the cases where goods move on a delivery challan instead of a tax invoice. The common ones for a small business:",
        ],
        bullets: [
          "Goods sent to a job worker and back",
          "Goods sent on approval or for sale or return",
          "Goods moved when it isn't a supply, such as to your own godown",
          "Goods sent ahead when the invoice will follow",
        ],
      },
      {
        heading: "Copies and the e-way bill",
        paragraphs: [
          "Challans are usually made in three copies: the original for the consignee, the duplicate for the transporter and the triplicate for you. Print this one three times, or write the copy name on each.",
          "If the goods need an e-way bill, generally when the value is over ₹50,000 (some states set different limits for movement within the state), the challan doesn't replace it. Put the e-way bill number on the challan so both travel together. Your CA can confirm what applies to your goods.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Does a delivery challan need prices?",
        answer:
          "Not always. For a simple record of goods sent, the description and quantity are enough, and if you leave every rate blank the challan prints without money columns. Where GST rules ask for the value (for example goods moving for supply), fill in the rates.",
      },
      {
        question: "Who signs the challan?",
        answer:
          "You sign as the sender, and the receiver signs when the goods arrive, on the line printed at the bottom. Keep the signed copy: it is your proof of delivery.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["purchase-order-format", "invoice-format", "transport-bill-format"],
  },

  // ------------------------------------------------ receipts, payslips, letters
  {
    slug: "payment-receipt-format",
    group: "receipts",
    widget: "receipt",
    receiptKind: "payment",
    navLabel: "Payment receipt format",
    cardTitle: "Payment receipt format",
    cardText: "Acknowledge a payment: who paid, how much, by what mode and for what.",
    kicker: "// free tool · payment receipt format",
    h1: "Payment receipt format",
    metaTitle: "Payment Receipt Format: Free Maker, PDF & Word",
    metaDescription:
      "Free payment receipt format. Enter who paid, the amount, the mode (cash, UPI, cheque) and what it was for, and download a signed-ready receipt as PDF or Word.",
    lede:
      "When a customer pays you, give them a receipt that says it all: who paid, how much in figures and words, how they paid, and what it was for. It takes a minute and settles every \"but I paid you\" later.",
    steps: ["Add your name and the payer", "Enter the amount, mode and purpose", "Download, sign and hand it over"],
    sections: [
      {
        heading: "What goes on a payment receipt",
        paragraphs: [
          "A receipt is proof that money changed hands. Whatever the format, it should carry these details, and this one has a place for each:",
        ],
        bullets: [
          "A receipt number and the date",
          "Who received the money, and who paid it",
          "The amount in figures and in words",
          "How it was paid: cash, UPI, cheque or bank transfer, with the reference",
          "What it was for, such as an invoice number or an advance",
          "The receiver's signature",
        ],
      },
    ],
    faqs: [
      {
        question: "Is anything I type sent to your server?",
        answer:
          "No. The receipt is made inside your browser. Your details are remembered on this device only, so you don't retype them next time, and you can clear them with one click.",
      },
      {
        question: "What is the difference between a receipt and an invoice?",
        answer:
          "An invoice asks for money; a receipt confirms it was paid. You may give both for the same sale: the invoice when you bill, and a receipt when the payment comes in.",
      },
      {
        question: "Do I need a revenue stamp?",
        answer:
          "A ₹1 revenue stamp is usually expected on a receipt for a cash payment above ₹5,000. The rent receipt format has a box for it; on other receipts, leave space near the signature.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["money-receipt-format", "rent-receipt-format", "invoice-format"],
  },
  {
    slug: "money-receipt-format",
    group: "receipts",
    widget: "receipt",
    receiptKind: "money",
    navLabel: "Money receipt format",
    cardTitle: "Money receipt format",
    cardText: "A receipt for money received: an advance, a loan repayment, a deposit.",
    kicker: "// free tool · money receipt format",
    h1: "Money receipt format",
    metaTitle: "Money Receipt Format: Free, Fill Online, PDF & Word",
    metaDescription:
      "Free money receipt format for advances, deposits and loan repayments. Amount in words filled in, cash, UPI or cheque details, download as PDF or Word.",
    lede:
      "For money that isn't a sale: an advance, a security deposit, a loan paid back, a booking amount. Write down who paid, how much and why, and both sides have the same record.",
    steps: ["Add who received and who paid", "Enter the amount and why", "Download, sign and keep a copy"],
    sections: [
      {
        heading: "Money receipt or payment receipt?",
        paragraphs: [
          "The two mean much the same. People say money receipt more often for personal or one-off amounts (advances, deposits, loans between people) and payment receipt for a business being paid. Both formats are here and work the same way; pick the title you prefer.",
          "For a loan or a deposit, say so in the purpose, with the amount still owed if any. A clear purpose line is what makes the receipt useful a year later.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is anything I type sent to your server?",
        answer: "No. The receipt is made inside your browser and your details are remembered on this device only.",
      },
      {
        question: "Should both people sign?",
        answer:
          "The person receiving the money signs the receipt. For larger amounts, keep a copy signed by both, and pay by UPI, cheque or bank transfer so there is a bank record too.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["payment-receipt-format", "rent-receipt-format", "amount-in-words"],
  },
  {
    slug: "rent-receipt-format",
    group: "receipts",
    widget: "receipt",
    receiptKind: "rent",
    navLabel: "Rent receipt format",
    cardTitle: "Rent receipt generator",
    cardText: "A full year of monthly rent receipts for HRA, in one go.",
    kicker: "// free tool · rent receipt generator",
    h1: "Rent receipt generator for HRA",
    metaTitle: "Rent Receipt Generator: Free Monthly Receipts for HRA",
    metaDescription:
      "Make a year of monthly rent receipts at once for your HRA claim: landlord PAN, property address and revenue stamp box. Download as PDF or Word, no sign-up.",
    lede:
      "Your employer wants rent receipts to allow HRA. Enter the rent, the landlord and the months once, and get one receipt per month, numbered and dated, ready to sign. Two fit on each page.",
    steps: ["Enter the landlord, tenant and property", "Set the rent and the months", "Download, get them signed, submit"],
    sections: [
      {
        heading: "What your employer looks for",
        paragraphs: [
          "Employers check rent receipts before they allow the HRA exemption in your salary. The usual checks are simple, and each one has a field here:",
        ],
        bullets: [
          "Tenant's and landlord's names",
          "Address of the rented property",
          "Rent amount and the month it is for",
          "Mode of payment",
          "Landlord's signature",
          "Landlord's PAN, when the rent for the year is over ₹1 lakh",
        ],
      },
      {
        heading: "Revenue stamp and PAN",
        paragraphs: [
          "If rent is paid in cash and a receipt is above ₹5,000, a ₹1 revenue stamp signed across by the landlord is usually expected; tick the stamp box and the receipts leave space for it. Paying by UPI or bank transfer avoids the question and leaves a record.",
          "If the landlord has no PAN, employers usually ask for a declaration from the landlord instead. Your HR or payroll team will tell you what they accept.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I make receipts for the whole financial year?",
        answer:
          "Yes. Choose April to March (it is filled in by default) and you get 12 receipts, numbered in order and dated on the day of the month you pay. Any range up to 24 months works.",
      },
      {
        question: "Is my information sent anywhere?",
        answer:
          "No. Everything is made in your browser and remembered only on this device, so next year you just change the months.",
      },
      {
        question: "Do the receipts need the landlord's signature?",
        answer: "Yes. Print them and have the landlord sign each one, across the revenue stamp if there is one, before you submit them.",
      },
      {
        question: "Can I claim HRA if I pay rent to my parents?",
        answer:
          "People commonly do, when the rent is actually paid and the parent shows it as income. It is a question for your CA or employer, as rules and their checks vary.",
      },
    ],
    related: ["payment-receipt-format", "salary-slip-format", "money-receipt-format"],
  },
  {
    slug: "fee-receipt-format",
    group: "receipts",
    widget: "receipt",
    receiptKind: "fee",
    navLabel: "Fee receipt format",
    cardTitle: "Fee receipt format",
    cardText: "For schools, tuition and coaching: fee heads, total and amount in words.",
    kicker: "// free tool · fee receipt format",
    h1: "Fee receipt format for schools and coaching",
    metaTitle: "Fee Receipt Format: Free for Schools & Coaching",
    metaDescription:
      "Free fee receipt format for schools, tuition and coaching institutes. Add fee heads like tuition and transport, get the total in words, download PDF or Word.",
    lede:
      "Hand parents a proper receipt for every fee paid: the student, the class, each fee head, the total in figures and words, and how it was paid. Your institute's details are remembered for next time.",
    steps: ["Add your institute and the student", "List the fee heads and amounts", "Download, sign and give it to the parent"],
    sections: [
      {
        heading: "A receipt parents won't question",
        paragraphs: [
          "Most fee disputes come down to a missing record: which months were paid, and what the amount covered. A receipt that lists each head (tuition, transport, exam, admission) and the period answers both before anyone asks.",
          "Number the receipts in order and keep the copies: it is the simplest way to see at the end of the month who has paid and who hasn't.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the student's data sent anywhere?",
        answer: "No. The receipt is made in your browser. Nothing about the student or the fees is uploaded.",
      },
      {
        question: "Can I add my own fee heads?",
        answer: "Yes. Rename any head, add as many as you need, and the total and the amount in words follow.",
      },
    ],
    bridge: {
      heading: "Chasing fees in a register every month?",
      text: "We build fee, admissions and batch software for schools and coaching institutes: receipts in a click, reminders for dues, and a clear view of who has paid.",
      href: "/contact",
      label: "Talk to us about fee software",
    },
    related: ["payment-receipt-format", "donation-receipt-format", "letterhead-format"],
  },
  {
    slug: "donation-receipt-format",
    group: "receipts",
    widget: "receipt",
    receiptKind: "donation",
    navLabel: "Donation receipt format",
    cardTitle: "Donation receipt format",
    cardText: "For trusts and NGOs: donor details, PAN, 80G registration and amount in words.",
    kicker: "// free tool · donation receipt format",
    h1: "Donation receipt format with 80G details",
    metaTitle: "Donation Receipt Format: Free, With 80G Details",
    metaDescription:
      "Free donation receipt format for trusts, NGOs and temples: donor name and PAN, 80G registration number, mode of payment and amount in words. PDF or Word.",
    lede:
      "Thank every donor with a receipt that has what they need: your organisation's PAN and 80G registration, their name and PAN, the amount in words, and how they gave.",
    steps: ["Add your organisation's details", "Enter the donor, amount and mode", "Download, sign and send it"],
    sections: [
      {
        heading: "What donors look for",
        paragraphs: [
          "Donors who want to claim a deduction under section 80G look for your organisation's name, address and PAN, your 80G registration number, their own name (and PAN), the amount, the date and the mode of payment. All of these are on this receipt.",
          "Cash donations above ₹2,000 don't qualify for the 80G deduction, so encourage UPI, cheque or bank transfer for anything more.",
        ],
      },
      {
        heading: "The receipt and Form 10BE",
        paragraphs: [
          "A receipt acknowledges the gift. For the deduction itself, a registered organisation also files a statement of donations (Form 10BD) and issues each donor a certificate (Form 10BE), which the donor's claim is matched against. Your CA will guide you on those filings.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the donor's data sent anywhere?",
        answer: "No. The receipt is made in your browser, and nothing about the donor is uploaded.",
      },
      {
        question: "We don't have 80G registration. Can we still use this?",
        answer:
          "Yes. Leave the 80G field blank and the receipt simply records the donation. Just don't tell donors the gift is tax-deductible.",
      },
    ],
    related: ["fee-receipt-format", "payment-receipt-format", "letterhead-format"],
  },
  {
    slug: "salary-slip-format",
    group: "receipts",
    widget: "salary",
    navLabel: "Salary slip format",
    cardTitle: "Salary slip format",
    cardText: "Earnings and deductions side by side, net pay in words. PDF, Excel or Word.",
    kicker: "// free tool · salary slip format",
    h1: "Salary slip format, ready to fill",
    metaTitle: "Salary Slip Format: Free Generator, PDF, Excel, Word",
    metaDescription:
      "Free salary slip format for small employers. Earnings and deductions side by side, paid days, and net pay in words. Download as PDF, Excel or Word.",
    lede:
      "Give your staff a proper payslip in a few minutes: employee details, earnings and deductions side by side, paid days, and the net pay in figures and words. Your company details are remembered for next month.",
    steps: ["Add the company and the employee", "Enter earnings and deductions", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "What a salary slip shows",
        paragraphs: [
          "A salary slip has no single official template, but a useful one answers every question an employee, a bank or a landlord will ask:",
        ],
        bullets: [
          "The employer's name and address",
          "Employee name, ID, designation, and PAN or UAN where relevant",
          "The month, working days and paid days",
          "Each earning: basic, HRA, allowances",
          "Each deduction: PF, ESI, professional tax, TDS",
          "Gross pay, total deductions and the net pay in words",
        ],
      },
      {
        heading: "The figures are yours",
        paragraphs: [
          "The tool adds up what you type; it doesn't decide PF, ESI, professional tax or TDS, because those depend on the wage, the state and your registrations. Fill them in as your accountant works them out. If you enter a full month's salary and the employee missed days, tick the option to reduce the earnings for unpaid days.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Will a bank accept this salary slip?",
        answer:
          "Banks accept slips issued by the employer. What makes a slip count is the employer's details and signature or stamp, not the template; many also ask for bank statements that show the salary coming in.",
      },
      {
        question: "How is PF usually worked out?",
        answer:
          "Commonly 12% of basic wages (plus DA) from the employee, matched by the employer, with rules around the wage ceiling and who must contribute. Check with your accountant or the EPFO for your case and type the figure in.",
      },
    ],
    bridge: {
      heading: "Making payslips for the whole team by hand?",
      text: "We build custom software for small businesses that keeps attendance, salaries, billing and stock in one place, so month-end paperwork is a few clicks.",
      href: "/contact",
      label: "Talk to us about it",
    },
    related: ["rent-receipt-format", "letterhead-format", "payment-receipt-format"],
  },
  {
    slug: "letterhead-format",
    group: "receipts",
    widget: "letterhead",
    navLabel: "Letterhead format",
    cardTitle: "Letterhead format",
    cardText: "Your logo and details as a clean letterhead. Type a letter on it, download Word or PDF.",
    kicker: "// free tool · letterhead format",
    h1: "Letterhead format for your business",
    metaTitle: "Letterhead Format: Free Maker, Download in Word & PDF",
    metaDescription:
      "Make a business letterhead in a minute: your logo, address, phone, email and GSTIN, three layouts and six colours. Type a letter on it, download Word or PDF.",
    lede:
      "A plain sheet with your name on it says more than you'd think. Add your logo and details, pick a layout and a colour, and download a letterhead to print on or keep typing in Word.",
    steps: ["Add your logo and details", "Pick a layout and colour", "Download as Word or PDF"],
    sections: [
      {
        heading: "What to put on a letterhead",
        paragraphs: [
          "Keep it to what someone needs to reply to you or check who you are: the business name, logo, address, phone, email, website, and your GSTIN or CIN if you're registered. A tagline is optional; one short line at most.",
          "The details sit at the top and a light rule and one line at the foot, so the page still has plenty of room for the letter.",
        ],
      },
      {
        heading: "Word or PDF?",
        paragraphs: [
          "Download Word if you'll type letters on it: open the file, type below the header and save a copy for each letter. Download the PDF for a fixed letter, or to print a stack of blank letterheads.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is my logo uploaded anywhere?",
        answer: "No. The logo stays in your browser and is placed on the page there. Nothing is sent to a server.",
      },
      {
        question: "Can I print letterheads at home?",
        answer:
          "Yes. Print the PDF on good A4 paper with \"Actual size\" selected. For hundreds of sheets, a local press will print the same PDF for less per page.",
      },
      {
        question: "Can I change it later in Word?",
        answer: "Yes. The Word file is an ordinary document: change the text, move things, or add a second page.",
      },
    ],
    bridge: ONLINE_BRIDGE,
    related: ["invoice-format", "quotation-format", "salary-slip-format"],
  },

  // ------------------------------------------------ hotel, taxi, transport
  {
    slug: "hotel-bill-format",
    group: "travel",
    widget: "document",
    docType: "hotel-bill",
    navLabel: "Hotel bill format",
    cardTitle: "Hotel bill format",
    cardText: "Room nights, food and extras with check-in, check-out and GST.",
    kicker: "// free tool · hotel bill format",
    h1: "Hotel bill format",
    metaTitle: "Hotel Bill Format: Free, With GST, PDF & Excel",
    metaDescription:
      "Free hotel bill format for hotels, guest houses and homestays. Room nights, food and extras, check-in and check-out, GST split, download PDF, Excel or Word.",
    lede:
      "For hotels, guest houses, lodges and homestays: the guest, the room, check-in and check-out, nights at your tariff, food and extras, and the GST worked out. A clean bill the guest can claim back from their company.",
    steps: ["Add your property and the guest", "Enter the room, dates, nights and extras", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "What a guest needs on the bill",
        paragraphs: [
          "Business travellers claim hotel bills from their employer, so they look for the property's name, address and GSTIN, their own name, the room and dates of stay, each charge, and the tax. Put the company's GSTIN on the bill when the guest asks, so their company can use it.",
          "GST on rooms depends on the tariff and changes from time to time, so pick the rate on each line yourself (food and room can differ) and check the current rates with your CA.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Can I bill food and laundry on the same bill?",
        answer: "Yes. Add each as its own line with its quantity, rate and GST, and the summary adds them up by rate.",
      },
    ],
    bridge: ONLINE_BRIDGE,
    related: ["taxi-bill-format", "invoice-format", "gst-bill-format"],
  },
  {
    slug: "taxi-bill-format",
    group: "travel",
    widget: "document",
    docType: "taxi-bill",
    navLabel: "Taxi bill format",
    cardTitle: "Taxi bill format",
    cardText: "Pickup, drop, vehicle and driver, fare and tolls. Ready for reimbursement.",
    kicker: "// free tool · taxi bill format",
    h1: "Taxi bill format for cabs and drivers",
    metaTitle: "Taxi Bill Format: Free Cab Bill Maker, PDF & Excel",
    metaDescription:
      "Free taxi bill format for cab owners and drivers. Pickup and drop, vehicle number, kilometres, fare, tolls and parking, GST if registered. PDF, Excel, Word.",
    lede:
      "Passengers need a bill to claim the trip back from their company. Enter the pickup and drop, the vehicle and driver, the fare by kilometre or trip, and tolls or parking, and hand over a clean printed bill.",
    steps: ["Add your name or taxi service", "Enter the trip, vehicle and charges", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "A taxi bill that gets reimbursed",
        paragraphs: [
          "Finance teams check the date, the route, the vehicle number, the amount and who issued the bill. Each of those has a field, and tolls and parking go on their own lines so they're easy to match with the receipts.",
          "Charge by kilometre (put the kilometres in the quantity and the per-km rate) or by trip (quantity 1 and the fare). Add waiting charges or a night charge as extra lines.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Do I need to show GST on a taxi bill?",
        answer:
          "Only if you're registered under GST. If you aren't, leave every line at 0% and the GST columns stay off the bill. If you are, choose the rate that applies to you; your CA can confirm it.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["transport-bill-format", "hotel-bill-format", "bill-format"],
  },
  {
    slug: "transport-bill-format",
    group: "travel",
    widget: "document",
    docType: "transport-bill",
    navLabel: "Transport bill format",
    cardTitle: "Transport bill format",
    cardText: "Freight bill with LR no., vehicle, route, consignee and charges.",
    kicker: "// free tool · transport bill format",
    h1: "Transport bill format for freight",
    metaTitle: "Transport Bill Format: Free Freight Bill, PDF & Excel",
    metaDescription:
      "Free transport bill format for truck owners and transporters. LR/GR number, vehicle, from and to, consignee, freight and other charges, PDF, Excel or Word.",
    lede:
      "For truck owners and transport companies billing a trip: the LR or GR number, vehicle, from and to, the consignee, freight, loading and halting charges, and the total in words.",
    steps: ["Add your transport company and the party", "Enter LR no., vehicle, route and charges", "Download as PDF, Excel or Word"],
    sections: [
      {
        heading: "What a freight bill should carry",
        paragraphs: [
          "The party paying the freight matches your bill against the lorry receipt, so put the LR or GR number, vehicle number, route and consignee on it. List freight and each extra (loading, unloading, halting, detention) as its own line.",
          "GST on goods transport has its own rules, including cases where the party paying freight pays the GST under reverse charge. The bill starts without GST; if you charge it, pick the rate on each line and confirm your case with your CA.",
        ],
      },
    ],
    faqs: [
      ...DOC_FAQ_COMMON,
      {
        question: "Can one bill cover several trips?",
        answer:
          "Yes. Add a line per trip with its LR number in the description, or put the number of trips as the quantity at a fixed rate.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["delivery-challan-format", "taxi-bill-format", "invoice-format"],
  },

  // ---------------------------------------------------------- calculators
  {
    slug: "gst-calculator",
    group: "bills",
    widget: "gst",
    navLabel: "GST calculator",
    cardTitle: "GST calculator",
    cardText: "Add or remove GST, with the CGST/SGST or IGST split and the formula.",
    kicker: "// free tool · gst calculator",
    h1: "GST calculator: add or remove GST",
    metaTitle: "GST Calculator: Add or Remove GST, CGST & SGST",
    metaDescription:
      "Free GST calculator for India. Add GST to a price or take it out of an inclusive price (reverse GST), see the CGST and SGST or IGST split and the formula.",
    lede:
      "Type a price and a rate. Get the GST, the total, and the split into CGST and SGST (or IGST), whether your price is before GST or already includes it, with the working shown so you can check it.",
    steps: ["Choose before-GST or with-GST price", "Type the amount and pick the rate", "Read or copy the breakup"],
    sections: [
      {
        heading: "The formulas",
        paragraphs: [
          "Adding GST: GST = price × rate ÷ 100, and the total is the price plus the GST. At 18%, ₹1,000 becomes ₹1,000 + ₹180 = ₹1,180.",
          "Removing GST from an inclusive price: price before GST = inclusive price × 100 ÷ (100 + rate). At 18%, ₹1,180 × 100 ÷ 118 = ₹1,000, and the GST is the difference, ₹180. Taking 18% off ₹1,180 directly gives the wrong answer.",
        ],
      },
      {
        heading: "CGST + SGST or IGST",
        paragraphs: [
          "Within one state, the GST is split equally: 18% becomes 9% CGST and 9% SGST. Across states it is all IGST. The total tax is the same either way.",
          "Since 22 September 2025 most goods and services fall at 5% or 18%, with 40% for a short list of luxury and sin goods, and special low rates such as 3% for gold. 12% and 28% stay in the list for working out older bills. Check the rate for your item with your CA.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I calculate GST from a total amount?",
        answer:
          "Choose \"Price with GST\" and type the total. The calculator divides by (100 + rate) and multiplies by 100 to find the price before GST; the difference is the GST. For 18%, divide the total by 1.18.",
      },
      {
        question: "Is CGST + SGST the same as IGST?",
        answer:
          "The total is the same. CGST and SGST are charged half and half on sales within your state; IGST is charged in full on sales to another state.",
      },
      {
        question: "Does rounding change the answer?",
        answer:
          "Each figure is rounded to the paisa. On an invoice, the grand total is often rounded to the nearest rupee, with the difference shown as round off; the invoice format does that for you.",
      },
    ],
    bridge: BILLING_BRIDGE,
    related: ["gst-bill-format", "invoice-format", "amount-in-words"],
  },

  // ------------------------------------------------------------------ shop
  {
    slug: "google-review-qr-code",
    group: "shop",
    widget: "review",
    navLabel: "Google review QR code",
    cardTitle: "Google review QR code",
    cardText: "A counter standee that takes customers straight to your review box.",
    kicker: "// free tool · google review qr code",
    h1: "Google review QR code for your counter",
    metaTitle: "Google Review QR Code: Free Generator & Standee",
    metaDescription:
      "Make a Google review QR code from your Business Profile link and print it as a counter standee. Customers scan, tap the stars and review. Free, no sign-up.",
    lede:
      "Happy customers forget to leave reviews because finding the review box takes too many taps. Put a QR on the counter that opens it straight away: they scan, tap five stars and write a line.",
    steps: ["Copy your review link from your Business Profile", "Paste it and add your business name", "Download the standee or print it"],
    sections: [
      {
        heading: "How to get your Google review link",
        paragraphs: [
          "Google gives every Business Profile a short link that opens the review box. Sign in with the Google account that manages your profile, then:",
        ],
        bullets: [
          "On Google Search: search your business name, and in your profile panel choose \"Ask for reviews\" (or \"Get more reviews\"), then copy the link",
          "In the Google Maps app: open your business profile, find \"Get more reviews\" or \"Share review form\", and copy the link",
          "Paste it into the box above. A Place ID starting with ChIJ also works",
        ],
      },
      {
        heading: "Asking for reviews the right way",
        paragraphs: [
          "Google's rules don't allow offering a discount, a gift or anything else in return for a review, or asking only happy customers. Put the standee where everyone sees it, ask everyone, and reply to the reviews you get, good and bad.",
          "Reviews matter more than most owners think: they're one of the things Google weighs when it decides which businesses to show in the map results.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does the QR open the review box directly?",
        answer:
          "Yes, if you paste the review link from your Business Profile. Scan it once with your own phone before you print to be sure it opens your business.",
      },
      {
        question: "My business isn't on Google yet. What do I do?",
        answer:
          "Create and verify a Google Business Profile first; the review link comes with it. We can set it up for you if you'd rather not.",
      },
      {
        question: "Is this made by Google?",
        answer:
          "No. It's a free tool that turns your own review link into a QR code. The link and the reviews are on Google; we never see them.",
      },
    ],
    bridge: {
      heading: "Want more customers finding you on Google?",
      text: "We set up and look after Google Business Profiles for local businesses: categories, photos, posts and the reviews that help you show up in the map results.",
      href: "/contact",
      label: "Get help with your Google profile",
    },
    related: ["upi-qr-code-generator", "letterhead-format", "bill-format"],
  },

  // -------------------------------------------------------------- uploads
  {
    slug: "passport-size-photo-maker",
    group: "uploads",
    widget: "passport",
    navLabel: "Passport size photo maker",
    cardTitle: "Passport size photo maker",
    cardText: "Crop to 35×45 mm and print 8 on a 6×4 or 30 on an A4 sheet.",
    kicker: "// free tool · passport size photo maker",
    h1: "Passport size photo maker",
    metaTitle: "Passport Size Photo Maker: 35×45 mm, 6×4 & A4 Sheet",
    metaDescription:
      "Make passport size photos at home: crop to 35×45 mm (3.5×4.5 cm), 2×2 inch or stamp size, then print 8 on a 6×4 sheet or 30 on A4. Nothing is uploaded.",
    lede:
      "Take a photo against a plain wall, crop it to passport size here, and print a sheet of copies at a photo shop or at home. The photo is cropped on your own device and never uploaded.",
    steps: ["Choose your photo and the size", "Drag and zoom to fit your face", "Download a 6×4 or A4 sheet"],
    sections: [
      {
        heading: "Passport photo size in cm, mm and inches",
        paragraphs: [
          "The common passport size in India is 35 mm wide by 45 mm tall, the same as 3.5 × 4.5 cm or about 1.38 × 1.77 inches. Most visa forms ask for the same size. A US visa wants 2 × 2 inches (51 × 51 mm), and \"stamp size\" photos are usually 20 × 25 mm.",
          "The files are made at 300 dots per inch, the resolution photo labs print at, so a 35 × 45 mm photo is 413 × 531 pixels.",
        ],
      },
      {
        heading: "Getting the photo right",
        paragraphs: [
          "Stand in front of a plain white or light wall, face the camera straight on with a neutral expression, and keep your ears and eyebrows visible. Use daylight from a window in front of you, not behind, so there are no shadows on your face or the wall.",
          "Applications differ on details such as background colour, head size and glasses, and some take the photo on the spot. Check what your form or office asks for before you print.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many photos fit on a 6×4 print?",
        answer:
          "Eight at 35 × 45 mm, with a small gap to cut between them. On an A4 sheet you get 30. Photo shops print a 6×4 for a few rupees, which is usually cheaper and sharper than printing at home.",
      },
      {
        question: "Can it make the background white?",
        answer:
          "Not automatically. Doing that well needs a large AI model, and a white wall does the job better. If your background is busy, take the photo again in front of a plain wall.",
      },
      {
        question: "Is my photo uploaded?",
        answer: "No. Cropping and the sheets are made inside your browser. The photo never leaves your phone or computer.",
      },
      {
        question: "I need the photo under a certain KB for a form.",
        answer:
          "Download the single photo here, then bring it under the limit with the resize to 50 KB or 20 KB tool, which keeps the dimensions you set.",
      },
    ],
    related: ["resize-image-to-50kb", "resize-image-to-20kb", "signature-resize"],
  },
  {
    slug: "ssc-signature-resize",
    group: "uploads",
    widget: "resize",
    targetKb: 20,
    minKb: 10,
    signature: true,
    navLabel: "SSC signature resize",
    cardTitle: "SSC signature resize",
    cardText: "Bring your signature to 10–20 KB for SSC application forms.",
    kicker: "// free tool · ssc signature resize",
    h1: "SSC signature resize: 10 to 20 KB",
    metaTitle: "SSC Signature Resize: 10–20 KB JPG, Free Online",
    metaDescription:
      "Resize your signature for SSC forms (CGL, CHSL, MTS, GD): a clean JPG between 10 and 20 KB, made in your browser. Nothing is uploaded. Check your notification.",
    lede:
      "SSC application forms ask for a scanned signature as a small JPG. Take a photo of your signature on white paper and get a clean file between 10 and 20 KB, on your own device.",
    steps: ["Photo of your signature on white paper", "Keep 10–20 KB, or set what your notice says", "Download the JPG and upload it"],
    sections: [
      {
        heading: "What SSC asks for (check your notification)",
        paragraphs: [
          "At the time of writing (December 2026), SSC application forms ask for the signature as a JPG or JPEG file between 10 KB and 20 KB, signed in black or blue ink on white paper. The limits are already filled in above.",
          "The photograph is no longer a file you upload: SSC captures it live through your phone or webcam during the application. Rules change between notifications, so read the current notice on ssc.gov.in and set the figures here to match.",
        ],
      },
      {
        heading: "A clean signature in three steps",
        paragraphs: [
          "Sign two or three times on plain white paper with a dark pen, and photograph the best one in daylight, straight from above. The tool crops nothing on its own; if your photo shows a lot of paper, crop it on your phone first so the signature fills most of the frame. The clean-up option then whitens the paper and darkens the ink.",
        ],
      },
    ],
    faqs: [
      {
        question: "My signature file is too small, under 10 KB. What now?",
        answer:
          "The minimum is set to 10 KB, so the tool enlarges the image until the file passes it. If the result still shows under 10 KB, start from a sharper, larger photo of your signature.",
      },
      {
        question: "Is my signature uploaded anywhere?",
        answer: "No. Everything happens in your browser; the file never leaves your device.",
      },
      {
        question: "What size in centimetres or pixels?",
        answer:
          "Guides disagree, and the KB limit is what the form checks. If your notification gives pixel dimensions, enter them in the width and height boxes.",
      },
    ],
    related: ["rrb-signature-resize", "signature-resize", "resize-image-to-20kb"],
  },
  {
    slug: "rrb-signature-resize",
    group: "uploads",
    widget: "resize",
    targetKb: 49,
    minKb: 30,
    signature: true,
    navLabel: "RRB signature resize",
    cardTitle: "RRB signature resize",
    cardText: "Bring your signature to 30–49 KB for RRB NTPC, Group D and other railway forms.",
    kicker: "// free tool · rrb signature resize",
    h1: "RRB signature resize: 30 to 49 KB",
    metaTitle: "RRB Signature Resize: 30–49 KB JPG, Free Online",
    metaDescription:
      "Resize your signature for RRB forms (NTPC, Group D, ALP): a clean JPG between 30 and 49 KB, made in your browser. Nothing is uploaded. Check your notice.",
    lede:
      "Railway recruitment forms want the signature as a JPG within a set KB range. Photograph your signature on white paper and get a clean file between 30 and 49 KB, made on your own device.",
    steps: ["Photo of your signature on white paper", "Keep 30–49 KB, or set what your notice says", "Download the JPG and upload it"],
    sections: [
      {
        heading: "What RRB asks for (check your notice)",
        paragraphs: [
          "At the time of writing (December 2026), RRB applications ask for the signature as a JPG or JPEG between 30 KB and 49 KB, at least 140 × 60 pixels, in black ink on white paper. Those limits are filled in above.",
          "The photograph is captured live through your camera during the application rather than uploaded. Each CEN notice sets its own rules, so read yours on rrbapply.gov.in and change the figures here if they differ.",
        ],
      },
      {
        heading: "Why 30 KB is the hard part",
        paragraphs: [
          "Most resizers only shrink files, but a clean signature on white compresses so well that it often lands below 30 KB, and the form rejects it. The minimum here makes the tool enlarge the image until the file passes 30 KB, while staying under 49 KB.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is my signature uploaded anywhere?",
        answer: "No. Everything happens in your browser; the file never leaves your device.",
      },
      {
        question: "Does the result meet 140 × 60 pixels?",
        answer:
          "From an ordinary phone photo, yes: the result is far larger than that. The size in pixels is shown before you download, so you can check.",
      },
    ],
    related: ["ssc-signature-resize", "signature-resize", "resize-image-to-50kb"],
  },
];

export const TOOL_GROUPS = [
  { id: "bills", title: "Bills, quotations & GST", text: "For the invoices, bills, orders and challans you write every week, and the tax maths behind them." },
  { id: "receipts", title: "Receipts, payslips & letters", text: "Receipts for every kind of payment, salary slips for your staff, and a letterhead to write on." },
  { id: "travel", title: "Hotel, taxi & transport bills", text: "Bills shaped for stays, trips and freight, with the details a company asks for to reimburse them." },
  { id: "shop", title: "For your shop", text: "Small things that help customers pay you and find you." },
  { id: "uploads", title: "Forms & uploads", text: "Get photos and signatures under the size an online form will accept, and passport photos to print." },
];

export function findTool(slug) {
  return TOOLS.find((t) => t.slug === slug);
}
