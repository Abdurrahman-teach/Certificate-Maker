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
const dobInput = document.getElementById("dob");
const completionInput = document.getElementById("completion");
const outCity = document.getElementById("out-city");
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
    dobLabel: "Date of Birth",
    completionLabel: "Year of Completion",
    extrasToggle: "Add City, Date of Birth and Year of Completion",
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
    dobLabel: "تاريخ الميلاد",
    completionLabel: "سنة الإتمام",
    extrasToggle: "إضافة المدينة وتاريخ الميلاد وسنة الإتمام",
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
    dobLabel: "تاریخ پیدائش",
    completionLabel: "تکمیل کا سال",
    extrasToggle: "شہر، تاریخ پیدائش اور تکمیل کا سال شامل کریں",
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
  document.getElementById("label-dob").textContent = text.dobLabel;
  document.getElementById("label-completion").textContent = text.completionLabel;
  document.getElementById("extra-toggle-text").textContent = text.extrasToggle;
  cityInput.placeholder = text.cityLabel;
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
  fill(outYear, completionInput.value, text.completionLabel);
  fill(outDob, dobInput.value === "" ? "" : formatDate(dobInput.value), text.dobLabel);

  outDate.textContent = formatDate(dateInput.value);
  outDate.parentElement.classList.toggle("is-empty", dateInput.value === "");
}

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
const allInputs = [recipientInput, institutionInput, titleInput, descriptionInput, dateInput, fatherInput, certnoInput, cityInput, dobInput, completionInput];
allInputs.forEach(function (input) {
  input.addEventListener("input", function () {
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

// The PDF library (html2pdf.js) is big, so it is NOT loaded with the page.
// It is fetched only when someone opens the editor or clicks Download.
const PDF_LIBRARY_URL = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
let pdfLibraryPromise = null;

function loadPdfLibrary() {
  if (typeof html2pdf !== "undefined") {
    return Promise.resolve();
  }
  if (!pdfLibraryPromise) {
    pdfLibraryPromise = new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      script.src = PDF_LIBRARY_URL;
      script.async = true;
      script.crossOrigin = "anonymous"; // lets the offline cache keep a copy
      script.onload = function () { resolve(); };
      script.onerror = function () {
        script.remove();
        pdfLibraryPromise = null; // allow another try later
        reject(new Error("load"));
      };
      document.head.appendChild(script);
    });
  }
  return pdfLibraryPromise;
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

function createPdf(text) {
  // 3. Copy ONLY the certificate. Default design = A4 landscape shape;
  //    with a template = the shape of the uploaded picture.
  const ratio = selectedTemplate ? templateRatio : 1.4142;
  const width = Math.max(certificate.offsetWidth, 800);
  const height = Math.round(width / ratio);

  const copy = certificate.cloneNode(true);
  copy.removeAttribute("id");
  copy.style.width = width + "px";
  copy.style.height = height + "px";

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

  // 4. File name, e.g. "Sarah_Ahmed_Certificate.pdf"
  const safeName = recipientInput.value
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "_")
    .replace(/^_+|_+$/g, "");
  const fileName = safeName + "_" + text.pdfSuffix + ".pdf";

  // 5. PDF settings
  const options = {
    margin: 0,
    filename: fileName,
    image: { type: "jpeg", quality: 1 },
    html2canvas: { scale: 3, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff" },
    jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
  };

  // A template gets a page with the same shape as its picture (no stretching)
  if (selectedTemplate) {
    options.jsPDF = ratio >= 1
      ? { unit: "mm", format: [297, 297 / ratio], orientation: "landscape" }
      : { unit: "mm", format: [210, 210 / ratio], orientation: "portrait" };
  }

  // 6. Create the PDF, then clean up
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
const FIELD_KEYS = ["student", "father", "number", "date", "institution", "title", "description", "city", "dob", "year"];
const EXTRA_KEYS = ["city", "dob", "year"]; // Madaris extras
const FIELD_NAMES = {
  student: "Student Name",
  father: "Father Name",
  number: "Certificate Number",
  date: "Issue Date",
  institution: "Institution Name",
  title: "Certificate Title",
  description: "Description",
  city: "City Name",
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
