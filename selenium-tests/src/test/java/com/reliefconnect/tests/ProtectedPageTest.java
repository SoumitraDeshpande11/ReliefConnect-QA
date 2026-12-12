package com.reliefconnect.tests;

import static org.testng.Assert.assertTrue;

import com.reliefconnect.base.BaseTest;
import com.reliefconnect.pages.LoginPage;
import com.reliefconnect.utils.Config;
import org.testng.annotations.Test;

public class ProtectedPageTest extends BaseTest {

    @Test(priority = 5, description = "Redirect to login when accessing a protected page")
    public void TC05_protectedPageRedirectsToLogin() {
        LoginPage loginPage = new LoginPage(driver);

        for (String page : new String[] {"dashboard", "map", "needs", "alerts"}) {
            log.info("Open /{} without logging in", page);
            driver.get(Config.get("base.url") + "/" + page);
            assertTrue(loginPage.isOpen(), "/" + page + " should redirect to login");
            step("/" + page + " redirects to the login page", "TC05_" + page);
        }
    }
}
