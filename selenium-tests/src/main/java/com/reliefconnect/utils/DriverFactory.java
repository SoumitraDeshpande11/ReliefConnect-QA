package com.reliefconnect.utils;

import java.util.Map;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public final class DriverFactory {

    private DriverFactory() {
    }

    public static WebDriver createDriver() {
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--window-size=1366,1100", "--no-sandbox", "--disable-dev-shm-usage");
        if (Boolean.parseBoolean(Config.get("headless"))) {
            options.addArguments("--headless=new");
        }
        options.setExperimentalOption("prefs", Map.of(
                "credentials_enable_service", false,
                "profile.password_manager_leak_detection", false));
        return new ChromeDriver(options);
    }
}
