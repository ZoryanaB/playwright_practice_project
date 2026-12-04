# Аудит локаторів і DOM Tasteorama

## Крок 2. Пріоритет атрибутів: форма входу

| Елемент | Доступні атрибути | Пріоритет за шкалою від 1 до 5 | Обраний локатор

<input id="email" placeholder="email@gmail.com" class="LoginPage-module_input_A0yfe LoginPage-module_inputError_Df4zj" type="email" value="" name="email">
| input email | id="email", name="email", input tag tag і form > input позиція, class="LoginPage-module_input_A0yfe LoginPage-module_inputError_Df4zj" | id -> name -> tag і позиція -> class | #email / (form submission) input[name="email"]

Чекліст вибору локатора
    Елемент: input email

    [N] Є data-testid?           → значення: N/A
    [Y] Є унікальний id?
        значення: #email (унікальність перевірена: 1)
    [Y] Є aria-label чи name?
        значення: name="email" (перевірка форми)
    [Y] Це елемент зі списку однакових?
        найближчий стабільний предок: form
    [N/A] Нічого з вищого немає?
        запит розробникам: ні, текст: N/A

    Обраний локатор: #email
    Чому саме він: унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут

<input id="password" placeholder="*********" class="LoginPage-module_input_A0yfe" type="password" value="" name="password">
| input password | id="password", name="password", form > div > input tag і позиція, class="LoginPage-module_input_A0yfe" | id -> name -> tags -> class / (form submission) name | #password / (form submission) input[name="password"]

Чекліст вибору локатора
    Елемент: input password

    [N] Є data-testid?           → значення: N/A
    [Y] Є унікальний id?
        значення: #password (унікальність перевірена: 1)
    [Y] Є aria-label чи name?
        значення: name="password" (перевірка форми)
    [Y] Це елемент зі списку однакових?
        найближчий стабільний предок: form
    [N/A] Нічого з вищого немає?
        запит розробникам: ні, текст: N/A

    Обраний локатор: #password
    Чому саме він: унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут

<button class="LoginPage-module_loginBtn_asHm3" type="submit">Login</button>
| button login | type="submit", form > button tag і позиція, Login text, class="LoginPage-module_loginBtn_asHm3" | type -> tag і позиція -> text -> class | button[type="submit"]

Чекліст вибору локатора
    Елемент: button Login

    [N] Є data-testid?           → значення: N/A
    [N] Є унікальний id?
        значення: N/A (унікальність перевірена: N/A)
    [N] Є aria-label чи name?
        значення: N/A (локатор / перевірка форми)
    [Y] Це елемент зі списку однакових?
        найближчий стабільний предок: form
    [N/A] Нічого з вищого немає?
        запит розробникам: так, текст: Будь ласка, додайте атрибут data-testid до кнопки субміту форми Login на /auth/login сторінці Tasteorama. Цей елемент використовується в критичних автотестах, тому стабільні тестові ідентифікатори зменшать ризик їхньої поломки через зміни інтерфейсу або нестабільність інших атрибутів. Це допоможе заощадити час на підтримці автотестів і, відповідно, зменшити потенційні витрати на їхнє обслуговування.

    Обраний локатор: button[type="submit"]
    Чому саме він: $$('button[type="submit"]').length -> 1 унікальний та стабільніший attribute-of-choice тоді, коли відсутні data-testid, id, name чи aria-label атрибут; незалежний від структури DOM у порівнянні з form > button

## Крок 3. DOM-дерево карток рецептів: три питання і комбінатор

<article class="RecipeCard-module_card_uHg1E">
    [картка → фото рецепту] <img alt="Egyptian Fatteh" loading="lazy" class="RecipeCard-module_image_WRR0r" src="https://ftp.goit.study/img/so-yummy/preview/Egyptian%20Fatteh.jpg">
   <div class="RecipeCard-module_content_wLwa6">
       <div class="RecipeCard-module_headerRow_eNZ5s">
           [картка → назва рецепта] <p class="RecipeCard-module_title_bhfbO" data-testid="Recipe title">Egyptian Fatteh</p>
           <div class="RecipeCard-module_timeBox_QDCl3" data-testid="Recipe timebox">...</div>
       </div>
       <p class="RecipeCard-module_description_K-GPs" data-testid="Recipe description">A popular Egyptian dish, Fatteh is a layered dish made from bread, rice, chickpeas, and a yogurt or tahini sauce, and typically served with meat or chicken and nuts.</p>
       <div class="RecipeCard-module_buttons_Zb0Vl">
            <button class="RecipeCard-module_learnMoreBtn_EAXRI ">Learn more</button>
            [картка → кнопка збереження] <button class="RecipeCard-module_saveBtn_3MvCb " data-testid="Save recipe button" data-action="un-selected" aria-label="Save recipe">...</button>
        </div>
    </div>
</article>

| Пара | Комбінатор | Перевірка в Console | Результат | Кількість однакових сусідів

| картка → назва рецепта | пробіл (глибший нащадок), не > | document.querySelectorAll('[data-testid="Recipe title"]').length | 12 | 0 в цій картці

| картка → кнопка збереження | пробіл (глибший нащадок), не > | document.querySelectorAll('[data-testid="Save recipe button"]').length | 12 | button Learn more в цій картці

| картка → фото рецепту | > (прямий нащадок) | 
    document.querySelectorAll('[alt="Egyptian Fatteh"]').length | 1 | 0 в цій картці
    document.querySelectorAll('article > img').length | 12 | 0 в цій картці
 
Найближчий унікальний предок (для всіх): article

<button class="RecipeCard-module_saveBtn_3MvCb " data-testid="Save recipe button" data-action="un-selected" aria-label="Save recipe">...</button>
Чекліст вибору локатора
    Елемент: save recipe button

    [Y] Є data-testid?           → значення: [data-testid="Save recipe button"]
    [N] Є унікальний id?
        значення: N/A (унікальність перевірена: N/A)
    [Y] Є aria-label чи name?
        значення: aria-label="Save recipe" (локатор)
    [Y] Це елемент зі списку однакових?
        найближчий стабільний предок: article
    [N/A] Нічого з вищого немає?
        запит розробникам: ні, текст: N/A

    Обраний локатор: [data-testid="Save recipe button"]
    Чому саме він: специфічний і стабільний локатор

## Крок 4. DevTools-діагностика: сценарій «неправильний пароль»

http://localhost:5173/auth/login

Console
    CSS-селектор: [role="alert"]
    Умова: правильний email + неправильний пароль + Submit → поява [role="alert"] повідомлення
    Перевірка: $$('[role="alert"]')
    Результат: [div#1.Toastify__toast.Toastify__toast-theme--light.Toastify__toast--error]

    Перевірка унікальності: $$('[role="alert"]').length
    Результат: 1

    Вище рядка введення, чи немає червоних або жовтих записів застосунку

Network
    http://localhost:4040/api/auth/login
    401 Unauthorized

    121.77 ms

Чекліст DevTools

    Сторінка або сценарій: [http://localhost:5173/auth/login]

    1. Сценарій відтворено вручну до потрібного стану    [*]
    2. Стан у Elements: у DOM / прихований / підмінений  
                                                         повідомлення приховане до відтворення умови; після відправлення форми з неправильним паролем з'являється на сторінці
    3. Console: немає записів застосунку                 [*]
    4. Унікальність: $$(...).length = 1                  [*]
    5. Network: статус 401 час 121.77 мс
    6. Умова появи записана поруч із селектором          [*] 

    Висновок: [*] готово для тесту  [ ] баг застосунку [ ] потрібен інший локатор

## Крок 5. CSS-селектори реєстрації: атрибути, комбінатори, псевдокласи

http://localhost:5173/auth/register

<form action="#" class="RegisterPage-module_form_KoD3l">
    <label class="RegisterPage-module_label_HweJD" for="name">Enter your name</label>
    <input id="name" placeholder="Max" class="RegisterPage-module_input_QqJZ-" type="text" value="" name="name">
    <label class="RegisterPage-module_label_HweJD" for="email">Enter your email address</label>
    <input id="email" placeholder="email@gmail.com" class="RegisterPage-module_input_QqJZ-" type="email" value="" name="email">
    <label class="RegisterPage-module_label_HweJD" for="password">Create a strong password</label>
        <div class="RegisterPage-module_passwordWrapper_GF787">
            <input id="password" placeholder="*********" class="RegisterPage-module_input_QqJZ-" type="password" value="" name="password">
            <button type="button" class="RegisterPage-module_showPasswordBtn_qvZJn" tabindex="-1" aria-label="Show password">...</button>
        </div>
        <label class="RegisterPage-module_label_HweJD" for="repeatPassword">Repeat your password</label>
        <div class="RegisterPage-module_passwordWrapper_GF787">
            <input id="repeatPassword" placeholder="*********" class="RegisterPage-module_input_QqJZ-" type="password" value="" name="repeatPassword">
            <button type="button" class="RegisterPage-module_showPasswordBtn_qvZJn" tabindex="-1" aria-label="Show password">...</button>
        </div>
        <div class="RegisterPage-module_termsWrapper_rCbB9">
            <label for="terms" class="RegisterPage-module_termsLabel_Bcb2H">
                [чекбокс] <input id="terms" class="RegisterPage-module_checkbox_y9-z2" type="checkbox" value="false" name="agreed">
                [елемента, що йде одразу після цього чекбокса] <span class="RegisterPage-module_customCheckbox_OLxtg">...</span>
                I agree to the Terms of Service and Privacy Policy
            </label>
        </div>
        <button class="RegisterPage-module_registerBtn_-X3zL" type="submit">Create account</button>
    </form>

1. 
    Перевірка: $$('input[type="password"]').length
    Результат: 2
    Перевірка: $$('input[type="password"]')
    Результат: 
        (2) [input#password.RegisterPage-module_input_QqJZ-,
        input#repeatPassword.RegisterPage-module_input_QqJZ-] -> #password n #repeatPassword
    Перевірка: $$('#password')
    Результат:[input#password.RegisterPage-module_input_QqJZ-]
    Перевірка: $$('#repeatPassword')
    Результат:[input#repeatPassword.RegisterPage-module_input_QqJZ-]

2.  
    <label for="terms" class="RegisterPage-module_termsLabel_Bcb2H">
       [чекбокс] <input id="terms" class="RegisterPage-module_checkbox_y9-z2" type="checkbox" value="false" name="agreed">

    Перевірка: $$('label > input[type="checkbox"]') чи 
               $$('label > #terms')
    Результат: [input#terms.RegisterPage-module_checkbox_y9-z2]

3.  
    [чекбокс] <input id="terms" class="RegisterPage-module_checkbox_y9-z2" type="checkbox" value="false" name="agreed">
    [елемента, що йде одразу після цього чекбокса] <span class="RegisterPage-module_customCheckbox_OLxtg">...</span>

    Перевірка: $$('input[type="checkbox"] + span') чи
               $$('#terms + span')
    Результат: [span.RegisterPage-module_customCheckbox_OLxtg]

4. 
    Перевірка: $$('#terms:checked')
    Результат: []
    
    Умова: клікнула input перед "I agree to the Terms of Service and Privacy Policy"
    Перевірка: $$('#terms:checked')
    Результат: [input#terms.RegisterPage-module_checkbox_y9-z2]

http://localhost:5173/

    Перевірка: $$('button:disabled').length
    Результат: 1
    Перевірка: $$('button:disabled')
    Результат: [button.Pagination-module_arrow_rGon0]
    
    Умова: клікнула на Filters
    Перевірка: $$('button:disabled').length
    Результат: 2
    Перевірка: $$('button:disabled')
    Результат: (2) [button.Pagination-module_arrow_rGon0, 
                button.Filters-module_resetLinkBtn_Isidl]
    Перевірка: $$('[aria-label="previous page"]')
    Результат: [button.Pagination-module_arrow_rGon0]

## Підсумкова таблиця

| Елемент | Сторінка | Обраний CSS-селектор | Чому саме він |

| input email | /auth/login | (локатор) #email / (перевірка форми) name="email" | (локатор) унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут / (перевірка форми) незамінний атрибут для зазначеної цілі

| input password | /auth/login | (локатор) #password / (перевірка форми) name="password" | (локатор) унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут / (перевірка форми) незамінний атрибут для зазначеної цілі

| button Login | /auth/login | button[type="submit"] | $$('button[type="submit"]').length -> 1 унікальний та стабільніший attribute-of-choice тоді, коли відсутні data-testid, id, name, та aria-label атрибути; незалежний від структури DOM атрибут у порівнянні з form > button

| div role-alert | /auth/login | [role="alert"] | $$('[role="alert"]').length -> 1 унікальний атрибут для перевірки toast; незалежний від структури DOM атрибут

| input password | /auth/register | (локатор) #password / (перевірка форми) name="password"| (локатор) унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут / (перевірка форми) незамінний атрибут для зазначеної цілі

| input repeatPassword | /auth/register | (локатор) #repeatPassword / (перевірка форми) name="repeatPassword"| (локатор) унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут / (перевірка форми) незамінний атрибут для зазначеної цілі

| input checkbox | /auth/register | (локатор) #terms / (перевірка форми) name="agreed" | (локатор) унікальний і переважно стабільний attribute-of-choice тоді, коли відсутній data-testid атрибут / (перевірка форми) незамінний атрибут для зазначеної цілі

| span після checkbox | /auth/register | #terms + span | комбінатор + attribute-of-choice тому що відсутні більш надійні варіанти

| checked checkbox | /auth/register | #terms:checked | псевдоклас :checked вибирає checkbox у стані вибраного

| disabled button | / | button:disabled | псевдоклас :disabled вибирає вимкнені кнопки

| button previous page | / | [aria-label="previous page"] | aria-label безпосередньо ідентифікує кнопку попередньої сторінки