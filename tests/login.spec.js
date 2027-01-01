import {test,expect} from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await page.close();
});


test("css selector", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    const username=page.locator('#username');
    const password=page.locator("input[type='password']");
    const login=page.locator("button[type='submit']");
    console.log("username count: "+await username.count());
    console.log("password count: "+await password.count());
    console.log("login count: "+await login.count());
    await expect(page).toHaveTitle("The Internet");
    });


    test("Built in selector",async({page})=>{
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole("button",{name: "Login"}).click();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    });


    test("InputField",async({page})=>{
        await page.goto("https://www.google.com/");
        const userName=page.getByRole("combobox",{name:"Search"});
        await userName.fill("Playwright");
        await expect(userName).toHaveValue("Playwright");   
        });

    test("practice",async({page})=>{
        await page.goto("https://www.saucedemo.com/");
        const username=page.locator("#user-name");
        const password=page.locator("#password");
        const login=page.locator("#login-button");
        console.log("username count:"+await username.count());
        console.log("password count:"+await password.count());
        console.log("login count:"+await login.count());
        await expect(page).toHaveTitle("Swag Labs");
    })

    test("practice2",async({page})=>{
        await page.goto("https://the-internet.herokuapp.com/login");
        await page.fill("#username","tomsmith");
        const password=page.locator("input[type='password']");
        await password.fill("SuperSecretPassword!");
        await page.getByRole("button",{name: "Login"}).click();
        await expect(page).toHaveURL("https://the-internet.herokuapp.com/secure");
        const message=page.locator("#flash");
        await expect(message).toBeVisible();
        console.log("Successfully logged in");
    });


    test("practice3",async({page})=>{
        await page.goto("https://www.google.com/");
        const search=page.locator("#ti6dpd");
        await search.fill("Playwright automation testing");
        await page.keyboard.press("Enter");
        console.log('page title:'+await page.title());
    });


    test("practice4",async({page})=>{
        await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
        for(let i=0;i<5;i++){
        const addButton=page.locator("button[onclick='addElement()']");
        await addButton.click();
        }  
        const deleteButton=page.locator("button[onclick='deleteElement()']");
        console.log("delete count"+await deleteButton.count());
        await deleteButton.nth(2).click();
        await deleteButton.last().click();
        await expect(deleteButton).toHaveCount(3);
        console.log("delete count after deletion"+await deleteButton.count());
    });


test("checkbox",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/checkboxes");
const checkbox1=page.getByRole("checkbox").nth(0);
await checkbox1.check();
await expect(checkbox1).toBeChecked();
const checkbox2=page.getByRole("checkbox").nth(1);
await checkbox2.check();
await expect(checkbox2).toBeChecked();
await checkbox1.uncheck();
await expect(checkbox1).not.toBeChecked();  
console.log("checkbox1 checked status:"+await checkbox1.isChecked());
console.log("checkbox2 checked status:"+await checkbox2.isChecked());
});

test("radiobuttons",async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/radio_buttons");
    const radiobutton1=page.getByRole("radio").nth(0);
    await radiobutton1.check();
    await expect(radiobutton1).toBeChecked();
    const radiobutton2=page.getByRole("radio").nth(1);
    await radiobutton2.check();
    console.log("radiobutton2 checked status:"+await radiobutton2.isChecked());
    await expect(radiobutton2).toBeChecked();
    if(await radiobutton1.isChecked()?true:false)
    {
        console.log("radiobutton1 is checked");
    }
});


test("dropdown",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/dropdown");
    await page.locator("#dropdown").selectOption("1");
    await page.locator("#dropdown").selectOption({ label: "Option 2" });
    await page.locator("#dropdown").selectOption({ index: 1 });
    const selectedOption=await page.locator("#dropdown").inputValue();
    console.log("selected option:"+selectedOption);
    await expect(page.locator("#dropdown")).toHaveValue("1");
});


test("practice6",async({page})=>{
    await page.goto("https://demoqa.com/text-box");
    const fullname="Manju";
    const email="manju@example.com";
    const currentAddress="Bhimavaram, India";
    const permanentAddress="Tanuku, India";
    await page.locator("input[placeholder='Full Name']").fill(fullname);
    await page.locator("input[placeholder='name@example.com']").fill(email);
    await page.locator("textarea[placeholder='Current Address']").fill(currentAddress);
    await page.locator("#permanentAddress").fill(permanentAddress);
    await page.getByRole("button",{name:"Submit"}).click();
    const output=page.locator("#output");
    await expect(output).toBeVisible();
    await expect(output.locator("#name")).toContainText(fullname);
    await expect(output.locator("#email")).toContainText(email);
    await expect(output.locator("#currentAddress")).toContainText(currentAddress);
    await expect(output.locator("#permanentAddress")).toContainText(permanentAddress);
});


test("Registration",async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");
    await page.locator("input[placeholder='First Name']").fill("Manju");
    await page.locator("input[placeholder='Last Name']").fill("Sri Satya");
    await page.locator("input[placeholder='name@example.com']").fill("manju@example.com");
    const gender=page.getByRole("radio",{name:"Female"});
    await gender.check();
    await expect(gender).toBeChecked();
    await page.locator("input[placeholder='Mobile Number']").fill("1234567890");
    await page.getByText("Sports").click();
    await page.getByText("Reading").click();
    await page.getByText("Submit").click();
    await expect(page.locator("#example-modal-sizes-title-lg")).toBeVisible();
    const modal=page.locator(".modal-body");
    await expect(modal).toContainText("Manju");
    await expect(modal).toContainText("Sri Satya");
    await expect(modal).toContainText("manju@example.com");
    await expect(modal).toContainText("1234567890");
    await expect(modal).toContainText("Female");
    await expect(modal).toContainText("Sports, Reading");
});


test("test1",async({page})=>
{
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
    const check1=page.getByRole("checkbox").nth(0);
    await check1.check();
    await expect(check1).toBeChecked();
    const check2=page.getByRole("checkbox").nth(1);
    await check2.uncheck();
    await expect(check2).not.toBeChecked();
});


test("test2",async({page})=>{
    await page.goto("https://demoqa.com/radio-button",{waitUntil:"domcontentloaded"});
    const radio2=page.getByRole("radio").nth(1);
    await radio2.check();
    await expect(radio2).toBeChecked();
    const msg=page.locator(".text-success");
    await expect(msg).toHaveText("Impressive");
    const radio3=page.getByRole("radio").nth(2);
    await expect(radio3).toBeDisabled();
});


test("test3",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
    const add=page.getByRole("button",{name:'Add Element'});
    for(let i=0;i<6;i++)
    {
        await add.click();
    }
    const deletebutton=page.locator("button[onclick='deleteElement()']");
    console.log("deletecount"+await deletebutton.count());
    await deletebutton.nth(1).click();
    await deletebutton.nth(4).click();
    console.log("deletecount"+await deletebutton.count());
    await expect(deletebutton).toHaveCount(4);
});


test("test4",async({page}) => {
await page.goto("https://demoqa.com/webtables");
await page.getByRole("button",{name:"Add"}).click();
await page.locator(".modal-body").isVisible();
await page.getByRole("textbox",{name:"First Name"}).fill("Manju");
await page.getByRole("textbox",{name:"Last Name"}).fill("Sri Satya");
await page.getByRole("textbox",{name:"name@example.com"}).fill("manju@example.com");
await page.getByRole("textbox",{name:"Age"}).fill("25");
await page.getByRole("textbox",{name:"Salary"}).fill("25000");
await page.getByRole("textbox",{name:"Department"}).fill("testing");
await page.getByRole("button",{name:"Submit"}).click();
const table=page.locator(".container-fluid");
await expect(table).toBeVisible();
await expect(table).toContainText("Manju");
await expect(table).toContainText("Sri Satya");
await expect(table).toContainText("25");
await expect(table).toContainText("manju@example.com");
await expect(table).toContainText("25000");
await expect(table).toContainText("testing");
});

test("test5",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByRole("textbox",{name:"Name"}).fill("Manju");
    await page.getByRole("textbox",{name:"Email"}).fill("manju@gmail.com");
    await page.getByRole("textbox",{name:"Phone"}).fill("1234567890");
    await page.locator("#textarea").fill("Tanuku");
    const gender=page.getByRole("radio",{name:"Female"});
    await gender.check();
    await expect(gender).toBeChecked();
    const  days1=page.getByRole("checkbox",{name:"Monday"});
    await days1.check();
    await expect(days1).toBeChecked();
    const  days2=page.getByRole("checkbox",{name:"Wednesday"});
    await days2.check();
    await expect(days1).toBeChecked();
    const  days3=page.getByRole("checkbox",{name:"Friday"});
    await days3.check();
    await expect(days3).toBeChecked();
    await page.locator("#country").selectOption("usa");
});

test("ass3",async({page})=>{
    await page.goto(" https://automationexercise.com/products");
    const heading=page.getByRole("heading",{name:"All Products"});
    await expect(heading).toBeVisible();
    const product=page.locator(".product-image-wrapper").first();
    await expect(product).toBeVisible();
    await product.getByRole("link",{name:"View Product"}).click();
    const name=page.getByRole("heading",{name:"Blue Top"});
    await expect(name).toBeVisible({timeout:15000});
    const price=page.getByText("Rs. 500");
    await expect(price).toBeVisible();
    const available=page.getByText("Availability:");
    await expect(available).toBeVisible();
    const br=page.getByText("Brand:");
    await expect(br).toBeVisible();
});

test("ass4",async({page})=>{
    await page.goto("https://automationexercise.com/test_cases");
    await expect(page).toHaveURL("https://automationexercise.com/test_cases");
    await expect(page).toHaveTitle(/Test Cases/);
    const heading=page.getByRole("heading",{name:"Test Cases",exact:true});
    await expect(heading).toBeVisible();
    console.log("page load successfully");
    await expect(page.getByText('Test Case 1').first()).toBeVisible();
    // const link1=page.getByRole("link",{name:"Test Case 1: Register User"});
    // await expect(link1).toBeVisible();
    // await link1.click();
    await expect(page.getByText("Test Case 6")).toBeVisible();
    // const link2=page.getByRole("link",{name:"Test Case 6: Contact Us Form"});
    // await expect(link2).toBeVisible();
    // await link2.click();
    const tit=await page.title();
    console.log("page title:"+tit);
});


test("ass1",async({page})=>{
    await page.goto("https://www.uitestingplayground.com/textinput");
    const input=page.getByPlaceholder("MyButton");
    const but=page.getByRole("button",{name:"Button That Should Change it's Name Based on Input Value"});
    await expect(input).toBeVisible();
    await input.fill("Confirm Registration");
    await expect(but).toBeVisible();
    await but.click();
    const exp=page.getByRole("button",{name:"Confirm Registration"});
    await expect(exp).toBeVisible({timeout:20000});
});

test("ass2",async({page})=>{
    test.setTimeout(60000);
    await page.goto("https://www.uitestingplayground.com/ajax");
    const but=page.getByRole("button",{name:"Button Triggering AJAX Request"});
    await but.click();
    const res=page.getByText("Data loaded with AJAX get request.");
    await expect(res).toBeVisible({timeout:25000})
});

test("ass5",async({page})=>{
    await page.goto("https://automationexercise.com/");
    const subs=page.getByRole("heading",{name:"Subscription"});
    await subs.scrollIntoViewIfNeeded();
    await expect(subs).toBeVisible();
    const inp=page.getByRole("textbox",{name:"Your email address"});
    await inp.fill("student@example.com");
    await page.locator("#subscribe").click();
    const exp=page.getByText("You have been successfully subscribed!");
    await expect(exp).toBeVisible();
});

test("ass6",async({page})=>{
    test.setTimeout(60000);
    await page.goto("https://automationexercise.com/");
    const categ=page.locator("#accordian");
    await expect(categ).toBeVisible();
    await page.getByRole("link",{name:"Women"}).click();
    const panel=page.locator("#Women .panel-body");
    await expect(panel).toBeVisible();
    await page.locator("#Women").getByRole("link",{name:"Dress"}).click();
    await expect(page).toHaveURL("https://automationexercise.com/category_products/1");
    await page.locator('a[href="#Men"]').click();
    await page.locator("#Men").getByRole("link", { name: "Tshirts" }).click();
    await expect(page).toHaveURL("https://automationexercise.com/category_products/3");
    await expect(page.getByRole("heading", { name: "Men - Tshirts Products" })).toBeVisible();
    await expect(page.locator(".product-image-wrapper").first()).toBeVisible();
});

test('ass7', async ({ page }) => {
  await page.goto('https://automationexercise.com/products',{ waitUntil: 'domcontentloaded' });
  await page.getByRole('textbox', { name: 'Search Product' }).click();
  await page.getByRole('textbox', { name: 'Search Product' }).fill('top');
  await page.locator('#submit_search').click();
  await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
  const products=page.locator('.productinfo p');
  const count = await products.count();   
  expect(count).toBeGreaterThan(0);
  console.log('Matching products:', count);    
  let topCount = 0;
 for (let i = 0; i < count; i++) {
  const name = await products.nth(i).innerText();
  if (name.toLowerCase().includes('top')) {
    topCount++;
    console.log(`Match ${topCount}: ${name}`);
  }
}
console.log('Total products with "top" in title:', topCount);
expect(topCount).toBeGreaterThan(0);
});
