package com.reliefconnect.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertFalse;
import static org.testng.Assert.assertTrue;

import com.reliefconnect.base.BaseTest;
import com.reliefconnect.pages.DashboardPage;
import com.reliefconnect.pages.LoginPage;
import com.reliefconnect.utils.Config;
import org.testng.annotations.Test;

public class LoginTest extends BaseTest {

    @Test(priority = 1, description = "Login with valid credentials")
    public void TC01_loginWithValidCredentials() {
        LoginPage loginPage = new LoginPage(driver).open();
        step("Login page is open", "TC01_1_login_page");

        loginPage.loginAs(Config.get("volunteer.email"), Config.get("volunteer.password"));

        DashboardPage dashboard = new DashboardPage(driver);
        assertEquals(dashboard.heading(), "Volunteer Dashboard");
        assertEquals(dashboard.loggedInUser(), Config.get("volunteer.name") + " (volunteer)");
        step("Volunteer lands on their own dashboard", "TC01_2_dashboard");
    }

    @Test(priority = 2, description = "Login with invalid credentials")
    public void TC02_loginWithInvalidCredentials() {
        LoginPage loginPage = new LoginPage(driver).open();
        loginPage.loginAs(Config.get("volunteer.email"), "wrong-password");
        boolean errorReadable = loginPage.isErrorReadable();

        assertTrue(loginPage.isOpen(), "User should stay on the login page");
        assertFalse(new DashboardPage(driver).isUserLoggedIn(), "User should not be logged in");
        step("Wrong password is rejected and the user stays on the login page", "TC02_1_login_rejected");

        if (errorReadable) {
            step("Error message is shown to the user", "TC02_2_error_message");
        } else {
            knownDefect("DEF-01: the 'Invalid credentials' message disappears before the user can read it",
                    "TC02_2_error_message_missing");
        }
    }
}
