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
    cardTitle: "Simple bill & cash memo",
    cardText: "A plain bill or cash memo without GST, for shops and service providers.",
    kicker: "// free tool · bill format",
    h1: "Simple bill format and cash memo",
    metaTitle: "Bill Format: Free Simple Bill & Cash Memo Maker",
    metaDescription:
      "Free simple bill format and cash memo for shops, services and small businesses. Add items, get the total and amount in words, download PDF, Excel or Word.",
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
          "A cash memo is a simple bill given when the customer pays on the spot. Change the title in the form to \"Cash Memo\" and it prints that way.",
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
];

export const TOOL_GROUPS = [
  { id: "bills", title: "Bills & paperwork", text: "For the invoices, bills and quotations you write every week." },
  { id: "shop", title: "For your shop", text: "Small things that help customers pay you and find you." },
  { id: "uploads", title: "Forms & uploads", text: "Get photos and signatures under the size an online form will accept." },
];

export function findTool(slug) {
  return TOOLS.find((t) => t.slug === slug);
}
