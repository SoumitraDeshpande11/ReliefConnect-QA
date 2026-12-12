package com.reliefconnect.base;

import com.aventstack.extentreports.MediaEntityBuilder;
import com.aventstack.extentreports.Status;
import com.reliefconnect.listeners.TestListener;
import com.reliefconnect.utils.DriverFactory;
import com.reliefconnect.utils.ExtentManager;
import com.reliefconnect.utils.Screenshots;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Listeners;

/** Gives every test its own browser and writes each step to both the log file and the Extent report. */
@Listeners(TestListener.class)
public abstract class BaseTest {

    protected final Logger log = LogManager.getLogger(getClass());
    protected WebDriver driver;

    @BeforeMethod
    public void openBrowser() {
        driver = DriverFactory.createDriver();
    }

    @AfterMethod(alwaysRun = true)
    public void closeBrowser() {
        if (driver != null) {
            driver.quit();
        }
    }

    public WebDriver getDriver() {
        return driver;
    }

    /** Records a passed step with a screenshot. */
    protected void step(String message, String screenshotName) {
        log.info(message);
        record(Status.PASS, message, screenshotName);
    }

    /** Records a known defect without hiding it: the test is marked Warning in the report. */
    protected void knownDefect(String message, String screenshotName) {
        log.warn(message);
        record(Status.WARNING, message, screenshotName);
    }

    private void record(Status status, String message, String screenshotName) {
        String path = Screenshots.capture(driver, screenshotName);
        ExtentManager.test().log(status, message, MediaEntityBuilder.createScreenCaptureFromPath(path).build());
    }
}
