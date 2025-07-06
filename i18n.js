import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    fallbackLng: 'tr',
    resources: {
      en: {
        translation: {
          tr: 'Turkish',
          en: 'English',
          welcome: 'Welcome! Log in or register to get started right away.',
          login: 'Log In',
          register: 'Register',
          select_lang: 'Select Language',
          email: 'Email',
          password: 'Password',
          back: 'Back',
          gender: 'Gender',
          prefer_not_to_say: 'Prefer not to say',
          male: 'Male',
          female: 'Female',
          other: 'Other',
          fullname: 'Full Name',
          personal_info: 'Personal Information',
          birth_date: 'Date of Birth',
          birth_time: 'Time of Birth',
          zodiac_sign: 'Zodiac Sign',
          relationship_status: 'Relationship Status',
          profession: 'Profession',
          select: 'Select',
          save_continue: 'Save and Continue',
          cancel: 'Cancel',
          ok: 'OK',

          // Zodiac
          aries: 'Aries',
          taurus: 'Taurus',
          gemini: 'Gemini',
          cancer: 'Cancer',
          leo: 'Leo',
          virgo: 'Virgo',
          libra: 'Libra',
          scorpio: 'Scorpio',
          sagittarius: 'Sagittarius',
          capricorn: 'Capricorn',
          aquarius: 'Aquarius',
          pisces: 'Pisces',

          // Relationship
          no_relationship: 'No Relationship',
          platonic: 'Platonic',
          complicated: 'It’s Complicated',
          flirting: 'Flirting',
          in_relationship: 'In a Relationship',
          recent_breakup: 'Recently Broke Up',
          engaged: 'Engaged',
          married: 'Married',
          divorced: 'Divorced',
          widowed: 'Widowed',
          living_apart: 'Living Apart',

          // Profession
          housewife: 'Housewife',
          unemployed: 'Unemployed',
          job_seeking: 'Job Seeking',
          student: 'Student',
          academic: 'Academic',
          self_employed: 'Self-employed',
          public_sector: 'Public Sector',
          private_sector: 'Private Sector',
          retired: 'Retired',
          lgbtq: 'LGBTQ',

          // Home
          astro_daily: 'Daily Horoscope',
          coffee_fortune: 'Coffee Fortune',
          intention_fortune: 'Drink for Me',
          dream_interpretation: 'Interpret My Dream',
          hand_fortune: 'Palm Reading',
          birth_chart: 'Birth Chart',
          daily_love_compatibility: 'Daily Love Compatibility',
          daily_motivation: 'Daily Motivation',

          // Right Menu
          profile: 'Profile',
          watch_win: 'Watch & Earn',
          fallow_win: 'Follow & Earn',
          logout: 'Log Out',
          home: 'Home',
          inbox: 'Inbox',
          notification: 'Notifications',

          tell_me_your_dream: 'Tell your dream and find out what it means.',
          tell_dream_placeholder: 'Write your dream in detail...',
          continue: 'Continue',

          cupPhotoText: 'Upload Cup Photos',
          cupPhotoMiniText: 'Please upload 3 photos: two of the coffee cup and one of the coffee saucer.',
          permission: 'Permission Required',
          permission_text: 'You need to grant access to your gallery for the app to work properly.',

          intention_fortune_title: 'Intention Fortune',
          intention_fortune_text: 'Your personalized reading is being prepared. It will be ready shortly.',
          read_intention: 'Read My Intention Fortune',

          birth_date: 'Your Date of Birth',
          birth_time: 'Your Time of Birth',
          birth_space: 'Place of Birth',
          natal: 'Your Birth Chart',

          asc: 'Ascendant',
          sun: 'Sun',
          moon: 'Moon',
          mercury: 'Mercury',
          venus: 'Venus',
          mars: 'Mars',
          jupiter: 'Jupiter',
          saturn: 'Saturn',
          uranus: 'Uranus',
          neptune: 'Neptune',
          pluto: 'Pluto',
          north_node: 'North Node',
          south_node: 'South Node',
          chiron: 'Chiron',

          your_zodiac: 'Your Zodiac Sign',
          partner_zodiac: 'Their Zodiac Sign',
          partner_name: 'Their Name',
          enter_name: 'Enter your name',
          comment: 'Comment',
          live: 'Live',

          analyze_natal: 'Calculate My Birth Chart',

          daily_comment :'Daily Comment',
          send_cup_photo: 'Read My Coffee Fortune',

          birthPlace:'Birth Place',
          city:'The City You Live In',

          forgot_password: 'Forgot Password',

          send_code : "Send Code",
          success_update : "Your profile has been updated successfully.",
          forgot_code_send : "Your Password Reset Code Has Been Sent To Your Email",

          verify_code: "Your Reset Code",
          enter_verification_code: "Enter your reset code",
          verify: "Verify",
          reset_password: "Reset Password",
          password_repeat: "Password (Repeat)",
          reset: "Reset",
          passwords_not_match: "Passwords do not match",
          token_valid: 'Password reset code is valid',
          success_reset_password: "Your password has been reset. Redirecting...",
          session_expired : 'Session Expired',
        }
      },
      tr: {
        translation: {
          tr: 'Türkçe',
          en: 'İngilizce',
          welcome: 'Hoş geldiniz! Hemen başlamak için giriş yapın ya da kayıt olun.',
          login: 'Giriş Yap',
          register: 'Kayıt Ol',
          select_lang: 'Dil Seç',
          email: 'Email',
          password: 'Şifre',
          back: 'Geri',
          gender: 'Cinsiyet',
          prefer_not_to_say: 'Belirtmek istemiyorum',
          male: 'Erkek',
          female: 'Kadın',
          other: 'Diğer',
          fullname: 'Ad Soyad',
          personal_info: 'Kişisel Bilgiler',
          birth_date: 'Doğum Tarihi',
          birth_time: 'Doğum Saati',
          zodiac_sign: 'Burç',
          relationship_status: 'İlişki Durumu',
          profession: 'Meslek',
          select: 'Seç',
          save_continue: 'Kaydet ve Devam Et',
          cancel: 'İptal',
          ok: 'Tamam',

          // Zodiac
          aries: 'Koç',
          taurus: 'Boğa',
          gemini: 'İkizler',
          cancer: 'Yengeç',
          leo: 'Aslan',
          virgo: 'Başak',
          libra: 'Terazi',
          scorpio: 'Akrep',
          sagittarius: 'Yay',
          capricorn: 'Oğlak',
          aquarius: 'Kova',
          pisces: 'Balık',

          // Relationship
          no_relationship: 'İlişkisi yok',
          platonic: 'Platonik',
          complicated: 'Karmaşık',
          flirting: 'Flört Halinde',
          in_relationship: 'İlişkisi var',
          recent_breakup: 'Yeni Ayrılmış',
          engaged: 'Nişanlı',
          married: 'Evli',
          divorced: 'Boşanmış',
          widowed: 'Dul',
          living_apart: 'Ayrı Yaşıyor',

          // Profession
          housewife: 'Ev Hanımı',
          unemployed: 'Çalışmıyor',
          job_seeking: 'İş Arıyor',
          student: 'Öğrenci',
          academic: 'Akademisyen',
          self_employed: 'Kendi İşini Yapıyor',
          public_sector: 'Kamu Sektörü',
          private_sector: 'Özel Sektör',
          retired: 'Emekli',
          lgbtq: 'LGBTQ',

          //home
          astro_daily:'Günlük Burç Yorumları',
          coffee_fortune:'Kahve Falı',
          intention_fortune:"Yerime İç",
          dream_interpretation:'Rüyamı Yorumla',
          hand_fortune:'El Falı',
          birth_chart:'Doğum Haritası',
          daily_love_compatibility:'Günlük Aşk Yorumu',
          daily_motivation:'Günlük Motivasyon',

          //right menu

          profile:'Profil',
          watch_win:'İzle Kazan',
          fallow_win:'Takip Et Kazan',
          logout:'Çıkış Yap',
          home:'Anasayfa',
          inbox:'Gelen Kutusu',
          notification:'Bildirimler',
          
          tell_me_your_dream: "Rüyanı anlat, ne anlama geldiğini öğren.",
          tell_dream_placeholder: "Gece gördüğün rüyayı detaylıca yaz...",
          continue: "Devam Et",

          cupPhotoText:"Fincan Fotoğraflarını Yükle",
          cupPhotoMiniText:"Lütfen 3 fotoğraf yükleyin: 2 adet fincan ve 1 adet kahve tabağı (altlık) fotoğrafı.",
          permission:'İzin Gerekli',
          permission_text:'Uygulamanın galeriye erişmesine izin vermeniz gerekiyor.',

          intention_fortune_title: "Niyet Falı",
          intention_fortune_text: "Sana özel fallar hazırlanıyor, birazdan hazır olacak.",
          read_intention: "Niyet Falımı Oku",

          birth_date:"Doğum Tarihin",
          birth_time:"Doğum Saatin",
          birth_space:"Doğum Yeri",
          natal:'Doğum Haritan',

          asc: 'Yükselen',
          sun: 'Güneş',
          moon: 'Ay',
          mercury: 'Merkür',
          venus: 'Venüs',
          mars: 'Mars',
          jupiter: 'Jüpiter',
          saturn: 'Satürn',
          uranus: 'Uranüs',
          neptune: 'Neptün',
          pluto: 'Plüton',
          north_node: 'Kuzey Ay Düğümü',
          south_node: 'Güney Ay Düğümü',
          chiron: 'Chiron',


          your_zodiac: "Senin Burcun",
          partner_zodiac: "Onun Burcu",
          partner_name: "Onun Adı",
          enter_name: "Adını gir",
          comment: "Yorumla",
          live:'Canlı',

          analyze_natal : 'Doğrum Haritamı Hesapla',

          daily_comment :'Günlük Yorum',
          send_cup_photo:'Kahve Falıma Bak',

          birthPlace:'Doğum Yeri',
          city:'Yaşadığın Şehir',

          forgot_password: 'Şifremi Unuttum',

          send_code : "Kod Gönder",

          success_update : "Profiliniz başarıyla güncellendi",
          forgot_code_send : "Şifre Sıfırlama Kodunuz Mailinize İletildi",

          verify_code : 'Sıfırlama Kodunuz',
          enter_verification_code : 'Sıfırlama kodunuzu Giriniz',
          verify:'Doğrula',
          reset_password: "Şifreyi Sıfırla",
          password_repeat: "Şifre (Tekrar)",
          reset: "Sıfırla",
          passwords_not_match: "Şifreler uyuşmuyor",
          token_valid: 'Şifre Sıfırlama Kodu Geçerli',
          success_reset_password:'Şifreniz Sıfırlandı Yönlendiriyorsunuz',
          session_expired : 'Oturum süresi dolmuş',
        }
      }
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
