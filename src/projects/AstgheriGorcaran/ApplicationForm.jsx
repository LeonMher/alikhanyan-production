import { useId, useMemo, useState } from "react";
import { DIRECTIONS, FORM_NAME } from "./copy";
import {
  ageInYears,
  formatYerevanDate,
  normalizeArmenianPhone,
  validateApplication,
  yerevanTodayISO,
} from "./formUtils";

const EMPTY = {
  childName: "",
  dob: "",
  city: "",
  parentName: "",
  parentPhone: "",
  parentPhoneExtra: "",
  directions: [],
  hadExperience: "",
  experienceDetails: "",
  whyJoin: "",
  creativeDream: "",
  additionalInfo: "",
  parentConsent: false,
  photoConsent: "",
  botField: "",
};

const inputClass = (invalid) =>
  [
    "w-full rounded-lg border bg-[#14081f] px-3 py-3 text-base text-[#f6efe2]",
    "outline-none focus:border-[#f3d27a]",
    invalid ? "border-[#ff8f8f]" : "border-[#e8c56b]/40",
  ].join(" ");

function fieldError(id, message) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-[#ffb4b4]" role="alert">
      {message}
    </p>
  );
}

const ApplicationForm = () => {
  const formId = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const todayISO = yerevanTodayISO();
  const age = useMemo(() => ageInYears(values.dob, todayISO), [values.dob, todayISO]);
  const parentLabel = values.parentName.trim() || "[ФИО]";

  const setField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const toggleDirection = (title) => {
    setValues((current) => {
      const has = current.directions.includes(title);
      const directions = has
        ? current.directions.filter((item) => item !== title)
        : [...current.directions, title];
      return { ...current, directions };
    });
    setErrors((current) => {
      if (!current.directions) return current;
      const next = { ...current };
      delete next.directions;
      return next;
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const submittedAt = yerevanTodayISO();
    const nextErrors = validateApplication(values, submittedAt);
    setErrors(nextErrors);
    setSubmitError("");
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      const node = document.getElementById(`${formId}-${firstInvalid}`);
      node?.focus();
      return;
    }

    const parentPhone = normalizeArmenianPhone(values.parentPhone);
    const parentPhoneExtra = values.parentPhoneExtra.trim()
      ? normalizeArmenianPhone(values.parentPhoneExtra)
      : "";

    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      "bot-field": values.botField,
      childName: values.childName.trim(),
      dob: values.dob,
      age: ageInYears(values.dob, submittedAt),
      city: values.city.trim(),
      parentName: values.parentName.trim(),
      parentPhone: parentPhone || "",
      parentPhoneExtra: parentPhoneExtra || "",
      directions: values.directions.join(", "),
      hadExperience: values.hadExperience,
      experienceDetails:
        values.hadExperience === "yes" ? values.experienceDetails.trim() : "",
      whyJoin: values.whyJoin.trim(),
      creativeDream: values.creativeDream.trim(),
      additionalInfo: values.additionalInfo.trim(),
      parentConsent: "yes",
      photoConsent: values.photoConsent,
      submittedAt,
    });

    setStatus("submitting");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) {
        throw new Error(`Form submit failed: ${response.status}`);
      }
      setStatus("success");
    } catch {
      setStatus("idle");
      setSubmitError(
        "Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз. Введённые данные сохранены."
      );
    }
  };

  if (status === "success") {
    return (
      <section id="application-form" className="scroll-mt-24 px-5 py-16" aria-live="polite">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#e8c56b]/50 bg-[#241033] px-6 py-10 text-center">
          <h2 className="text-3xl text-[#f3d27a]">Заявка отправлена</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#f6efe2]">
            Спасибо! Мы получили анкету и свяжемся с вами по указанному телефону.
          </p>
          <p className="mt-6 text-[#f6efe2]/85">
            Добро пожаловать в «Астхери Горцаран»! Твоя мечта может стать началом большой
            творческой истории!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="application-form" className="scroll-mt-24 px-5 py-16">
      <form
        className="mx-auto max-w-2xl rounded-2xl border border-[#e8c56b]/40 bg-[#1a0b28] p-5 sm:p-8"
        onSubmit={onSubmit}
        noValidate
      >
        <h2 className="text-2xl leading-snug text-[#f3d27a] sm:text-3xl">
          Анкета участника — детский творческий проект «Астхери Горцаран»
        </h2>
        <p className="mt-3 text-[#f6efe2]/80">
          Поля со звёздочкой обязательны. Телефон — в международном формате +374.
        </p>

        <p className="hidden" aria-hidden="true">
          <label>
            Не заполняйте это поле
            <input
              name="bot-field"
              tabIndex={-1}
              autoComplete="off"
              value={values.botField}
              onChange={(event) => setField("botField", event.target.value)}
            />
          </label>
        </p>

        <fieldset className="mt-8 space-y-4">
          <legend className="text-lg text-[#f6efe2]">1. Личные данные участника</legend>
          <div>
            <label htmlFor={`${formId}-childName`} className="mb-1 block text-sm text-[#e8c56b]">
              Фамилия, имя *
            </label>
            <input
              id={`${formId}-childName`}
              className={inputClass(errors.childName)}
              value={values.childName}
              onChange={(event) => setField("childName", event.target.value)}
              autoComplete="section-child name"
              required
              aria-invalid={Boolean(errors.childName)}
              aria-describedby={errors.childName ? `${formId}-childName-error` : undefined}
            />
            {fieldError(`${formId}-childName-error`, errors.childName)}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${formId}-dob`} className="mb-1 block text-sm text-[#e8c56b]">
                Дата рождения *
              </label>
              <input
                id={`${formId}-dob`}
                type="date"
                max={todayISO}
                className={inputClass(errors.dob)}
                value={values.dob}
                onChange={(event) => setField("dob", event.target.value)}
                required
                aria-invalid={Boolean(errors.dob)}
                aria-describedby={errors.dob ? `${formId}-dob-error` : undefined}
              />
              {fieldError(`${formId}-dob-error`, errors.dob)}
            </div>
            <div>
              <label htmlFor={`${formId}-age`} className="mb-1 block text-sm text-[#e8c56b]">
                Возраст
              </label>
              <input
                id={`${formId}-age`}
                className={inputClass(false)}
                value={age}
                readOnly
                aria-readonly="true"
              />
            </div>
          </div>
          <div>
            <label htmlFor={`${formId}-city`} className="mb-1 block text-sm text-[#e8c56b]">
              Город *
            </label>
            <input
              id={`${formId}-city`}
              className={inputClass(errors.city)}
              value={values.city}
              onChange={(event) => setField("city", event.target.value)}
              autoComplete="address-level2"
              required
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? `${formId}-city-error` : undefined}
            />
            {fieldError(`${formId}-city-error`, errors.city)}
          </div>
        </fieldset>

        <fieldset className="mt-8 space-y-4">
          <legend className="text-lg text-[#f6efe2]">
            2. Контакты родителя / законного представителя
          </legend>
          <div>
            <label htmlFor={`${formId}-parentName`} className="mb-1 block text-sm text-[#e8c56b]">
              ФИО родителя *
            </label>
            <input
              id={`${formId}-parentName`}
              className={inputClass(errors.parentName)}
              value={values.parentName}
              onChange={(event) => setField("parentName", event.target.value)}
              autoComplete="section-parent name"
              required
              aria-invalid={Boolean(errors.parentName)}
              aria-describedby={errors.parentName ? `${formId}-parentName-error` : undefined}
            />
            {fieldError(`${formId}-parentName-error`, errors.parentName)}
          </div>
          <div>
            <label htmlFor={`${formId}-parentPhone`} className="mb-1 block text-sm text-[#e8c56b]">
              Контактный телефон *
            </label>
            <input
              id={`${formId}-parentPhone`}
              type="tel"
              inputMode="tel"
              placeholder="+374 00 000000"
              className={inputClass(errors.parentPhone)}
              value={values.parentPhone}
              onChange={(event) => setField("parentPhone", event.target.value)}
              autoComplete="section-parent tel"
              required
              aria-invalid={Boolean(errors.parentPhone)}
              aria-describedby={errors.parentPhone ? `${formId}-parentPhone-error` : undefined}
            />
            {fieldError(`${formId}-parentPhone-error`, errors.parentPhone)}
          </div>
          <div>
            <label
              htmlFor={`${formId}-parentPhoneExtra`}
              className="mb-1 block text-sm text-[#e8c56b]"
            >
              Дополнительный номер
            </label>
            <input
              id={`${formId}-parentPhoneExtra`}
              type="tel"
              inputMode="tel"
              placeholder="+374 00 000000"
              className={inputClass(errors.parentPhoneExtra)}
              value={values.parentPhoneExtra}
              onChange={(event) => setField("parentPhoneExtra", event.target.value)}
              autoComplete="section-parent tel"
              aria-invalid={Boolean(errors.parentPhoneExtra)}
              aria-describedby={
                errors.parentPhoneExtra ? `${formId}-parentPhoneExtra-error` : undefined
              }
            />
            {fieldError(`${formId}-parentPhoneExtra-error`, errors.parentPhoneExtra)}
          </div>
        </fieldset>

        <fieldset
          id={`${formId}-directions`}
          tabIndex={-1}
          className="mt-8"
          aria-describedby={errors.directions ? `${formId}-directions-error` : undefined}
        >
          <legend className="text-lg text-[#f6efe2]">3. Выбери творческое направление *</legend>
          <div className="mt-3 space-y-1">
            {DIRECTIONS.map((item) => (
              <label key={item.id} className="flex min-h-11 items-start gap-3 py-2">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 accent-[#e8c56b]"
                  checked={values.directions.includes(item.title)}
                  onChange={() => toggleDirection(item.title)}
                />
                <span>{item.title}</span>
              </label>
            ))}
          </div>
          {fieldError(`${formId}-directions-error`, errors.directions)}
        </fieldset>

        <fieldset className="mt-8">
          <legend className="text-lg text-[#f6efe2]">4. Творческий опыт</legend>
          <p id={`${formId}-hadExperience-label`} className="mt-3 text-[#f6efe2]/90">
            Занимался(ась) ли ты творчеством ранее?
          </p>
          <div
            className="mt-2 flex gap-6"
            role="radiogroup"
            aria-labelledby={`${formId}-hadExperience-label`}
          >
            {[
              ["yes", "Да"],
              ["no", "Нет"],
            ].map(([value, label]) => (
              <label key={value} className="flex min-h-11 items-center gap-2">
                <input
                  id={value === "yes" ? `${formId}-hadExperience` : undefined}
                  type="radio"
                  name="hadExperience"
                  className="h-5 w-5 accent-[#e8c56b]"
                  checked={values.hadExperience === value}
                  onChange={() => {
                    setValues((current) => ({
                      ...current,
                      hadExperience: value,
                      experienceDetails: value === "no" ? "" : current.experienceDetails,
                    }));
                    setErrors((current) => {
                      const next = { ...current };
                      delete next.hadExperience;
                      if (value === "no") delete next.experienceDetails;
                      return next;
                    });
                  }}
                />
                {label}
              </label>
            ))}
          </div>
          {fieldError(`${formId}-hadExperience-error`, errors.hadExperience)}
          {values.hadExperience === "yes" && (
            <div className="mt-3">
              <label
                htmlFor={`${formId}-experienceDetails`}
                className="mb-1 block text-sm text-[#e8c56b]"
              >
                Если да, расскажи чем *
              </label>
              <textarea
                id={`${formId}-experienceDetails`}
                className={inputClass(errors.experienceDetails)}
                rows={4}
                value={values.experienceDetails}
                onChange={(event) => setField("experienceDetails", event.target.value)}
                required
                aria-invalid={Boolean(errors.experienceDetails)}
                aria-describedby={
                  errors.experienceDetails ? `${formId}-experienceDetails-error` : undefined
                }
              />
              {fieldError(`${formId}-experienceDetails-error`, errors.experienceDetails)}
            </div>
          )}
        </fieldset>

        <fieldset className="mt-8 space-y-4">
          <legend className="text-lg text-[#f6efe2]">5. Расскажи о себе</legend>
          <div>
            <label htmlFor={`${formId}-whyJoin`} className="mb-1 block text-sm text-[#e8c56b]">
              Почему ты хочешь стать участником проекта «Астхери Горцаран»?
            </label>
            <textarea
              id={`${formId}-whyJoin`}
              className={inputClass(false)}
              rows={4}
              value={values.whyJoin}
              onChange={(event) => setField("whyJoin", event.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor={`${formId}-creativeDream`}
              className="mb-1 block text-sm text-[#e8c56b]"
            >
              Какая у тебя самая большая творческая мечта?
            </label>
            <textarea
              id={`${formId}-creativeDream`}
              className={inputClass(false)}
              rows={4}
              value={values.creativeDream}
              onChange={(event) => setField("creativeDream", event.target.value)}
            />
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <legend className="text-lg text-[#f6efe2]">6. Дополнительная информация</legend>
          <label
            htmlFor={`${formId}-additionalInfo`}
            className="mb-1 mt-3 block text-sm text-[#e8c56b]"
          >
            Достижения или пожелания, о которых нам стоит знать
          </label>
          <textarea
            id={`${formId}-additionalInfo`}
            className={inputClass(false)}
            rows={4}
            value={values.additionalInfo}
            onChange={(event) => setField("additionalInfo", event.target.value)}
          />
        </fieldset>

        <fieldset className="mt-8 space-y-4">
          <legend className="text-lg text-[#f6efe2]">7. Согласие родителя</legend>
          <label className="flex items-start gap-3">
            <input
              id={`${formId}-parentConsent`}
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 accent-[#e8c56b]"
              checked={values.parentConsent}
              onChange={(event) => setField("parentConsent", event.target.checked)}
              required
              aria-invalid={Boolean(errors.parentConsent)}
              aria-describedby={
                errors.parentConsent ? `${formId}-parentConsent-error` : undefined
              }
            />
            <span className="leading-relaxed">
              Я, {parentLabel}, являясь родителем / законным представителем участника,
              подтверждаю достоверность предоставленной информации и согласие на участие
              ребёнка в проекте «Астхери Горцаран»
            </span>
          </label>
          {fieldError(`${formId}-parentConsent-error`, errors.parentConsent)}

          <p id={`${formId}-photoConsent-label`} className="text-[#f6efe2]/90">
            Согласие на фото- и видеосъёмку в рамках проекта *
          </p>
          <div
            className="space-y-1"
            role="radiogroup"
            aria-labelledby={`${formId}-photoConsent-label`}
          >
            {[
              ["yes", "Да, согласен(на)"],
              ["no", "Нет, не согласен(на)"],
            ].map(([value, label]) => (
              <label key={value} className="flex min-h-11 items-center gap-3">
                <input
                  id={value === "yes" ? `${formId}-photoConsent` : undefined}
                  type="radio"
                  name="photoConsent"
                  className="h-5 w-5 accent-[#e8c56b]"
                  checked={values.photoConsent === value}
                  onChange={() => setField("photoConsent", value)}
                />
                {label}
              </label>
            ))}
          </div>
          {fieldError(`${formId}-photoConsent-error`, errors.photoConsent)}

          <div>
            <label htmlFor={`${formId}-submittedAt`} className="mb-1 block text-sm text-[#e8c56b]">
              Дата заполнения
            </label>
            <input
              id={`${formId}-submittedAt`}
              className={inputClass(false)}
              value={formatYerevanDate(todayISO)}
              readOnly
              aria-readonly="true"
            />
          </div>
        </fieldset>

        {submitError && (
          <p className="mt-6 text-[#ffb4b4]" role="alert">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-b from-[#f8e2a0] to-[#c4962a] px-8 py-3 text-lg font-bold text-[#2a1608] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Отправляем…" : "Отправить заявку"}
        </button>

        <p className="mt-8 leading-relaxed text-[#f6efe2]/85">
          Добро пожаловать в «Астхери Горцаран»! Твоя мечта может стать началом большой
          творческой истории!
        </p>
        <p className="mt-4 text-sm uppercase tracking-wide text-[#e8c56b]">
          Мы готовим будущих звёзд — мы создаём юных артистов! «Астхери Горцаран» — место,
          где раскрываются таланты и начинаются большие мечты.
        </p>
      </form>
    </section>
  );
};

export default ApplicationForm;
