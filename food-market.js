const FOOD_CATEGORIES = ['home', 'takeout', 'snacks'];
const FOOD_TEXT = {
  ar: {
    market: 'سوق الأكل الحقيقي',
    marketIntro: 'شارك وجبات جربتها، وتابع مشترياتك من ميزانيتك الفعلية.',
    wallet: 'المحفظة والإنفاق',
    balance: 'المبلغ المتاح',
    budget: 'الميزانية المرجعية',
    weeklySpent: 'الإنفاق خلال 7 أيام',
    spendingHistory: 'مشترياتي الأخيرة',
    noRecentSpend: 'لا توجد مشتريات مسجلة خلال آخر 7 أيام.',
    stars: 'نجومك',
    setMoney: 'تحديث المبلغ الذي تملكه',
    saveMoney: 'حفظ المبلغ',
    income: 'أموال اكتسبتها',
    addIncome: 'إضافة للدخل',
    extravaganceRule: 'خطة الصرف: اختر عدد الأيام التي تريد أن تكفيك فيها أموالك، ويُحسب حد اليوم بقسمة رصيدك المتبقي على الأيام المتبقية. عند تجاوز الحد اليومي يُسجل الشراء ويُوقف الشراء حتى اليوم التالي، وتُخصم نجمة عن كل 10% من التجاوز. وتظل عقوبات الكمية والإنفاق الأسبوعي سارية: 5–9 قطع تخصم نجمة، و10–19 تخصم نجمتين وإيقاف 24 ساعة، و20 فأكثر تخصم 3 نجوم وإيقاف 7 أيام؛ و3 مشتريات خلال 7 أيام تبلغ نصف الميزانية تخصم 50 نجمة مرة أسبوعياً. إذا أصبحت النجوم صفراً، يكون الإيقاف 7 أيام على الأقل.',
    planTitle: 'خطة مدة الميزانية',
    planIntro: 'حدد المدة التي تريد أن يكفيك فيها رصيدك الحالي. يمكنك الاختيار بالأيام حتى للمدد الأطول.',
    planDaysLabel: 'مدة الخطة بالأيام',
    days: 'يوم',
    savePlan: 'حفظ الخطة',
    dailyAllowance: 'حد الصرف اليومي',
    weeklyAllowance: 'حد الصرف الأسبوعي',
    monthlyAllowance: 'حد الصرف الشهري (30 يوماً)',
    todayRemaining: 'المتبقي من حصة اليوم',
    noPlan: 'لم تحدد خطة بعد. أدخل عدد الأيام واحفظ خطتك.',
    planActive: 'الخطة فعالة حتى {date} — متبقٍ {days} يوم.',
    planInvalid: 'أدخل مدة من يوم واحد إلى 3650 يوماً، وتأكد من وجود رصيد في المحفظة.',
    planSaved: 'تم حفظ خطة الصرف واحتساب حصتك اليومية.',
    dailyOverLimit: 'تجاوزت حصة اليوم بنسبة {percent}%. خُصمت {stars} نجوم، وتوقف الشراء حتى {date}.',
    dailyOverLimitNoStars: 'تجاوزت حصة اليوم بنسبة {percent}%. لم يتبق لديك نجوم، وتوقف الشراء حتى {date}.',
    addProduct: 'إضافة وجبة جربتها',
    refresh: 'تحديث المنتجات',
    search: 'ابحث في هذا المتجر',
    searchPlaceholder: 'اسم المنتج أو النوع أو مكان الشراء',
    shopCategory: 'المتجر',
    productName: 'اسم المنتج',
    foodType: 'نوع الوجبة أو الطعام',
    boughtFrom: 'من أين اشتريته؟',
    price: 'السعر الفعلي (جنيه)',
    priceOptions: 'الأحجام والأسعار',
    addPriceOption: 'إضافة حجم وسعر',
    removePriceOption: 'حذف',
    priceOptionName: 'الحجم أو الاختيار',
    priceOptionPrice: 'السعر (جنيه)',
    choosePriceOption: 'اختر الحجم والسعر',
    standardSize: 'عادي',
    priceOptionCountError: 'أضف من اختيار واحد إلى 20 اختياراً، ولكل اختيار اسم وسعر أكبر من صفر.',
    selectedPrice: 'السعر المختار',
    productImageOptional: 'صورة المنتج (اختياري)',
    placeImageOptional: 'صورة المكان الذي اشتريت منه (اختياري)',
    imageFromUrl: 'رابط من موقع',
    imageFromDevice: 'صورة من الجهاز',
    imageFileHelp: 'اختر صورة بصيغة شائعة. ستُضغط الصورة تلقائياً قبل رفعها.',
    placeImageFileHelp: 'صورة المكان اختيارية. يمكنك رفعها مع صورة المنتج من جهازك.',
    productImageLabel: 'صورة المنتج',
    placeImageLabel: 'مكان الشراء',
    imageFileTypeError: 'اختر ملف صورة صالحاً.',
    imageFileSizeError: 'حجم الصورة الأصلية كبير جداً؛ الحد الأقصى 15 ميجابايت.',
    imageFilePixelsError: 'أبعاد الصورة كبيرة جداً لمعالجتها بأمان.',
    imageFileProcessError: 'تعذرت قراءة الصورة أو ضغطها. جرّب صورة أخرى.',
    imageFileTooLarge: 'تعذر ضغط الصورة للحجم المناسب. اختر صورة أصغر.',
    imagePreviewLoading: 'جارٍ تحميل معاينة الصورة...',
    imagePreviewReady: 'معاينة الصورة. إذا لم تكن هذه هي الصورة المطلوبة، عدّل الرابط أعلاه.',
    imagePreviewError: 'تعذر تحميل الصورة من هذا الرابط. تحقق منه أو استبدله.',
    imagePreviewInvalid: 'أدخل رابطاً مباشراً صالحاً يبدأ بـ https:// أو http://.',
    description: 'وصف الوجبة',
    submitProduct: 'إرسال للمراجعة',
    editProduct: 'تعديل المنتج',
    saveProductChanges: 'حفظ التعديلات',
    editNotAllowed: 'يمكن لصاحب المنتج أو الإدارة فقط تعديله.',
    productSaved: 'تم حفظ تعديلات المنتج.',
    productModeration: 'ستظهر المنتجات للجميع بعد مراجعة الإدارة.',
    noProducts: 'لا توجد منتجات هنا حالياً. كن أول من يضيف منتجاً!',
    loadError: 'تعذر تحميل سوق الطعام. تحقق من اتصالك ثم أعد المحاولة.',
    firestorePermission: 'رفضت صلاحيات Firestore هذه العملية. يجب تعديل قواعد Firestore للسماح للإدارة بمراجعة realFoodProducts و realFoodReports.',
    firestoreUnavailable: 'تعذر الاتصال بـ Firestore. تحقق من الإنترنت وحالة خدمة Firebase.',
    firestoreIndex: 'تحتاج قاعدة Firestore إلى فهرس مطلوب. راجع رابط إنشاء الفهرس في وحدة تحكم Firebase.',
    operationFailed: 'فشلت العملية ({code}). تحقق من وحدة تحكم Firebase وقواعد Firestore.',
    productUpdated: 'تم تحديث حالة المنتج.',
    category_home: 'خضروات وأكل بيتي',
    category_takeout: 'وجبات سريعة وطلبات خارجية',
    category_snacks: 'سناكس وحلويات',
    invalidProduct: 'أكمل جميع الحقول المطلوبة وأدخل سعراً صحيحاً. إذا اخترت صورة، فتأكد من صلاحية الرابط أو الملف.',
    imageProcessing: 'انتظر حتى تنتهي معالجة الصورة قبل الحفظ.',
    sentForReview: 'تم إرسال المنتج للإدارة للمراجعة.',
    walletSaved: 'تم تحديث رصيد المحفظة والميزانية.',
    incomeAdded: 'تمت إضافة المبلغ إلى رصيدك وميزانيتك.',
    loan: 'الاستلاف',
    loanBalance: 'الدين المتبقي',
    loanLimit: 'حد الاستلاف المتاح',
    loanAvailable: 'المتاح للاستلاف',
    loanAmount: 'مبلغ الاستلاف',
    borrow: 'استلاف',
    repayAmount: 'مبلغ السداد',
    repay: 'سداد',
    borrowSuccess: 'تمت إضافة المبلغ المستلف إلى محفظتك.',
    repaySuccess: 'تم سداد جزء من الدين.',
    loanInvalid: 'أدخل مبلغاً صحيحاً ولا يتجاوز حد الاستلاف.',
    insufficientLoan: 'المبلغ غير متاح للاستلاف أو السداد.',
    borrowedCardsTitle: 'بطاقاتي التجريبية',
    noBorrowedCards: 'لم تحصل على بطاقات تجريبية بعد.',
    invalidAmount: 'أدخل مبلغاً صحيحاً أكبر من صفر.',
    buy: 'شراء وتسجيل',
    quantity: 'الكمية',
    purchaseSuccess: 'تم تسجيل الشراء وخصم المبلغ من محفظتك.',
    penaltyApplied: 'عقوبة إسراف: خُصمت {stars} نجوم. {lock}',
    penaltyNoLock: 'لا يوجد إيقاف شراء إضافي.',
    penaltyLock: 'تم إيقاف الشراء حتى {date}.',
    insufficientFunds: 'رصيدك غير كافٍ لهذا الشراء.',
    locked: 'الشراء من محفظتك متوقف حتى {date}.',
    lockCannotBuy: 'لا يمكنك الشراء من المحفظة أثناء فترة التوقف.',
    notAvailable: 'هذا المنتج لم يعد متاحاً للشراء.',
    alreadyRated: 'لقد قيّمت هذا المنتج من قبل.',
    rateOnlyAfterPurchase: 'يمكنك التقييم بعد شراء المنتج.',
    rate: 'قيّم بعد الشراء',
    submitRating: 'حفظ التقييم',
    ratingSaved: 'تم حفظ تقييمك.',
    averageRating: 'التقييم',
    noRating: 'لا توجد تقييمات',
    report: 'إبلاغ',
    reportReasonPrompt: 'ما سبب الإبلاغ؟ اذكر مثالاً واضحاً (مثل السعر الأصلي الصحيح).',
    reportPricePrompt: 'ما السعر الأصلي الواقعي بالجنيه؟ اكتب رقماً أو اتركه فارغاً.',
    reportSent: 'تم إرسال البلاغ للإدارة.',
    invalidReport: 'اكتب سبباً واضحاً للإبلاغ.',
    adminProducts: 'مراجعة منتجات الطعام والبلاغات',
    adminProductsLoading: 'جارٍ تحميل المنتجات والبلاغات...',
    adminProductsEmpty: 'لا توجد منتجات أو بلاغات حالياً.',
    status_pending: 'بانتظار المراجعة',
    status_approved: 'منشور',
    status_rejected: 'مرفوض',
    status_removed: 'محذوف',
    approve: 'موافقة ونشر',
    reject: 'رفض',
    remove: 'إزالة المنتج',
    reports: 'البلاغات المفتوحة',
    reportBy: 'البلاغ من',
    reportOriginalPrice: 'السعر الواقعي المذكور',
    reportReason: 'السبب',
    resolve: 'حسم البلاغ',
    decisionPrompt: 'اكتب قرار الإدارة وسببه:',
    reportResolved: 'تم حفظ القرار وإغلاق البلاغ.',
    adminOnly: 'هذه الصفحة خاصة بالإدارة.',
    productBy: 'أضافه',
    reviewed: 'تم تحديث حالة المنتج.',
    daysLock: 'إيقاف الشراء',
    categoryLabel: 'المتجر',
    sourceLabel: 'مكان الشراء',
    submittedBy: 'المستخدم',
    descriptionLabel: 'الوصف',
    ratingCount: 'تقييم'
  },
  en: {
    market: 'Real-food market',
    marketIntro: 'Share meals you have tried and track purchases against your real budget.',
    wallet: 'Wallet and spending',
    balance: 'Available balance',
    budget: 'Reference budget',
    weeklySpent: 'Spent in the last 7 days',
    spendingHistory: 'Recent purchases',
    noRecentSpend: 'No purchases recorded in the last 7 days.',
    stars: 'Your stars',
    setMoney: 'Update the money you currently have',
    saveMoney: 'Save amount',
    income: 'Money earned',
    addIncome: 'Add income',
    extravaganceRule: 'Spending plan: choose how many days your money should last. Your daily limit is your remaining wallet balance divided by the remaining plan days. If you exceed the daily limit, the purchase is recorded, buying is paused until the next day, and one star is deducted for every 10% over the limit. Quantity and weekly penalties still apply: 5–9 items deduct 1 star; 10–19 deduct 2 stars and pause buying for 24 hours; 20+ deduct 3 stars and pause buying for 7 days. Three purchases totaling half the budget within 7 days deduct 50 stars once per week. If stars reach zero, buying is paused for at least 7 days.',
    planTitle: 'Budget duration plan',
    planIntro: 'Choose how long your current wallet balance should last. Enter any number of days, including longer durations.',
    planDaysLabel: 'Plan duration in days',
    days: 'days',
    savePlan: 'Save plan',
    dailyAllowance: 'Daily spending limit',
    weeklyAllowance: 'Weekly spending limit',
    monthlyAllowance: 'Monthly spending limit (30 days)',
    todayRemaining: 'Today’s remaining allowance',
    noPlan: 'No plan set. Enter a number of days and save your plan.',
    planActive: 'Plan active until {date} — {days} days remaining.',
    planInvalid: 'Enter 1–3650 days and make sure your wallet has a balance.',
    planSaved: 'Spending plan saved and daily allowance calculated.',
    dailyOverLimit: 'Daily allowance exceeded by {percent}%. {stars} stars deducted; buying paused until {date}.',
    dailyOverLimitNoStars: 'Daily allowance exceeded by {percent}%. No stars remain; buying paused until {date}.',
    addProduct: 'Add a meal you tried',
    refresh: 'Refresh products',
    search: 'Search this shop',
    searchPlaceholder: 'Product, food type, or place',
    shopCategory: 'Shop',
    productName: 'Product name',
    foodType: 'Meal or food type',
    boughtFrom: 'Where did you buy it?',
    price: 'Actual price (EGP)',
    priceOptions: 'Sizes and prices',
    addPriceOption: 'Add size and price',
    removePriceOption: 'Remove',
    priceOptionName: 'Size or option',
    priceOptionPrice: 'Price (EGP)',
    choosePriceOption: 'Choose a size and price',
    standardSize: 'Regular',
    priceOptionCountError: 'Add 1–20 options, each with a name and a price greater than zero.',
    selectedPrice: 'Selected price',
    productImageOptional: 'Product image (optional)',
    placeImageOptional: 'Photo of the place you bought it from (optional)',
    imageFromUrl: 'Website image URL',
    imageFromDevice: 'Image from device',
    imageFileHelp: 'Choose a common image format. It will be compressed automatically before upload.',
    placeImageFileHelp: 'The place photo is optional. You can upload it with the product photo from your device.',
    productImageLabel: 'Product image',
    placeImageLabel: 'Place of purchase',
    imageFileTypeError: 'Choose a valid image file.',
    imageFileSizeError: 'The original image is too large; maximum size is 15 MB.',
    imageFilePixelsError: 'The image dimensions are too large to process safely.',
    imageFileProcessError: 'Could not read or compress this image. Try another one.',
    imageFileTooLarge: 'Could not compress the image to a suitable size. Choose a smaller image.',
    imagePreviewLoading: 'Loading image preview...',
    imagePreviewReady: 'Image preview. If this is not the expected image, edit the URL above.',
    imagePreviewError: 'The image could not be loaded from this URL. Check or replace it.',
    imagePreviewInvalid: 'Enter a valid direct image URL starting with https:// or http://.',
    description: 'Meal description',
    submitProduct: 'Submit for review',
    editProduct: 'Edit product',
    saveProductChanges: 'Save changes',
    editNotAllowed: 'Only the product owner or an admin can edit it.',
    productSaved: 'Product changes saved.',
    productModeration: 'Products become visible to everyone after admin review.',
    noProducts: 'No products here yet. Be the first to add one!',
    loadError: 'Could not load the food market. Check your connection and try again.',
    firestorePermission: 'Firestore denied this operation. Update Firestore rules to allow admins to review realFoodProducts and realFoodReports.',
    firestoreUnavailable: 'Could not connect to Firestore. Check your internet connection and Firebase service status.',
    firestoreIndex: 'A Firestore index is required. Check the index creation link in the Firebase console.',
    operationFailed: 'The operation failed ({code}). Check the Firebase console and Firestore rules.',
    productUpdated: 'Product status updated.',
    category_home: 'Vegetables & home-cooked',
    category_takeout: 'Fast food & takeout',
    category_snacks: 'Snacks & sweets',
    invalidProduct: 'Complete all required fields and enter a valid price. If you add an image, check its URL or file.',
    imageProcessing: 'Wait for image processing to finish before saving.',
    sentForReview: 'Product submitted to the admin for review.',
    walletSaved: 'Wallet balance and budget updated.',
    incomeAdded: 'The amount was added to your balance and budget.',
    invalidAmount: 'Enter a valid amount greater than zero.',
    buy: 'Buy and record',
    quantity: 'Qty',
    purchaseSuccess: 'Purchase recorded and deducted from your wallet.',
    penaltyApplied: 'Overspending penalty: {stars} stars deducted. {lock}',
    penaltyNoLock: 'No additional purchase pause.',
    penaltyLock: 'Purchases are paused until {date}.',
    insufficientFunds: 'You do not have enough money for this purchase.',
    locked: 'Wallet purchases are paused until {date}.',
    lockCannotBuy: 'Wallet purchases are paused for your account.',
    notAvailable: 'This product is no longer available for purchase.',
    alreadyRated: 'You have already rated this product.',
    rateOnlyAfterPurchase: 'You can rate this product after buying it.',
    rate: 'Rate after purchase',
    submitRating: 'Save rating',
    ratingSaved: 'Your rating was saved.',
    averageRating: 'Rating',
    noRating: 'No ratings yet',
    report: 'Report',
    reportReasonPrompt: 'Why are you reporting this? Include a clear example (such as the correct real-world price).',
    reportPricePrompt: 'What is the realistic original price in EGP? Enter a number or leave blank.',
    reportSent: 'Your report was sent to the admin.',
    invalidReport: 'Please provide a clear reason for the report.',
    adminProducts: 'Food products and reports review',
    adminProductsLoading: 'Loading products and reports...',
    adminProductsEmpty: 'There are no products or reports right now.',
    status_pending: 'Pending review',
    status_approved: 'Published',
    status_rejected: 'Rejected',
    status_removed: 'Removed',
    approve: 'Approve and publish',
    reject: 'Reject',
    remove: 'Remove product',
    reports: 'Open reports',
    reportBy: 'Reported by',
    reportOriginalPrice: 'Suggested actual price',
    reportReason: 'Reason',
    resolve: 'Resolve report',
    decisionPrompt: 'Enter the admin decision and reason:',
    reportResolved: 'Decision saved and report closed.',
    adminOnly: 'This page is for administrators only.',
    productBy: 'Added by',
    reviewed: 'Product status updated.',
    daysLock: 'Purchase pause',
    categoryLabel: 'Shop',
    sourceLabel: 'Bought from',
    submittedBy: 'User',
    descriptionLabel: 'Description',
    ratingCount: 'ratings'
  }
};

let foodActiveCategory = 'home';
let foodPurchasedIds = new Set();
let foodWallet = { balance: 0, budget: 0, spendLog: [], lockUntil: 0, loanBalance: 0, loanLimit: 0 };
let foodPlan = { days: 0, endsAt: 0, dayKey: '', daySpent: 0, dayLimit: 0 };
let foodEditingProductId = null;
let foodEditReturnScreen = 'food-market-screen';
let foodImageData = { product: '', place: '' };
let foodImageLoadTokens = { product: 0, place: 0 };
let foodImageProcessing = { product: false, place: false };
const FOOD_DAY_MS = 86400000;

function foodErrorMessage(error) {
  const code = String(error?.code || '').toLowerCase();
  if (code.includes('permission-denied')) return foodText('firestorePermission');
  if (code.includes('unavailable') || code.includes('deadline-exceeded')) return foodText('firestoreUnavailable');
  if (code.includes('failed-precondition')) return foodText('firestoreIndex');
  return foodText('operationFailed', { code: code || error?.message || 'unknown' });
}

function safeFoodImage(value) {
  if (safeUrl(value)) return value;
  return /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value || '') ? value : '';
}

async function compressFoodImage(file, maxDataUrlLength = 650 * 1024) {
  const maxInputBytes = 15 * 1024 * 1024;
  if (!file || !file.type.startsWith('image/')) throw new Error('food_image_type');
  if (file.size > maxInputBytes) throw new Error('food_image_file_size');

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error('food_image_decode'));
      image.src = objectUrl;
    });
    const originalWidth = image.naturalWidth;
    const originalHeight = image.naturalHeight;
    if (!originalWidth || !originalHeight || originalWidth * originalHeight > 40000000) throw new Error('food_image_pixels');

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('food_image_canvas');
    const sizes = [1200, 1000, 800, 640, 480];
    const qualities = [0.82, 0.68, 0.54, 0.4];
    for (const maxSide of sizes) {
      const ratio = Math.min(1, maxSide / Math.max(originalWidth, originalHeight));
      canvas.width = Math.max(1, Math.round(originalWidth * ratio));
      canvas.height = Math.max(1, Math.round(originalHeight * ratio));
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      for (const quality of qualities) {
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length <= maxDataUrlLength) return dataUrl;
      }
    }
    throw new Error('food_image_output_size');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function foodText(key, vars = {}) {
  let value = (FOOD_TEXT[currentLang] || FOOD_TEXT.ar)[key] || FOOD_TEXT.ar[key] || key;
  Object.keys(vars).forEach(name => { value = value.replaceAll(`{${name}}`, String(vars[name])); });
  return value;
}

function localizeFoodUi() {
  document.querySelectorAll('[data-food-text]').forEach(el => { el.textContent = foodText(el.dataset.foodText); });
  document.querySelectorAll('[data-food-placeholder]').forEach(el => { el.placeholder = foodText(el.dataset.foodPlaceholder); });
  const select = $('food-category');
  if (select) select.innerHTML = FOOD_CATEGORIES.map(category => `<option value="${category}">${foodText('category_' + category)}</option>`).join('');
  renderFoodTabs();
}

function foodMoney(value) {
  return new Intl.NumberFormat(loc(), { maximumFractionDigits: 2 }).format(Number(value) || 0) + (currentLang === 'ar' ? ' ج.م' : ' EGP');
}

function foodWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
}

function foodRecentSpend(log, now = Date.now()) {
  return (Array.isArray(log) ? log : []).filter(entry => Number(entry.at) >= now - 7 * 86400000 && Number(entry.at) <= now);
}

function foodLocalDayKey(timestamp = Date.now()) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function foodPlanSummary(now = Date.now()) {
  if (!foodPlan.days || foodPlan.endsAt <= now) return null;
  const daysRemaining = Math.max(1, Math.ceil((foodPlan.endsAt - now) / FOOD_DAY_MS));
  const todayKey = foodLocalDayKey(now);
  const hasTodayRecord = foodPlan.dayKey === todayKey && Number.isFinite(foodPlan.dayLimit);
  let dailyLimit = hasTodayRecord ? Math.max(0, foodPlan.dayLimit) : Math.max(0, foodWallet.balance / daysRemaining);
  if (!hasTodayRecord && foodPlan.dayKey) {
    const previous = new Date(`${foodPlan.dayKey}T12:00:00`);
    const today = new Date(todayKey + 'T12:00:00');
    const missedDays = Math.max(0, Math.round((today - previous) / FOOD_DAY_MS));
    let carried = Math.max(0, foodPlan.dayLimit - foodPlan.daySpent);
    for (let i = 1; i < missedDays; i++) {
      carried += Math.max(0, foodWallet.balance / Math.max(1, daysRemaining + i));
    }
    dailyLimit += carried;
  }
  const todaySpent = hasTodayRecord ? Math.max(0, foodPlan.daySpent) : 0;
  return {
    daysRemaining,
    dailyLimit,
    todayRemaining: Math.max(0, dailyLimit - todaySpent),
    weeklyLimit: dailyLimit * 7,
    monthlyLimit: dailyLimit * 30
  };
}

function renderFoodWallet() {
  $('food-balance').textContent = foodMoney(foodWallet.balance);
  $('food-budget').textContent = foodMoney(foodWallet.budget);
  const recent = foodRecentSpend(foodWallet.spendLog);
  $('food-weekly-spent').textContent = foodMoney(recent.reduce((sum, item) => sum + (Number(item.amount) || 0), 0));
  const history = $('food-spend-history');
  history.innerHTML = recent.length
    ? recent.slice().reverse().slice(0, 10).map(item => `<div class="food-spend-row"><span>${esc(item.productName || foodText('market'))}${item.priceOptionLabel ? ` · ${esc(item.priceOptionLabel)}` : ''} × ${Math.max(1, Number(item.quantity) || 1)}<small style="display:block;">${new Date(Number(item.at) || Date.now()).toLocaleString(loc())}</small></span><strong>${foodMoney(item.amount)}</strong></div>`).join('')
    : `<p class="food-wallet-hint">${esc(foodText('noRecentSpend'))}</p>`;
  $('food-stars').textContent = `${Math.max(0, totalPoints)} ⭐`;
  const planSummary = foodPlanSummary();
  $('food-plan-days').value = foodPlan.days || '';
  $('food-plan-status').textContent = planSummary
    ? foodText('planActive', { date: new Date(foodPlan.endsAt).toLocaleDateString(loc()), days: planSummary.daysRemaining })
    : foodText('noPlan');
  $('food-daily-allowance').textContent = planSummary ? foodMoney(planSummary.dailyLimit) : '—';
  $('food-weekly-allowance').textContent = planSummary ? foodMoney(planSummary.weeklyLimit) : '—';
  $('food-monthly-allowance').textContent = planSummary ? foodMoney(planSummary.monthlyLimit) : '—';
  $('food-today-remaining').textContent = planSummary ? foodMoney(planSummary.todayRemaining) : '—';
  if ($('food-loan-balance')) $('food-loan-balance').textContent = foodMoney(foodWallet.loanBalance);
  if ($('food-loan-limit')) $('food-loan-limit').textContent = foodMoney(foodWallet.loanLimit);
  if ($('food-loan-available')) $('food-loan-available').textContent = foodMoney(Math.max(0, foodWallet.loanLimit - foodWallet.loanBalance));
  const notice = $('food-lock-notice');
  const locked = foodWallet.lockUntil > Date.now();
  notice.classList.toggle('hidden', !locked);
  notice.textContent = locked ? foodText('locked', { date: new Date(foodWallet.lockUntil).toLocaleString(loc()) }) : '';
  document.querySelectorAll('.food-buy-button').forEach(button => { button.disabled = locked; });
  renderTrialCardAlbum();
}

function renderTrialCardAlbum() {
  const box = $('food-card-album');
  if (!box) return;
  const cards = Array.isArray(rankState?.trialCardCollected) ? rankState.trialCardCollected : [];
  box.innerHTML = cards.length
    ? cards.map(card => `<div class="trial-collection-card trial-${esc(card.rarity || 'common')}"><span>${esc(card.icon || '🃏')}</span><strong>${esc(card.name)}</strong><small>${esc(card.rarity || 'common')}</small></div>`).join('')
    : `<p class="food-wallet-hint">${esc(foodText('noBorrowedCards'))}</p>`;
}

async function loadFoodWallet() {
  if (!currentUser || currentUser === 'admin') return;
  const snapshot = await db.collection('users').doc(currentUser).get();
  const data = snapshot.data() || {};
  foodWallet = {
    balance: Math.max(0, Number(data.foodWalletBalance) || 0),
    budget: Math.max(0, Number(data.foodBudgetAmount) || 0),
    spendLog: Array.isArray(data.foodSpendLog) ? data.foodSpendLog.slice(-1000) : [],
    lockUntil: Math.max(0, Number(data.foodLockUntil) || 0),
    loanBalance: Math.max(0, Number(data.foodLoanBalance) || 0),
    loanLimit: Math.max(0, Number(data.foodLoanLimit) || 0)
  };
  foodPlan = {
    days: Math.max(0, Math.floor(Number(data.foodPlanDays) || 0)),
    endsAt: Math.max(0, Number(data.foodPlanEndsAt) || 0),
    dayKey: typeof data.foodPlanDayKey === 'string' ? data.foodPlanDayKey : '',
    daySpent: Math.max(0, Number(data.foodPlanDaySpent) || 0),
    dayLimit: Math.max(0, Number(data.foodPlanDayLimit) || 0)
  };
  $('food-wallet-amount').value = foodWallet.balance;
  totalPoints = Math.max(0, Number(data.points) || 0);
  foodPurchasedIds = new Set();
  const purchases = await db.collection('users').doc(currentUser).collection('foodPurchases').get();
  const purchaseHistory = [];
  purchases.forEach(doc => {
    const purchase = doc.data();
    if (purchase.productId) foodPurchasedIds.add(purchase.productId);
    if (purchase.purchasedAt) {
      let at = Number(purchase.purchasedAt?.toMillis?.()) || Number(purchase.at) || 0;
      purchaseHistory.push({ amount: Number(purchase.total) || 0, at, productId: purchase.productId, productName: purchase.productName || '', priceOptionLabel: purchase.priceOptionLabel || '', quantity: Number(purchase.quantity) || 1 });
    }
  });
  if (purchaseHistory.length) {
    const merged = new Map();
    [...foodWallet.spendLog, ...purchaseHistory].forEach(entry => merged.set(`${entry.at}-${entry.productId}-${entry.amount}`, entry));
    foodWallet.spendLog = Array.from(merged.values()).sort((a, b) => (Number(a.at) || 0) - (Number(b.at) || 0)).slice(-1000);
  }
  updateUI(false);
  renderFoodWallet();
}

function setFoodPlanDuration(days) {
  $('food-plan-days').value = String(days);
}

function foodOverspendingStars(spent, purchaseTotal, dailyLimit) {
  const overage = Math.max(0, spent + purchaseTotal - dailyLimit);
  return {
    overage,
    stars: overage > 0 && dailyLimit > 0 ? Math.ceil((overage / dailyLimit) * 10) : 0,
    percent: overage > 0 && dailyLimit > 0 ? Math.ceil((overage / dailyLimit) * 100) : 0
  };
}

async function saveFoodSpendingPlan() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const days = Math.floor(Number($('food-plan-days').value) || 0);
  if (days < 1 || days > 3650 || foodWallet.balance <= 0) return uiAlert(foodText('planInvalid'));
  const ref = db.collection('users').doc(currentUser);
  const now = Date.now();
  const planEndsAt = now + days * FOOD_DAY_MS;
  const todayKey = foodLocalDayKey(now);
  const dayLimit = foodWallet.balance / days;
  try {
    await ref.update({
      foodPlanDays: days,
      foodPlanEndsAt: planEndsAt,
      foodPlanDayKey: todayKey,
      foodPlanDaySpent: 0,
      foodPlanDayLimit: dayLimit
    });
    foodPlan = { days, endsAt: planEndsAt, dayKey: todayKey, daySpent: 0, dayLimit };
    renderFoodWallet();
    toast(foodText('planSaved'), 'success');
  } catch (error) {
    console.error('Could not save food spending plan', error);
    uiAlert(foodErrorMessage(error), { icon: '📡' });
  }
}

function renderFoodTabs() {
  const tabs = $('food-shop-tabs');
  if (!tabs) return;
  tabs.innerHTML = FOOD_CATEGORIES.map(category => `<button class="btn secondary-btn small-btn food-shop-tab ${category === foodActiveCategory ? 'active' : ''}" onclick="selectFoodCategory('${category}')">${foodText('category_' + category)}</button>`).join('');
}

function selectFoodCategory(category) {
  if (!FOOD_CATEGORIES.includes(category)) return;
  foodActiveCategory = category;
  renderFoodTabs();
  renderFoodProducts();
}

async function openFoodMarket() {
  if (!currentUser) return uiAlert(foodText('adminOnly'));
  localizeFoodUi();
  const isAdmin = currentUser === 'admin';
  $('food-wallet-section').classList.toggle('hidden', isAdmin);
  $('food-add-product-button').classList.toggle('hidden', isAdmin);
  $('food-market-admin-card').classList.toggle('hidden', !isAdmin);
  showScreen('food-market-screen');
  if (isAdmin) await renderFoodAdminQueue('food-market-admin-list');
  else await loadFoodWallet().catch(error => {
    console.error('Could not load food wallet', error);
    toast(foodErrorMessage(error), 'error');
  });
  await renderFoodProducts();
}

function openFoodProductForm() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  localizeFoodUi();
  foodEditingProductId = null;
  foodEditReturnScreen = 'food-market-screen';
  $('food-product-form-title').textContent = foodText('addProduct');
  $('food-product-submit-button').textContent = foodText('submitProduct');
  ['food-name', 'food-kind', 'food-place', 'food-image', 'food-place-image', 'food-description'].forEach(id => { $(id).value = ''; });
  renderFoodPriceOptions([{ label: foodText('standardSize'), price: '' }]);
  $('food-image-file').value = '';
  $('food-place-image-file').value = '';
  foodImageData = { product: '', place: '' };
  document.querySelector('input[name="food-image-source"][value="url"]').checked = true;
  setFoodImageSource('url');
  document.querySelector('input[name="food-place-image-source"][value="url"]').checked = true;
  setFoodPlaceImageSource('url');
  $('food-category').value = FOOD_CATEGORIES[0];
  previewFoodImage();
  previewFoodPlaceImage();
  showScreen('food-product-form-screen');
}

function normalizeFoodPriceOptions(product) {
  const options = Array.isArray(product?.priceOptions) ? product.priceOptions : [];
  const normalized = options.map((option, index) => ({
    id: String(option?.id || `option-${index + 1}`),
    label: String(option?.label || foodText('standardSize')),
    price: Number(option?.price)
  })).filter(option => Number.isFinite(option.price) && option.price > 0);
  if (normalized.length) return normalized;
  const legacyPrice = Number(product?.price);
  return Number.isFinite(legacyPrice) && legacyPrice > 0
    ? [{ id: 'legacy-default', label: foodText('standardSize'), price: legacyPrice }]
    : [];
}

function renderFoodPriceOptions(options) {
  const container = $('food-price-options');
  if (!container) return;
  container.innerHTML = '';
  (options.length ? options : [{ label: foodText('standardSize'), price: '' }]).forEach(option => {
    addFoodPriceOption(option.label, option.price);
  });
  updateFoodPriceOptionLabels();
}

function addFoodPriceOption(label = '', price = '') {
  const container = $('food-price-options');
  if (!container) return;
  if (container.querySelectorAll('.food-price-option-row').length >= 20) return;
  const row = document.createElement('div');
  row.className = 'food-price-option-row';
  row.innerHTML = `<div class="form-group"><label>${esc(foodText('priceOptionName'))}</label><input class="input-field food-price-option-label" maxlength="40" value="${esc(label)}"></div><div class="form-group"><label>${esc(foodText('priceOptionPrice'))}</label><input class="input-field food-price-option-price" type="number" min="0.01" step="0.01" value="${esc(price)}"></div><button type="button" class="btn cancel-btn small-btn food-price-option-remove" onclick="removeFoodPriceOption(this)">${esc(foodText('removePriceOption'))}</button>`;
  container.append(row);
  updateFoodPriceOptionLabels();
}

function removeFoodPriceOption(button) {
  const container = $('food-price-options');
  const rows = container?.querySelectorAll('.food-price-option-row');
  if (!rows || rows.length <= 1) return;
  button.closest('.food-price-option-row').remove();
  updateFoodPriceOptionLabels();
}

function updateFoodPriceOptionLabels() {
  const rows = $('food-price-options')?.querySelectorAll('.food-price-option-row') || [];
  rows.forEach(row => {
    const removeButton = row.querySelector('.food-price-option-remove');
    if (removeButton) removeButton.disabled = rows.length <= 1;
  });
}

function readFoodPriceOptions() {
  const rows = [...($('food-price-options')?.querySelectorAll('.food-price-option-row') || [])];
  if (!rows.length || rows.length > 20) return null;
  const options = rows.map((row, index) => ({
    id: `size-${index + 1}`,
    label: row.querySelector('.food-price-option-label').value.trim(),
    price: Number(row.querySelector('.food-price-option-price').value)
  }));
  return options.every(option => option.label && Number.isFinite(option.price) && option.price > 0) ? options : null;
}

function cancelFoodProductForm() {
  foodEditingProductId = null;
  if (currentUser === 'admin' && foodEditReturnScreen === 'admin-panel-screen') {
    showScreen('admin-panel-screen');
    renderFoodAdminQueue();
  } else {
    openFoodMarket();
  }
}

async function editFoodProduct(productId) {
  if (!currentUser) return uiAlert(foodText('editNotAllowed'));
  try {
    const snapshot = await db.collection('realFoodProducts').doc(productId).get();
    if (!snapshot.exists) return uiAlert(foodText('notAvailable'));
    const product = snapshot.data();
    if (currentUser !== 'admin' && product.owner !== currentUser) return uiAlert(foodText('editNotAllowed'));
    foodEditingProductId = productId;
    foodEditReturnScreen = currentScreen === 'admin-panel-screen' ? 'admin-panel-screen' : 'food-market-screen';
    localizeFoodUi();
    $('food-product-form-title').textContent = foodText('editProduct');
    $('food-product-submit-button').textContent = foodText('saveProductChanges');
    $('food-category').value = FOOD_CATEGORIES.includes(product.category) ? product.category : FOOD_CATEGORIES[0];
    $('food-name').value = product.name || '';
    $('food-kind').value = product.kind || '';
    $('food-place').value = product.place || '';
    renderFoodPriceOptions(normalizeFoodPriceOptions(product));
    const storedImage = product.image || '';
    const storedPlaceImage = product.placeImage || '';
    foodImageData = {
      product: storedImage.startsWith('data:image/jpeg;base64,') ? storedImage : '',
      place: storedPlaceImage.startsWith('data:image/jpeg;base64,') ? storedPlaceImage : ''
    };
    $('food-image').value = foodImageData.product ? '' : storedImage;
    $('food-place-image').value = foodImageData.place ? '' : storedPlaceImage;
    $('food-image-file').value = '';
    $('food-place-image-file').value = '';
    const imageSource = foodImageData.product ? 'file' : 'url';
    const placeImageSource = foodImageData.place ? 'file' : 'url';
    document.querySelector(`input[name="food-image-source"][value="${imageSource}"]`).checked = true;
    setFoodImageSource(imageSource, true);
    document.querySelector(`input[name="food-place-image-source"][value="${placeImageSource}"]`).checked = true;
    setFoodPlaceImageSource(placeImageSource, true);
    $('food-description').value = product.description || '';
    if (foodImageData.product) showFoodImagePreview(foodImageData.product, foodText('imagePreviewReady'));
    else previewFoodImage();
    if (foodImageData.place) showFoodPlaceImagePreview(foodImageData.place, foodText('imagePreviewReady'));
    else previewFoodPlaceImage();
    showScreen('food-product-form-screen');
  } catch (error) {
    console.error('Could not load food product for editing', error);
    uiAlert(foodErrorMessage(error), { icon: '📡' });
  }
}

function foodImageFieldConfig(field) {
  const place = field === 'place';
  return {
    sourceName: place ? 'food-place-image-source' : 'food-image-source',
    urlWrap: place ? 'food-place-image-url-wrap' : 'food-image-url-wrap',
    fileWrap: place ? 'food-place-image-file-wrap' : 'food-image-file-wrap',
    urlInput: place ? 'food-place-image' : 'food-image',
    fileInput: place ? 'food-place-image-file' : 'food-image-file',
    preview: place ? 'food-place-image-preview' : 'food-image-preview',
    maxDataUrlLength: place ? 250 * 1024 : 650 * 1024
  };
}

function updateFoodImageSubmitState() {
  $('food-product-submit-button').disabled = Object.values(foodImageProcessing).some(Boolean);
}

function setFoodImageFieldSource(field, source, preserveImage = false) {
  const config = foodImageFieldConfig(field);
  const useFile = source === 'file';
  $(config.urlWrap).classList.toggle('hidden', useFile);
  $(config.fileWrap).classList.toggle('hidden', !useFile);
  foodImageLoadTokens[field]++;
  foodImageProcessing[field] = false;
  updateFoodImageSubmitState();
  if (useFile) {
    $(config.urlInput).value = '';
    if (!preserveImage) foodImageData[field] = '';
    previewFoodImageField(field);
  } else {
    $(config.fileInput).value = '';
    if (!preserveImage) foodImageData[field] = '';
    previewFoodImageField(field);
  }
}

function setFoodImageSource(source, preserveImage = false) {
  setFoodImageFieldSource('product', source, preserveImage);
}

function setFoodPlaceImageSource(source, preserveImage = false) {
  setFoodImageFieldSource('place', source, preserveImage);
}

function showFoodImageFieldPreview(field, src, message, isError = false) {
  const config = foodImageFieldConfig(field);
  const preview = $(config.preview);
  preview.replaceChildren();
  preview.classList.remove('hidden');
  const status = document.createElement('p');
  status.textContent = message;
  if (isError) status.classList.add('food-image-error');
  if (!src || !safeFoodImage(src)) {
    preview.append(status);
    return;
  }
  const image = document.createElement('img');
  image.alt = field === 'place'
    ? (currentLang === 'ar' ? 'معاينة صورة مكان الشراء' : 'Place of purchase photo preview')
    : (currentLang === 'ar' ? 'معاينة صورة المنتج' : 'Product image preview');
  preview.append(image, status);
  image.onload = () => {
    if (!isError) status.textContent = foodText('imagePreviewReady');
  };
  image.onerror = () => {
    status.textContent = foodText('imagePreviewError');
    status.classList.add('food-image-error');
    if (document.querySelector(`input[name="${config.sourceName}"][value="file"]`).checked) foodImageData[field] = '';
  };
  image.src = src;
}

function showFoodImagePreview(src, message, isError = false) {
  showFoodImageFieldPreview('product', src, message, isError);
}

function showFoodPlaceImagePreview(src, message, isError = false) {
  showFoodImageFieldPreview('place', src, message, isError);
}

async function handleFoodImageField(field) {
  const config = foodImageFieldConfig(field);
  const file = $(config.fileInput).files?.[0];
  foodImageData[field] = '';
  const token = ++foodImageLoadTokens[field];
  foodImageProcessing[field] = false;
  updateFoodImageSubmitState();
  if (!file) return previewFoodImageField(field);
  if (!file.type.startsWith('image/')) return showFoodImageFieldPreview(field, '', foodText('imageFileTypeError'), true);
  if (file.size > 15 * 1024 * 1024) return showFoodImageFieldPreview(field, '', foodText('imageFileSizeError'), true);
  foodImageProcessing[field] = true;
  updateFoodImageSubmitState();
  showFoodImageFieldPreview(field, 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=', foodText('imagePreviewLoading'));
  try {
    const dataUrl = await compressFoodImage(file, config.maxDataUrlLength);
    if (token !== foodImageLoadTokens[field]) return;
    foodImageData[field] = dataUrl;
    foodImageProcessing[field] = false;
    updateFoodImageSubmitState();
    showFoodImageFieldPreview(field, dataUrl, foodText('imagePreviewReady'));
  } catch (error) {
    if (token !== foodImageLoadTokens[field]) return;
    foodImageProcessing[field] = false;
    updateFoodImageSubmitState();
    const messages = {
      food_image_type: 'imageFileTypeError',
      food_image_file_size: 'imageFileSizeError',
      food_image_pixels: 'imageFilePixelsError',
      food_image_output_size: 'imageFileTooLarge'
    };
    const message = messages[error.message] || 'imageFileProcessError';
    console.error(`Could not process selected food ${field} image`, error);
    showFoodImageFieldPreview(field, '', foodText(message), true);
  }
}

function handleFoodImageFile() {
  return handleFoodImageField('product');
}

function handleFoodPlaceImageFile() {
  return handleFoodImageField('place');
}

function previewFoodImageField(field) {
  const config = foodImageFieldConfig(field);
  const input = $(config.urlInput);
  const preview = $(config.preview);
  if (!input || !preview) return;
  if (document.querySelector(`input[name="${config.sourceName}"][value="file"]`)?.checked) {
    if (foodImageData[field]) showFoodImageFieldPreview(field, foodImageData[field], foodText('imagePreviewReady'));
    else {
      preview.replaceChildren();
      preview.classList.add('hidden');
    }
    return;
  }
  const url = input.value.trim();
  if (!url) {
    preview.replaceChildren();
    preview.classList.add('hidden');
    return;
  }
  if (!safeUrl(url)) {
    showFoodImageFieldPreview(field, 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=', foodText('imagePreviewInvalid'), true);
    return;
  }
  showFoodImageFieldPreview(field, url, foodText('imagePreviewLoading'));
}

function previewFoodImage() {
  previewFoodImageField('product');
}

function previewFoodPlaceImage() {
  previewFoodImageField('place');
}

async function renderFoodMarket() {
  localizeFoodUi();
  await renderFoodProducts();
}

async function renderFoodProducts() {
  const list = $('food-product-list');
  if (!list || currentScreen !== 'food-market-screen') return;
  list.innerHTML = `<p class="instruction">${esc(foodText('adminProductsLoading'))}</p>`;
  try {
    const snapshot = await db.collection('realFoodProducts').where('category', '==', foodActiveCategory).get();
    const query = ($('food-search')?.value || '').trim().toLocaleLowerCase();
    const products = [];
    snapshot.forEach(doc => {
      const product = { id: doc.id, ...doc.data() };
      const text = [product.name, product.kind, product.place, product.description].join(' ').toLocaleLowerCase();
      if (product.status === 'approved' && (!query || text.includes(query))) products.push(product);
    });
    products.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
    list.innerHTML = products.length ? products.map(renderFoodProductCard).join('') : `<p class="instruction">${esc(foodText('noProducts'))}</p>`;
    renderFoodWallet();
  } catch (error) {
    console.error('Could not load food products', error);
    list.innerHTML = `<p class="instruction">${esc(foodErrorMessage(error))}</p>`;
  }
}

function renderFoodProductCard(product) {
  const count = Math.max(0, Number(product.ratingCount) || 0);
  const average = count ? (Number(product.ratingTotal) || 0) / count : 0;
  const rating = count ? `⭐ ${average.toFixed(1)} (${count})` : foodText('noRating');
  const purchased = foodPurchasedIds.has(product.id);
  const priceOptions = normalizeFoodPriceOptions(product);
  const priceOptionMarkup = priceOptions.length > 1
    ? `<label class="food-product-meta" for="food-price-option-${esc(product.id)}">${esc(foodText('choosePriceOption'))}</label><select class="input-field" id="food-price-option-${esc(product.id)}" onchange="updateFoodSelectedPrice(${attr(product.id)})">${priceOptions.map(option => `<option value="${esc(option.id)}" data-price="${option.price}">${esc(option.label)} — ${foodMoney(option.price)}</option>`).join('')}</select><strong class="food-product-price food-selected-price" id="food-selected-price-${esc(product.id)}">${foodMoney(priceOptions[0].price)}</strong>`
    : `<strong class="food-product-price">${priceOptions.length ? foodMoney(priceOptions[0].price) : foodMoney(product.price)}</strong>`;
  const imageMarkup = foodProductImagesMarkup(product);
  const editMarkup = currentUser === 'admin' || product.owner === currentUser
    ? `<button class="btn secondary-btn small-btn" onclick="editFoodProduct(${attr(product.id)})">${esc(foodText('editProduct'))}</button>`
    : '';
  const ratingMarkup = purchased
    ? `<div class="food-rating-row"><select id="food-rating-${esc(product.id)}" class="input-field" aria-label="${esc(foodText('rate'))}"><option value="5">5 ⭐</option><option value="4">4 ⭐</option><option value="3">3 ⭐</option><option value="2">2 ⭐</option><option value="1">1 ⭐</option></select><button class="btn secondary-btn small-btn" onclick="rateFoodProduct(${attr(product.id)})">${esc(foodText('submitRating'))}</button></div>`
    : `<small class="food-product-meta">${esc(foodText('rateOnlyAfterPurchase'))}</small>`;
  const buyMarkup = currentUser === 'admin' ? '' : `<div class="food-buy-row"><label class="food-product-meta" for="food-qty-${esc(product.id)}">${esc(foodText('quantity'))}</label><input class="input-field" id="food-qty-${esc(product.id)}" type="number" min="1" max="99" value="1" step="1"><button class="btn subject-btn small-btn food-buy-button" onclick="buyFoodProduct(${attr(product.id)})">${esc(foodText('buy'))}</button></div>`;
  return `<article class="food-product-card">${imageMarkup}<h3>${esc(product.name || '')}</h3><p class="food-product-meta">${esc(foodText('category_' + product.category))} · ${esc(product.kind || '')}</p><p class="food-product-meta">${esc(foodText('sourceLabel'))}: ${esc(product.place || '')}</p><p class="food-product-description">${esc(product.description || '')}</p>${priceOptionMarkup}<span class="food-product-meta">${esc(foodText('averageRating'))}: ${esc(rating)}</span><small class="food-product-meta">${esc(foodText('productBy'))}: ${esc(product.owner || '')}</small>${buyMarkup}${ratingMarkup}${editMarkup}<button class="btn cancel-btn small-btn" onclick="reportFoodProduct(${attr(product.id)})">${esc(foodText('report'))}</button></article>`;
}

function updateFoodSelectedPrice(productId) {
  const select = $(`food-price-option-${productId}`);
  const option = select?.selectedOptions?.[0];
  const price = Number(option?.dataset.price);
  const display = $(`food-selected-price-${productId}`);
  if (display && Number.isFinite(price)) display.textContent = foodMoney(price);
}

function foodProductImagesMarkup(product) {
  const image = safeFoodImage(product.image);
  const placeImage = safeFoodImage(product.placeImage);
  const imageItems = [
    image ? `<figure class="food-product-image-item"><img class="food-product-image" src="${esc(image)}" alt="${esc(foodText('productImageLabel'))}: ${esc(product.name || '')}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${esc(foodText('productImageLabel'))}</figcaption></figure>` : '',
    placeImage ? `<figure class="food-product-image-item"><img class="food-product-image" src="${esc(placeImage)}" alt="${esc(foodText('placeImageLabel'))}: ${esc(product.place || '')}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${esc(foodText('placeImageLabel'))}</figcaption></figure>` : ''
  ].filter(Boolean);
  return imageItems.length ? `<div class="food-product-images">${imageItems.join('')}</div>` : '';
}

function foodPriceOptionsSummary(product) {
  const options = normalizeFoodPriceOptions(product);
  return options.map(option => `${esc(option.label)}: ${foodMoney(option.price)}`).join(' · ');
}

async function submitFoodProduct() {
  if (!currentUser || (currentUser === 'admin' && !foodEditingProductId)) return uiAlert(foodText('adminOnly'));
  if (Object.values(foodImageProcessing).some(Boolean)) return uiAlert(foodText('imageProcessing'));
  const category = $('food-category').value;
  const name = $('food-name').value.trim();
  const kind = $('food-kind').value.trim();
  const place = $('food-place').value.trim();
  const description = $('food-description').value.trim();
  const priceOptions = readFoodPriceOptions();
  const imageSource = document.querySelector('input[name="food-image-source"]:checked')?.value || 'url';
  const imageValue = $('food-image').value.trim();
  const image = imageSource === 'file' ? foodImageData.product : (imageValue ? safeUrl(imageValue) : '');
  const placeImageSource = document.querySelector('input[name="food-place-image-source"]:checked')?.value || 'url';
  const placeImageValue = $('food-place-image').value.trim();
  const placeImage = placeImageSource === 'file' ? foodImageData.place : (placeImageValue ? safeUrl(placeImageValue) : '');
  if (!priceOptions) return uiAlert(foodText('priceOptionCountError'), { icon: '💰' });
  if (!FOOD_CATEGORIES.includes(category) || !name || !kind || !place || !description || !priceOptions ||
      (imageValue && imageSource === 'url' && !image) ||
      (imageSource === 'file' && $('food-image-file').files?.length && !image) ||
      (placeImageValue && placeImageSource === 'url' && !placeImage) ||
      (placeImageSource === 'file' && $('food-place-image-file').files?.length && !placeImage)) {
    return uiAlert(foodText('invalidProduct'), { icon: '⚠️' });
  }
  try {
    if (foodEditingProductId) {
      const productRef = db.collection('realFoodProducts').doc(foodEditingProductId);
      const snapshot = await productRef.get();
      if (!snapshot.exists) return uiAlert(foodText('notAvailable'));
      const existingProduct = snapshot.data();
      if (currentUser !== 'admin' && existingProduct.owner !== currentUser) return uiAlert(foodText('editNotAllowed'));
      await productRef.update({
        category, name, kind, place, description, price: Math.min(...priceOptions.map(option => option.price)), priceOptions, image, placeImage,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      toast(foodText('productSaved'), 'success');
      const returnScreen = foodEditReturnScreen;
      foodEditingProductId = null;
      if (returnScreen === 'admin-panel-screen') {
        showScreen(returnScreen);
        await renderFoodAdminQueue();
      } else {
        await openFoodMarket();
      }
      return;
    }
    await db.collection('realFoodProducts').add({
      category, name, kind, place, description, price: Math.min(...priceOptions.map(option => option.price)), priceOptions, image, placeImage,
      owner: currentUser, status: 'pending', ratingCount: 0, ratingTotal: 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    ['food-name', 'food-kind', 'food-place', 'food-image', 'food-place-image', 'food-description'].forEach(id => { $(id).value = ''; });
    renderFoodPriceOptions([{ label: foodText('standardSize'), price: '' }]);
    toast(foodText('sentForReview'), 'success');
    await openFoodMarket();
  } catch (error) {
    console.error('Could not submit food product', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function setFoodWallet() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const amount = Number($('food-wallet-amount').value);
  if (!Number.isFinite(amount) || amount < 0) return uiAlert(foodText('invalidAmount'));
  try {
    const now = Date.now();
    const days = foodPlan.days;
    const endsAt = days ? now + days * FOOD_DAY_MS : 0;
    const dayKey = foodLocalDayKey(now);
    const dayLimit = days ? amount / days : 0;
    await db.collection('users').doc(currentUser).update({
      foodWalletBalance: amount,
      foodBudgetAmount: amount,
      foodPlanDays: days,
      foodPlanEndsAt: endsAt,
      foodPlanDayKey: dayKey,
      foodPlanDaySpent: 0,
      foodPlanDayLimit: dayLimit,
      foodLoanLimit: amount * 0.5
    });
    foodWallet.balance = amount;
    foodWallet.budget = amount;
    foodWallet.loanLimit = amount * 0.5;
    foodPlan = { days, endsAt, dayKey, daySpent: 0, dayLimit };
    $('food-wallet-amount').value = amount;
    renderFoodWallet();
    toast(foodText('walletSaved'), 'success');
  } catch (error) {
    console.error('Could not update food wallet', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function addFoodIncome() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const amount = Number($('food-income-amount').value);
  if (!Number.isFinite(amount) || amount <= 0) return uiAlert(foodText('invalidAmount'));
  try {
    const ref = db.collection('users').doc(currentUser);
    const result = await db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref);
      const data = snapshot.data() || {};
      const balance = Math.max(0, Number(data.foodWalletBalance) || 0) + amount;
      const budget = Math.max(0, Number(data.foodBudgetAmount) || 0) + amount;
      const loanLimit = Math.max(Number(data.foodLoanLimit) || 0, budget * 0.5);
      transaction.update(ref, { foodWalletBalance: balance, foodBudgetAmount: budget, foodLoanLimit: loanLimit });
      return { balance, budget, loanLimit };
    });
    foodWallet.balance = result.balance;
    foodWallet.budget = result.budget;
    foodWallet.loanLimit = result.loanLimit;
    $('food-income-amount').value = '';
    renderFoodWallet();
    toast(foodText('incomeAdded'), 'success');
  } catch (error) {
    console.error('Could not add food income', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function borrowFoodMoney() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const amount = Number($('food-loan-borrow-amount')?.value);
  if (!Number.isFinite(amount) || amount <= 0) return uiAlert(foodText('loanInvalid'));
  const ref = db.collection('users').doc(currentUser);
  try {
    const result = await db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref);
      const data = snapshot.data() || {};
      if (Math.max(0, Number(data.foodLockUntil) || 0) > Date.now()) throw new Error('food_wallet_locked');
      const balance = Math.max(0, Number(data.foodWalletBalance) || 0);
      const debt = Math.max(0, Number(data.foodLoanBalance) || 0);
      const limit = Math.max(0, Number(data.foodLoanLimit) || 0);
      if (amount > limit - debt) throw new Error('food_loan_invalid');
      const nextBalance = balance + amount;
      transaction.update(ref, { foodWalletBalance: nextBalance, foodLoanBalance: debt + amount });
      return { balance: nextBalance, debt: debt + amount };
    });
    foodWallet.balance = result.balance;
    foodWallet.loanBalance = result.debt;
    $('food-loan-borrow-amount').value = '';
    renderFoodWallet();
    toast(foodText('borrowSuccess'), 'success');
  } catch (error) {
    if (error.message === 'food_loan_invalid') return uiAlert(foodText('loanInvalid'));
    if (error.message === 'food_wallet_locked') return uiAlert(foodText('lockCannotBuy'));
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function repayFoodLoan() {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const amount = Number($('food-loan-repay-amount')?.value);
  if (!Number.isFinite(amount) || amount <= 0) return uiAlert(foodText('loanInvalid'));
  const ref = db.collection('users').doc(currentUser);
  try {
    const result = await db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref);
      const data = snapshot.data() || {};
      const balance = Math.max(0, Number(data.foodWalletBalance) || 0);
      const debt = Math.max(0, Number(data.foodLoanBalance) || 0);
      if (amount > balance || amount > debt) throw new Error('food_loan_invalid');
      const nextBalance = balance - amount;
      const nextDebt = debt - amount;
      transaction.update(ref, { foodWalletBalance: nextBalance, foodLoanBalance: nextDebt });
      return { balance: nextBalance, debt: nextDebt };
    });
    foodWallet.balance = result.balance;
    foodWallet.loanBalance = result.debt;
    $('food-loan-repay-amount').value = '';
    renderFoodWallet();
    toast(foodText('repaySuccess'), 'success');
  } catch (error) {
    if (error.message === 'food_loan_invalid') return uiAlert(foodText('insufficientLoan'));
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

function foodPenaltyTier(quantity, total, budget) {
  const tiers = [
    { quantity: 20, share: 1, stars: 3, lockMs: 7 * 86400000 },
    { quantity: 10, share: 0.5, stars: 2, lockMs: 86400000 },
    { quantity: 5, share: 0.25, stars: 1, lockMs: 0 }
  ];
  return tiers.find(tier => quantity >= tier.quantity || (budget > 0 && total >= budget * tier.share)) || { stars: 0, lockMs: 0 };
}

const TRIAL_CARD_NAMES_AR = [
  ['تحدي السرعة','لعبة'], ['بوابة الحساب الذهني','لعبة'], ['سباق الكلمات','لعبة'], ['مطاردة الإجابة','لعبة'], ['ألغاز التركيز','لعبة'],
  ['ساحة ذاكرة الأرقام','لعبة'], ['مصائد الانتباه','لعبة'], ['كرة الدقة','لعبة'], ['تحدي المطابقة','لعبة'], ['دعم المراجعة السريعة','لعبة'],
  ['تأثير نبض التقدم','ميزة'], ['إطار إنجاز مؤقت','ميزة'], ['واجهة هدوء التركيز','ميزة'], ['مؤقت رشيق','ميزة'], ['مخطط إضاءة الدقة','ميزة'],
  ['شريط streak موسمي','ميزة'], ['شارة تركيز مؤقتة','ميزة'], ['خلفية الإنجاز','ميزة'], ['تلميح إجابة ذكي','ميزة'], ['دليل كلمة مفتاحية','ميزة'],
  ['مساعد وقت السؤال','ميزة'], ['مؤشر صعوبة مختصر','ميزة'], ['عداد فكرة التركيز','ميزة'], ['ختم إتمام الواجب','ميزة'], ['مؤشر تقدم متوهج','ميزة'],
  ['تحدي 5 دقائق','تحدٍ'], ['تحدي بلا توقف','تحدٍ'], ['تحدي بدون أخطاء','تحدٍ'], ['تحدي التركيز 15 دقيقة','تحدٍ'], ['مهمة سهلة فائقة','تحدٍ'],
  ['تحدي الصعوبة الصاعدة','تحدٍ'], ['مهمة مراجعة خاطفة','تحدٍ'], ['تحدي ترتيب الذهن','تحدٍ'], ['مسابقة الانتباه','تحدٍ'], ['تحدي الكتم والانجاز','تحدٍ'],
  ['لعبة ترتيب الجمل','لعبة'], ['تجربة ذاكرة الصور','لعبة'], ['تحدي سؤال مقابل ثانية','لعبة'], ['لعبة تصنيف المفاهيم','لعبة'], ['لعبة إكمال المتتابعات','لعبة'],
  ['تجربة وضع الهدوء','ميزة'], ['مؤثر نهاية الجلسة','ميزة'], ['ملصق إنجاز مؤقت','ميزة'], ['لوحة معلومات مضغوطة','ميزة'], ['تلميح منهج للسؤال','ميزة'],
  ['تحدي مراجعة غير متوقعة','تحدٍ'], ['تحدي تركيز العصف الذهني','تحدٍ'], ['تحدي إتقان مادة عشوائية','تحدٍ'], ['مهمة الكمال اليومي','تحدٍ'], ['تحدي بطل الساعة','تحدٍ']
].map(([name, type], index) => ({ id: index + 1, name, type }));

const TRIAL_CARD_REWARDS = [
  { type: 'stars', amount: 5, icon: '⭐', name: 'نجوم صغيرة' },
  { type: 'stars', amount: 15, icon: '🌟', name: 'نجوم ذهبية' },
  { type: 'xp', amount: 50, icon: '⚡', name: 'خبرة إضافية' },
  { type: 'xp', amount: 150, icon: '🔥', name: 'خبرة ملحمية' },
  { type: 'wallet', amount: 10, icon: '🍽️', name: 'رصيد سوق الأكل' },
  { type: 'wallet', amount: 25, icon: '🥗', name: 'وجبة مكافأة' },
  { type: 'pause', amount: 1, icon: '⏸️', name: 'رصيد إيقاف' },
  { type: 'shield', amount: 1, icon: '🛡️', name: 'درع تصنيف' },
  { type: 'waiver', amount: 1, icon: '🧹', name: 'إعفاء عقوبة' },
  { type: 'coupon', amount: 1, icon: '🎟️', name: 'قسيمة خصم' },
  { type: 'game', amount: 15, icon: '🎮', name: 'دقائق لعب' },
  { type: 'watch', amount: 15, icon: '📺', name: 'دقائق مشاهدة' },
  { type: 'boost', amount: 24, icon: '🚀', name: 'معزز خبرة' },
  { type: 'rpboost', amount: 1, icon: '📈', name: 'معزز رتبة' },
  { type: 'charm', amount: 1, icon: '🧲', name: 'تعويذة تركيز' },
  { type: 'freeze', amount: 1, icon: '❄️', name: 'حافظ ال streak' },
  { type: 'stars', amount: 30, icon: '✨', name: 'نجوم نادرة' },
  { type: 'xp', amount: 300, icon: '🌋', name: 'خبرة أسطورية' },
  { type: 'timerframe', amount: 1, icon: '🖼️', name: 'إطار عداد مؤقت' },
  { type: 'timerboost', amount: 1, icon: '⏱️', name: 'تعزيز مؤقت للعداد' },
  { type: 'hint', amount: 3, icon: '💡', name: '3 تلميحات مهام' },
  { type: 'badge', amount: 1, icon: '🎖️', name: 'شارة تحدي مؤقتة' },
  { type: 'unlock', amount: 1, icon: '🔓', name: 'فتح ميزة مؤقتة' }
];

function trialCardRarity() {
  const roll = Math.random() * 100;
  if (roll < 3) return { id: 'legendary', name: 'أسطوري', className: 'legendary', weight: 3 };
  if (roll < 12) return { id: 'epic', name: 'ملحمي', className: 'epic', weight: 9 };
  if (roll < 32) return { id: 'rare', name: 'خاص', className: 'rare', weight: 20 };
  return { id: 'common', name: 'عادي', className: 'common', weight: 68 };
}

function trialRewardRarity(reward) {
  if (reward.type === 'xp' && reward.amount >= 300) return { id: 'legendary', name: 'أسطوري', className: 'legendary', weight: 3 };
  if (['xp','stars'].includes(reward.type) && reward.amount >= 30) return { id: 'epic', name: 'ملحمي', className: 'epic', weight: 9 };
  if (['wallet'].includes(reward.type) && reward.amount >= 25) return { id: 'rare', name: 'خاص', className: 'rare', weight: 20 };
  if (['boost','rpboost','shield','waiver','freeze','unlock','timerboost'].includes(reward.type)) return { id: 'rare', name: 'خاص', className: 'rare', weight: 20 };
  if (reward.type === 'xp' || reward.type === 'stars') return { id: 'common', name: 'عادي', className: 'common', weight: 68 };
  return { id: 'common', name: 'عادي', className: 'common', weight: 68 };
}

function createTrialDraw() {
  return Array.from({ length: 5 }, () => {
    const rarity = trialCardRarity();
    if (Math.random() < 0.35) {
      const reward = TRIAL_CARD_REWARDS[Math.floor(Math.random() * TRIAL_CARD_REWARDS.length)];
      return { id: `reward-${reward.type}-${reward.amount}-${Math.random().toString(36).slice(2)}`, name: reward.name, icon: reward.icon, rarity: trialRewardRarity(reward), kind: 'reward', reward };
    }
    const index = Math.floor(Math.random() * TRIAL_CARD_NAMES_AR.length);
    const card = TRIAL_CARD_NAMES_AR[index];
    return { id: `trial-${String(card.id).padStart(2, '0')}`, name: card.name, icon: card.type === 'لعبة' ? '🎮' : card.type === 'ميزة' ? '✨' : '🎯', rarity, kind: 'card', cardType: card.type };
  });
}

function trialCardCounterText() {
  if (!rankState) return '';
  const now = Date.now();
  const nextAt = Math.max(0, Number(rankState.trialCardNextAt) || 0);
  if (nextAt > now) {
    const remaining = nextAt - now;
    const hours = Math.floor(remaining / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    return currentLang === 'ar'
      ? `المهلة المتبقية: ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `Remaining cooldown: ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  const required = Math.max(1, Math.min(3, Number(rankState.trialCardRequired) || 1));
  const progress = Math.min(required, Math.max(0, Number(rankState.trialCardProgress) || 0));
  const winsNeeded = Math.max(0, required - progress);
  return currentLang === 'ar'
    ? `المرحلة ${required}: متبقي ${winsNeeded} فوز لفتح الكروت الـ5`
    : `Stage ${required}: ${winsNeeded} win(s) left to open 5 cards`;
}

function trialCardSuccess(res) {
  if (!currentUser || currentUser === 'admin') return null;
  const s = rankState;
  s.trialCardCollected = Array.isArray(s.trialCardCollected) ? s.trialCardCollected : [];
  s.trialCardProgress = Math.max(0, Number(s.trialCardProgress) || 0);
  s.trialCardRequired = Math.max(1, Math.min(3, Number(s.trialCardRequired) || 1));
  s.trialCardNextAt = Math.max(0, Number(s.trialCardNextAt) || 0);
  const successful = res && RANKS.indexOf(res.rank) >= 3;
  if (!successful) {
    s.trialCardProgress = 0;
    s.trialCardRequired = 1;
    return null;
  }
  if (s.trialCardNextAt > Date.now()) return null;
  s.trialCardProgress += 1;
  if (s.trialCardProgress < s.trialCardRequired) return null;
  const awardedAtStep = s.trialCardRequired;
  s.trialCardProgress = 0;
  s.trialCardRequired = awardedAtStep >= 3 ? 1 : awardedAtStep + 1;
  s.trialCardNextAt = Date.now() + 86400000;
  s.trialCardPickedId = null;
  return createTrialDraw();
}

async function revealTrialCard(index) {
  if (!lastResult || !lastResult.rank || !Array.isArray(lastResult.rank.trialCards)) return;
  if (rankState.trialCardPickedId) return;
  const card = lastResult.rank.trialCards[index];
  if (!card) return;
  rankState.trialCardPickedId = card.id;
  rankState.trialCardCollected = Array.isArray(rankState.trialCardCollected) ? rankState.trialCardCollected : [];
  if (card.kind === 'card') rankState.trialCardCollected.push({ id: card.id, name: card.name, icon: card.icon, rarity: card.rarity.id, collectedAt: Date.now() });

  if (card.kind === 'reward') {
    const reward = card.reward;
    switch (reward.type) {
      case 'stars': totalPoints += reward.amount; break;
      case 'xp': rankState.xp = Math.max(0, rankState.xp + reward.amount); break;
      case 'wallet':
        try {
          const ref = db.collection('users').doc(currentUser);
          await db.runTransaction(async transaction => {
            const snapshot = await transaction.get(ref);
            const data = snapshot.data() || {};
            const balance = Math.max(0, Number(data.foodWalletBalance) || 0) + reward.amount;
            const budget = Math.max(0, Number(data.foodBudgetAmount) || 0) + reward.amount;
            transaction.update(ref, { foodWalletBalance: balance, foodBudgetAmount: budget });
          });
          await loadFoodWallet();
        } catch (error) { console.error('Could not apply card wallet reward', error); }
        break;
      case 'pause': pauseCredits += reward.amount; break;
      case 'shield': rankState.shields = (rankState.shields || 0) + reward.amount; break;
      case 'waiver': rankState.waivers = (rankState.waivers || 0) + reward.amount; break;
      case 'coupon': rankState.coupon = reward.amount; break;
      case 'game': gameTimeMins += reward.amount; break;
      case 'watch': watchTimeMins += reward.amount; break;
      case 'boost': rankState.xpBoostUntil = Math.max(Date.now(), rankState.xpBoostUntil || 0) + reward.amount * 3600000; break;
      case 'rpboost': rankState.rpBoost = (rankState.rpBoost || 0) + reward.amount; break;
      case 'charm': rankState.focusCharm = (rankState.focusCharm || 0) + reward.amount; break;
      case 'freeze': rankState.streakGuards = (rankState.streakGuards || 0) + reward.amount; break;
      case 'timerframe':
      case 'timerboost':
      case 'badge':
      case 'unlock':
      case 'hint':
        rankState.tempRewards = Array.isArray(rankState.tempRewards) ? rankState.tempRewards : [];
        rankState.tempRewards.push({ type: reward.type, name: reward.name, icon: reward.icon, amount: reward.amount, until: Date.now() + 86400000 });
        break;
    }
  }

  document.querySelectorAll('.trial-card').forEach((el, i) => {
    el.disabled = true;
    el.classList.toggle('trial-card-selected', i === index);
    el.classList.toggle('trial-card-faded', i !== index);
    if (i !== index) el.classList.add('is-flipped');
  });
  const selected = document.querySelector(`[data-trial-index="${index}"]`);
  if (selected) {
    selected.classList.add('is-flipped');
    const face = selected.querySelector('.trial-card-front');
    if (face) face.innerHTML = `<span class="trial-card-icon">${card.icon}</span><strong>${esc(card.name)}</strong><small>${esc(card.rarity.name)}</small>${card.cardType ? `<small>${esc(card.cardType)}</small>` : ''}`;
  }
  updateUI();
  toast(`${card.icon} ${card.name} — ${card.rarity.name}`, 'success');
}

async function buyFoodProduct(productId) {
  if (!currentUser || currentUser === 'admin') return uiAlert(foodText('adminOnly'));
  const quantity = Math.floor(Number($(`food-qty-${productId}`)?.value) || 0);
  if (quantity < 1 || quantity > 99) return uiAlert(foodText('invalidAmount'));
  const selectedOptionId = $(`food-price-option-${productId}`)?.value || '';
  const productRef = db.collection('realFoodProducts').doc(productId);
  const userRef = db.collection('users').doc(currentUser);
  const purchaseRef = userRef.collection('foodPurchases').doc();
  try {
    const result = await db.runTransaction(async transaction => {
      const [userSnapshot, productSnapshot] = await Promise.all([transaction.get(userRef), transaction.get(productRef)]);
      if (!productSnapshot.exists || productSnapshot.data().status !== 'approved') throw new Error('food_product_unavailable');
      const user = userSnapshot.data() || {};
      const lockUntil = Math.max(0, Number(user.foodLockUntil) || 0);
      if (lockUntil > Date.now()) throw new Error('food_wallet_locked');
      const product = productSnapshot.data();
      const priceOptions = normalizeFoodPriceOptions(product);
      const selectedOption = priceOptions.find(option => option.id === selectedOptionId)
        || (!selectedOptionId && priceOptions.length === 1 ? priceOptions[0] : null);
      if (!selectedOption) throw new Error('food_price_option_unavailable');
      const total = selectedOption.price * quantity;
      const balance = Math.max(0, Number(user.foodWalletBalance) || 0);
      if (!Number.isFinite(total) || total <= 0) throw new Error('food_price_invalid');
      if (balance < total) throw new Error('food_insufficient_funds');
      const now = Date.now();
      const spendLog = Array.isArray(user.foodSpendLog) ? user.foodSpendLog.slice(-1000) : [];
      spendLog.push({ amount: total, at: now, productId, productName: product.name || '', priceOptionLabel: selectedOption.label, quantity });
      const recentTotal = spendLog.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
      const week = foodWeekKey();
      const todayKey = foodLocalDayKey(now);
      let points = Math.max(0, Number(user.points) || 0);
      const weeklyBudget = Math.max(0, Number(user.foodBudgetAmount) || 0);
      const orderTier = foodPenaltyTier(quantity, total, weeklyBudget);
      const weeklyPenalty = user.foodPenaltyWeek !== week && weeklyBudget > 0 && spendLog.length >= 3 && recentTotal >= weeklyBudget * 0.5;
      const planDays = Math.max(0, Math.floor(Number(user.foodPlanDays) || 0));
      const planEndsAt = Math.max(0, Number(user.foodPlanEndsAt) || 0);
      const planActive = planDays > 0 && planEndsAt > now;
      const daysRemaining = planActive ? Math.max(1, Math.ceil((planEndsAt - now) / FOOD_DAY_MS)) : 0;
      const samePlanDay = user.foodPlanDayKey === todayKey;
      let dailyLimit = planActive
        ? samePlanDay ? Math.max(0, Number(user.foodPlanDayLimit) || 0) : balance / daysRemaining
        : 0;
      if (planActive && !samePlanDay && user.foodPlanDayKey) {
        const previous = new Date(`${user.foodPlanDayKey}T12:00:00`);
        const today = new Date(todayKey + 'T12:00:00');
        const missedDays = Math.max(0, Math.round((today - previous) / FOOD_DAY_MS));
        let carried = Math.max(0, Number(user.foodPlanDayLimit) || 0) - Math.max(0, Number(user.foodPlanDaySpent) || 0);
        for (let i = 1; i < missedDays; i++) {
          carried += balance / Math.max(1, daysRemaining + i);
        }
        dailyLimit += carried;
      }
      const daySpent = planActive && samePlanDay ? Math.max(0, Number(user.foodPlanDaySpent) || 0) : 0;
      const totalDaySpent = daySpent + total;
      const dailyPenalty = planActive ? foodOverspendingStars(daySpent, total, dailyLimit) : { overage: 0, stars: 0, percent: 0 };
      const dailyOverage = dailyPenalty.overage;
      const dailyOverLimit = dailyOverage > 0;
      const dailyStarsLost = dailyPenalty.stars;
      const starsLost = orderTier.stars + dailyStarsLost + (weeklyPenalty ? 50 : 0);
      const penalty = starsLost > 0;
      points = Math.max(0, points - starsLost);
      let lockDuration = orderTier.lockMs;
      if (penalty && points === 0) lockDuration = Math.max(lockDuration, 7 * 86400000);
      const nextDay = new Date(now);
      nextDay.setHours(24, 0, 0, 0);
      const dailyLockUntil = dailyOverLimit ? nextDay.getTime() : 0;
      const newLockUntil = Math.max(lockUntil, dailyLockUntil, lockDuration ? now + lockDuration : lockUntil);
      const userUpdate = {
        foodWalletBalance: balance - total,
        foodSpendLog: spendLog.slice(-100),
        foodPenaltyWeek: weeklyPenalty ? week : (user.foodPenaltyWeek || null),
        foodLockUntil: newLockUntil,
        points
      };
      if (planActive) {
        userUpdate.foodPlanDayKey = todayKey;
        userUpdate.foodPlanDaySpent = totalDaySpent;
        userUpdate.foodPlanDayLimit = dailyLimit;
      }
      transaction.update(userRef, userUpdate);
      transaction.set(purchaseRef, {
        productId, productName: product.name || '', priceOptionId: selectedOption.id, priceOptionLabel: selectedOption.label, quantity, unitPrice: selectedOption.price,
        total, purchasedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      return {
        balance: balance - total, points, spendLog, lockUntil: newLockUntil, penalty, starsLost, weeklyPenalty, priceOptionLabel: selectedOption.label,
        dailyOverLimit, dailyStarsLost, dailyOveragePercent: dailyPenalty.percent,
        planDays, planEndsAt, dayKey: planActive ? todayKey : user.foodPlanDayKey || '',
        daySpent: planActive ? totalDaySpent : Math.max(0, Number(user.foodPlanDaySpent) || 0),
        dayLimit: planActive ? dailyLimit : Math.max(0, Number(user.foodPlanDayLimit) || 0)
      };
    });
    foodWallet.balance = result.balance;
    foodWallet.spendLog = result.spendLog;
    foodWallet.lockUntil = result.lockUntil;
    foodPlan = {
      days: result.planDays,
      endsAt: result.planEndsAt,
      dayKey: result.dayKey,
      daySpent: result.daySpent,
      dayLimit: result.dayLimit
    };
    foodPurchasedIds.add(productId);
    totalPoints = result.points;
    updateUI(false);
    renderFoodWallet();
    await renderFoodProducts();
    toast(foodText('purchaseSuccess'), 'success');
    if (result.dailyOverLimit) {
      const dailyMessage = result.points === 0 ? 'dailyOverLimitNoStars' : 'dailyOverLimit';
      toast(foodText(dailyMessage, {
        percent: result.dailyOveragePercent,
        stars: result.dailyStarsLost,
        date: new Date(result.lockUntil).toLocaleString(loc())
      }), 'error');
    }
    const otherStarsLost = result.starsLost - result.dailyStarsLost;
    if (otherStarsLost > 0) {
      const lock = result.lockUntil > Date.now()
        ? foodText('penaltyLock', { date: new Date(result.lockUntil).toLocaleString(loc()) })
        : foodText('penaltyNoLock');
      toast(foodText('penaltyApplied', { stars: otherStarsLost, lock }), result.lockUntil > Date.now() ? 'error' : 'warn');
    }
  } catch (error) {
    if (error.message === 'food_insufficient_funds') return uiAlert(foodText('insufficientFunds'), { icon: '💸' });
    if (error.message === 'food_wallet_locked') return uiAlert(foodText('lockCannotBuy'), { icon: '⏳' });
    if (error.message === 'food_price_option_unavailable') return uiAlert(foodText('notAvailable'), { icon: '🔎' });
    if (error.message === 'food_product_unavailable') return uiAlert(foodText('notAvailable'), { icon: '🔎' });
    console.error('Could not record food purchase', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function rateFoodProduct(productId) {
  if (!foodPurchasedIds.has(productId)) return uiAlert(foodText('rateOnlyAfterPurchase'));
  const rating = Number($(`food-rating-${productId}`)?.value);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return;
  const productRef = db.collection('realFoodProducts').doc(productId);
  const ratingRef = productRef.collection('ratings').doc(encodeURIComponent(currentUser));
  try {
    await db.runTransaction(async transaction => {
      const [productSnapshot, ratingSnapshot] = await Promise.all([transaction.get(productRef), transaction.get(ratingRef)]);
      if (ratingSnapshot.exists) throw new Error('food_already_rated');
      if (!productSnapshot.exists || productSnapshot.data().status !== 'approved') throw new Error('food_product_unavailable');
      const product = productSnapshot.data();
      transaction.update(productRef, {
        ratingCount: Math.max(0, Number(product.ratingCount) || 0) + 1,
        ratingTotal: Math.max(0, Number(product.ratingTotal) || 0) + rating
      });
      transaction.set(ratingRef, { user: currentUser, rating, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
    });
    toast(foodText('ratingSaved'), 'success');
    await renderFoodProducts();
  } catch (error) {
    if (error.message === 'food_already_rated') return uiAlert(foodText('alreadyRated'));
    console.error('Could not save food rating', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function reportFoodProduct(productId) {
  const reason = await uiPrompt(foodText('reportReasonPrompt'), { icon: '🚩', validate: value => value && value.trim().length >= 5 ? null : foodText('invalidReport') });
  if (!reason) return;
  const priceText = await uiPrompt(foodText('reportPricePrompt'), { icon: '💰', type: 'number', validate: value => !value || (Number.isFinite(Number(value)) && Number(value) > 0) ? null : foodText('invalidAmount') });
  if (priceText === null) return;
  try {
    await db.collection('realFoodReports').add({
      productId, reason: reason.trim(), originalPrice: priceText ? Number(priceText) : null,
      reporter: currentUser, status: 'open', createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    toast(foodText('reportSent'), 'success');
  } catch (error) {
    console.error('Could not submit food report', error);
    uiAlert(foodText('loadError'), { icon: '📡' });
  }
}

async function renderFoodAdminQueue(targetId = 'food-admin-list') {
  const box = $(targetId);
  if (!box) return;
  if (currentUser !== 'admin') {
    box.innerHTML = `<p>${esc(foodText('adminOnly'))}</p>`;
    return;
  }
  box.innerHTML = `<p>${esc(foodText('adminProductsLoading'))}</p>`;
  try {
    const [productsSnapshot, reportsSnapshot] = await Promise.all([
      db.collection('realFoodProducts').get(),
      db.collection('realFoodReports').where('status', '==', 'open').get()
    ]);
    const products = [];
    productsSnapshot.forEach(doc => products.push({ id: doc.id, ...doc.data() }));
    const reports = [];
    reportsSnapshot.forEach(doc => reports.push({ id: doc.id, ...doc.data() }));
    const reportMarkup = reports.length ? `<h4>${esc(foodText('reports'))}</h4>${reports.map(report => {
      const product = products.find(item => item.id === report.productId);
      return `<div class="food-admin-report"><strong>${esc(product?.name || report.productId)}</strong><p>${esc(foodText('reportBy'))}: ${esc(report.reporter || '')}</p><p>${esc(foodText('reportReason'))}: ${esc(report.reason || '')}</p>${report.originalPrice ? `<p>${esc(foodText('reportOriginalPrice'))}: ${foodMoney(report.originalPrice)}</p>` : ''}<button class="btn secondary-btn small-btn" onclick="resolveFoodReport(${attr(report.id)})">${esc(foodText('resolve'))}</button></div>`;
    }).join('')}` : '';
    const productMarkup = products.length ? products.sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0)).map(product => {
      const actions = product.status === 'pending'
        ? `<button class="btn success-btn small-btn" onclick="reviewFoodProduct(${attr(product.id)},'approved')">${esc(foodText('approve'))}</button><button class="btn cancel-btn small-btn" onclick="reviewFoodProduct(${attr(product.id)},'rejected')">${esc(foodText('reject'))}</button>`
        : product.status === 'approved'
          ? `<button class="btn cancel-btn small-btn" onclick="reviewFoodProduct(${attr(product.id)},'removed')">${esc(foodText('remove'))}</button>`
          : '';
      return `<div class="food-admin-product">${foodProductImagesMarkup(product)}<strong>${esc(product.name || '')}</strong><p>${esc(foodText('status_' + product.status))} · ${esc(foodText('category_' + product.category))}</p><p>${foodPriceOptionsSummary(product)}</p><p>${esc(foodText('submittedBy'))}: ${esc(product.owner || '')} · ${esc(foodText('sourceLabel'))}: ${esc(product.place || '')}</p><p>${esc(foodText('descriptionLabel'))}: ${esc(product.description || '')}</p><div class="responsive-flex"><button class="btn secondary-btn small-btn" onclick="editFoodProduct(${attr(product.id)})">${esc(foodText('editProduct'))}</button>${actions}</div></div>`;
    }).join('') : '';
    box.innerHTML = productMarkup + reportMarkup || `<p>${esc(foodText('adminProductsEmpty'))}</p>`;
  } catch (error) {
    console.error('Could not load food admin queue', error);
    box.innerHTML = `<p>${esc(foodErrorMessage(error))}</p>`;
  }
}

async function reviewFoodProduct(productId, status) {
  if (currentUser !== 'admin' || !['approved', 'rejected', 'removed'].includes(status)) return uiAlert(foodText('adminOnly'));
  try {
    await db.collection('realFoodProducts').doc(productId).update({
      status, reviewedBy: 'admin', reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    toast(foodText('productUpdated'), 'success');
    await renderFoodAdminQueue(currentScreen === 'food-market-screen' ? 'food-market-admin-list' : 'food-admin-list');
  } catch (error) {
    console.error('Could not review food product', error);
    uiAlert(foodErrorMessage(error), { icon: '📡' });
  }
}

async function resolveFoodReport(reportId) {
  if (currentUser !== 'admin') return uiAlert(foodText('adminOnly'));
  const decision = await uiPrompt(foodText('decisionPrompt'), { icon: '⚖️', validate: value => value && value.trim() ? null : foodText('invalidReport') });
  if (!decision) return;
  try {
    await db.collection('realFoodReports').doc(reportId).update({
      status: 'resolved', decision: decision.trim(), reviewedBy: 'admin',
      reviewedAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    toast(foodText('reportResolved'), 'success');
    await renderFoodAdminQueue(currentScreen === 'food-market-screen' ? 'food-market-admin-list' : 'food-admin-list');
  } catch (error) {
    console.error('Could not resolve food report', error);
    uiAlert(foodErrorMessage(error), { icon: '📡' });
  }
}

localizeFoodUi();
