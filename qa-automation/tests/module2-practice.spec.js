import { test } from '@playwright/test';

// Крок 2. Тестові дані: масив, мутація, const проти let
test('тестові дані для перевірки логіну', async () => {
  const testEmails = [ 'goit@gmail.com', 'one@gmail.com', '', 'twogmail.com', 'three@gmail.com', 'four@' ];
  console.log('Available test emails:', testEmails);

  testEmails.push('five@gmail.com');
  console.log('Updated test emails:', testEmails);

  let checksPassed = 0; 
  // let можна буде збільшувати (перепризначення масиву), наприклад, через checksPassed++
  // const не дозволяє перепризначати масив, але дозволяє здійснбвати його мутацію після .push()
});

// Крок 3. Умовні перевірки значення «з UI»
test('перевірка кількості знайдених рецептів', async ({ page }) => {
    const recipesFoundText = '12';
        // '12' -> знайдено очікувану кількість
        // '0' -> результатів не знайдено
        // '7' -> знайдено іншу кількість
    
    if (Number(recipesFoundText) === 0) {
        console.log('результатів не знайдено');
    } else if (Number(recipesFoundText) === 12) {
        console.log('знайдено очікувану кількість');
    } else {
        console.log('знайдено іншу кількість');
    }

    const recipeAuthor = null;
    const authorName = recipeAuthor || 'Автор невідомий'; // Автор невідомий
    console.log(authorName);       
})

// Крок 4. Цикли по тестових email та зменшення часу приготування
test('перебір email через continue n break -> find four@gmail.com', async () => {
    const testEmails = [ 'goit@gmail.com', 'one@gmail.com', '', 'twogmail.com', 
        'three@gmail.com', 'four@', 'four@gmail.com', 'three@gmail.com', '', '' ];

    let checksPassed = 0;
    for (const testEmail of testEmails) {
        if (testEmail === '' 
            || !testEmail.includes('@') || !testEmail.split('@')[1]?.includes('.')) {
            console.log('Found undefined email');
            continue
        } else if (testEmail === 'four@gmail.com') {
            console.log(`Found test email: ${testEmail}`);
            break;
        } else {
            console.log(`Found test email: ${testEmail}`);
            checksPassed++;
        }
    }

    console.log(checksPassed, 'valid emails were checked before finding four@gmail.com.');
    // 3 valid emails were checked before finding four@gmail.com.
});
// !testEmail.includes('@')
// !testEmail.split('@')[1]?.includes('.') 
//      checks whether the part of the email after @ is missing or does not contain a dot (.)
//      |0 - testEmail| split-@ |1 - gmail.com|
//                               ?. checks whether [1] exists before calling .includes('.')

test('Зменшувати час приготування з 90 хвилин кроком у 10, доки він не стане меншим за 30 (do...while).', async ({ page }) => {
    let cookTime = 90;

    do {
        cookTime -= 10;
        console.log(`Час приготування: ${cookTime}`);
    }  while (cookTime >= 30)
    // за умови cookTime > 90 
    //      do...while виконає одну do перед (умовою)(console.log 80)
    //      while зупини%ться на (умова) и не виконає жодної -= 10
});

// ще один сценарій break — наприклад, зупинка на першому невалідному email — і змістовний опис 
// PR із фрагментом логу
test('перебір email із break на невалідному', async () => {
    const testEmails = [ 'goit@gmail.com', 'one@gmail.com', '', 'twogmail.com', 
        'three@gmail.com', 'four@', 'four@gmail.com', 'three@gmail.com', '', ''];

    let checksPassed = 0;

    for (const testEmail of testEmails) {
        if (testEmail.includes('@') && testEmail.split('@')[1]?.includes('.')) {
            console.log(`Found test email: ${testEmail}`);
            checksPassed++;
            continue;
        } else {
            console.log('Invalid email');
            break;
        }
    }

    console.log(checksPassed, 'valid emails were found before the invalid one.');
    // 2 valid emails were found before the invalid one
});