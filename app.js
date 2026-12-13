import { confirmDeletionWithAccessToken, requestDeletionMagicLink } from "./delete-account.mjs";

const copy = {
  uk: {
    navDelete:"Видалення акаунта",navPrivacy:"Конфіденційність",navOffer:"Публічна оферта",footerText:"Інформація для користувачів Android-застосунку «Деталька».",footerPrivacy:"Політика конфіденційності",footerOffer:"Публічна оферта",footerDelete:"Видалення акаунта",


    emailLabel:"Email акаунта",
    deleteStepEmail:"Укажіть email свого акаунта та надішліть запит.",
    deleteStepLink:"Відкрийте лист від Supabase та перейдіть за одноразовим посиланням.",
    deleteStepDone:"Після перевірки посилання акаунт буде видалено автоматично.",
    deleteHelp:"Якщо ви не маєте доступу до email або маєте запит щодо персональних даних, зв’яжіться з продавцем:",

    policyEyebrow:"ПРОЗОРО ПРО ДАНІ",policyTitle:"Політика конфіденційності",policyLead:"Цей документ описує дані, які використовує Android-застосунок «Деталька», і їхню роль у роботі магазину та замовлень.",policyUpdated:"Описує, як використовуються персональні дані та як звернутися з питанням.",policyNavOperator:"Оператор і звернення",policyNavData:"Які дані",policyNavUse:"Для чого",policyNavSharing:"Одержувачі",policyNavStorage:"Зберігання та безпека",policyNavRights:"Права та видалення",policyOperatorTitle:"Хто відповідає та як звернутися",policyOperator:"Володілець даних — ФОП Бондаренко Олена Михайлівна, РНОКПП 3088226545. Звернення щодо даних або видалення акаунта можна надіслати через форму чи на zalizomoto@gmail.com.",policyContactLink:"формою звернення",policyDataTitle:"Які дані використовуються",policyDataAccount:"Акаунт: email, ідентифікатор облікового запису та дані сесії для входу. Пароль використовується для автентифікації акаунта.",policyDataCustomer:"Замовлення: ім’я, номер телефону, населений пункт, обране відділення або поштомат і коментар, якщо їх надав покупець.",policyDataOrder:"Запис замовлення: номер і дата, склад товарів, кількість, ціна, сума, статуси та номер відправлення, якщо його внесено.",policyDataRequest:"Запит на видалення: email для перевірки акаунта й надсилання одноразового посилання; новий запис заявки не створюється.",policyUseTitle:"Для чого потрібні дані",policyUse:"Email і сесія потрібні для реєстрації, входу, відновлення пароля та роботи акаунта. Дані покупця й доставки потрібні магазину для приймання, підтвердження та доставки замовлення, зв’язку з покупцем і повідомлень про статус. Текст звернення потрібен для перевірки та розгляду запиту.",policySharingTitle:"Кому передаються дані",policySupabase:"Supabase обробляє автентифікацію, базу даних і серверні запити. Email зберігається в акаунті; записи покупців і замовлень зберігаються окремо.",policyNova:"Nova Poshta використовується для вибору доставки й отримує необхідні для доставки дані, якщо покупець обирає післяплату.",policyTelegram:"Telegram отримує повідомлення магазину про замовлення: номер, товари, ім’я, телефон, адресу доставки та коментар, якщо він є.",policyTurbo:"TurboSMS отримує номер телефону й текст повідомлення для підтвердження замовлення, зміни його статусу або відправлення номера накладної.",policyStorageTitle:"Зберігання та захист",policyStorage:"Для передавання даних використовується захищене з’єднання, доступ до них обмежений. Акаунти й замовлення зберігаються окремо. Дані можуть зберігатися, коли цього вимагає закон або потрібно для виконання замовлення чи розгляду претензії.",policyRightsTitle:"Ваші права та видалення",policyRights:"Запит на видалення надсилається через посилання на email. Адреса сама по собі не підтверджує власника. Після підтвердження видаляється акаунт входу й знеособлюються пов’язані дані замовлення; частина облікових відомостей може зберігатися для законних цілей.",policyRequestLink:"сторінці видалення акаунта",policyOrders:"Видалення акаунта не видаляє автоматично історію замовлень і дані доставки. Окремі відомості можуть зберігатися, якщо цього вимагає закон. Їх також можна окремо попросити виправити чи видалити.",policyLimit:"Зверніться до продавця електронною поштою або через форму на сторінці видалення акаунта.",
    invalidEmail:"Перевірте адресу email.",
    deleteFormEyebrow:"ВИДАЛЕННЯ АКАУНТА",deleteFormTitle:"Видалення акаунта Деталька",deleteFormLead:"Укажіть email, який ви використовуєте для входу. Пароль на цій сторінці вводити не потрібно. Для наявного акаунта ми надішлемо одноразове посилання; після переходу за ним акаунт буде видалено автоматично.",deleteConfirmAction:"Надіслати посилання",deletionWarning:"Після підтвердження акаунт буде видалено. Контактні й адресні дані очистяться; частина відомостей про замовлення може залишитися знеособленою, якщо цього вимагає закон або розгляд претензії.",deletionSending:"Надсилаємо посилання для підтвердження…",deletionCheckEmail:"Якщо акаунт із цією адресою існує, перевірте пошту та відкрийте одноразове посилання для підтвердження видалення.",deletionSuccess:"Акаунт видалено.",deletionExpired:"Посилання прострочене або вже використане. Укажіть email, щоб запросити нове.",deletionFailed:"Не вдалося надіслати або підтвердити посилання. Спробуйте ще раз.",deletionAdmin:"Обліковий запис адміністратора захищений від видалення.",
  },
  ru: {
    navDelete:"Удаление аккаунта",navPrivacy:"Конфиденциальность",navOffer:"Публичная оферта",footerText:"Информация для пользователей Android-приложения «Деталька».",footerPrivacy:"Политика конфиденциальности",footerOffer:"Публичная оферта",footerDelete:"Удаление аккаунта",


    emailLabel:"Email аккаунта",
    deleteStepEmail:"Укажите email своего аккаунта и отправьте запрос.",
    deleteStepLink:"Откройте письмо от Supabase и перейдите по одноразовой ссылке.",
    deleteStepDone:"После проверки ссылки аккаунт будет удалён автоматически.",
    deleteHelp:"Если у вас нет доступа к email или есть запрос по персональным данным, свяжитесь с продавцом:",

    policyEyebrow:"ПРОЗРАЧНО О ДАННЫХ",policyTitle:"Политика конфиденциальности",policyLead:"Документ описывает данные, которые использует Android-приложение «Деталька», и их роль в работе магазина и заказов.",policyUpdated:"Политика объясняет, как используются персональные данные и как обратиться с вопросом.",policyNavOperator:"Оператор и обращения",policyNavData:"Какие данные",policyNavUse:"Для чего",policyNavSharing:"Получатели",policyNavStorage:"Хранение и защита",policyNavRights:"Права и удаление",policyOperatorTitle:"Кто отвечает и как обратиться",policyOperator:"Владелец данных — ФОП Бондаренко Олена Михайловна, РНОКПП 3088226545. По вопросам данных или удаления аккаунта можно обратиться через форму или на zalizomoto@gmail.com.",policyContactLink:"формой обращения",policyDataTitle:"Какие данные используются",policyDataAccount:"Аккаунт: email, идентификатор учётной записи и данные сессии для входа. Пароль используется для аутентификации аккаунта.",policyDataCustomer:"Заказ: имя, номер телефона, населённый пункт, выбранное отделение или почтомат и комментарий, если покупатель их указал.",policyDataOrder:"Запись заказа: номер и дата, товары, количество, цена, сумма, статусы и номер отправления, если он внесён.",policyDataRequest:"Запрос на удаление: email для проверки аккаунта и отправки одноразовой ссылки; новая запись заявки не создаётся.",policyUseTitle:"Для чего нужны данные",policyUse:"Email и сессия нужны для регистрации, входа, восстановления пароля и работы аккаунта. Данные покупателя и доставки нужны магазину для приёма, подтверждения и доставки заказа, связи с покупателем и уведомлений о статусе. Текст обращения нужен для проверки и рассмотрения запроса.",policySharingTitle:"Кому передаются данные",policySupabase:"Supabase обрабатывает аутентификацию, базу данных и серверные запросы. Email хранится в аккаунте; записи покупателей и заказов хранятся отдельно.",policyNova:"Nova Poshta используется для выбора доставки и получает необходимые для доставки данные, если покупатель выбрал наложенный платёж.",policyTelegram:"Telegram получает сообщения магазина о заказах: номер, товары, имя, телефон, адрес доставки и комментарий, если он есть.",policyTurbo:"TurboSMS получает номер телефона и текст сообщения для подтверждения заказа, изменения статуса или отправки номера накладной.",policyStorageTitle:"Хранение и защита",policyStorage:"Для передачи данных используется защищённое соединение, доступ к ним ограничен. Аккаунты и заказы хранятся отдельно. Данные могут храниться, если этого требует закон или это необходимо для выполнения заказа и рассмотрения претензии.",policyRightsTitle:"Ваши права и удаление",policyRights:"Запрос на удаление подтверждается ссылкой по email. Сам адрес не подтверждает владельца. После подтверждения удаляется аккаунт для входа и обезличиваются связанные данные заказа; часть учётных сведений может храниться для законных целей.",policyRequestLink:"странице удаления аккаунта",policyOrders:"Удаление аккаунта не удаляет автоматически историю заказов и данные доставки. Отдельные сведения могут сохраняться, если этого требует закон. Их также можно отдельно попросить исправить или удалить.",policyLimit:"Свяжитесь с продавцом по email или через форму на странице удаления аккаунта.",
    invalidEmail:"Проверьте адрес email.",
    deleteFormEyebrow:"УДАЛЕНИЕ АККАУНТА",deleteFormTitle:"Удаление аккаунта Деталька",deleteFormLead:"Укажите email, который используете для входа. Пароль на этой странице вводить не нужно. Для существующего аккаунта мы отправим одноразовую ссылку; после перехода по ней аккаунт будет удалён автоматически.",deleteConfirmAction:"Отправить ссылку",deletionWarning:"После подтверждения аккаунт будет удалён. Контактные и адресные данные будут очищены; часть сведений о заказе может остаться обезличенной, если этого требует закон или рассмотрение претензии.",deletionSending:"Отправляем ссылку для подтверждения…",deletionCheckEmail:"Если аккаунт с этим адресом существует, проверьте почту и откройте одноразовую ссылку для подтверждения удаления.",deletionSuccess:"Аккаунт удалён.",deletionExpired:"Ссылка просрочена или уже использована. Укажите email, чтобы запросить новую.",deletionFailed:"Не удалось отправить или подтвердить ссылку. Попробуйте ещё раз.",deletionAdmin:"Учётная запись администратора защищена от удаления.",
  },
  en: {
    navDelete:"Account deletion",navPrivacy:"Privacy",navOffer:"Public offer",footerText:"Information for users of the Detalka Android app.",footerPrivacy:"Privacy policy",footerOffer:"Public offer",footerDelete:"Account deletion",


    emailLabel:"Account email",
    deleteStepEmail:"Enter your account email and submit the request.",
    deleteStepLink:"Open the email from Supabase and follow the one-time confirmation link.",
    deleteStepDone:"After the link is verified, your account will be deleted automatically.",
    deleteHelp:"If you cannot access your email or have a request about personal data, contact the seller:",

    policyEyebrow:"DATA, EXPLAINED",policyTitle:"Privacy policy",policyLead:"This document describes data used by the Detalka Android app and how it supports the store and orders.",policyUpdated:"This policy explains how personal data is used and how to contact the seller.",policyNavOperator:"Operator and requests",policyNavData:"Data collected",policyNavUse:"Purposes",policyNavSharing:"Recipients",policyNavStorage:"Storage and security",policyNavRights:"Rights and deletion",policyOperatorTitle:"Who is responsible and how to contact",policyOperator:"The data controller is sole proprietor Olena Mykhailivna Bondarenko, Ukrainian tax number 3088226545. For data or account deletion requests, use the form or email zalizomoto@gmail.com.",policyContactLink:"request form",policyDataTitle:"Data used",policyDataAccount:"Account: email address, account identifier, and session data used for sign-in. The password is used to authenticate the account.",policyDataCustomer:"Order checkout: name, phone number, town or city, selected delivery branch or parcel locker, and any comment provided by the customer.",policyDataOrder:"Order record: order number and date, items, quantities, prices, total, statuses, and a shipment tracking number if entered.",policyDataRequest:"Deletion request: the email used to identify the account and send a one-time confirmation link; no request record is created.",policyUseTitle:"Why the data is used",policyUse:"Email and session data support registration, sign-in, password recovery, and account access. Customer and delivery details let the store accept, confirm, and deliver orders, contact the customer, and send status notifications. Request text is used to review the inquiry.",policySharingTitle:"Who receives the data",policySupabase:"Supabase processes authentication, database storage, and server requests. Email is stored with the account; customer and order records are stored separately.",policyNova:"Nova Poshta supports delivery selection and receives the details needed for delivery when the customer chooses cash on delivery.",policyTelegram:"Telegram receives store notifications about orders: order number, items, name, phone, delivery address, and any customer comment.",policyTurbo:"TurboSMS receives the customer's phone number and message text to confirm an order, notify about status changes, or send a tracking number.",policyStorageTitle:"Storage and security",policyStorage:"We use a protected connection to transmit data and restrict access to it. Accounts and orders are stored separately. Data may be retained where required by law or needed to fulfil an order or handle a claim.",policyRightsTitle:"Your rights and deletion",policyRights:"Account deletion is confirmed through an email link. The address alone does not verify ownership. After confirmation, the sign-in account is deleted and linked order data is anonymized; limited business records may remain for lawful purposes.",policyRequestLink:"account deletion page",policyOrders:"Deleting an account does not automatically delete order history or delivery information. Some information may be retained where required by law. You may also separately ask us to correct or delete it.",policyLimit:"Contact the seller by email or through the account deletion page.",
    invalidEmail:"Check the email address.",
    deleteFormEyebrow:"ACCOUNT DELETION",deleteFormTitle:"Delete your Detalka account",deleteFormLead:"Enter the email you use to sign in. You do not enter a password on this page. For an existing account, we will send a one-time link; opening it will automatically delete the account.",deleteConfirmAction:"Send deletion link",deletionWarning:"After confirmation, the account will be deleted. Contact and delivery details will be cleared; some order records may remain anonymized where required by law or to resolve a claim.",deletionSending:"Sending the confirmation link…",deletionCheckEmail:"If an account exists for this address, check your inbox and open the one-time link to confirm deletion.",deletionSuccess:"Account deleted.",deletionExpired:"This link expired or was already used. Enter your email to request a new one.",deletionFailed:"We could not send or confirm the link. Please try again.",deletionAdmin:"Administrator accounts are protected from deletion.",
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
  const showDeleted = () => {
    email.value = "";
    status.textContent = "";
    status.hidden = true;
    form.hidden = true;
    successMessage.textContent = copy[currentLanguage].deletionSuccess;
    successMessage.hidden = false;
  };
  if (!flowConfigured) {
    submit.disabled = true;
    setStatus("deletionFailed", "error");
  }

  const callbackUrl = new URL(window.location.href);
  const authHash = new URLSearchParams(callbackUrl.hash.replace(/^#/, ""));
  const authFailure = callbackUrl.searchParams.has("error") || callbackUrl.searchParams.has("error_code");
  const deletionCallback = authHash.get("type") === "magiclink" || authFailure;
  if (deletionCallback) {
    const accessToken = authHash.get("access_token") || "";
    for (const key of ["error", "error_code", "error_description", "error_uri", "code"]) callbackUrl.searchParams.delete(key);
    callbackUrl.hash = "";
    history.replaceState(null, "", `${callbackUrl.pathname}${callbackUrl.search}`);
    if (!flowConfigured || !accessToken) {
      setStatus("deletionExpired", "error");
    } else {
      submit.disabled = true;
      setStatus("deletionSending", "info");
      confirmDeletionWithAccessToken({ supabaseUrl, publishableKey, accessToken, deleteAccountUrl })
        .then(showDeleted)
        .catch((error) => {
          setStatus(error?.message === "protected_account" ? "deletionAdmin"
            : error?.message === "confirmation_expired" ? "deletionExpired" : "deletionFailed", "error");
        })
        .finally(() => { submit.disabled = false; });
    }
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
      const redirectTo = `${window.location.origin}${window.location.pathname}`;
      await requestDeletionMagicLink({ supabaseUrl, publishableKey, email: email.value, redirectTo });
      setStatus("deletionCheckEmail", "success");
    } catch {
      setStatus("deletionFailed", "error");
    } finally {
      email.disabled = false;
      submit.disabled = false;
    }
  });
}
