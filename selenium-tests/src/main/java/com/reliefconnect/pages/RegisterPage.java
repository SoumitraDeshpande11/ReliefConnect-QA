package com.reliefconnect.pages;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.Select;

public class RegisterPage extends BasePage {

    private static final By NAME = By.name("name");
    private static final By EMAIL = By.name("email");
    private static final By PASSWORD = By.name("password");
    private static final By ROLE = By.name("role");
    private static final By PHONE = By.name("phone");
    private static final By SKILLS = By.name("skills");
    private static final By ORGANIZATION = By.name("organizationName");
    private static final By REGISTER_BUTTON = By.cssSelector("button[type='submit']");

    public RegisterPage(WebDriver driver) {
        super(driver);
    }

    public RegisterPage open() {
        open("/register");
        return this;
    }

    public void fillCommonFields(String name, String email, String password, String phone) {
        log.info("Fill registration form for {}", email);
        type(NAME, name);
        type(EMAIL, email);
        type(PASSWORD, password);
        type(PHONE, phone);
    }

    public void selectRole(String role) {
        log.info("Select role {}", role);
        new Select(visible(ROLE)).selectByVisibleText(role);
    }

    public void enterSkills(String skills) {
        type(SKILLS, skills);
    }

    public void submit() {
        click(REGISTER_BUTTON);
    }

    public boolean isSkillsShown() {
        return isShown(SKILLS);
    }

    public boolean isOrganizationShown() {
        return isShown(ORGANIZATION);
    }
}
