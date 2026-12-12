package com.reliefconnect.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class DashboardPage extends BasePage {

    private static final By HEADING = By.cssSelector(".container h1");
    private static final By USER_INFO = By.cssSelector(".user-info");
    private static final By NEEDS_LINK = By.linkText("All Needs");

    public DashboardPage(WebDriver driver) {
        super(driver);
    }

    public String heading() {
        waitForPath("/dashboard");
        return visible(HEADING).getText();
    }

    /** Name and role shown in the navigation bar, e.g. "Rajesh Kumar (volunteer)". */
    public String loggedInUser() {
        return visible(USER_INFO).getText();
    }

    public boolean isUserLoggedIn() {
        return isShown(USER_INFO);
    }

    public NeedsPage openNeeds() {
        log.info("Open All Needs from the navigation bar");
        click(NEEDS_LINK);
        return new NeedsPage(driver);
    }
}
