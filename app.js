import { submitDeletionRequest } from "./delete-account.mjs";

const copy = {
  uk: {
    navDelete:"Видалення акаунта",navPrivacy:"Конфіденційність",navOffer:"Публічна оферта",footerText:"Інформація для користувачів Android-застосунку «Деталька».",footerPrivacy:"Політика конфіденційності",footerOffer:"Публічна оферта",footerDelete:"Видалення акаунта",


    emailLabel:"Email акаунта",
    deleteStepEmail:"Введіть email, який використовуєте для входу в застосунок.",
    deleteStepLink:"Запит на видалення буде надіслано для опрацювання.",
    deleteStepDone:"Після надсилання побачите підтвердження отримання запиту.",
    deleteHelp:"Якщо ви не маєте доступу до email або маєте запит щодо персональних даних, зв’яжіться з продавцем:",

    policyEyebrow:"ПРОЗОРО ПРО ДАНІ",policyTitle:"Політика конфіденційності",policyLead:"Цей документ описує дані, які використовує Android-застосунок «Деталька», і їхню роль у роботі магазину та замовлень.",policyUpdated:"Описує, як використовуються персональні дані та як звернутися з питанням.",policyNavOperator:"Оператор і звернення",policyNavData:"Які дані",policyNavUse:"Для чого",policyNavSharing:"Одержувачі",policyNavStorage:"Зберігання та безпека",policyNavRights:"Права та видалення",policyOperatorTitle:"Хто відповідає та як звернутися",policyOperator:"Володілець даних — ФОП Бондаренко Олена Михайлівна, РНОКПП 3088226545. Звернення щодо даних або видалення акаунта можна надіслати через форму чи на zalizomoto@gmail.com.",policyContactLink:"формою звернення",policyDataTitle:"Які дані використовуються",policyDataAccount:"Акаунт: email, ідентифікатор облікового запису та дані сесії для входу. Пароль використовується для автентифікації акаунта.",policyDataCustomer:"Замовлення: ім’я, номер телефону, населений пункт, обране відділення або поштомат і коментар, якщо їх надав покупець.",policyDataOrder:"Запис замовлення: номер і дата, склад товарів, кількість, ціна, сума, статуси та номер відправлення, якщо його внесено.",policyDataRequest:"Запит на видалення: email акаунта, зазначений у формі зовнішньої сторінки; заявка зберігається для опрацювання.",policyUseTitle:"Для чого потрібні дані",policyUse:"Email і сесія потрібні для реєстрації, входу, відновлення пароля та роботи акаунта. Дані покупця й доставки потрібні магазину для приймання, підтвердження та доставки замовлення, зв’язку з покупцем і повідомлень про статус. Текст звернення потрібен для перевірки та розгляду запиту.",policySharingTitle:"Кому передаються дані",policySupabase:"Supabase обробляє автентифікацію, базу даних і серверні запити. Email зберігається в акаунті; записи покупців і замовлень зберігаються окремо.",policyNova:"Nova Poshta використовується для вибору доставки й отримує необхідні для доставки дані, якщо покупець обирає післяплату.",policyTelegram:"Telegram отримує повідомлення магазину про замовлення: номер, товари, ім’я, телефон, адресу доставки та коментар, якщо він є.",policyTurbo:"TurboSMS отримує номер телефону й текст повідомлення для підтвердження замовлення, зміни його статусу або відправлення номера накладної.",policyStorageTitle:"Зберігання та захист",policyStorage:"Для передавання даних використовується захищене з’єднання, доступ до них обмежений. Акаунти й замовлення зберігаються окремо. Дані можуть зберігатися, коли цього вимагає закон або потрібно для виконання замовлення чи розгляду претензії.",policyRightsTitle:"Ваші права та видалення",policyRights:"Запит на видалення можна надіслати через зовнішню вебсторінку, ввівши email акаунта. Після опрацювання запиту акаунт входу видаляється, а пов’язані дані замовлення знеособлюються; частина облікових відомостей може зберігатися для законних цілей.",policyRequestLink:"сторінці видалення акаунта",policyOrders:"Видалення акаунта не видаляє автоматично історію замовлень і дані доставки. Окремі відомості можуть зберігатися, якщо цього вимагає закон. Їх також можна окремо попросити виправити чи видалити.",policyLimit:"Зверніться до продавця електронною поштою або через форму на сторінці видалення акаунта.",
    invalidEmail:"Перевірте адресу email.",
    deleteFormEyebrow:"ВИДАЛЕННЯ АКАУНТА",deleteFormTitle:"Видалення акаунта Деталька",deleteFormLead:"Введіть email акаунта «Деталька», щоб надіслати запит на його видалення.",deleteConfirmAction:"Надіслати запит на видалення",deletionWarning:"Надсилання форми створює запит на видалення. Ми опрацюємо його та видалимо акаунт і пов’язані дані, крім відомостей, які потрібно зберігати за законом.",deletionSending:"Надсилаємо запит…",deletionSuccess:"Запит на видалення акаунта отримано. Його буде опрацьовано.",deletionInvalid:"Перевірте адресу email.",deletionFailed:"Не вдалося надіслати запит. Спробуйте ще раз або напишіть на zalizomoto@gmail.com.",deletionAdmin:"Не вдалося надіслати запит. Зверніться на zalizomoto@gmail.com.",deletionRateLimit:"Забагато запитів. Спробуйте пізніше.",
  },
  ru: {
    navDelete:"Удаление аккаунта",navPrivacy:"Конфиденциальность",navOffer:"Публичная оферта",footerText:"Информация для пользователей Android-приложения «Деталька».",footerPrivacy:"Политика конфиденциальности",footerOffer:"Публичная оферта",footerDelete:"Удаление аккаунта",


    emailLabel:"Email аккаунта",
    deleteStepEmail:"Введите email, который используете для входа в приложение.",
    deleteStepLink:"Запрос на удаление будет отправлен на обработку.",
    deleteStepDone:"После отправки увидите подтверждение получения запроса.",
    deleteHelp:"Если у вас нет доступа к email или есть запрос по персональным данным, свяжитесь с продавцом:",

    policyEyebrow:"ПРОЗРАЧНО О ДАННЫХ",policyTitle:"Политика конфиденциальности",policyLead:"Документ описывает данные, которые использует Android-приложение «Деталька», и их роль в работе магазина и заказов.",policyUpdated:"Политика объясняет, как используются персональные данные и как обратиться с вопросом.",policyNavOperator:"Оператор и обращения",policyNavData:"Какие данные",policyNavUse:"Для чего",policyNavSharing:"Получатели",policyNavStorage:"Хранение и защита",policyNavRights:"Права и удаление",policyOperatorTitle:"Кто отвечает и как обратиться",policyOperator:"Владелец данных — ФОП Бондаренко Олена Михайловна, РНОКПП 3088226545. По вопросам данных или удаления аккаунта можно обратиться через форму или на zalizomoto@gmail.com.",policyContactLink:"формой обращения",policyDataTitle:"Какие данные используются",policyDataAccount:"Аккаунт: email, идентификатор учётной записи и данные сессии для входа. Пароль используется для аутентификации аккаунта.",policyDataCustomer:"Заказ: имя, номер телефона, населённый пункт, выбранное отделение или почтомат и комментарий, если покупатель их указал.",policyDataOrder:"Запись заказа: номер и дата, товары, количество, цена, сумма, статусы и номер отправления, если он внесён.",policyDataRequest:"Запрос на удаление: email аккаунта, указанный в форме внешней страницы; заявка сохраняется для обработки.",policyUseTitle:"Для чего нужны данные",policyUse:"Email и сессия нужны для регистрации, входа, восстановления пароля и работы аккаунта. Данные покупателя и доставки нужны магазину для приёма, подтверждения и доставки заказа, связи с покупателем и уведомлений о статусе. Текст обращения нужен для проверки и рассмотрения запроса.",policySharingTitle:"Кому передаются данные",policySupabase:"Supabase обрабатывает аутентификацию, базу данных и серверные запросы. Email хранится в аккаунте; записи покупателей и заказов хранятся отдельно.",policyNova:"Nova Poshta используется для выбора доставки и получает необходимые для доставки данные, если покупатель выбрал наложенный платёж.",policyTelegram:"Telegram получает сообщения магазина о заказах: номер, товары, имя, телефон, адрес доставки и комментарий, если он есть.",policyTurbo:"TurboSMS получает номер телефона и текст сообщения для подтверждения заказа, изменения статуса или отправки номера накладной.",policyStorageTitle:"Хранение и защита",policyStorage:"Для передачи данных используется защищённое соединение, доступ к ним ограничен. Аккаунты и заказы хранятся отдельно. Данные могут храниться, если этого требует закон или это необходимо для выполнения заказа и рассмотрения претензии.",policyRightsTitle:"Ваши права и удаление",policyRights:"Запрос на удаление можно отправить через внешнюю веб-страницу, указав email аккаунта. После обработки запроса аккаунт для входа удаляется, а связанные данные заказа обезличиваются; часть учётных сведений может храниться для законных целей.",policyRequestLink:"странице удаления аккаунта",policyOrders:"Удаление аккаунта не удаляет автоматически историю заказов и данные доставки. Отдельные сведения могут сохраняться, если этого требует закон. Их также можно отдельно попросить исправить или удалить.",policyLimit:"Свяжитесь с продавцом по email или через форму на странице удаления аккаунта.",
    invalidEmail:"Проверьте адрес email.",
    deleteFormEyebrow:"УДАЛЕНИЕ АККАУНТА",deleteFormTitle:"Удаление аккаунта Деталька",deleteFormLead:"Введите email аккаунта «Деталька», чтобы отправить запрос на его удаление.",deleteConfirmAction:"Отправить запрос на удаление",deletionWarning:"Отправка формы создаёт запрос на удаление. Мы обработаем его и удалим аккаунт и связанные данные, кроме сведений, которые обязаны хранить по закону.",deletionSending:"Отправляем запрос…",deletionSuccess:"Запрос на удаление аккаунта получен. Он будет обработан.",deletionInvalid:"Проверьте адрес email.",deletionFailed:"Не удалось отправить запрос. Попробуйте ещё раз или напишите на zalizomoto@gmail.com.",deletionAdmin:"Не удалось отправить запрос. Обратитесь на zalizomoto@gmail.com.",deletionRateLimit:"Слишком много запросов. Попробуйте позже.",
  },
  en: {
    navDelete:"Account deletion",navPrivacy:"Privacy",navOffer:"Public offer",footerText:"Information for users of the Detalka Android app.",footerPrivacy:"Privacy policy",footerOffer:"Public offer",footerDelete:"Account deletion",


    emailLabel:"Account email",
    deleteStepEmail:"Enter the email you use to sign in to the app.",
    deleteStepLink:"Your deletion request will be submitted for processing.",
    deleteStepDone:"You will see confirmation that the request was received.",
    deleteHelp:"If you cannot access your email or have a request about personal data, contact the seller:",

    policyEyebrow:"DATA, EXPLAINED",policyTitle:"Privacy policy",policyLead:"This document describes data used by the Detalka Android app and how it supports the store and orders.",policyUpdated:"This policy explains how personal data is used and how to contact the seller.",policyNavOperator:"Operator and requests",policyNavData:"Data collected",policyNavUse:"Purposes",policyNavSharing:"Recipients",policyNavStorage:"Storage and security",policyNavRights:"Rights and deletion",policyOperatorTitle:"Who is responsible and how to contact",policyOperator:"The data controller is sole proprietor Olena Mykhailivna Bondarenko, Ukrainian tax number 3088226545. For data or account deletion requests, use the form or email zalizomoto@gmail.com.",policyContactLink:"request form",policyDataTitle:"Data used",policyDataAccount:"Account: email address, account identifier, and session data used for sign-in. The password is used to authenticate the account.",policyDataCustomer:"Order checkout: name, phone number, town or city, selected delivery branch or parcel locker, and any comment provided by the customer.",policyDataOrder:"Order record: order number and date, items, quantities, prices, total, statuses, and a shipment tracking number if entered.",policyDataRequest:"Deletion request: the account email entered on the external page; the request is stored for processing.",policyUseTitle:"Why the data is used",policyUse:"Email and session data support registration, sign-in, password recovery, and account access. Customer and delivery details let the store accept, confirm, and deliver orders, contact the customer, and send status notifications. Request text is used to review the inquiry.",policySharingTitle:"Who receives the data",policySupabase:"Supabase processes authentication, database storage, and server requests. Email is stored with the account; customer and order records are stored separately.",policyNova:"Nova Poshta supports delivery selection and receives the details needed for delivery when the customer chooses cash on delivery.",policyTelegram:"Telegram receives store notifications about orders: order number, items, name, phone, delivery address, and any customer comment.",policyTurbo:"TurboSMS receives the customer's phone number and message text to confirm an order, notify about status changes, or send a tracking number.",policyStorageTitle:"Storage and security",policyStorage:"We use a protected connection to transmit data and restrict access to it. Accounts and orders are stored separately. Data may be retained where required by law or needed to fulfil an order or handle a claim.",policyRightsTitle:"Your rights and deletion",policyRights:"You can submit an account-deletion request through the external web page by entering the account email. After the request is processed, the sign-in account is deleted and linked order data is anonymized; limited records may remain for lawful purposes.",policyRequestLink:"account deletion page",policyOrders:"Deleting an account does not automatically delete order history or delivery information. Some information may be retained where required by law. You may also separately ask us to correct or delete it.",policyLimit:"Contact the seller by email or through the account deletion page.",
    invalidEmail:"Check the email address.",
    deleteFormEyebrow:"ACCOUNT DELETION",deleteFormTitle:"Delete your Detalka account",deleteFormLead:"Enter the email address for your Detalka account to submit a deletion request.",deleteConfirmAction:"Submit deletion request",deletionWarning:"Submitting this form creates an account-deletion request. We will process it and delete the account and associated data, except information that must be retained by law.",deletionSending:"Submitting your request…",deletionSuccess:"Your account-deletion request has been received and will be processed.",deletionInvalid:"Check the email address.",deletionFailed:"The request could not be submitted. Try again or email zalizomoto@gmail.com.",deletionAdmin:"The request could not be submitted. Contact zalizomoto@gmail.com.",deletionRateLimit:"Too many requests. Please try again later.",
  }
};

const config = window.DETALKA_CONFIG || {};
const supabaseUrl = typeof config.supabaseUrl === "string" ? config.supabaseUrl.trim().replace(/\/$/, "") : "";
const publishableKey = typeof config.supabasePublishableKey === "string" ? config.supabasePublishableKey.trim() : "";
const deleteAccountUrl = typeof config.deleteAccountUrl === "string" ? config.deleteAccountUrl.trim() : "";
const flowConfigured = /^https:\/\//.test(supabaseUrl) && publishableKey.startsWith("sb_publishable_") && /^https:\/\//.test(deleteAccountUrl);
const page = document.body.dataset.page;
function readSavedLanguage() {
  try {
    const saved = localStorage.getItem("detalka-language");
    if (copy[saved]) return saved;
  } catch {
    // Keep the page usable when browser storage is unavailable.
  }
  return copy[document.documentElement.lang] ? document.documentElement.lang : "uk";
}
let currentLanguage = readSavedLanguage();

function setLanguage(language) {
  const strings = copy[language];
  if (!strings) return;
  currentLanguage = language;
  try {
    localStorage.setItem("detalka-language", language);
  } catch {
    // Language switching remains active for the current page.
  }
  document.documentElement.lang = language;
  const pageTitle = page === "privacy" ? strings.policyTitle
    : page === "offer" ? strings.navOffer
      : strings.navDelete;
  document.title = `${pageTitle} — Деталька`;
  const description = document.querySelector('meta[name="description"]');
  if (description && page !== "offer") {
    description.content = page === "privacy" ? strings.policyLead : strings.deleteFormLead;
  }
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = strings[node.dataset.i18n];
    if (value) node.textContent = value;
  });
  const liveStatus = document.querySelector("#form-status");
  if (liveStatus?.dataset.statusKey && strings[liveStatus.dataset.statusKey]) {
    liveStatus.textContent = strings[liveStatus.dataset.statusKey];
  }
  document.querySelectorAll("[data-lang]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.lang === language)));
}

document.querySelectorAll("[data-lang]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
setLanguage(currentLanguage);

const form = document.querySelector("#request-form");
if (form) {
  const status = document.querySelector("#form-status");
  const submit = document.querySelector("#send-request");
  const email = document.querySelector("#email");
  const successMessage = document.querySelector("#deletion-success");
  const setStatus = (key, state) => {
    status.hidden = false;
    status.dataset.statusKey = key;
    status.dataset.state = state;
    status.textContent = copy[currentLanguage][key];
  };
  if (!flowConfigured) {
    submit.disabled = true;
    setStatus("deletionFailed", "error");
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!flowConfigured) return;
    if (!email.reportValidity()) {
      setStatus("invalidEmail", "error");
      return;
    }
    submit.disabled = true;
    email.disabled = true;
    setStatus("deletionSending", "info");
    try {
      await submitDeletionRequest({ supabaseUrl, publishableKey, deletionRequestUrl: deleteAccountUrl, email: email.value });
      email.value = "";
      status.textContent = "";
      status.hidden = true;
      form.hidden = true;
      successMessage.textContent = copy[currentLanguage].deletionSuccess;
      successMessage.hidden = false;
    } catch (error) {
      const key = error?.message === "invalid_email" ? "deletionInvalid"
        : error?.message === "too_many_requests" ? "deletionRateLimit"
          : "deletionFailed";
      setStatus(key, "error");
    } finally {
      email.disabled = false;
      submit.disabled = false;
    }
  });
}
