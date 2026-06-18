import type { Lang } from "./config";

export interface Dictionary {
  brand: string;
  tagline: string;
  enter: string;
  signinTitle: string;
  signinSub: string;
  signupTitle: string;
  signupSub: string;
  email: string;
  password: string;
  fullName: string;
  department: string;
  year: string;
  year1: string;
  year2: string;
  role: string;
  role_student: string;
  role_teacher: string;
  role_admin: string;
  role_super_admin: string;
  btn_signin: string;
  btn_create: string;
  btn_back: string;
  noAccount: string;
  haveAccount: string;
  signOut: string;
  welcomeBack: string;
  comingSoon: string;
  err_generic: string;
  err_invalid_credentials: string;
  checkEmail: string;
}

export const dictionaries: Record<Lang, Dictionary> = {
  en: {
    brand: "SAVA Technical Institute",
    tagline: "One portal for students, teachers, and staff.",
    enter: "Enter portal →",
    signinTitle: "Welcome back",
    signinSub: "Sign in with your institute ID or email.",
    signupTitle: "Create your account",
    signupSub: "Join SAVA Technical Institute.",
    email: "Email",
    password: "Password",
    fullName: "Full name",
    department: "Department",
    year: "Year",
    year1: "Year 1",
    year2: "Year 2",
    role: "Role",
    role_student: "Student",
    role_teacher: "Teacher",
    role_admin: "Admin",
    role_super_admin: "Super Admin",
    btn_signin: "Sign in",
    btn_create: "Create account",
    btn_back: "Back",
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    signOut: "Sign out",
    welcomeBack: "Welcome back",
    comingSoon: "Your full dashboard is coming in the next build step.",
    err_generic: "Something went wrong. Please try again.",
    err_invalid_credentials: "Invalid email or password.",
    checkEmail: "Check your email to confirm your account before signing in.",
  },
  ku: {
    brand: "پەیمانگای تەکنیکی ساڤا",
    tagline: "یەک پۆرتاڵ بۆ خوێندکاران، مامۆستایان و ستاف.",
    enter: "چوونە ژوورەوە →",
    signinTitle: "بەخێربێیتەوە",
    signinSub: "بە ناسنامە یان ئیمەیڵی پەیمانگاکەت بچۆ ژوورەوە.",
    signupTitle: "هەژمارت دروست بکە",
    signupSub: "بەشداربە لە پەیمانگای تەکنیکی ساڤا.",
    email: "ئیمەیل",
    password: "وشەی نهێنی",
    fullName: "ناوی تەواو",
    department: "بەش",
    year: "ساڵ",
    year1: "ساڵی ١",
    year2: "ساڵی ٢",
    role: "ڕۆڵ",
    role_student: "خوێندکار",
    role_teacher: "مامۆستا",
    role_admin: "بەڕێوەبەر",
    role_super_admin: "سوپەر بەڕێوەبەر",
    btn_signin: "چوونە ژوورەوە",
    btn_create: "دروستکردنی هەژمار",
    btn_back: "گەڕانەوە",
    noAccount: "هەژمارت نییە؟",
    haveAccount: "پێشتر هەژمارت هەیە؟",
    signOut: "چوونە دەرەوە",
    welcomeBack: "بەخێربێیتەوە",
    comingSoon: "داشبۆردی تەواوت لە هەنگاوی داهاتوو زیاد دەکرێت.",
    err_generic: "هەڵەیەک ڕوویدا. تکایە دووبارە هەوڵبدەرەوە.",
    err_invalid_credentials: "ئیمەیل یان وشەی نهێنی هەڵەیە.",
    checkEmail: "تکایە ئیمەیلەکەت بپشکنە بۆ پشتڕاستکردنەوەی هەژمارت پێش چوونە ژوورەوە.",
  },
  ar: {
    brand: "معهد سافا التقني",
    tagline: "بوابة واحدة للطلاب والمعلمين والموظفين.",
    enter: "الدخول إلى البوابة →",
    signinTitle: "مرحبًا بعودتك",
    signinSub: "سجّل الدخول برقم المعهد أو البريد الإلكتروني.",
    signupTitle: "أنشئ حسابك",
    signupSub: "انضم إلى معهد سافا التقني.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    fullName: "الاسم الكامل",
    department: "القسم",
    year: "السنة",
    year1: "السنة ١",
    year2: "السنة ٢",
    role: "الدور",
    role_student: "طالب",
    role_teacher: "معلم",
    role_admin: "مسؤول",
    role_super_admin: "مسؤول عام",
    btn_signin: "تسجيل الدخول",
    btn_create: "إنشاء حساب",
    btn_back: "رجوع",
    noAccount: "ليس لديك حساب؟",
    haveAccount: "لديك حساب بالفعل؟",
    signOut: "تسجيل الخروج",
    welcomeBack: "مرحبًا بعودتك",
    comingSoon: "لوحة التحكم الكاملة ستتوفر في خطوة البناء القادمة.",
    err_generic: "حدث خطأ ما. حاول مرة أخرى.",
    err_invalid_credentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
    checkEmail: "تحقق من بريدك الإلكتروني لتأكيد حسابك قبل تسجيل الدخول.",
  },
};

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang] ?? dictionaries.en;
}
