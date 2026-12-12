package com.reliefconnect.utils;

import com.aventstack.extentreports.ExtentReports;
import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.reporter.ExtentSparkReporter;
import com.aventstack.extentreports.reporter.configuration.Theme;

/** Builds the Extent HTML report and remembers which test is running now. */
public final class ExtentManager {

    public static final String REPORT_DIR = "../reports/selenium/";

    private static final ExtentReports extent = createReport();
    private static ExtentTest currentTest;

    private ExtentManager() {
    }

    private static ExtentReports createReport() {
        ExtentSparkReporter spark = new ExtentSparkReporter(REPORT_DIR + "ExtentReport.html");
        spark.config().setDocumentTitle("ReliefConnect Test Report");
        spark.config().setReportName("ReliefConnect - Critical Scenarios");
        spark.config().setTheme(Theme.STANDARD);
        spark.config().enableOfflineMode(true);

        ExtentReports report = new ExtentReports();
        report.attachReporter(spark);
        report.setSystemInfo("Application", Config.get("base.url"));
        report.setSystemInfo("Browser", "Chrome");
        report.setSystemInfo("OS", System.getProperty("os.name"));
        report.setSystemInfo("Java", System.getProperty("java.version"));
        return report;
    }

    public static void startTest(String id, String description) {
        currentTest = extent.createTest(id, description);
    }

    public static ExtentTest test() {
        return currentTest;
    }

    public static void save() {
        extent.flush();
    }
}
