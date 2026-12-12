package com.reliefconnect.pages;

import com.reliefconnect.utils.Config;
import java.time.Duration;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

/** Actions shared by every page. All waiting is explicit and happens here. */
public abstract class BasePage {

    protected final Logger log = LogManager.getLogger(getClass());
    protected final WebDriver driver;
    protected final WebDriverWait wait;

    protected BasePage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(Long.parseLong(Config.get("timeout.seconds"))));
    }

    protected void open(String path) {
        log.info("Open {}", path);
        driver.get(Config.get("base.url") + path);
    }

    protected WebElement visible(By locator) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    protected void type(By locator, String text) {
        WebElement field = visible(locator);
        field.clear();
        field.sendKeys(text);
    }

    protected void click(By locator) {
        wait.until(ExpectedConditions.elementToBeClickable(locator)).click();
    }

    /** The app removes hidden fields from the page completely, so "on the page" means "visible". */
    protected boolean isShown(By locator) {
        return !driver.findElements(locator).isEmpty();
    }

    public void waitForPath(String path) {
        wait.until(ExpectedConditions.urlToBe(Config.get("base.url") + path));
    }
}
