/**
 * Sample / demo copy (names, places, example messages) used by stories and component defaults.
 * Write it in Arabic; `sx()` returns the English version when the active locale is English.
 * The active locale is set synchronously by <LocaleProvider>, so it is correct during render.
 * Product UI copy belongs in the Figma `content/*` strings (useT), not here.
 */
let current: 'ar' | 'en' = 'ar';
export const setSampleLocale = (l: 'ar' | 'en') => { current = l; };

const EN: Record<string, string> = {
  'تأكيد': 'Confirm', 'امسح الكود': 'Scan code', 'التالي': 'Next', 'حذف': 'Delete',
  'هل تريد اعتماد طلب التكويد؟': 'Approve this coding request?', 'إلغاء': 'Cancel', 'اعتماد': 'Approve',
  'زيارة جديدة': 'New visit', 'الإشعارات': 'Notifications', 'عرض الكل': 'View all', 'متصل': 'Online', 'معطّل': 'Disabled',
  'سبت': 'Sat', 'أحد': 'Sun', 'اتنين': 'Mon', 'تلات': 'Tue', 'أربع': 'Wed', 'خميس': 'Thu', 'جمعة': 'Fri',
  'قيد المراجعة': 'Pending', '5 كم': '5 km', 'زيارات النهارده': 'Visits today',
  'طلب تكويد جديد': 'New coding request', 'محل الأمانة للأعلاف محتاج اعتماد.': 'Al-Amana Feed Store needs approval.',
  'هديتك جاهزة': 'Your gift is ready', 'شنطة بادي مستنياك عند المندوب.': 'Your Badi bag is waiting with the rep.',
  'تم إضافة 4 نقاط': '4 points added', 'أمس': 'Yesterday', 'تحديث جديد للتطبيق': 'New app update',
  'منى سعيد': 'Mona Saeed', 'مندوب مبيعات': 'Sales rep', 'أحمد محمود': 'Ahmed Mahmoud', 'خالد حسن': 'Khaled Hassan',
  'أنت': 'You', 'سارة علي': 'Sara Ali', 'محمد فتحي': 'Mohamed Fathy', 'هبة طارق': 'Heba Tarek', 'كريم علي': 'Karim Ali',
  'الدقهلية': 'Dakahlia', 'القاهرة': 'Cairo', 'الجيزة': 'Giza', 'الشرقية': 'Sharqia', 'الغربية': 'Gharbia',
  'المنوفية': 'Monufia', 'القليوبية': 'Qalyubia', 'البحيرة': 'Beheira',
  'اللغة': 'Language', 'الوضع الليلي': 'Dark mode', 'حسب إعدادات الجهاز': 'Follows device settings', 'الإعدادات': 'Settings', 'العربية': 'Arabic',
  'طلب التكويد قيد المراجعة': 'Coding request under review', 'هيوصلك إشعار أول ما المشرف يعتمد الطلب.': 'You will be notified as soon as the supervisor approves it.',
  'معلومة': 'Info', 'تم اعتماد التاجر': 'Merchant approved', 'ماقدرناش نحفظ': 'Could not save', 'عرض الطلب': 'View request',
  'التارجت': 'Target', 'ماقدرناش نحفظ، حاول تاني': 'Could not save, try again', 'حاول تاني': 'Try again',
  'هنرفع البيانات أول ما النت يرجع': 'We will sync when you are back online', 'جاري المزامنة': 'Syncing', '3 زيارات': '3 visits',
  'محل النور للأعلاف': 'Al-Nour Feed Store', 'مزرعة الحاج سعيد للدواجن والماشية': 'Hajj Saeed Poultry & Livestock Farm',
  'طلخا، الدقهلية': 'Talkha, Dakahlia', 'مزرعة الحاج سعيد': 'Hajj Saeed Farm', 'محل النور': 'Al-Nour Store', 'محل الأمانة للأعلاف': 'Al-Amana Feed Store',
  'تم التسجيل': 'Registered', 'زيارة أولى': 'First visit', 'طلب تكويد قيد المراجعة': 'Coding request under review', 'اعتماد / رفض': 'Approve / reject',
  'المحل مقفول': 'Shop closed', 'تم رفع الصورة': 'Photo uploaded', 'اختار تاريخ صحيح': 'Pick a valid date',
  'الاسم': 'Name', 'اكتب هنا': 'Type here', 'نص مساعد يوضح المطلوب': 'Helper text that explains the field', 'أحمد': 'Ahmed',
  'الحقل ده مطلوب': 'This field is required', 'اسم المحل بالكامل كما هو مكتوب على اللافتة': 'Full shop name as written on the sign',
  'محل الأمانة للأعلاف والمستلزمات البيطرية فرع المنصورة الجديدة': 'Al-Amana Feed & Veterinary Supplies, New Mansoura branch',
  'نص مساعد طويل جدًا يشرح للمستخدم إزاي يكتب اسم المحل بالظبط عشان يظهر صح للعملاء.': 'A very long helper text that explains exactly how to write the shop name so customers see it correctly.',
  'الكود مش صحيح': 'The code is not correct', 'كلمة السر غلط': 'Wrong password', 'هنبعتلك كود تحقق على الرقم ده': 'We will send a verification code to this number',
  'الرقم ده مش مسجّل': 'This number is not registered', 'الأمانة': 'Al-Amana', 'بادي': 'Badi',
  'تيشيرت بادي': 'Badi T-shirt', 'كاب بادي': 'Badi cap', 'شنطة بادي': 'Badi bag', 'العجلة 2': 'Wheel 2', 'عند المندوب': 'With the rep',
  '20 نقطة': '20 pts', 'تيشيرت': 'T-shirt', '50 نقطة': '50 pts', 'كاب': 'Cap', '10 نقاط': '10 pts', 'حظ أوفر': 'Next time',
  '+4 نقاط': '+4 points', 'بادي 100 كيلو': 'Badi 100 kg', 'بادي 50 كيلو': 'Badi 50 kg', 'لف العجلة': 'Wheel spin', 'الآن': 'Now', 'أ م': 'A M',
  'الرئيسية': 'Home', 'اعتماد التكويد؟': 'Approve coding?', 'التاجر هيبقى عميل ولاء وهيقدر يجمع نقاط.': 'The merchant becomes a loyalty customer and can collect points.',
  'رفض طلب التكويد؟': 'Reject coding request?', 'هيتبعت للمندوب سبب الرفض.': 'The rep will get the rejection reason.', 'الإجراء ده مايتلغيش.': 'This cannot be undone.',
  'فلترة': 'Filter', 'مشاركة': 'Share', 'النقاط بتتحسب على كل شكارة': 'Points are counted on every sack',
  'سجل النقاط': 'Points log', 'طلبات مستنية اعتمادك': 'Requests waiting for you', 'النهارده': 'Today', 'طلب': 'requests',
  '3 منهم أقدم من 48 ساعة': '3 of them are older than 48 hours', 'راجع الطلبات دلوقتي': 'Review requests now', 'فريقك متصل': 'Your team online',
  'دلوقتي': 'Now', 'مندوب': 'reps', '9 مناديب لسه مابدأوش الشغل': '9 reps have not started their shift', 'شوف الفريق على الخريطة': 'See the team on the map',
  'خلصت كل الطلبات. شغل حلو!': 'All requests done. Nice work!', 'موافق على الشروط والأحكام': 'I agree to the terms',
  'هتوصلك رسالة على الموبايل عند كل هدية': 'You will get an SMS for every gift', 'علف تسمين': 'Fattening feed', 'علف بادي ناعم': 'Badi fine feed',
  'المنتجات': 'Products', 'مع وصف': 'With description', 'اختيار الكل': 'Select all', 'تاجر جملة': 'Wholesaler', 'تاجر تجزئة': 'Retailer',
  'مزرعة مباشرة': 'Direct farm', 'كم': 'km', 'متصل الآن': 'Online now', 'مرفوض': 'Rejected', 'تم الاعتماد': 'Approved',
};

/** Sample copy: Arabic in, English out when the locale is English. */
export function sx(ar: string): string {
  return current === 'en' ? EN[ar] ?? ar : ar;
}
