const PHONE_RE = /^\+374\d{8}$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Strip spaces and dashes and return +374 plus 8 digits, "" if empty, or null if invalid. */
export function normalizeArmenianPhone(raw) {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return "";
  const compact = trimmed.replace(/[\s\-().]/g, "");
  const withPlus =
    compact.startsWith("374") && !compact.startsWith("+") ? `+${compact}` : compact;
  if (!PHONE_RE.test(withPlus)) return null;
  return withPlus;
}

export function yerevanTodayISO(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Yerevan",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function formatYerevanDate(iso) {
  if (!ISO_DATE_RE.test(iso)) return iso;
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

/** Whole years between dob and today. Empty string when the date is missing, invalid, or in the future. */
export function ageInYears(dobISO, todayISO) {
  if (!ISO_DATE_RE.test(dobISO) || !ISO_DATE_RE.test(todayISO)) return "";
  const [year, month, day] = dobISO.split("-").map(Number);
  const [todayYear, todayMonth, todayDay] = todayISO.split("-").map(Number);
  const dob = new Date(Date.UTC(year, month - 1, day));
  if (
    dob.getUTCFullYear() !== year ||
    dob.getUTCMonth() !== month - 1 ||
    dob.getUTCDate() !== day
  ) {
    return "";
  }
  let age = todayYear - year;
  if (todayMonth < month || (todayMonth === month && todayDay < day)) age -= 1;
  if (age < 0 || age > 120) return "";
  return String(age);
}

export function validateApplication(values, todayISO) {
  const errors = {};

  if (!values.childName.trim()) {
    errors.childName = "Укажите фамилию и имя участника.";
  }

  if (!values.dob) {
    errors.dob = "Укажите дату рождения.";
  } else if (!ageInYears(values.dob, todayISO)) {
    errors.dob = "Дата рождения не может быть в будущем.";
  }

  if (!values.city.trim()) {
    errors.city = "Укажите город.";
  }

  if (!values.parentName.trim()) {
    errors.parentName = "Укажите ФИО родителя или законного представителя.";
  }

  const phone = normalizeArmenianPhone(values.parentPhone);
  if (!values.parentPhone.trim()) {
    errors.parentPhone = "Укажите контактный телефон в формате +374 и 8 цифр.";
  } else if (phone == null) {
    errors.parentPhone = "Телефон должен быть в формате +374 и 8 цифр. Пробелы и дефисы можно оставить.";
  }

  if (values.parentPhoneExtra.trim()) {
    const extra = normalizeArmenianPhone(values.parentPhoneExtra);
    if (extra == null) {
      errors.parentPhoneExtra =
        "Дополнительный номер тоже укажите в формате +374 и 8 цифр или оставьте поле пустым.";
    }
  }

  if (!values.directions.length) {
    errors.directions = "Выберите хотя бы одно творческое направление.";
  }

  if (values.hadExperience !== "yes" && values.hadExperience !== "no") {
    errors.hadExperience = "Выберите «Да» или «Нет».";
  } else if (values.hadExperience === "yes" && !values.experienceDetails.trim()) {
    errors.experienceDetails = "Расскажите, чем вы занимались.";
  }

  if (!values.parentConsent) {
    errors.parentConsent = "Нужно подтверждение родителя или законного представителя.";
  }

  if (values.photoConsent !== "yes" && values.photoConsent !== "no") {
    errors.photoConsent = "Выберите, согласны ли вы на фото- и видеосъёмку.";
  }

  return errors;
}

export function scrollToApplicationForm() {
  const element = document.getElementById("application-form");
  if (!element) return;
  const headerHeight = 80;
  const top = element.getBoundingClientRect().top + window.pageYOffset - headerHeight;
  window.scrollTo({ top, behavior: "smooth" });
}
