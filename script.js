// =====================================================
// 1. FIND THE PAGE ELEMENTS WE NEED
// =====================================================
const selectScreen = document.getElementById("select-screen");
const editorScreen = document.getElementById("editor-screen");
const backButton = document.getElementById("back-button");
const typeBadge = document.getElementById("type-badge");
const languageSwitch = document.getElementById("language-switch");
const formPanel = document.getElementById("form-panel");
const previewPanel = document.getElementById("preview-panel");
const certificate = document.getElementById("certificate");

const form = document.getElementById("certificate-form");
const errorMessage = document.getElementById("error-message");
const pdfErrorMessage = document.getElementById("pdf-error-message");
const downloadButton = document.getElementById("download-pdf");

const recipientInput = document.getElementById("recipient");
const institutionInput = document.getElementById("institution");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const dateInput = document.getElementById("date");

const outRecipient = document.getElementById("out-recipient");
const outInstitution = document.getElementById("out-institution");
const outTitle = document.getElementById("out-title");
const outDescription = document.getElementById("out-description");
const outDate = document.getElementById("out-date");
const fatherInput = document.getElementById("father");
const certnoInput = document.getElementById("certno");
const outFather = document.getElementById("out-father");
const outNumber = document.getElementById("out-number");
const cityInput = document.getElementById("city");
const districtInput = document.getElementById("district");
const dobInput = document.getElementById("dob");
const completionInput = document.getElementById("completion");
const outCity = document.getElementById("out-city");
const outDistrict = document.getElementById("out-district");
const outDob = document.getElementById("out-dob");
const outYear = document.getElementById("out-year");
const extraFields = document.getElementById("extra-fields");
const extraToggle = document.getElementById("extra-toggle");
const extraCheckbox = document.getElementById("extra-checkbox");

// =====================================================
// 2. TEXT FOR EACH LANGUAGE
// "dir" is the text direction: rtl = right-to-left, ltr = left-to-right
// =====================================================
const languages = {
  en: {
    name: "English",
    dir: "ltr",
    code: "en",
    dateLocale: "en-GB",
    formHeading: "Certificate Details",
    previewHeading: "Preview",
    recipientLabel: "Recipient Name *",
    titleLabel: "Certificate Title *",
    descriptionLabel: "Description",
    dateLabel: "Issue Date",
    recipientPlaceholder: "e.g. Sarah Ahmed",
    titlePlaceholder: "e.g. Certificate of Achievement",
    descriptionPlaceholder: "e.g. For outstanding performance in the course.",
    generate: "Generate Certificate",
    download: "Download PDF",
    preparing: "Preparing PDF...",
    presented: "This certificate is proudly presented to",
    issuedOn: "Issued on",
    sampleRecipient: "Recipient Name",
    sampleTitle: "Certificate Title",
    sampleDescription: "Your description will appear here.",
    fatherLabel: "Father Name",
    fatherSample: "Father Name",
    numberLabel: "Certificate Number",
    numberSample: "No. 0000",
    cityLabel: "City Name",
    districtLabel: "District",
    dobLabel: "Date of Birth",
    completionLabel: "Year of Completion",
    extrasToggle: "Add City, District, Date of Birth and Year of Completion",
    recipientShort: "Recipient Name",
    titleShort: "Certificate Title",
    oops: "Oops! Please fill in: ",
    and: " and ",
    pdfLoadError: "The PDF tool could not load. Please check your internet connection and try again.",
    pdfError: "Sorry, something went wrong while making the PDF.",
    pdfSuffix: "Certificate"
  },

  ar: {
    name: "العربية",
    dir: "rtl",
    code: "ar",
    dateLocale: "ar-u-ca-gregory",
    formHeading: "تفاصيل الشهادة",
    previewHeading: "المعاينة",
    recipientLabel: "اسم المستلم *",
    titleLabel: "عنوان الشهادة *",
    descriptionLabel: "الوصف",
    dateLabel: "تاريخ الإصدار",
    recipientPlaceholder: "مثال: محمد أحمد",
    titlePlaceholder: "مثال: شهادة تقدير",
    descriptionPlaceholder: "مثال: تقديرًا لجهوده المتميزة.",
    generate: "إنشاء الشهادة",
    download: "تنزيل PDF",
    preparing: "جارٍ تجهيز ملف PDF...",
    presented: "تُمنح هذه الشهادة بكل فخر إلى",
    issuedOn: "تاريخ الإصدار:",
    sampleRecipient: "اسم المستلم",
    sampleTitle: "عنوان الشهادة",
    sampleDescription: "سيظهر الوصف هنا.",
    fatherLabel: "اسم الأب",
    fatherSample: "اسم الأب",
    numberLabel: "رقم الشهادة",
    numberSample: "رقم ٠٠٠٠",
    cityLabel: "اسم المدينة",
    districtLabel: "المديرية",
    dobLabel: "تاريخ الميلاد",
    completionLabel: "سنة الإتمام",
    extrasToggle: "إضافة المدينة والمديرية وتاريخ الميلاد وسنة الإتمام",
    recipientShort: "اسم المستلم",
    titleShort: "عنوان الشهادة",
    oops: "تنبيه! يرجى تعبئة: ",
    and: " و ",
    pdfLoadError: "تعذّر تحميل أداة PDF. يرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى.",
    pdfError: "عذرًا، حدث خطأ أثناء إنشاء ملف PDF.",
    pdfSuffix: "Certificate"
  },

  ur: {
    name: "اردو",
    dir: "rtl",
    code: "ur",
    dateLocale: "ur-PK",
    formHeading: "سرٹیفکیٹ کی تفصیلات",
    previewHeading: "پیش نظارہ",
    recipientLabel: "وصول کنندہ کا نام *",
    titleLabel: "سرٹیفکیٹ کا عنوان *",
    descriptionLabel: "تفصیل",
    dateLabel: "تاریخِ اجراء",
    recipientPlaceholder: "مثال: محمد احمد",
    titlePlaceholder: "مثال: سندِ اعتراف",
    descriptionPlaceholder: "مثال: شاندار کارکردگی پر۔",
    generate: "سرٹیفکیٹ بنائیں",
    download: "PDF ڈاؤن لوڈ کریں",
    preparing: "PDF تیار ہو رہی ہے...",
    presented: "یہ سرٹیفکیٹ فخر کے ساتھ پیش کیا جاتا ہے",
    issuedOn: "تاریخِ اجراء:",
    sampleRecipient: "وصول کنندہ کا نام",
    sampleTitle: "سرٹیفکیٹ کا عنوان",
    sampleDescription: "یہاں تفصیل ظاہر ہوگی۔",
    fatherLabel: "والد کا نام",
    fatherSample: "والد کا نام",
    numberLabel: "سرٹیفکیٹ نمبر",
    numberSample: "نمبر ۰۰۰۰",
    cityLabel: "شہر کا نام",
    districtLabel: "ضلع",
    dobLabel: "تاریخ پیدائش",
    completionLabel: "تکمیل کا سال",
    extrasToggle: "شہر، ضلع، تاریخ پیدائش اور تکمیل کا سال شامل کریں",
    recipientShort: "وصول کنندہ کا نام",
    titleShort: "سرٹیفکیٹ کا عنوان",
    oops: "معذرت! براہِ کرم پُر کریں: ",
    and: " اور ",
    pdfLoadError: "PDF ٹول لوڈ نہیں ہو سکا۔ براہِ کرم انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔",
    pdfError: "معذرت، PDF بناتے وقت مسئلہ پیش آیا۔",
    pdfSuffix: "Certificate"
  }
};

// =====================================================
// 3. THE TWO INSTITUTION TYPES
// Each type has its own languages and its own wording.
// =====================================================
const institutionTypes = {
  madaris: {
    badge: "Deeni Madaris",
    languages: ["ar", "ur"],
    defaultLanguage: "ar",
    institutionLabel: { ar: "اسم المدرسة", ur: "مدرسہ کا نام" },
    institutionPlaceholder: { ar: "مثال: مدرسة دار العلوم", ur: "مثال: جامعہ دارالعلوم" },
    sampleInstitution: { ar: "اسم المدرسة", ur: "مدرسہ کا نام" }
  },
  schools: {
    badge: "Schools / Colleges",
    languages: ["en", "ur"],
    defaultLanguage: "en",
    institutionLabel: { en: "Institution Name", ur: "ادارے کا نام" },
    institutionPlaceholder: { en: "e.g. Bright Future Academy", ur: "مثال: برائٹ فیوچر اکیڈمی" },
    sampleInstitution: { en: "Institution Name", ur: "ادارے کا نام" }
  }
};

// What the user has chosen right now
let currentType = "madaris";
let currentLang = "ar";

// Shortcut: the text pack for the language in use
function t() {
  return languages[currentLang];
}

// =====================================================
// 4. SWITCH BETWEEN SCREENS
// =====================================================
function openEditor(typeKey) {
  currentType = typeKey;
  const type = institutionTypes[typeKey];

  // Start downloading the PDF tool now, so "Download PDF" is quick later
  loadPdfLibrary().catch(function () {});

  // Start with a clean form each time
  form.reset();
  dateText.dob = "";
  dateText.date = "";
  resetBulk();
  errorMessage.classList.remove("show");
  pdfErrorMessage.classList.remove("show");
  recipientInput.classList.remove("invalid");
  titleInput.classList.remove("invalid");

  // Start with the default design and show this type's templates
  clearTemplateSelection();
  templateMessage.classList.remove("show");
  document.getElementById("template-form").reset();
  document.getElementById("template-category").value = typeKey;
  renderGallery();

  // Madaris always get the extra fields; Schools only if the user ticks the box
  extraToggle.hidden = (typeKey === "madaris");
  extraCheckbox.checked = false;
  setExtrasEnabled(typeKey === "madaris");

  typeBadge.textContent = type.badge;
  buildLanguageButtons(type);
  setLanguage(type.defaultLanguage);

  selectScreen.hidden = true;
  editorScreen.hidden = false;
  window.scrollTo(0, 0);
}

function showSelectScreen() {
  editorScreen.hidden = true;
  selectScreen.hidden = false;
  window.scrollTo(0, 0);
}

// Make one button for each language this institution type supports
function buildLanguageButtons(type) {
  languageSwitch.innerHTML = "";
  type.languages.forEach(function (langKey) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "language-button";
    button.textContent = languages[langKey].name;
    button.dataset.lang = langKey;
    button.addEventListener("click", function () {
      setLanguage(langKey);
    });
    languageSwitch.appendChild(button);
  });
}

// =====================================================
// 5. CHANGE LANGUAGE (and text direction)
// =====================================================
function setLanguage(langKey) {
  currentLang = langKey;
  const text = t();
  const type = institutionTypes[currentType];

  // Text direction + font class for the form and the preview
  [formPanel, previewPanel].forEach(function (panel) {
    panel.dir = text.dir;
    panel.lang = text.code;
    panel.classList.remove("lang-en", "lang-ar", "lang-ur");
    panel.classList.add("lang-" + langKey);
  });
  certificate.dir = text.dir;
  certificate.lang = text.code;

  // Highlight the active language button
  document.querySelectorAll(".language-button").forEach(function (button) {
    button.classList.toggle("active", button.dataset.lang === langKey);
  });

  // Form labels, placeholders and buttons
  document.getElementById("form-heading").textContent = text.formHeading;
  document.getElementById("preview-heading").textContent = text.previewHeading;
  document.getElementById("label-recipient").textContent = text.recipientLabel;
  document.getElementById("label-institution").textContent = type.institutionLabel[langKey];
  document.getElementById("label-title").textContent = text.titleLabel;
  document.getElementById("label-description").textContent = text.descriptionLabel;
  document.getElementById("label-date").textContent = text.dateLabel;
  recipientInput.placeholder = text.recipientPlaceholder;
  institutionInput.placeholder = type.institutionPlaceholder[langKey];
  titleInput.placeholder = text.titlePlaceholder;
  descriptionInput.placeholder = text.descriptionPlaceholder;
  document.getElementById("generate-button").textContent = text.generate;
  downloadButton.textContent = text.download;

  // Fixed sentences on the certificate
  document.getElementById("out-presented").textContent = text.presented;
  document.getElementById("out-issued-label").textContent = text.issuedOn;

  document.getElementById("label-father").textContent = text.fatherLabel;
  document.getElementById("label-certno").textContent = text.numberLabel;
  document.getElementById("label-city").textContent = text.cityLabel;
  document.getElementById("label-district").textContent = text.districtLabel;
  document.getElementById("label-dob").textContent = text.dobLabel;
  document.getElementById("label-completion").textContent = text.completionLabel;
  document.getElementById("extra-toggle-text").textContent = text.extrasToggle;
  cityInput.placeholder = text.cityLabel;
  districtInput.placeholder = text.districtLabel;
  completionInput.placeholder = text.completionLabel;
  fatherInput.placeholder = text.fatherSample;
  certnoInput.placeholder = text.numberSample;

  // Hide old error messages (they were in the previous language)
  errorMessage.classList.remove("show");
  pdfErrorMessage.classList.remove("show");
  recipientInput.classList.remove("invalid");
  titleInput.classList.remove("invalid");

  updatePreview();
  refreshFields(); // text direction may have changed
}

// =====================================================
// 6. THE LIVE PREVIEW (same idea as before)
// =====================================================
function formatDate(value) {
  if (value === "") {
    return "—";
  }
  return new Date(value + "T00:00:00").toLocaleDateString(t().dateLocale, {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function updatePreview() {
  const text = t();
  const type = institutionTypes[currentType];

  // Show the typed text, or a faded sample if the field is empty
  function fill(element, value, sample) {
    const clean = value.trim();
    element.textContent = clean || sample;
    element.classList.toggle("is-empty", clean === "");
  }

  fill(outRecipient, recipientInput.value, text.sampleRecipient);
  fill(outInstitution, institutionInput.value, type.sampleInstitution[currentLang]);
  fill(outTitle, titleInput.value, text.sampleTitle);
  fill(outDescription, descriptionInput.value, text.sampleDescription);
  fill(outFather, fatherInput.value, text.fatherSample);
  fill(outNumber, certnoInput.value, text.numberSample);
  fill(outCity, cityInput.value, text.cityLabel);
  fill(outDistrict, districtInput.value, text.districtLabel);
  fill(outYear, completionInput.value, text.completionLabel);
  fill(outDob, dobInput.value === "" ? dateText.dob : formatDate(dobInput.value), text.dobLabel);

  // A date from a sheet that is not a real date (e.g. "Spring 2010") is shown as written
  const useDateText = dateInput.value === "" && dateText.date !== "";
  outDate.textContent = useDateText ? dateText.date : formatDate(dateInput.value);
  outDate.parentElement.classList.toggle("is-empty", dateInput.value === "" && !useDateText);
}

// Dates from a sheet that could not be read as a calendar date
const dateText = { dob: "", date: "" };

// =====================================================
// 7. CHECK THE REQUIRED FIELDS
// "box" is the message box to show errors in.
// =====================================================
function validateForm(box) {
  box = box || errorMessage;
  const text = t();
  const missing = [];

  recipientInput.classList.remove("invalid");
  titleInput.classList.remove("invalid");

  if (recipientInput.value.trim() === "") {
    missing.push(text.recipientShort);
    recipientInput.classList.add("invalid");
  }
  if (titleInput.value.trim() === "") {
    missing.push(text.titleShort);
    titleInput.classList.add("invalid");
  }

  if (missing.length > 0) {
    box.textContent = text.oops + missing.join(text.and) + ".";
    box.classList.add("show");
    return false;
  }

  errorMessage.classList.remove("show");
  pdfErrorMessage.classList.remove("show");
  return true;
}

// =====================================================
// 8. EVENTS (things that happen when the user does something)
// =====================================================

// Click on an institution card
document.querySelectorAll(".type-card").forEach(function (card) {
  card.addEventListener("click", function () {
    openEditor(card.dataset.type);
  });
});

// Back button
backButton.addEventListener("click", showSelectScreen);

// Live preview while typing
const allInputs = [recipientInput, institutionInput, titleInput, descriptionInput, dateInput, fatherInput, certnoInput, cityInput, districtInput, dobInput, completionInput];
allInputs.forEach(function (input) {
  input.addEventListener("input", function () {
    // Typing a date by hand replaces a date that came from the sheet
    if (input === dobInput) dateText.dob = "";
    if (input === dateInput) dateText.date = "";
    updatePreview();
    if (errorMessage.classList.contains("show")) {
      validateForm();
    }
    if (pdfErrorMessage.classList.contains("show")) {
      validateForm(pdfErrorMessage);
    }
  });
});

// Generate Certificate button
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (validateForm()) {
    updatePreview();
  }
});

// Big libraries are NOT loaded with the page. They are fetched only when needed:
//   html2pdf.js -> when the editor opens or Download is clicked
//   SheetJS     -> when someone uploads a sheet or asks for the sample sheet
const PDF_LIBRARY_URL = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
const SHEET_LIBRARY_URL = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
const scriptPromises = {};

// Load a script once. "globalName" is what the script creates (e.g. "XLSX").
function loadScript(url, globalName) {
  if (typeof window[globalName] !== "undefined") {
    return Promise.resolve();
  }
  if (!scriptPromises[url]) {
    scriptPromises[url] = new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.crossOrigin = "anonymous"; // lets the offline cache keep a copy
      script.onload = function () { resolve(); };
      script.onerror = function () {
        script.remove();
        delete scriptPromises[url]; // allow another try later
        reject(new Error("load"));
      };
      document.head.appendChild(script);
    });
  }
  return scriptPromises[url];
}

function loadPdfLibrary() {
  return loadScript(PDF_LIBRARY_URL, "html2pdf");
}

function loadSheetLibrary() {
  return loadScript(SHEET_LIBRARY_URL, "XLSX");
}

// Download PDF button
downloadButton.addEventListener("click", function () {
  const text = t();

  // 1. Same checks as the Generate button
  if (!validateForm(pdfErrorMessage)) {
    return;
  }
  updatePreview();

  downloadButton.disabled = true;
  downloadButton.textContent = text.preparing;

  // 2. Make sure the PDF library is loaded (it needs internet the first time)
  loadPdfLibrary()
    .then(function () {
      return createPdf(text);
    })
    .catch(function (error) {
      pdfErrorMessage.textContent = (error && error.message === "load") ? text.pdfLoadError : text.pdfError;
      pdfErrorMessage.classList.add("show");
    })
    .finally(function () {
      downloadButton.disabled = false;
      downloadButton.textContent = t().download;
    });
});

// Make an off-screen copy of the certificate as it looks right now,
// plus the PDF settings for it. Used for one certificate and for bulk.
// "quality" lowers the picture size for bulk PDFs with many pages.
function preparePdfPage(text, quality) {
  // Copy ONLY the certificate. Default design = A4 landscape shape;
  // with a template = the shape of the uploaded picture.
  const ratio = selectedTemplate ? templateRatio : 1.4142;

  // Page width in mm: A4 landscape, or the template's own shape
  const pageWidthMm = (!selectedTemplate || ratio >= 1) ? 297 : 210;

  // html2pdf draws on a canvas exactly as wide as the page (in CSS pixels,
  // rounded down). The copy must be that wide too, or the PDF gets a white
  // strip on the right and an empty band at the bottom.
  const width = Math.floor(pageWidthMm * 96 / 25.4);
  const height = Math.round(width / ratio);

  const copy = certificate.cloneNode(true);
  copy.removeAttribute("id");
  copy.style.width = width + "px";
  copy.style.height = height + "px";

  // html2pdf moves the copy out of its holder, so anything the holder gave it
  // (language font, full-height inner border) must be on the copy itself
  copy.classList.add("lang-" + currentLang);
  const inner = copy.querySelector(".certificate-inner");
  inner.style.height = "100%";
  inner.style.minHeight = "0";

  // With a template: hide the guides and size the text for this width.
  // Positions are percentages, so they land on the same spot of the picture.
  if (selectedTemplate) {
    copy.classList.add("for-pdf");
    applyFields(copy, width);
  }

  // The copy sits off-screen; it needs the language class so fonts match
  const holder = document.createElement("div");
  holder.className = "pdf-holder lang-" + currentLang;
  holder.dir = text.dir;
  holder.appendChild(copy);
  document.body.appendChild(holder);

  // PDF settings
  const high = quality !== "bulk";
  const options = {
    margin: 0,
    image: { type: "jpeg", quality: high ? 1 : 0.92 },
    html2canvas: {
      scale: high ? 3 : 2,
      scrollX: 0,
      scrollY: 0,
      // Width without the scrollbar; otherwise the picture is shifted ~8px right
      windowWidth: document.documentElement.clientWidth,
      backgroundColor: "#ffffff"
    },
    jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
  };

  // A template gets a page with the same shape as its picture (no stretching)
  if (selectedTemplate) {
    options.jsPDF = ratio >= 1
      ? { unit: "mm", format: [pageWidthMm, pageWidthMm / ratio], orientation: "landscape" }
      : { unit: "mm", format: [pageWidthMm, pageWidthMm / ratio], orientation: "portrait" };
  }

  return { copy: copy, holder: holder, options: options };
}

// Turn any text into a safe file name part, e.g. "Sarah Ahmed" -> "Sarah_Ahmed"
function safeFileName(value) {
  return String(value)
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "_")
    .replace(/^_+|_+$/g, "");
}

function createPdf(text) {
  const page = preparePdfPage(text, "high");
  const copy = page.copy;
  const holder = page.holder;
  const options = page.options;

  // File name, e.g. "Sarah_Ahmed_Certificate.pdf"
  options.filename = safeFileName(recipientInput.value) + "_" + text.pdfSuffix + ".pdf";

  // Create the PDF, then clean up
  const job = html2pdf()
    .set(options)
    .from(copy)
    .toPdf()
    .get("pdf")
    .then(function (pdf) {
      // Rounding can create an empty extra page; remove it
      while (pdf.internal.getNumberOfPages() > 1) {
        pdf.deletePage(pdf.internal.getNumberOfPages());
      }
    })
    .save();

  return Promise.resolve(job).finally(function () {
    holder.remove();
  });
}

// =====================================================
// 9. TEMPLATE MANAGEMENT
// Templates are saved in the browser's localStorage.
// Nothing is sent to the internet.
// =====================================================
const STORAGE_KEY = "certificateMakerTemplates";
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const templateForm = document.getElementById("template-form");
const templateNameInput = document.getElementById("template-name");
const templateCategoryInput = document.getElementById("template-category");
const templateFileInput = document.getElementById("template-file");
const templateMessage = document.getElementById("template-message");
const gallery = document.getElementById("gallery");
const galleryCount = document.getElementById("gallery-count");
const useDefaultButton = document.getElementById("use-default");

const certBg = document.getElementById("cert-bg");
const textLayer = document.getElementById("text-layer");
const layoutControls = document.getElementById("layout-controls");
const posField = document.getElementById("pos-field");
const posSize = document.getElementById("pos-size");
const posFont = document.getElementById("pos-font");
const posAlign = document.getElementById("pos-align");
const posColor = document.getElementById("pos-color");
const posDir = document.getElementById("pos-dir");
const posReadout = document.getElementById("pos-readout");

const categoryNames = { madaris: "Deeni Madaris", schools: "Schools / Colleges" };

let selectedTemplate = null; // the template currently used as background

// ----- Read and save the list of templates -----
function loadTemplates() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // nothing saved yet, or the data was damaged
  }
}

// Returns true if saved, false if the browser storage is full
function saveTemplates(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

// ----- Small helper to show a message under the upload form -----
function showTemplateMessage(text, kind) {
  templateMessage.textContent = text;
  templateMessage.className = "message show " + kind; // kind = "error" or "success"
}

// ----- Turn the chosen image into a smaller picture (saves storage space) -----
// Tries a few sizes until the picture is small enough.
function compressImage(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onerror = function () { reject(new Error("read")); };
    reader.onload = function () {
      const img = new Image();
      img.onerror = function () { reject(new Error("image")); };
      img.onload = function () {
        const attempts = [
          { width: 1600, quality: 0.9 },
          { width: 1400, quality: 0.8 },
          { width: 1200, quality: 0.7 }
        ];
        let result = "";
        for (let i = 0; i < attempts.length; i++) {
          const scale = Math.min(1, attempts[i].width / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff"; // PNG see-through areas become white
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          result = canvas.toDataURL("image/jpeg", attempts[i].quality);
          if (result.length < 1200000) break; // small enough
        }
        resolve(result);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ----- Upload Template form -----
templateForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = templateNameInput.value.trim();
  const category = templateCategoryInput.value;
  const file = templateFileInput.files[0];

  if (name === "") {
    showTemplateMessage("Please enter a template name.", "error");
    return;
  }
  if (!file) {
    showTemplateMessage("Please choose a PNG or JPG image.", "error");
    return;
  }
  if (file.type !== "image/png" && file.type !== "image/jpeg") {
    showTemplateMessage("Only PNG and JPG/JPEG images are allowed.", "error");
    return;
  }
  if (file.size > MAX_FILE_SIZE) {
    showTemplateMessage("This image is too large. Please choose one under 10 MB.", "error");
    return;
  }

  compressImage(file)
    .then(function (imageData) {
      const templates = loadTemplates();
      templates.push({
        id: "t" + Date.now(),
        name: name,
        category: category,
        image: imageData,
        fields: null // text positions, filled in when the user edits them
      });

      if (!saveTemplates(templates)) {
        showTemplateMessage(
          "Your browser storage is full, so this template was not saved. " +
          "Please delete some old templates or use a smaller image, then try again.",
          "error"
        );
        return;
      }

      templateForm.reset();
      templateCategoryInput.value = currentType;
      showTemplateMessage(
        "Template saved under " + categoryNames[category] + ".",
        "success"
      );
      renderGallery();
    })
    .catch(function () {
      showTemplateMessage("Sorry, this image could not be read. Please try another file.", "error");
    });
});

// ----- Gallery -----
function renderGallery() {
  const templates = loadTemplates().filter(function (item) {
    return item.category === currentType;
  });

  galleryCount.textContent = "· " + categoryNames[currentType] + " (" + templates.length + ")";
  updateBulkTip(); // the tip depends on whether a template is selected
  gallery.innerHTML = "";

  if (templates.length === 0) {
    const empty = document.createElement("p");
    empty.className = "gallery-empty";
    empty.textContent = "No templates yet. Upload your first design on the left.";
    gallery.appendChild(empty);
    return;
  }

  templates.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "template-card";
    if (selectedTemplate && selectedTemplate.id === item.id) {
      card.classList.add("selected");
    }

    const thumb = document.createElement("img");
    thumb.className = "template-thumb";
    thumb.src = item.image;
    thumb.alt = item.name;
    thumb.loading = "lazy";
    thumb.decoding = "async";

    const info = document.createElement("div");
    info.className = "template-info";
    const nameEl = document.createElement("p");
    nameEl.className = "template-name";
    nameEl.textContent = item.name; // textContent keeps the name safe
    const categoryEl = document.createElement("p");
    categoryEl.className = "template-category";
    categoryEl.textContent = categoryNames[item.category];
    info.appendChild(nameEl);
    info.appendChild(categoryEl);

    const actions = document.createElement("div");
    actions.className = "template-actions";

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    const isSelected = selectedTemplate && selectedTemplate.id === item.id;
    selectBtn.textContent = isSelected ? "Selected ✓" : "Select";
    selectBtn.disabled = !!isSelected;
    selectBtn.addEventListener("click", function () {
      selectTemplate(item.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-button";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      deleteTemplate(item.id);
    });

    actions.appendChild(selectBtn);
    actions.appendChild(deleteBtn);
    card.appendChild(thumb);
    card.appendChild(info);
    card.appendChild(actions);
    gallery.appendChild(card);
  });
}

// ----- Select / delete -----
let templateRatio = 297 / 210; // width / height of the selected picture

function selectTemplate(id) {
  const item = loadTemplates().find(function (t) { return t.id === id; });
  if (!item) return;

  // Load the picture first, to learn its real shape (width / height)
  const probe = new Image();
  function finish() {
    selectedTemplate = item;
    certificate.classList.add("has-template");
    certificate.style.aspectRatio = String(templateRatio);
    certBg.style.backgroundImage = 'url("' + item.image + '")';

    fieldSettings = mergeFields(item.fields);
    setFieldsInteractive(true);
    layoutControls.hidden = false;

    updatePreview();
    refreshFields();
    selectField(activeField);
    renderGallery();
  }
  probe.onload = function () {
    templateRatio = probe.naturalWidth / probe.naturalHeight;
    finish();
  };
  probe.onerror = function () {
    templateRatio = 297 / 210;
    finish();
  };
  probe.src = item.image;
}

// Go back to the default design (no background picture)
function clearTemplateSelection() {
  selectedTemplate = null;
  certificate.classList.remove("has-template");
  certificate.style.aspectRatio = "";
  certBg.style.backgroundImage = "";
  FIELD_KEYS.forEach(function (key) {
    const el = fieldElement(certificate, key);
    el.removeAttribute("style");
    el.removeAttribute("dir");
    el.classList.remove("field-selected");
  });
  setFieldsInteractive(false);
  layoutControls.hidden = true;
}

function deleteTemplate(id) {
  const templates = loadTemplates();
  const item = templates.find(function (t) { return t.id === id; });
  if (!item) return;
  if (!confirm('Delete the template "' + item.name + '"?')) return;

  saveTemplates(templates.filter(function (t) { return t.id !== id; }));

  if (selectedTemplate && selectedTemplate.id === id) {
    clearTemplateSelection();
  }
  renderGallery();
}

useDefaultButton.addEventListener("click", function () {
  clearTemplateSelection();
  renderGallery();
});

// =====================================================
// 10. TEXT POSITIONING EDITOR
// Every text item ("field") has its own settings:
//   x, y  = position in PERCENT of the certificate (0-100)
//   size  = font size in PERCENT of the certificate width
// Because these are percentages, the text stays on the same spot of the
// picture when the preview is resized, and in the PDF.
// =====================================================
const FIELD_KEYS = ["student", "father", "number", "date", "institution", "title", "description", "city", "district", "dob", "year"];
const EXTRA_KEYS = ["city", "district", "dob", "year"]; // Madaris extras
const FIELD_NAMES = {
  student: "Student Name",
  father: "Father Name",
  number: "Certificate Number",
  date: "Issue Date",
  institution: "Institution Name",
  title: "Certificate Title",
  description: "Description",
  city: "City Name",
  district: "District",
  dob: "Date of Birth",
  year: "Year of Completion"
};

// Where each field starts. dir "" = follow the chosen language.
const DEFAULT_FIELDS = {
  student:     { x: 50, y: 45, size: 3.4, color: "#14213d", font: "", align: "center", dir: "" },
  father:      { x: 50, y: 55, size: 2.2, color: "#14213d", font: "", align: "center", dir: "" },
  number:      { x: 12, y: 90, size: 1.6, color: "#14213d", font: "", align: "center", dir: "" },
  date:        { x: 85, y: 90, size: 1.6, color: "#14213d", font: "", align: "center", dir: "" },
  institution: { x: 50, y: 12, size: 1.8, color: "#14213d", font: "", align: "center", dir: "" },
  title:       { x: 50, y: 24, size: 3.2, color: "#14213d", font: "", align: "center", dir: "" },
  description: { x: 50, y: 70, size: 1.8, color: "#14213d", font: "", align: "center", dir: "" },
  city:        { x: 28, y: 60, size: 2.0, color: "#14213d", font: "", align: "center", dir: "" },
  district:    { x: 50, y: 63, size: 2.0, color: "#14213d", font: "", align: "center", dir: "" },
  dob:         { x: 72, y: 60, size: 2.0, color: "#14213d", font: "", align: "center", dir: "" },
  year:        { x: 50, y: 80, size: 2.0, color: "#14213d", font: "", align: "center", dir: "" }
};

let fieldSettings = mergeFields(null); // settings of the selected template
let activeField = "student";           // the field being edited

function mergeFields(saved) {
  const result = JSON.parse(JSON.stringify(DEFAULT_FIELDS));
  if (saved) {
    FIELD_KEYS.forEach(function (key) {
      Object.assign(result[key], saved[key] || {});
    });
  }
  return result;
}

function fieldElement(root, key) {
  return root.querySelector('[data-field="' + key + '"]');
}

// Put one field in place using its settings
function positionField(el, s, certificateWidth) {
  const shift = s.align === "left" ? "0%" : s.align === "right" ? "-100%" : "-50%";
  el.style.left = s.x + "%";
  el.style.top = s.y + "%";
  el.style.transform = "translate(" + shift + ", -50%)";
  el.style.textAlign = s.align;
  el.style.color = s.color;
  el.style.fontFamily = s.font; // empty = use the language font
  el.style.fontSize = (certificateWidth * s.size / 100) + "px";
  el.dir = s.dir || languages[currentLang].dir;
}

// Place every field. "root" is the certificate (or the PDF copy of it).
function applyFields(root, certificateWidth) {
  FIELD_KEYS.forEach(function (key) {
    positionField(fieldElement(root, key), fieldSettings[key], certificateWidth);
  });
}

function refreshFields() {
  if (!selectedTemplate) return;
  const width = certificate.clientWidth;
  if (width === 0) return; // editor is hidden
  applyFields(certificate, width);
}

// Make the fields draggable (and keyboard-friendly) only with a template
function setFieldsInteractive(on) {
  FIELD_KEYS.forEach(function (key) {
    const el = fieldElement(certificate, key);
    if (on) {
      el.tabIndex = 0;
    } else {
      el.removeAttribute("tabindex");
    }
  });
}

// ----- Choose which field the controls edit -----
function selectField(key) {
  activeField = key;
  posField.value = key;

  const s = fieldSettings[key];
  posSize.value = s.size;
  posFont.value = s.font;
  posAlign.value = s.align;
  posColor.value = s.color;
  posDir.value = s.dir;

  FIELD_KEYS.forEach(function (k) {
    fieldElement(certificate, k).classList.toggle("field-selected", k === key);
  });
  updateReadout();
}

function updateReadout() {
  const s = fieldSettings[activeField];
  posReadout.textContent =
    FIELD_NAMES[activeField] + " — X: " + s.x.toFixed(1) + "%   Y: " + s.y.toFixed(1) + "%";
}

// ----- Remember the positions for this template -----
function saveFields() {
  if (!selectedTemplate) return;
  selectedTemplate.fields = JSON.parse(JSON.stringify(fieldSettings));
  const templates = loadTemplates();
  templates.forEach(function (item) {
    if (item.id === selectedTemplate.id) item.fields = selectedTemplate.fields;
  });
  if (!saveTemplates(templates)) {
    showTemplateMessage(
      "Your browser storage is full, so the text positions could not be saved.",
      "error"
    );
  }
}

// ----- Controls: change the selected field -----
posField.addEventListener("change", function () {
  selectField(posField.value);
});

function bindControl(control, property, convert) {
  control.addEventListener("input", function () {
    fieldSettings[activeField][property] = convert(control.value);
    refreshFields();
    updateReadout();
  });
  control.addEventListener("change", saveFields); // save when the user lets go
}
bindControl(posSize, "size", Number);
bindControl(posFont, "font", String);
bindControl(posAlign, "align", String);
bindControl(posColor, "color", String);
bindControl(posDir, "dir", String);

document.getElementById("pos-reset").addEventListener("click", function () {
  fieldSettings = mergeFields(null);
  refreshFields();
  selectField(activeField);
  saveFields();
});

// ----- Drag and drop on the certificate -----
let drag = null;

function clamp(value) {
  return Math.min(100, Math.max(0, Math.round(value * 10) / 10));
}

FIELD_KEYS.forEach(function (key) {
  const el = fieldElement(certificate, key);

  el.addEventListener("pointerdown", function (event) {
    if (!selectedTemplate) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault(); // no text selection while dragging
    el.focus();
    selectField(key);

    const rect = certificate.getBoundingClientRect();
    const s = fieldSettings[key];
    drag = {
      el: el,
      key: key,
      rect: rect,
      // distance between the pointer and the text's anchor point
      dx: (event.clientX - rect.left) / rect.width * 100 - s.x,
      dy: (event.clientY - rect.top) / rect.height * 100 - s.y
    };
    el.setPointerCapture(event.pointerId);
  });

  el.addEventListener("pointermove", function (event) {
    if (!drag || drag.el !== el) return;
    const s = fieldSettings[drag.key];
    s.x = clamp((event.clientX - drag.rect.left) / drag.rect.width * 100 - drag.dx);
    s.y = clamp((event.clientY - drag.rect.top) / drag.rect.height * 100 - drag.dy);
    refreshFields();
    updateReadout();
  });

  function endDrag() {
    if (!drag || drag.el !== el) return;
    drag = null;
    saveFields();
  }
  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);

  // Arrow keys move the selected text by 0.5%
  el.addEventListener("keydown", function (event) {
    if (!selectedTemplate) return;
    const moves = {
      ArrowLeft: [-0.5, 0], ArrowRight: [0.5, 0],
      ArrowUp: [0, -0.5], ArrowDown: [0, 0.5]
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    const s = fieldSettings[key];
    s.x = clamp(s.x + moves[event.key][0]);
    s.y = clamp(s.y + moves[event.key][1]);
    selectField(key);
    refreshFields();
    saveFields();
  });
});

// Keep the text on the right spot when the preview is resized
if (window.ResizeObserver) {
  new ResizeObserver(refreshFields).observe(certificate);
}

// =====================================================
// 11. EXTRA FIELDS (City, Date of Birth, Year of Completion)
// Always on for Deeni Madaris. For Schools / Colleges they are
// off unless the user ticks the checkbox.
// =====================================================
function setExtrasEnabled(on) {
  extraFields.hidden = !on;
  certificate.classList.toggle("extras-on", on);

  // Show or hide these three choices in the Text Positioning Editor
  document.querySelectorAll("#pos-field .extra-option").forEach(function (option) {
    option.hidden = !on;
    option.disabled = !on;
  });

  // If the field being edited just disappeared, go back to the student name
  if (!on && EXTRA_KEYS.indexOf(activeField) !== -1) {
    activeField = "student";
    if (selectedTemplate) selectField("student");
  }
  refreshFields();
}

extraCheckbox.addEventListener("change", function () {
  setExtrasEnabled(extraCheckbox.checked);
});

// =====================================================
// 12. NAVBAR LINKS
// If the user is inside the editor, go back to the landing page first,
// then the browser scrolls to the chosen section.
// =====================================================
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
    if (!editorScreen.hidden) {
      showSelectScreen();
    }
  });
});

// =====================================================
// 13. MOBILE MENU (the ☰ button on small screens)
// =====================================================
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

// Escape or a click outside closes the menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", function (event) {
  if (navLinks.classList.contains("open") && !event.target.closest(".navbar")) {
    setMenu(false);
  }
});

// =====================================================
// 14. SCROLL ANIMATIONS
// Items with class "reveal" fade in when they scroll into view.
// =====================================================
(function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });

  items.forEach(function (item) { observer.observe(item); });
})();

// =====================================================
// 15. OFFLINE SUPPORT (installable app)
// The service worker keeps a copy of the site so it opens without internet.
// It only works on https (or on localhost while testing).
// =====================================================
if ("serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {
      // Not critical: the site still works without it
    });
  });
}

// =====================================================
// 16. BULK CERTIFICATES FROM AN EXCEL / CSV SHEET
// Each row of the sheet becomes one page of a single PDF.
// The file is read inside the browser; it is never uploaded.
// =====================================================
const bulkFileInput = document.getElementById("bulk-file");
const bulkDrop = document.getElementById("bulk-drop");
const bulkMessage = document.getElementById("bulk-message");
const bulkWork = document.getElementById("bulk-work");
const bulkFileName = document.getElementById("bulk-file-name");
const bulkSheetRow = document.getElementById("bulk-sheet-row");
const bulkSheetSelect = document.getElementById("bulk-sheet");
const bulkHeaderCheckbox = document.getElementById("bulk-header");
const mappingGrid = document.getElementById("mapping-grid");
const bulkTip = document.getElementById("bulk-tip");
const bulkCount = document.getElementById("bulk-count");
const bulkTable = document.getElementById("bulk-table");
const bulkGenerate = document.getElementById("bulk-generate");
const bulkCancel = document.getElementById("bulk-cancel");
const bulkProgress = document.getElementById("bulk-progress");
const bulkProgressFill = document.getElementById("bulk-progress-fill");
const bulkProgressText = document.getElementById("bulk-progress-text");

const MAX_SHEET_SIZE = 10 * 1024 * 1024; // 10 MB

// Every field that can come from the sheet, and the column names we recognise
// (English, Urdu and Arabic). Spaces, dots and capital letters do not matter.
const BULK_FIELDS = [
  { key: "student", label: "Student Name *", input: recipientInput,
    names: ["name", "student name", "student", "students name", "recipient", "recipient name", "full name", "candidate", "candidate name",
            "نام", "طالب علم کا نام", "طالب علم", "نام طالب علم", "اسم الطالب", "الاسم", "اسم"] },
  { key: "father", label: "Father Name", input: fatherInput,
    names: ["father name", "father", "fathers name", "f name", "fname", "s/o", "son of", "d/o", "guardian",
            "ولدیت", "والد کا نام", "والد", "ولد", "اسم الأب", "اسم الاب"] },
  { key: "district", label: "District", input: districtInput,
    names: ["district", "distt", "dist", "zila", "zilla", "ضلع", "المديرية", "المحافظة"] },
  { key: "city", label: "City Name", input: cityInput,
    names: ["city", "city name", "town", "village", "شہر", "شہر کا نام", "گاؤں", "المدينة"] },
  { key: "dob", label: "Date of Birth", input: dobInput, date: true,
    names: ["dob", "date of birth", "birth date", "birthdate", "birthday", "تاریخ پیدائش", "تاريخ الميلاد"] },
  { key: "year", label: "Year of Completion", input: completionInput,
    names: ["year", "year of completion", "completion year", "passing year", "session",
            "سال", "سن", "تکمیل کا سال", "سال تکمیل", "سنة الإتمام", "سنة التخرج"] },
  { key: "number", label: "Certificate Number", input: certnoInput,
    names: ["certificate number", "certificate no", "cert no", "certno", "registration no", "registration number", "reg no",
            "سند نمبر", "سرٹیفکیٹ نمبر", "رقم الشهادة"] },
  { key: "institution", label: "Institution Name", input: institutionInput,
    names: ["institution", "institution name", "school", "college", "madrasa", "madrasah", "jamia",
            "مدرسہ", "ادارہ", "جامعہ", "المدرسة", "المعهد"] },
  { key: "title", label: "Certificate Title", input: titleInput,
    names: ["title", "certificate title", "course", "عنوان", "سند کا عنوان", "عنوان الشهادة"] },
  { key: "description", label: "Description", input: descriptionInput,
    names: ["description", "remarks", "details", "note", "تفصیل", "کیفیت", "الوصف"] },
  { key: "date", label: "Issue Date", input: dateInput, date: true,
    names: ["issue date", "date of issue", "date", "issued on", "تاریخ اجراء", "تاریخ", "تاريخ الإصدار", "التاريخ"] }
];

// For "contains" matching, specific fields go first and the plain "name" goes last,
// so "Name of Father" becomes Father Name and not Student Name.
const LOOSE_MATCH_ORDER = ["father", "district", "city", "dob", "year", "number", "institution", "title", "description", "date", "student"];

let bulk = null;     // the sheet being worked on
let bulkJob = null;  // the PDF being made right now

// ----- Small helpers -----
function showBulkMessage(text, kind) {
  bulkMessage.textContent = text;
  bulkMessage.className = "message show " + kind; // "error", "success" or "info"
}

function bulkField(key) {
  return BULK_FIELDS.find(function (f) { return f.key === key; });
}

// Turn Urdu/Arabic digits (۱۲۳ / ١٢٣) into 123
function westernDigits(value) {
  return String(value)
    .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
    .replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; });
}

// Make column names easy to compare: "Father's Name" -> "fathersname"
function normalizeHeader(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFC")
    .replace(/[\u064B-\u065F\u0670\u200C\u200D]/g, "") // Arabic vowel marks, joiners
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ہةۃ]/g, "ه")
    .replace(/[أإآ]/g, "ا")
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}

// A real calendar date? Returns "YYYY-MM-DD" or ""
function isoDate(y, m, d) {
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return "";
  return y + "-" + pad2(m) + "-" + pad2(d);
}

// Read a date cell. Excel stores dates as numbers; typed dates are text.
// Returns { iso: "YYYY-MM-DD" } when understood, otherwise { text: "as written" }.
function readDate(raw, shown) {
  if (typeof raw === "number" && raw >= 3000 && raw < 2958466) {
    const parts = XLSX.SSF.parse_date_code(raw);
    const iso = parts ? isoDate(parts.y, parts.m, parts.d) : "";
    if (iso) return { iso: iso, text: "" };
  }
  const text = westernDigits(shown).trim();
  if (text === "") return { iso: "", text: "" };

  // 2010-03-15
  let m = text.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
  if (m) {
    const iso = isoDate(+m[1], +m[2], +m[3]);
    if (iso) return { iso: iso, text: "" };
  }
  // 15/03/2010 or 15-3-10 (day first, as used in Pakistan)
  m = text.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2}|\d{4})$/);
  if (m) {
    let day = +m[1];
    let month = +m[2];
    let year = +m[3];
    if (year < 100) {
      year += (2000 + year > new Date().getFullYear()) ? 1900 : 2000;
    }
    if (month > 12 && day <= 12) { // clearly month-first, e.g. 03/15/2010
      const swap = day; day = month; month = swap;
    }
    const iso = isoDate(year, month, day);
    if (iso) return { iso: iso, text: "" };
  }
  return { iso: "", text: String(shown).trim() };
}

function cellText(row, col) {
  if (col < 0) return "";
  const value = row.text[col];
  return value === undefined || value === null ? "" : String(value).trim();
}

function cellDate(row, col) {
  if (col < 0) return { iso: "", text: "" };
  return readDate(row.raw[col], row.text[col] === undefined ? "" : row.text[col]);
}

function rowName(row) {
  return bulk ? cellText(row, bulk.map.student) : "";
}

// ----- Read the file -----
function readSheetFile(file) {
  const isCsv = /\.csv$/i.test(file.name) || file.type === "text/csv";
  if (isCsv) {
    return file.text().then(function (text) {
      // raw: keep every value exactly as written (no guessing of dates)
      return XLSX.read(text.replace(/^\uFEFF/, ""), { type: "string", raw: true });
    });
  }
  return file.arrayBuffer().then(function (data) {
    return XLSX.read(data, { type: "array" });
  });
}

// Every row with both the stored value (raw) and the value as Excel shows it (text)
function sheetRows(sheet) {
  const options = { header: 1, defval: "", blankrows: true };
  const raw = XLSX.utils.sheet_to_json(sheet, Object.assign({ raw: true }, options));
  const text = XLSX.utils.sheet_to_json(sheet, Object.assign({ raw: false }, options));
  // The used area may start lower than row 1 (empty rows at the top)
  const firstRow = sheet["!ref"] ? XLSX.utils.decode_range(sheet["!ref"]).s.r : 0;
  const rows = [];
  raw.forEach(function (rawRow, i) {
    const textRow = text[i] || [];
    const hasData = textRow.some(function (v) { return String(v).trim() !== ""; });
    if (hasData) rows.push({ raw: rawRow, text: textRow, sheetRow: firstRow + i + 1 });
  });
  return rows;
}

function handleBulkFile(file) {
  if (!file) return;
  if (bulkJob) return; // busy making a PDF

  if (!/\.(xlsx|xlsm|xls|csv|ods)$/i.test(file.name)) {
    showBulkMessage("Please choose an Excel (.xlsx, .xls), OpenDocument (.ods) or CSV file.", "error");
    return;
  }
  if (file.size > MAX_SHEET_SIZE) {
    showBulkMessage("This file is too large. Please choose one under 10 MB.", "error");
    return;
  }

  showBulkMessage("Reading " + file.name + "…", "info");
  loadSheetLibrary()
    .then(function () { return readSheetFile(file); })
    .then(function (workbook) {
      bulk = { workbook: workbook, fileName: file.name, sheetName: "", rows: [], headers: [], data: [], map: {}, selected: [], activeRow: -1 };
      bulkFileName.textContent = file.name;

      // Choose the first sheet that has something in it
      const names = workbook.SheetNames;
      bulkSheetSelect.innerHTML = "";
      names.forEach(function (name) {
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        bulkSheetSelect.appendChild(option);
      });
      bulkSheetRow.hidden = names.length < 2;
      const first = names.find(function (name) { return sheetRows(workbook.Sheets[name]).length > 0; }) || names[0];
      bulkSheetSelect.value = first;
      loadBulkSheet(first);
    })
    .catch(function (error) {
      if (error && error.message === "load") {
        showBulkMessage("The Excel tool could not load. Please check your internet connection and try again.", "error");
      } else {
        showBulkMessage("Sorry, this file could not be read. Please save it as .xlsx or .csv and try again.", "error");
      }
    })
    .finally(function () {
      bulkFileInput.value = ""; // so the same file can be chosen again
    });
}

function loadBulkSheet(sheetName) {
  bulk.sheetName = sheetName;
  bulk.rows = sheetRows(bulk.workbook.Sheets[sheetName]);
  buildBulkData();

  if (bulk.data.length === 0) {
    bulkWork.hidden = true;
    showBulkMessage('The sheet "' + sheetName + '" has no student rows.', "error");
    return;
  }
  bulkWork.hidden = false;
  const named = bulk.selected.filter(Boolean).length;
  showBulkMessage("Found " + bulk.data.length + " rows in \"" + sheetName + "\"" +
    (named < bulk.data.length ? " (" + (bulk.data.length - named) + " without a name)." : "."), "success");
}

// Split the rows into column names + students, then match the columns
function buildBulkData() {
  const hasHeader = bulkHeaderCheckbox.checked;
  const width = bulk.rows.reduce(function (max, row) { return Math.max(max, row.text.length); }, 0);

  bulk.headers = [];
  for (let i = 0; i < width; i++) {
    const name = hasHeader && bulk.rows[0] ? String(bulk.rows[0].text[i] || "").trim() : "";
    bulk.headers.push(name || "Column " + XLSX.utils.encode_col(i));
  }
  bulk.data = hasHeader ? bulk.rows.slice(1) : bulk.rows.slice();
  bulk.map = hasHeader ? autoMatchColumns(bulk.headers) : emptyMap(width > 0 ? 0 : -1);
  bulk.selected = bulk.data.map(function (row) { return rowName(row) !== ""; });
  bulk.activeRow = -1;

  enableExtrasIfNeeded();
  renderMapping();
  renderBulkTable();
  updateBulkTip();
}

function emptyMap(studentColumn) {
  const map = {};
  BULK_FIELDS.forEach(function (f) { map[f.key] = -1; });
  map.student = studentColumn;
  return map;
}

function autoMatchColumns(headers) {
  const map = emptyMap(-1);
  const normalized = headers.map(normalizeHeader);
  const used = {};

  function take(field, test) {
    if (map[field.key] !== -1) return;
    const names = field.names.map(normalizeHeader);
    const index = normalized.findIndex(function (h, i) { return !used[i] && h !== "" && test(h, names); });
    if (index !== -1) {
      map[field.key] = index;
      used[index] = true;
    }
  }

  // 1. Exact names
  BULK_FIELDS.forEach(function (field) {
    take(field, function (h, names) { return names.indexOf(h) !== -1; });
  });
  // 2. Names that contain a known word, e.g. "Student Full Name"
  LOOSE_MATCH_ORDER.forEach(function (key) {
    take(bulkField(key), function (h, names) {
      return names.some(function (n) { return n.length >= 4 && h.indexOf(n) !== -1; });
    });
  });
  return map;
}

// Schools hide City, District, Date of Birth and Year unless switched on
function enableExtrasIfNeeded() {
  const usesExtras = EXTRA_KEYS.some(function (key) { return bulk.map[key] !== -1; });
  if (usesExtras && !extraCheckbox.checked && currentType === "schools") {
    extraCheckbox.checked = true;
    setExtrasEnabled(true);
  }
}

// ----- Step 1: column matching -----
function renderMapping() {
  mappingGrid.innerHTML = "";
  BULK_FIELDS.forEach(function (field) {
    const item = document.createElement("div");
    item.className = "map-item";

    const label = document.createElement("label");
    label.htmlFor = "map-" + field.key;
    label.textContent = field.label;

    const select = document.createElement("select");
    select.id = "map-" + field.key;
    const none = document.createElement("option");
    none.value = "-1";
    none.textContent = "— Use the form value —";
    select.appendChild(none);
    bulk.headers.forEach(function (header, i) {
      const option = document.createElement("option");
      option.value = String(i);
      option.textContent = header;
      select.appendChild(option);
    });
    select.value = String(bulk.map[field.key]);
    select.classList.toggle("is-matched", bulk.map[field.key] !== -1);

    const sample = document.createElement("p");
    sample.className = "map-sample";
    sample.textContent = sampleText(field);

    select.addEventListener("change", function () {
      bulk.map[field.key] = Number(select.value);
      select.classList.toggle("is-matched", bulk.map[field.key] !== -1);
      sample.textContent = sampleText(field);
      if (field.key === "student") {
        bulk.selected = bulk.data.map(function (row) { return rowName(row) !== ""; });
      }
      enableExtrasIfNeeded();
      renderBulkTable();
      updateBulkTip();
    });

    item.appendChild(label);
    item.appendChild(select);
    item.appendChild(sample);
    mappingGrid.appendChild(item);
  });
}

// "e.g. Ahmed Ali" from the first row that has a value
function sampleText(field) {
  const col = bulk.map[field.key];
  if (col === -1) {
    const formValue = field.input.value.trim();
    return formValue ? "Form: " + formValue : "";
  }
  for (let i = 0; i < bulk.data.length; i++) {
    const value = displayValue(field, bulk.data[i]);
    if (value) return "e.g. " + value;
  }
  return "This column is empty";
}

function displayValue(field, row) {
  const col = bulk.map[field.key];
  if (!field.date) return cellText(row, col);
  const d = cellDate(row, col);
  if (d.iso) {
    return new Date(d.iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  return d.text;
}

function updateBulkTip() {
  if (!bulk || !bulkTip) return;
  let tip = "";
  let kind = "info";
  if (bulk.map.student === -1) {
    tip = "Please choose which column has the student names.";
    kind = "error";
  } else if (!selectedTemplate) {
    const templateOnly = ["father", "number", "city", "district", "dob", "year"].filter(function (key) {
      return bulk.map[key] !== -1;
    });
    if (templateOnly.length) {
      tip = templateOnly.map(function (key) { return bulkField(key).label; }).join(", ") +
        " will show only on an uploaded template. Select one in the Template Gallery above, " +
        "then drag the text to the right places.";
    }
  }
  bulkTip.textContent = tip;
  bulkTip.className = tip ? "message show " + kind : "message";
}

// ----- Step 2: the student list -----
function renderBulkTable() {
  const fields = BULK_FIELDS.filter(function (f) { return bulk.map[f.key] !== -1; });
  const thead = bulkTable.tHead;
  const tbody = bulkTable.tBodies[0];
  thead.innerHTML = "";
  tbody.innerHTML = "";

  // Header row with "select all"
  const headRow = document.createElement("tr");
  const allCell = document.createElement("th");
  const all = document.createElement("input");
  all.type = "checkbox";
  all.id = "bulk-all";
  all.setAttribute("aria-label", "Select all students");
  allCell.appendChild(all);
  headRow.appendChild(allCell);
  ["Row"].concat(fields.map(function (f) { return f.label.replace(" *", ""); })).forEach(function (name) {
    const th = document.createElement("th");
    th.textContent = name;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  all.addEventListener("change", function () {
    bulk.data.forEach(function (row, i) {
      bulk.selected[i] = all.checked && rowName(row) !== "";
    });
    renderBulkTable();
  });

  bulk.data.forEach(function (row, index) {
    const tr = document.createElement("tr");
    const hasName = rowName(row) !== "";
    tr.classList.toggle("row-invalid", !hasName);
    tr.classList.toggle("row-active", index === bulk.activeRow);
    if (!hasName) tr.title = "No name in this row, so it is skipped";

    const checkCell = document.createElement("td");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = !!bulk.selected[index];
    check.disabled = !hasName || !!bulkJob;
    check.setAttribute("aria-label", "Include row " + row.sheetRow);
    check.addEventListener("click", function (event) { event.stopPropagation(); });
    check.addEventListener("change", function () {
      bulk.selected[index] = check.checked;
      updateBulkCount();
    });
    checkCell.appendChild(check);
    tr.appendChild(checkCell);

    const numberCell = document.createElement("td");
    numberCell.className = "row-number";
    numberCell.textContent = row.sheetRow;
    tr.appendChild(numberCell);

    fields.forEach(function (field) {
      const td = document.createElement("td");
      td.textContent = displayValue(field, row) || "—"; // textContent keeps sheet text safe
      tr.appendChild(td);
    });

    // Click a row to see it in the preview
    tr.tabIndex = 0;
    tr.addEventListener("click", function () { previewBulkRow(index); });
    tr.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        previewBulkRow(index);
      }
    });
    tbody.appendChild(tr);
  });

  updateBulkCount();
}

function selectedBulkRows() {
  return bulk.data.filter(function (row, i) { return bulk.selected[i] && rowName(row) !== ""; });
}

function updateBulkCount() {
  const chosen = selectedBulkRows().length;
  const named = bulk.data.filter(function (row) { return rowName(row) !== ""; }).length;
  bulkCount.textContent = "(" + chosen + " of " + bulk.data.length + " selected)";
  const all = document.getElementById("bulk-all");
  if (all) {
    all.checked = chosen > 0 && chosen === named;
    all.indeterminate = chosen > 0 && chosen < named;
    all.disabled = !!bulkJob;
  }
  if (!bulkJob) {
    bulkGenerate.textContent = chosen === 1 ? "Generate PDF (1 certificate)" : "Generate PDF (" + chosen + " certificates)";
    bulkGenerate.disabled = chosen === 0;
  }
}

// Put one row's values into the form (fields not in the sheet keep the form value)
function applyBulkRow(row) {
  BULK_FIELDS.forEach(function (field) {
    const col = bulk.map[field.key];
    if (col === -1) return;
    if (field.date) {
      const d = cellDate(row, col);
      field.input.value = d.iso;
      dateText[field.key] = d.text;
    } else {
      field.input.value = cellText(row, col);
    }
  });
  updatePreview();
}

function previewBulkRow(index) {
  if (bulkJob) return;
  bulk.activeRow = index;
  applyBulkRow(bulk.data[index]);
  Array.prototype.forEach.call(bulkTable.tBodies[0].rows, function (tr, i) {
    tr.classList.toggle("row-active", i === index);
  });
  certificate.scrollIntoView({ behavior: "smooth", block: "center" });
}

// ----- Step 3: make one PDF with every selected student -----
function snapshotForm() {
  return {
    values: BULK_FIELDS.map(function (f) { return f.input.value; }),
    dob: dateText.dob,
    date: dateText.date
  };
}

function restoreForm(snapshot) {
  BULK_FIELDS.forEach(function (f, i) { f.input.value = snapshot.values[i]; });
  dateText.dob = snapshot.dob;
  dateText.date = snapshot.date;
  updatePreview();
}

function setBulkProgress(done, total, message) {
  bulkProgress.hidden = false;
  bulkProgressFill.style.width = (total ? Math.round(done / total * 100) : 0) + "%";
  bulkProgressText.textContent = message;
}

function setBulkBusy(on) {
  editorScreen.classList.toggle("bulk-busy", on);
  bulkCancel.hidden = !on;
  bulkCancel.disabled = false;
  bulkCancel.textContent = "Cancel";
  bulkGenerate.disabled = on;
  bulkFileInput.disabled = on;
  bulkDrop.classList.toggle("is-disabled", on);
  bulkHeaderCheckbox.disabled = on;
  bulkSheetSelect.disabled = on;
  mappingGrid.querySelectorAll("select").forEach(function (s) { s.disabled = on; });
  if (bulk) renderBulkTable();
}

function waitForPaint() {
  // setTimeout (not requestAnimationFrame) keeps going in a background tab
  return new Promise(function (resolve) { setTimeout(resolve, 30); });
}

async function generateBulkPdf() {
  if (!bulk || bulkJob) return;
  const rows = selectedBulkRows();
  if (rows.length === 0) {
    showBulkMessage("Please tick at least one student that has a name.", "error");
    return;
  }
  if (bulk.map.title === -1 && titleInput.value.trim() === "") {
    showBulkMessage("Please type a Certificate Title in the form above (or match a Title column), then try again.", "error");
    titleInput.classList.add("invalid");
    return;
  }

  const text = t();
  const snapshot = snapshotForm();
  const job = { cancelled: false, discard: false };
  bulkJob = job;
  setBulkBusy(true);
  showBulkMessage("Making your certificates… Please keep this page open.", "info");
  setBulkProgress(0, rows.length, "Loading the PDF tool…");

  try {
    await loadPdfLibrary();
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    let pdf = null;
    for (let i = 0; i < rows.length; i++) {
      if (job.cancelled) throw new Error("cancelled");

      applyBulkRow(rows[i]);
      await waitForPaint();

      const page = preparePdfPage(text, "bulk");
      try {
        if (!pdf) {
          // The first page creates the PDF with the right page size
          pdf = await html2pdf().set(page.options).from(page.copy).toPdf().get("pdf");
          while (pdf.internal.getNumberOfPages() > 1) {
            pdf.deletePage(pdf.internal.getNumberOfPages());
          }
        } else {
          const canvas = await html2pdf().set(page.options).from(page.copy).toCanvas().get("canvas");
          const w = pdf.internal.pageSize.getWidth();
          const h = pdf.internal.pageSize.getHeight();
          pdf.addPage([w, h], w > h ? "landscape" : "portrait");
          pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, w, h);
        }
      } finally {
        page.holder.remove();
      }
      setBulkProgress(i + 1, rows.length, "Made " + (i + 1) + " of " + rows.length + " certificates");
    }
    if (job.cancelled) throw new Error("cancelled");

    const baseName = safeFileName(bulk.fileName.replace(/\.[^.]+$/, "")) || "Students";
    pdf.save(baseName + "_Certificates.pdf");
    showBulkMessage("Done! " + rows.length + (rows.length === 1 ? " certificate was" : " certificates were") +
      " saved in one PDF (" + baseName + "_Certificates.pdf).", "success");
  } catch (error) {
    if (job.discard) return; // the editor was closed; nothing to report
    if (error && error.message === "cancelled") {
      showBulkMessage("Stopped. No PDF was saved.", "error");
    } else if (error && error.message === "load") {
      showBulkMessage(text.pdfLoadError, "error");
    } else {
      showBulkMessage("Sorry, something went wrong while making the PDF. Try fewer students at a time.", "error");
    }
  } finally {
    if (bulkJob === job) bulkJob = null;
    if (!job.discard) {
      restoreForm(snapshot);
      setBulkBusy(false);
      setTimeout(function () { if (!bulkJob) bulkProgress.hidden = true; }, 4000);
    }
  }
}

// ----- Sample sheet, so people know what to fill in -----
function excelSerial(y, m, d) {
  return (Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000;
}

function downloadSampleSheet() {
  loadSheetLibrary()
    .then(function () {
      const rows = [
        ["Name", "Father Name", "District", "City", "Date of Birth", "Year of Completion", "Certificate Number"],
        ["Ahmed Ali", "Muhammad Ali", "Lahore", "Lahore", "", "2025", "CM-001"],
        ["محمد عثمان", "عبدالرحمن", "کراچی", "کراچی", "", "2025", "CM-002"],
        ["Fatima Noor", "Noor Ahmed", "Multan", "Multan", "", "2025", "CM-003"]
      ];
      const sheet = XLSX.utils.aoa_to_sheet(rows);
      // Real Excel dates, shown as day/month/year
      [[2010, 3, 15], [2011, 7, 2], [2010, 11, 20]].forEach(function (d, i) {
        sheet["E" + (i + 2)] = { t: "n", v: excelSerial(d[0], d[1], d[2]), z: "dd/mm/yyyy" };
      });
      sheet["!cols"] = [{ wch: 18 }, { wch: 18 }, { wch: 12 }, { wch: 12 }, { wch: 14 }, { wch: 18 }, { wch: 18 }];
      const book = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(book, sheet, "Students");
      XLSX.writeFile(book, "certificate-students-sample.xlsx");
    })
    .catch(function () {
      showBulkMessage("The Excel tool could not load. Please check your internet connection and try again.", "error");
    });
}

// Clear everything (called when the editor opens)
function resetBulk() {
  if (bulkJob) {
    bulkJob.cancelled = true;
    bulkJob.discard = true;
    bulkJob = null;
    setBulkBusy(false);
  }
  bulk = null;
  bulkWork.hidden = true;
  bulkProgress.hidden = true;
  bulkMessage.className = "message";
  bulkTip.className = "message";
  bulkFileInput.value = "";
  bulkHeaderCheckbox.checked = true;
}

// ----- Events -----
bulkFileInput.addEventListener("change", function () {
  handleBulkFile(bulkFileInput.files[0]);
});

["dragenter", "dragover"].forEach(function (type) {
  bulkDrop.addEventListener(type, function (event) {
    event.preventDefault();
    if (!bulkJob) bulkDrop.classList.add("is-dragging");
  });
});
["dragleave", "drop"].forEach(function (type) {
  bulkDrop.addEventListener(type, function (event) {
    event.preventDefault();
    bulkDrop.classList.remove("is-dragging");
  });
});
bulkDrop.addEventListener("drop", function (event) {
  if (event.dataTransfer && event.dataTransfer.files.length) {
    handleBulkFile(event.dataTransfer.files[0]);
  }
});

bulkSheetSelect.addEventListener("change", function () {
  if (bulk) loadBulkSheet(bulkSheetSelect.value);
});

bulkHeaderCheckbox.addEventListener("change", function () {
  if (bulk) loadBulkSheet(bulk.sheetName);
});

bulkGenerate.addEventListener("click", generateBulkPdf);

bulkCancel.addEventListener("click", function () {
  if (!bulkJob) return;
  bulkJob.cancelled = true;
  bulkCancel.disabled = true;
  bulkCancel.textContent = "Stopping…";
});

document.getElementById("bulk-sample").addEventListener("click", downloadSampleSheet);
