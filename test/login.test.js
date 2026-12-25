
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('node:assert/strict');

const URL = 'https://katalon-demo-cura.herokuapp.com/';

let driver;

describe('CURA Healthcare - Login Automation', function () {

    this.timeout(60000);

    // HOOK 1: BEFORE
    // Dijalankan satu kali sebelum semua test
    before(async function () {
        console.log('Starting Chrome Browser...');

        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        await driver.manage().window().maximize();
    });

    // HOOK 2: BEFORE EACH
    // Dijalankan sebelum setiap test
    beforeEach(async function () {
        console.log('Opening CURA Login Page...');

        await driver.get(URL);

        const appointmentButton = await driver.wait(
            until.elementLocated(By.id('btn-make-appointment')),
            15000
        );

        await appointmentButton.click();

        await driver.wait(
            until.elementLocated(By.id('txt-username')),
            15000
        );
    });

    // HOOK 3: AFTER EACH
    // Dijalankan setelah setiap test
    afterEach(async function () {
        console.log('Cleaning browser cookies...');

        await driver.manage().deleteAllCookies();
    });

    // TC-001: Verify login page is displayed
    it('TC-001 - Verify login page is displayed', async function () {

        const username = await driver.findElement(
            By.id('txt-username')
        );

        const password = await driver.findElement(
            By.id('txt-password')
        );

        const loginButton = await driver.findElement(
            By.id('btn-login')
        );

        assert.equal(await username.isDisplayed(), true);
        assert.equal(await password.isDisplayed(), true);
        assert.equal(await loginButton.isDisplayed(), true);

        console.log('Login page displayed successfully.');
    });

    // TC-002: Login with empty username and password
    it('TC-002 - Login with empty username and password', async function () {

        await driver.findElement(
            By.id('btn-login')
        ).click();

        const errorMessage = await driver.wait(
            until.elementLocated(By.css('.text-danger')),
            10000
        );

        assert.ok(
            (await errorMessage.getText()).includes('Login failed')
        );
    });

    // TC-003: Login with invalid username
    it('TC-003 - Login with invalid username', async function () {

        await driver.findElement(
            By.id('txt-username')
        ).sendKeys('wronguser');

        await driver.findElement(
            By.id('txt-password')
        ).sendKeys('ThisIsNotAPassword');

        await driver.findElement(
            By.id('btn-login')
        ).click();

        const errorMessage = await driver.wait(
            until.elementLocated(By.css('.text-danger')),
            10000
        );

        assert.ok(
            (await errorMessage.getText()).includes('Login failed')
        );
    });

    // TC-004: Login with invalid password
    it('TC-004 - Login with invalid password', async function () {

        await driver.findElement(
            By.id('txt-username')
        ).sendKeys('John Doe');

        await driver.findElement(
            By.id('txt-password')
        ).sendKeys('wrongpassword');

        await driver.findElement(
            By.id('btn-login')
        ).click();

        const errorMessage = await driver.wait(
            until.elementLocated(By.css('.text-danger')),
            10000
        );

        assert.ok(
            (await errorMessage.getText()).includes('Login failed')
        );
    });

    // TC-005: Login with valid username and password
    it('TC-005 - Login with valid username and password', async function () {

        await driver.findElement(
            By.id('txt-username')
        ).sendKeys('John Doe');

        await driver.findElement(
            By.id('txt-password')
        ).sendKeys('ThisIsNotAPassword');

        await driver.findElement(
            By.id('btn-login')
        ).click();

        const appointmentHeading = await driver.wait(
            until.elementLocated(
                By.xpath("//h2[contains(text(),'Make Appointment')]")
            ),
            15000
        );

        assert.equal(
            await appointmentHeading.isDisplayed(),
            true
        );

        console.log('Login successful. Appointment page displayed.');
    });

    // HOOK 4: AFTER
    // Dijalankan satu kali setelah semua test
    after(async function () {
        console.log('Closing Chrome Browser...');

        if (driver) {
            await driver.quit();
        }
    });

});
