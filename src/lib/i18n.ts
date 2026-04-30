/**
 * Internationalization (i18n) Configuration
 *
 * Supports 4 languages: English, Urdu, Arabic, Persian
 * Includes RTL (Right-to-Left) support for Urdu, Arabic, and Persian
 */

export type Locale = 'en' | 'ur' | 'ar' | 'fa';

export interface LocaleConfig {
  code: Locale;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  flag: string;
}

export const locales: LocaleConfig[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    dir: 'ltr',
    flag: '🇬🇧',
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    dir: 'rtl',
    flag: '🇵🇰',
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    dir: 'rtl',
    flag: '🇸🇦',
  },
  {
    code: 'fa',
    name: 'Persian',
    nativeName: 'فارسی',
    dir: 'rtl',
    flag: '🇮🇷',
  },
];

export const defaultLocale: Locale = 'en';

/**
 * Translations for the application
 * Organized by locale and then by key
 */
export const translations = {
  en: {
    // Brand
    brandName: 'Al Huda Gallery',
    brandTagline: "Women's Balochi Dresses",
    logoAlt: 'Al Huda Gallery Logo',

    // Navigation
    home: 'Home',
    collections: 'Collections',
    about: 'About',
    contact: 'Contact',

    // Actions
    shopNow: 'Shop Now',
    viewCollection: 'View Collection',
    learnMore: 'Learn More',
    contactUs: 'Contact Us',

    // WhatsApp
    whatsappCTA: 'Chat on WhatsApp',
    whatsappMessage: 'Hello! I\'m interested in your Balochi dresses.',

    // Footer
    footerCopyright: '© 2026 Al Huda Gallery. All rights reserved.',
    footerTagline: 'Authentic Balochi dresses for women',

    // Language
    selectLanguage: 'Select Language',

    // Home Page - Hero
    heroHeadline: 'Authentic Balochi Heritage',
    heroSubtitle: 'Discover timeless elegance with our handcrafted collection of traditional Balochi dresses for women',
    heroCTA: 'View Collection',

    // Home Page - Latest Collection
    latestCollectionHeading: 'Latest Collection',
    latestCollectionSubtitle: 'Explore our newest designs',
    featuredDress1: 'Traditional Embroidered Dress',
    featuredDress2: 'Modern Balochi Elegance',
    featuredDress3: 'Premium Wedding Collection',
    featuredDress4: 'Festive Special Design',

    // Collections Page
    collectionsHeading: 'Our Collections',
    collectionsSubtitle: 'Explore our exquisite Balochi dress collection',
    filterByCategory: 'Filter by Category',
    filterByColor: 'Filter by Color',
    allCategories: 'All Categories',
    clearFilters: 'Clear Filters',

    // Categories
    categoryCasual: 'Casual',
    categoryFestive: 'Festive',
    categoryBridal: 'Bridal',
    categoryTraditional: 'Traditional',
    categoryModern: 'Modern',

    // Colors
    colorBurgundy: 'Burgundy',
    colorEmerald: 'Emerald',
    colorAmber: 'Amber',
    colorWhite: 'White',
    colorBlack: 'Black',
    colorNavy: 'Navy',
    colorGold: 'Gold',

    // Empty State
    noDressesFound: 'No dresses found',
    noDressesAvailable: 'No dresses available at the moment',
    tryDifferentFilters: 'Try adjusting your filters',

    // Other
    loadingDresses: 'Loading dresses...',
    trendingBadge: 'Trending',
    viewDressDetails: 'View details',

    // Wishlist/Favorites
    addToWishlist: 'Add to Wishlist',
    removeFromWishlist: 'Remove from Wishlist',
    addedToWishlist: 'Added to Wishlist',
    removedFromWishlist: 'Removed from Wishlist',
    wishlist: 'Wishlist',
    myWishlist: 'My Wishlist',
    itemsInWishlist: 'Items in Wishlist',
    errorUpdatingFavorite: 'Error updating favorite status',

    // Search
    searchPlaceholder: 'Search for dresses...',
    searchLabel: 'Search',
    clearSearch: 'Clear search',
    searching: 'Searching...',
    searchResultsFor: 'Search results for',
    noResultsFound: 'No results found',
    noResultsSuggestion: 'Try adjusting your search or browse trending items',
    trendingItems: 'Trending Items',
    result: 'result',
    results: 'results',
    browseTrending: 'Browse Trending',

    // Gallery
    videoPreview: 'Video Preview',
    clickToWatch: 'Click to watch',
    previous: 'Previous',
    next: 'Next',
    image: 'Image',

    // Inventory
    itemSoldOut: "I am sorry, that specific piece is sold out, but based on your interest, I recommend these 3 Trending designs...",
    youMightAlsoLike: 'You might also like',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock',
    onlyFewLeft: 'Only a few left',
    quantityLabel: 'Quantity',

    // Checkout
    checkoutTitle: 'Checkout',
    checkoutSubtitle: 'Complete your purchase securely',
    orderSummary: 'Order Summary',
    emptyCart: 'Your cart is empty',
    browseDresses: 'Browse Dresses',
    quantity: 'Quantity',
    subtotal: 'Subtotal',
    tax: 'Tax',
    shipping: 'Shipping',
    total: 'Total',
    shippingInformation: 'Shipping Information',
    fullName: 'Full Name',
    enterFullName: 'Enter your full name',
    whatsappNumber: 'WhatsApp Number',
    enterPhone: 'Enter your phone number',
    email: 'Email',
    enterEmail: 'Enter your email address',
    shippingAddress: 'Shipping Address',
    streetAddress: 'Street Address',
    enterStreetAddress: 'Enter your street address',
    city: 'City',
    enterCity: 'Enter your city',
    province: 'Province',
    enterProvince: 'Enter your province',
    postalCode: 'Postal Code',
    enterPostalCode: 'Enter your postal code',
    country: 'Country',
    specialInstructions: 'Special Instructions',
    specialInstructionsPlaceholder: 'Any special delivery instructions?',
    paymentMethod: 'Payment Method',
    cashOnDelivery: 'Cash on Delivery',
    digitalPayment: 'Digital Payment',
    confirmOrder: 'Confirm Order',
    discussPrice: 'Discuss Price',
    processing: 'Processing...',
    pleaseEnterName: 'Please enter your name',
    pleaseEnterPhone: 'Please enter your phone number',
    pleaseEnterValidPhone: 'Please enter a valid phone number',
    pleaseEnterAddress: 'Please enter your street address',
    pleaseEnterCity: 'Please enter your city',
    pleaseEnterProvince: 'Please enter your province',
    pleaseEnterPostalCode: 'Please enter your postal code',
    orderConfirmed: 'Order Confirmed!',
    orderConfirmationMessage: 'Thank you for your order. Our team will contact you shortly to confirm the details.',
    orderDetails: 'Order Details',
    orderId: 'Order ID',
    customerName: 'Customer Name',
    totalAmount: 'Total Amount',
    status: 'Status',
    estimatedDelivery: 'Estimated Delivery',
    continueShopping: 'Continue Shopping',
    viewOrderHistory: 'View Order History',
    browseMoreDresses: 'Browse More Dresses',

    // Admin Dashboard
    ordersManagement: 'Orders Management',
    customer: 'Customer',
    items: 'Items',
    orders: 'Orders',
    date: 'Date',
    actions: 'Actions',
    viewDetails: 'View Details',
    backToList: 'Back to List',
    orderDetailsAdmin: 'Order Details',
    customerInformation: 'Customer Information',
    customerNameAdmin: 'Customer Name',
    customerPhoneAdmin: 'Customer Phone',
    customerLanguage: 'Customer Language',
    orderItems: 'Order Items',
    customerNotes: 'Customer Notes',
    orderSummaryAdmin: 'Admin Order Summary',
    orderStatusAdmin: 'Admin Order Status',
    communication: 'Communication',
    openWhatsAppToBargain: 'Open WhatsApp to Bargain',
    escalationInfo: 'Escalation Info',
    bargainRequestDetected: 'Bargain request detected from customer',
  },
  ur: {
    // Brand
    brandName: 'الحدیٰ گیلری',
    brandTagline: 'خواتین کے بلوچی لباس',
    logoAlt: 'الحدیٰ گیلری لوگو',

    // Navigation
    home: 'ہوم',
    collections: 'مجموعہ',
    about: 'ہمارے بارے میں',
    contact: 'رابطہ',

    // Actions
    shopNow: 'ابھی خریدیں',
    viewCollection: 'مجموعہ دیکھیں',
    learnMore: 'مزید جانیں',
    contactUs: 'ہم سے رابطہ کریں',

    // WhatsApp
    whatsappCTA: 'واٹس ایپ پر بات کریں',
    whatsappMessage: 'السلام علیکم! میں آپ کے بلوچی لباس میں دلچسپی رکھتی ہوں۔',

    // Footer
    footerCopyright: '© ۲۰۲۶ الحدیٰ گیلری۔ تمام حقوق محفوظ ہیں۔',
    footerTagline: 'خواتین کے لیے اصلی بلوچی لباس',

    // Language
    selectLanguage: 'زبان منتخب کریں',

    // Home Page - Hero
    heroHeadline: 'اصلی بلوچی ورثہ',
    heroSubtitle: 'خواتین کے لیے روایتی بلوچی لباس کے ہمارے ہاتھ سے بنے ہوئے مجموعے کے ساتھ لازوال خوبصورتی دریافت کریں',
    heroCTA: 'مجموعہ دیکھیں',

    // Home Page - Latest Collection
    latestCollectionHeading: 'تازہ ترین مجموعہ',
    latestCollectionSubtitle: 'ہمارے نئے ڈیزائن دریافت کریں',
    featuredDress1: 'روایتی کڑھائی والا لباس',
    featuredDress2: 'جدید بلوچی خوبصورتی',
    featuredDress3: 'پریمیم شادی کا مجموعہ',
    featuredDress4: 'تہوار کا خاص ڈیزائن',

    // Collections Page
    collectionsHeading: 'ہمارے مجموعے',
    collectionsSubtitle: 'ہمارے شاندار بلوچی لباس کے مجموعے کو دریافت کریں',
    filterByCategory: 'زمرے کے لحاظ سے فلٹر کریں',
    filterByColor: 'رنگ کے لحاظ سے فلٹر کریں',
    allCategories: 'تمام زمرے',
    clearFilters: 'فلٹرز صاف کریں',

    // Categories
    categoryCasual: 'روزمرہ',
    categoryFestive: 'تہوار',
    categoryBridal: 'دلہن',
    categoryTraditional: 'روایتی',
    categoryModern: 'جدید',

    // Colors
    colorBurgundy: 'برگنڈی',
    colorEmerald: 'زمرد',
    colorAmber: 'عنبر',
    colorWhite: 'سفید',
    colorBlack: 'سیاہ',
    colorNavy: 'نیوی',
    colorGold: 'سونا',

    // Empty State
    noDressesFound: 'کوئی لباس نہیں ملا',
    noDressesAvailable: 'اس وقت کوئی لباس دستیاب نہیں ہے',
    tryDifferentFilters: 'اپنے فلٹرز کو ایڈجسٹ کرنے کی کوشش کریں',

    // Other
    loadingDresses: 'لباس لوڈ ہو رہے ہیں...',
    trendingBadge: 'مقبول',
    viewDressDetails: 'تفصیلات دیکھیں',

    // Wishlist/Favorites
    addToWishlist: 'خواہش کی فہرست میں شامل کریں',
    removeFromWishlist: 'خواہش کی فہرست سے ہٹائیں',
    addedToWishlist: 'خواہش کی فہرست میں شامل کر دیا گیا',
    removedFromWishlist: 'خواہش کی فہرست سے ہٹا دیا گیا',
    wishlist: 'خواہش کی فہرست',
    myWishlist: 'میری خواہش کی فہرست',
    itemsInWishlist: 'خواہش کی فہرست میں اشیاء',
    errorUpdatingFavorite: 'پسندیدہ کی حیثیت کو اپ ڈیٹ کرنے میں خرابی',

    // Search
    searchPlaceholder: 'لباس تلاش کریں...',
    searchLabel: 'تلاش',
    clearSearch: 'تلاش صاف کریں',
    searching: 'تلاش کی جا رہی ہے...',
    searchResultsFor: 'کے لیے تلاش کے نتائج',
    noResultsFound: 'کوئی نتائج نہیں ملے',
    noResultsSuggestion: 'اپنی تلاش کو ایڈجسٹ کریں یا مقبول اشیاء براؤز کریں',
    trendingItems: 'مقبول اشیاء',
    result: 'نتیجہ',
    results: 'نتائج',
    browseTrending: 'مقبول اشیاء دیکھیں',

    // Gallery
    videoPreview: 'ویڈیو پیش نظارہ',
    clickToWatch: 'دیکھنے کے لیے کلک کریں',
    previous: 'پچھلا',
    next: 'اگلا',
    image: 'تصویر',

    // Inventory
    itemSoldOut: "معذرت، یہ خاص ٹکڑا فروخت ہو چکا ہے، لیکن آپ کی دلچسپی کے پیش نظر، میں آپ کو 3 مقبول ڈیزائن کی سفارش کرتا ہوں...",
    youMightAlsoLike: 'آپ کو یہ بھی پسند آ سکتا ہے',
    outOfStock: 'اسٹاک میں نہیں',
    inStock: 'اسٹاک میں موجود',
    onlyFewLeft: 'صرف چند ٹکڑے باقی ہیں',
    quantityLabel: 'مقدار',

    // Checkout
    checkoutTitle: 'چیک آؤٹ',
    checkoutSubtitle: 'اپنا خریداری کو محفوظ طریقے سے مکمل کریں',
    orderSummary: 'آرڈر کا خلاصہ',
    emptyCart: 'آپ کا کارٹ خالی ہے',
    browseDresses: 'لباس دیکھیں',
    browseMoreDresses: 'مزید لباس دیکھیں',
    quantity: 'مقدار',
    subtotal: 'ذیلی کل',
    tax: 'ٹیکس',
    shipping: 'Shipping',
    total: 'کل',
    shippingInformation: 'Shipping Information',
    fullName: 'پورا نام',
    enterFullName: 'اپنا پورا نام درج کریں',
    whatsappNumber: 'واٹس ایپ نمبر',
    enterPhone: 'اپنا فون نمبر درج کریں',
    email: 'ای میل',
    enterEmail: 'اپنا ای میل ایڈریس درج کریں',
    shippingAddress: 'Shipping Address',
    streetAddress: 'گلی کا پتہ',
    enterStreetAddress: 'اپنا گلی کا پتہ درج کریں',
    city: 'شہر',
    enterCity: 'اپنا شہر درج کریں',
    province: 'صوبہ',
    enterProvince: 'اپنا صوبہ درج کریں',
    postalCode: 'پوسٹل کوڈ',
    enterPostalCode: 'اپنا پوسٹل کوڈ درج کریں',
    country: 'ملک',
    specialInstructions: 'خصوصی ہدایات',
    specialInstructionsPlaceholder: 'کوئی خصوصی ڈیلیوری کی ہدایات؟',
    paymentMethod: 'ادائیگی کا طریقہ',
    cashOnDelivery: 'ڈیلیوری پر نقد',
    digitalPayment: 'ڈیجیٹل ادائیگی',
    confirmOrder: 'آرڈر کی تصدیق کریں',
    discussPrice: 'قیمت بات چیت',
    processing: 'پروسیسنگ...',
    pleaseEnterName: 'براہ کرم اپنا نام درج کریں',
    pleaseEnterPhone: 'براہ کرم اپنا فون نمبر درج کریں',
    pleaseEnterValidPhone: 'براہ کرم ایک درست فون نمبر درج کریں',
    pleaseEnterAddress: 'براہ کرم اپنا پتہ درج کریں',
    pleaseEnterCity: 'براہ کرم اپنا شہر درج کریں',
    pleaseEnterProvince: 'براہ کرم اپنا صوبہ درج کریں',
    pleaseEnterPostalCode: 'براہ کرم اپنا پوسٹل کوڈ درج کریں',
    orderConfirmed: 'آرڈر کی تصدیق ہو گئی!',
    orderConfirmationMessage: 'آپ کے آرڈر کے لیے شکریہ۔ ہماری ٹیم جلد ہی تفصیلات کی تصدیق کے لیے آپ سے رابطہ کرے گی۔',
    orderDetails: 'آرڈر کی تفصیلات',
    orderId: 'آرڈر ID',
    customerName: 'گاہک کا نام',
    totalAmount: 'کل رقم',
    status: 'حالت',
    estimatedDelivery: 'متوقع ترسیل',
    continueShopping: 'خریداری جاری رکھیں',
    viewOrderHistory: 'آرڈر کی تاریخ دیکھیں',

    // Admin Dashboard
    ordersManagement: 'آرڈرز کا نظم',
    customer: 'گاہک',
    items: 'اشیاء',
    orders: 'آرڈرز',
    date: 'تاریخ',
    actions: 'اعمال',
    viewDetails: 'تفصیلات دیکھیں',
    backToList: 'فہرست پر واپس جائیں',
    orderDetailsAdmin: 'ایڈمن آرڈر کی تفصیلات',
    customerInformation: 'گاہک کی معلومات',
    customerNameAdmin: 'گاہک کا نام (ایڈمن)',
    customerPhoneAdmin: 'گاہک کا فون (ایڈمن)',
    customerLanguage: 'گاہک کی زبان',
    orderItems: 'آرڈر کی اشیاء',
    customerNotes: 'گاہک کے نوٹس',
    orderSummaryAdmin: 'ایڈمن آرڈر کا خلاصہ',
    orderStatusAdmin: 'ایڈمن آرڈر کی حالت',
    communication: 'مواصلات',
    openWhatsAppToBargain: 'مذاکرات کے لیے واٹس ایپ کھولیں',
    escalationInfo: 'ایسکلیشن کی معلومات',
    bargainRequestDetected: 'گاہک سے مذاکرات کی درخواست کا پتہ چلا',
  },
  ar: {
    // Brand
    brandName: 'معرض الهدى',
    brandTagline: 'فساتين بلوشية للنساء',
    logoAlt: 'شعار معرض الهدى',

    // Navigation
    home: 'الرئيسية',
    collections: 'المجموعات',
    about: 'من نحن',
    contact: 'اتصل بنا',

    // Actions
    shopNow: 'تسوق الآن',
    viewCollection: 'عرض المجموعة',
    learnMore: 'اعرف المزيد',
    contactUs: 'اتصل بنا',

    // WhatsApp
    whatsappCTA: 'الدردشة على واتساب',
    whatsappMessage: 'مرحباً! أنا مهتمة بفساتينكم البلوشية.',

    // Footer
    footerCopyright: '© ٢٠٢٦ معرض الهدى. جميع الحقوق محفوظة.',
    footerTagline: 'فساتين بلوشية أصيلة للنساء',

    // Language
    selectLanguage: 'اختر اللغة',

    // Home Page - Hero
    heroHeadline: 'التراث البلوشي الأصيل',
    heroSubtitle: 'اكتشفي الأناقة الخالدة مع مجموعتنا المصنوعة يدوياً من الفساتين البلوشية التقليدية للنساء',
    heroCTA: 'عرض المجموعة',

    // Home Page - Latest Collection
    latestCollectionHeading: 'أحدث المجموعات',
    latestCollectionSubtitle: 'استكشفي أحدث تصاميمنا',
    featuredDress1: 'فستان مطرز تقليدي',
    featuredDress2: 'الأناقة البلوشية الحديثة',
    featuredDress3: 'مجموعة الزفاف الفاخرة',
    featuredDress4: 'تصميم خاص للمناسبات',

    // Collections Page
    collectionsHeading: 'مجموعاتنا',
    collectionsSubtitle: 'استكشفي مجموعة فساتيننا البلوشية الرائعة',
    filterByCategory: 'تصفية حسب الفئة',
    filterByColor: 'تصفية حسب اللون',
    allCategories: 'جميع الفئات',
    clearFilters: 'مسح الفلاتر',

    // Categories
    categoryCasual: 'غير رسمي',
    categoryFestive: 'احتفالي',
    categoryBridal: 'عروس',
    categoryTraditional: 'تقليدي',
    categoryModern: 'حديث',

    // Colors
    colorBurgundy: 'عنابي',
    colorEmerald: 'زمردي',
    colorAmber: 'عنبري',
    colorWhite: 'أبيض',
    colorBlack: 'أسود',
    colorNavy: 'كحلي',
    colorGold: 'ذهبي',

    // Empty State
    noDressesFound: 'لم يتم العثور على فساتين',
    noDressesAvailable: 'لا توجد فساتين متاحة في الوقت الحالي',
    tryDifferentFilters: 'حاولي تعديل الفلاتر',

    // Other
    loadingDresses: 'جاري تحميل الفساتين...',
    trendingBadge: 'رائج',
    viewDressDetails: 'عرض التفاصيل',

    // Wishlist/Favorites
    addToWishlist: 'إضافة إلى قائمة الأماني',
    removeFromWishlist: 'إزالة من قائمة الأماني',
    addedToWishlist: 'تمت الإضافة إلى قائمة الأماني',
    removedFromWishlist: 'تمت الإزالة من قائمة الأماني',
    wishlist: 'قائمة الأماني',
    myWishlist: 'قائمتي',
    itemsInWishlist: 'العناصر في قائمة الأماني',
    errorUpdatingFavorite: 'خطأ في تحديث حالة المفضلة',

    // Search
    searchPlaceholder: 'البحث عن الفساتين...',
    searchLabel: 'بحث',
    clearSearch: 'مسح البحث',
    searching: 'جاري البحث...',
    searchResultsFor: 'نتائج البحث عن',
    noResultsFound: 'لا توجد نتائج',
    noResultsSuggestion: 'حاول تعديل بحثك أو تصفح العناصر الشائعة',
    trendingItems: 'العناصر الشائعة',
    result: 'نتيجة',
    results: 'نتائج',
    browseTrending: 'تصفح العناصر الشائعة',

    // Gallery
    videoPreview: 'معاينة الفيديو',
    clickToWatch: 'انقر للمشاهدة',
    previous: 'السابق',
    next: 'التالي',
    image: 'صورة',

    // Inventory
    itemSoldOut: "عذرًا، تم بيع هذا القطعة المحددة، ولكن بناءً على اهتمامك، أوصي بهذه التصاميم الثلاثة الشائعة...",
    youMightAlsoLike: 'قد يعجبك أيضًا',
    outOfStock: 'إنتهى من المخزن',
    inStock: 'متوفر في المخزن',
    onlyFewLeft: 'تبقّى فقط بضع قطع',
    quantityLabel: 'الكمية',

    // Checkout
    checkoutTitle: 'الدفع',
    checkoutSubtitle: 'اكمل الشراء الخاص بك بشكل آمن',
    orderSummary: 'ملخص الطلب',
    emptyCart: 'سلة التسوق الخاصة بك فارغة',
    browseDresses: 'تصفح الفساتين',
    browseMoreDresses: 'تصفح المزيد من الفساتين',
    quantity: 'الكمية',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة',
    shipping: 'الشحن',
    total: 'المجموع',
    shippingInformation: 'معلومات الشحن',
    fullName: 'الاسم الكامل',
    enterFullName: 'أدخل اسمك الكامل',
    whatsappNumber: 'رقم الواتساب',
    enterPhone: 'أدخل رقم هاتفك',
    email: 'البريد الإلكتروني',
    enterEmail: 'أدخل بريدك الإلكتروني',
    shippingAddress: 'عنوان الشحن',
    streetAddress: 'عنوان الشارع',
    enterStreetAddress: 'أدخل عنوان شارعك',
    city: 'المدينة',
    enterCity: 'أدخل مدينتك',
    province: 'المحافظة',
    enterProvince: 'أدخل محافظتك',
    postalCode: 'الرمز البريدي',
    enterPostalCode: 'أدخل الرمز البريدي',
    country: 'الدولة',
    specialInstructions: 'تعليمات خاصة',
    specialInstructionsPlaceholder: 'أي تعليمات تسليم خاصة؟',
    paymentMethod: 'طريقة الدفع',
    cashOnDelivery: 'الدفع عند الاستلام',
    digitalPayment: 'الدفع الرقمي',
    confirmOrder: 'تأكيد الطلب',
    discussPrice: 'مناقشة السعر',
    processing: 'جار المعالجة...',
    pleaseEnterName: 'الرجاء إدخال اسمك',
    pleaseEnterPhone: 'الرجاء إدخال رقم هاتفك',
    pleaseEnterValidPhone: 'الرجاء إدخال رقم هاتف صحيح',
    pleaseEnterAddress: 'الرجاء إدخال عنوانك',
    pleaseEnterCity: 'الرجاء إدخال مدينتك',
    pleaseEnterProvince: 'الرجاء إدخال محافظتك',
    pleaseEnterPostalCode: 'الرجاء إدخال الرمز البريدي',
    orderConfirmed: 'تم تأكيد الطلب!',
    orderConfirmationMessage: 'شكرًا لطلبك. سنتواصل معك قريبًا لتأكيد التفاصيل.',
    orderDetails: 'تفاصيل الطلب',
    orderId: 'رقم الطلب',
    customerName: 'اسم العميل',
    totalAmount: 'المبلغ الإجمالي',
    status: 'الحالة',
    estimatedDelivery: 'التسليم المقدر',
    continueShopping: 'متابعة التسوق',
    viewOrderHistory: 'عرض سجل الطلبات',

    // Admin Dashboard
    ordersManagement: 'إدارة الطلبات',
    customer: 'العميل',
    items: 'العناصر',
    orders: 'الطلبات',
    date: 'التاريخ',
    actions: 'الإجراءات',
    viewDetails: 'عرض التفاصيل',
    backToList: 'العودة إلى القائمة',
    orderDetailsAdmin: 'تفاصيل الطلب - لوحة التحكم',
    customerInformation: 'معلومات العميل',
    customerNameAdmin: 'اسم العميل - لوحة التحكم',
    customerPhoneAdmin: 'هاتف العميل - لوحة التحكم',
    customerLanguage: 'لغة العميل',
    orderItems: 'عناصر الطلب',
    customerNotes: 'ملاحظات العميل',
    orderSummaryAdmin: 'ملخص الطلب - لوحة التحكم',
    orderStatusAdmin: 'حالة الطلب - لوحة التحكم',
    communication: 'التواصل',
    openWhatsAppToBargain: 'افتح واتساب للمفاوضة',
    escalationInfo: 'معلومات التصعيد',
    bargainRequestDetected: 'تم اكتشاف طلب مفاوضة من العميل',
  },
  fa: {
    // Brand
    brandName: 'گالری الهدی',
    brandTagline: 'لباس‌های بلوچی زنانه',
    logoAlt: 'لوگوی گالری الهدی',

    // Navigation
    home: 'خانه',
    collections: 'مجموعه‌ها',
    about: 'درباره ما',
    contact: 'تماس',

    // Actions
    shopNow: 'خرید کنید',
    viewCollection: 'مشاهده مجموعه',
    learnMore: 'بیشتر بدانید',
    contactUs: 'با ما تماس بگیرید',

    // WhatsApp
    whatsappCTA: 'گفتگو در واتساپ',
    whatsappMessage: 'سلام! من به لباس‌های بلوچی شما علاقه‌مندم.',

    // Footer
    footerCopyright: '© ۲۰۲۶ گالری الهدی. تمامی حقوق محفوظ است.',
    footerTagline: 'لباس‌های اصیل بلوچی برای زنان',

    // Language
    selectLanguage: 'انتخاب زبان',

    // Home Page - Hero
    heroHeadline: 'میراث اصیل بلوچی',
    heroSubtitle: 'زیبایی جاودانه را با مجموعه دست‌ساز ما از لباس‌های سنتی بلوچی برای زنان کشف کنید',
    heroCTA: 'مشاهده مجموعه',

    // Home Page - Latest Collection
    latestCollectionHeading: 'جدیدترین مجموعه',
    latestCollectionSubtitle: 'طرح‌های جدید ما را کاوش کنید',
    featuredDress1: 'لباس سنتی گلدوزی شده',
    featuredDress2: 'ظرافت مدرن بلوچی',
    featuredDress3: 'مجموعه ویژه عروسی',
    featuredDress4: 'طرح ویژه جشن',

    // Collections Page
    collectionsHeading: 'مجموعه‌های ما',
    collectionsSubtitle: 'مجموعه عالی لباس‌های بلوچی ما را کاوش کنید',
    filterByCategory: 'فیلتر بر اساس دسته',
    filterByColor: 'فیلتر بر اساس رنگ',
    allCategories: 'همه دسته‌ها',
    clearFilters: 'پاک کردن فیلترها',

    // Categories
    categoryCasual: 'روزمره',
    categoryFestive: 'جشن',
    categoryBridal: 'عروس',
    categoryTraditional: 'سنتی',
    categoryModern: 'مدرن',

    // Colors
    colorBurgundy: 'شرابی',
    colorEmerald: 'زمردی',
    colorAmber: 'کهربایی',
    colorWhite: 'سفید',
    colorBlack: 'سیاه',
    colorNavy: 'سرمه‌ای',
    colorGold: 'طلایی',

    // Empty State
    noDressesFound: 'لباسی یافت نشد',
    noDressesAvailable: 'در حال حاضر لباسی در دسترس نیست',
    tryDifferentFilters: 'فیلترهای خود را تنظیم کنید',

    // Other
    loadingDresses: 'در حال بارگذاری لباس‌ها...',
    trendingBadge: 'پرطرفدار',
    viewDressDetails: 'مشاهده جزئیات',

    // Wishlist/Favorites
    addToWishlist: 'افزودن به لیست علاقه‌مندی‌ها',
    removeFromWishlist: 'حذف از لیست علاقه‌مندی‌ها',
    addedToWishlist: 'به لیست علاقه‌مندی‌ها افزوده شد',
    removedFromWishlist: 'از لیست علاقه‌مندی‌ها حذف شد',
    wishlist: 'لیست علاقه‌مندی‌ها',
    myWishlist: 'لیست علاقه‌مندی‌های من',
    itemsInWishlist: 'موارد در لیست علاقه‌مندی‌ها',
    errorUpdatingFavorite: 'خطا در به‌روزرسانی وضعیت مورد علاقه',

    // Search
    searchPlaceholder: 'جستجوی لباس‌ها...',
    searchLabel: 'جستجو',
    clearSearch: 'پاک کردن جستجو',
    searching: 'در حال جستجو...',
    searchResultsFor: 'نتایج جستجو برای',
    noResultsFound: 'نتیجه‌ای یافت نشد',
    noResultsSuggestion: 'جستجوی خود را تنظیم کنید یا موارد پرطرفدار را مرور کنید',
    trendingItems: 'موارد پرطرفدار',
    result: 'نتیجه',
    results: 'نتایج',
    browseTrending: 'مرور موارد پرطرفدار',

    // Gallery
    videoPreview: 'پیش‌نمایش ویدیو',
    clickToWatch: 'برای تماشا کلیک کنید',
    previous: 'قبلی',
    next: 'بعدی',
    image: 'تصویر',

    // Inventory
    itemSoldOut: "متاسفم، آن قطعه خاص فروخته شده است، اما بر اساس علاقه شما، پیشنهاد این 3 طرح پرطرفدار را می‌دهم...",
    youMightAlsoLike: 'ممکن است شما هم از این موارد لذت ببرید',
    outOfStock: 'موجود نیست',
    inStock: 'موجود در انبار',
    onlyFewLeft: 'فقط چند عدد باقی مانده است',
    quantityLabel: 'تعداد',

    // Checkout
    checkoutTitle: 'پرداخت',
    checkoutSubtitle: 'خرید خود را به صورت امن تکمیل کنید',
    orderSummary: 'خلاصه سفارش',
    emptyCart: 'سبد خرید شما خالی است',
    browseDresses: 'مرور لباس‌ها',
    browseMoreDresses: 'مرور لباس‌های بیشتر',
    quantity: 'تعداد',
    subtotal: 'جمع جزء',
    tax: 'مالیات',
    shipping: 'حمل و نقل',
    total: 'مجموع',
    shippingInformation: 'اطلاعات حمل و نقل',
    fullName: 'نام کامل',
    enterFullName: 'نام کامل خود را وارد کنید',
    whatsappNumber: 'شماره واتساپ',
    enterPhone: 'شماره تلفن خود را وارد کنید',
    email: 'ایمیل',
    enterEmail: 'آدرس ایمیل خود را وارد کنید',
    shippingAddress: 'آدرس حمل و نقل',
    streetAddress: 'آدرس خیابان',
    enterStreetAddress: 'آدرس خیابان خود را وارد کنید',
    city: 'شهر',
    enterCity: 'شهر خود را وارد کنید',
    province: 'استان',
    enterProvince: 'استان خود را وارد کنید',
    postalCode: 'کد پستی',
    enterPostalCode: 'کد پستی خود را وارد کنید',
    country: 'کشور',
    specialInstructions: 'دستورالعمل‌های خاص',
    specialInstructionsPlaceholder: 'هر گونه دستورالعمل تحویل خاص؟',
    paymentMethod: 'روش پرداخت',
    cashOnDelivery: 'پرداخت در محل',
    digitalPayment: 'پرداخت دیجیتال',
    confirmOrder: 'تایید سفارش',
    discussPrice: 'بحث قیمت',
    processing: 'در حال پردازش...',
    pleaseEnterName: 'لطفاً نام خود را وارد کنید',
    pleaseEnterPhone: 'لطفاً شماره تلفن خود را وارد کنید',
    pleaseEnterValidPhone: 'لطفاً یک شماره تلفن معتبر وارد کنید',
    pleaseEnterAddress: 'لطفاً آدرس خود را وارد کنید',
    pleaseEnterCity: 'لطفاً شهر خود را وارد کنید',
    pleaseEnterProvince: 'لطفاً استان خود را وارد کنید',
    pleaseEnterPostalCode: 'لطفاً کد پستی خود را وارد کنید',
    orderConfirmed: 'سفارش تأیید شد!',
    orderConfirmationMessage: 'برای سفارش شما متشکریم. تیم ما بزودی برای تأیید جزئیات با شما تماس خواهد گرفت.',
    orderDetails: 'جزئیات سفارش',
    orderId: 'شناسه سفارش',
    customerName: 'نام مشتری',
    totalAmount: 'مبلغ کل',
    status: 'وضعیت',
    estimatedDelivery: 'تحویل تخمینی',
    continueShopping: 'ادامه خرید',
    viewOrderHistory: 'مشاهده تاریخچه سفارش',

    // Admin Dashboard
    ordersManagement: 'مدیریت سفارش‌ها',
    customer: 'مشتری',
    items: 'موارد',
    orders: 'سفارش‌ها',
    date: 'تاریخ',
    actions: 'اقدامات',
    viewDetails: 'مشاهده جزئیات',
    backToList: 'بازگشت به فهرست',
    orderDetailsAdmin: 'جزئیات سفارش - مدیریت',
    customerInformation: 'اطلاعات مشتری',
    customerNameAdmin: 'نام مشتری - مدیریت',
    customerPhoneAdmin: 'تلفن مشتری - مدیریت',
    customerLanguage: 'زبان مشتری',
    orderItems: 'موارد سفارش',
    customerNotes: 'یادداشت‌های مشتری',
    orderSummaryAdmin: 'خلاصه سفارش - مدیریت',
    orderStatusAdmin: 'وضعیت سفارش - مدیریت',
    communication: 'ارتباط',
    openWhatsAppToBargain: 'باز کردن واتساپ برای چانه‌زنی',
    escalationInfo: 'اطلاعات ارجاع',
    bargainRequestDetected: 'درخواست چانه‌زنی از مشتری شناسایی شد',
  },
};

/**
 * Get translation for a specific key and locale
 */
export function t(key: keyof typeof translations.en, locale: Locale = defaultLocale): string {
  return translations[locale][key] || translations[defaultLocale][key];
}

/**
 * Get locale configuration
 */
export function getLocaleConfig(locale: Locale): LocaleConfig {
  return locales.find(l => l.code === locale) || locales[0];
}

/**
 * Check if locale is RTL
 */
export function isRTL(locale: Locale): boolean {
  return getLocaleConfig(locale).dir === 'rtl';
}
