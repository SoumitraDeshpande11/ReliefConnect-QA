package com.reliefconnect.listeners;

import com.aventstack.extentreports.MediaEntityBuilder;
import com.reliefconnect.base.BaseTest;
import com.reliefconnect.utils.ExtentManager;
import com.reliefconnect.utils.Screenshots;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.WebDriver;
import org.testng.ITestContext;
import org.testng.ITestListener;
import org.testng.ITestResult;

/** Connects TestNG to the Extent report and takes a screenshot whenever a test fails. */
public class TestListener implements ITestListener {

    private static final Logger LOG = LogManager.getLogger(TestListener.class);

    @Override
    public void onTestStart(ITestResult result) {
        LOG.info("START {}", id(result));
        ExtentManager.startTest(id(result), result.getMethod().getDescription());
    }

    @Override
    public void onTestSuccess(ITestResult result) {
        LOG.info("PASS  {}", id(result));
    }

    @Override
    public void onTestFailure(ITestResult result) {
        LOG.error("FAIL  {}", id(result), result.getThrowable());
        WebDriver driver = ((BaseTest) result.getInstance()).getDriver();
        String path = Screenshots.capture(driver, id(result) + "_FAILED");
        ExtentManager.test().fail(result.getThrowable(), MediaEntityBuilder.createScreenCaptureFromPath(path).build());
    }

    @Override
    public void onTestSkipped(ITestResult result) {
        LOG.warn("SKIP  {}", id(result));
        ExtentManager.startTest(id(result), result.getMethod().getDescription());
        ExtentManager.test().skip(result.getThrowable());
    }

    @Override
    public void onFinish(ITestContext context) {
        ExtentManager.save();
    }

    private static String id(ITestResult result) {
        return result.getMethod().getMethodName();
    }
}
