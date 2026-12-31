/**
 * ==========================================================
 * بيانات بطاقة الدعوة الرقمية للزفاف - WEDDING INVITATION DATA
 * ==========================================================
 */

// رابط خرائط جوجل لموقع القاعة (قم بلصق الرابط الحقيقي هنا)
const VENUE_MAP_URL = "https://maps.google.com/?q=Brooklyn+Botanic+Garden+Brooklyn+NY";

const weddingData = {
  couple: {
    // ترويسة العائلة
    headingAr: "The Clark Wedding",

    // الواجهة الإنجليزية (Hero Section - A&D)
    heroTopName: "Andrew Clark",
    heroSeparator: "&",
    heroBottomName: "Daisy Davis",
    heroDate: "09/25/2027",
    
    groom: {
      titleAr: "",
      nameAr: "Andrew",
      familyAr: "Clark",
      fullNameAr: "Andrew Clark",
      fullNameEn: "Andrew Clark"
    },

    bride: {
      titleAr: "",
      nameAr: "Daisy",
      familyAr: "Davis",
      fullNameAr: "Daisy Davis",
      fullNameEn: "Daisy Davis"
    }
  },

  schedule: {
    countdownDate: "2027-09-25T18:00:00-04:00",
    dateAr: "Saturday, September 25, 2027",
    dateDisplayShortAr: "Saturday, 9 / 25 / 2027",
    dateEn: "Saturday, September 25, 2027",
    monthEn: "SEPTEMBER 2027",
    timeAr: "at 6:00 PM",
    arrivalTimeAr: "Arrival at 6:00 PM",
    arrivalTimeEn: "Guests are requested to arrive at 6:00 PM."
  },

  venue: {
    hallNameAr: "Brooklyn Botanic Garden",
    hallNameEn: "Brooklyn Botanic Garden",
    cityAr: "Brooklyn",
    cityEn: "Brooklyn",
    countryAr: "NY",
    countryEn: "NY",
    fullLocationAr: "Brooklyn Botanic Garden, Brooklyn, NY",
    fullLocationEn: "Brooklyn Botanic Garden, Brooklyn, NY",
    mapsUrl: VENUE_MAP_URL
  },

  invitationCard: {
    headingAr: "The Clark Wedding",
    basmalah: "In the name of God, the Most Gracious, the Most Merciful",
    ayahLine1: "﴿ Among His signs is that He created partners for you so you may find peace in them ",
    ayahLine2: "and placed love and mercy between you. In this are signs for those who reflect ﴾",
    ayah: "﴿ Among His signs is that He created partners for you so you may find peace in them, and placed love and mercy between you. In this are signs for those who reflect ﴾",
    surahInfo: "(Surah Ar-Rum 30:21)",
    introAr: "Andrew Clark",
    invitationAr: "invites you to celebrate his marriage to",
    brideMentionAr: "Daisy Davis,",
    
    basmalahEn: "In the name of Allah, the Most Gracious, the Most Merciful.",
    ayahEn: "“And among His signs is that He created for you spouses from yourselves so that you may find tranquility in them, and He placed between you affection and mercy. Surely in this are signs for those who reflect.”",
    surahInfoEn: "(Qur'an 30:21)",
    bodyEn: "Andrew Clark is honored to invite you to attend his wedding celebration with Daisy Davis, on Saturday, September 25, 2027, at Brooklyn Botanic Garden, Brooklyn - NY."
  },

  // إعدادات عداد الأيام التنازلي
  countdown: {
    titleAr: "Wedding countdown",
    subtitleAr: "Until our wedding day",
    daysLabel: "Days",
    hoursLabel: "Hours",
    minutesLabel: "Minutes",
    secondsLabel: "Seconds",
    completedMessage: "May God bless you both and bring you together in goodness"
  },

  // إعدادات التمرير التلقائي
  autoScroll: {
    enabled: true,
    speed: 0.90, // Scroll speed (Pixels per frame)
    startDelay: 2500, // Start delay in milliseconds
    pauseOnTouchDuration: 4000 // Pause after touch
  },

  // معلومات المصمم وحساب الانستقرام
  designer: {
    brandName: "Glowy Invites",
    handle: "@glowy.invites",
    instagramUrl: "https://www.instagram.com/glowy.invites/"
  },

  media: {
    heroVideo: "hero-video.mp4"
  }
};
