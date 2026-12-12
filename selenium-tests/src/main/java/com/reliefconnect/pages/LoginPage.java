package com.reliefconnect.pages;

import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.interactions.Actions;

public class LoginPage extends BasePage {

    private static final By HEADING = By.xpath("//h2[text()='Login to Your Account']");
    private static final By EMAIL = By.cssSelector("input[type='email']");
    private static final By PASSWORD = By.cssSelector("input[type='password']");
    private static final By LOGIN_BUTTON = By.cssSelector("button[type='submit']");
    private static final By ERROR = By.cssSelector(".alert-error");

    public LoginPage(WebDriver driver) {
        super(driver);
    }

    public LoginPage open() {
        open("/login");
        return this;
    }

    public void loginAs(String email, String password) {
        log.info("Log in as {}", email);
        type(EMAIL, email);
        type(PASSWORD, password);
        click(LOGIN_BUTTON);
    }

    public boolean isOpen() {
        waitForPath("/login");
        return visible(HEADING).isDisplayed();
    }

    /** Waits long enough for a person to read the message, then checks that it is still on screen. */
    public boolean isErrorReadable() {
        new Actions(driver).pause(Duration.ofSeconds(2)).perform();
        return isShown(ERROR);
    }
}
