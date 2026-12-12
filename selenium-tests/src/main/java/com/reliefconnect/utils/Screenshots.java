package com.reliefconnect.utils;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;

/** Saves browser screenshots next to the Extent report. */
public final class Screenshots {

    private Screenshots() {
    }

    /** Returns the path relative to the report, so the images still load when the folder is moved. */
    public static String capture(WebDriver driver, String name) {
        String relativePath = "screenshots/" + name + ".png";
        Path file = Path.of(ExtentManager.REPORT_DIR, relativePath);
        try {
            Files.createDirectories(file.getParent());
            Files.write(file, ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES));
        } catch (IOException e) {
            throw new RuntimeException("Could not save screenshot " + file, e);
        }
        return relativePath;
    }
}
