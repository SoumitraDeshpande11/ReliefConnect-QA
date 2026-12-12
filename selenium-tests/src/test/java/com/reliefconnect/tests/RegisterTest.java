package com.reliefconnect.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertFalse;
import static org.testng.Assert.assertTrue;

import com.reliefconnect.base.BaseTest;
import com.reliefconnect.pages.DashboardPage;
import com.reliefconnect.pages.RegisterPage;
import org.testng.annotations.Test;

public class RegisterTest extends BaseTest {

    @Test(priority = 3, description = "Register a new user")
    public void TC03_registerNewUser() {
        String email = "asha" + System.currentTimeMillis() + "@example.com";

        RegisterPage registerPage = new RegisterPage(driver).open();
        registerPage.selectRole("Volunteer");
        registerPage.fillCommonFields("Asha Verma", email, "secret123", "+91-9000000001");
        registerPage.enterSkills("First Aid, Driving");
        step("Registration form is filled", "TC03_1_form_filled");

        registerPage.submit();

        DashboardPage dashboard = new DashboardPage(driver);
        assertEquals(dashboard.heading(), "Volunteer Dashboard");
        assertEquals(dashboard.loggedInUser(), "Asha Verma (volunteer)");
        step("New user is registered and logged in", "TC03_2_dashboard");
    }

    @Test(priority = 4, description = "Registration form fields change based on role")
    public void TC04_registrationFieldsChangeWithRole() {
        RegisterPage registerPage = new RegisterPage(driver).open();

        registerPage.selectRole("NGO");
        assertTrue(registerPage.isOrganizationShown(), "NGO should see Organization Name");
        assertFalse(registerPage.isSkillsShown(), "NGO should not see Skills");
        step("NGO sees Organization Name only", "TC04_1_ngo");

        registerPage.selectRole("Donor");
        assertFalse(registerPage.isOrganizationShown(), "Donor should not see Organization Name");
        assertFalse(registerPage.isSkillsShown(), "Donor should not see Skills");
        step("Donor sees neither extra field", "TC04_2_donor");

        registerPage.selectRole("Volunteer");
        assertTrue(registerPage.isSkillsShown(), "Volunteer should see Skills");
        assertFalse(registerPage.isOrganizationShown(), "Volunteer should not see Organization Name");
        step("Volunteer sees Skills only", "TC04_3_volunteer");
    }
}
