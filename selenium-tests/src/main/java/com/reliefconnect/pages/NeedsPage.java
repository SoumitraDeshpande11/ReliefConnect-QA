package com.reliefconnect.pages;

import java.util.ArrayList;
import java.util.List;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.Select;

public class NeedsPage extends BasePage {

    private static final By TYPE_FILTER = By.xpath("//label[text()='Filter by Type:']/following-sibling::select");
    private static final By CARD_TYPES = By.xpath("//div[@class='grid']//p[strong[text()='Type:']]");
    private static final By EMPTY_MESSAGE = By.xpath("//p[text()='No needs found matching your filters']");

    public NeedsPage(WebDriver driver) {
        super(driver);
    }

    public void filterByType(String type) {
        log.info("Filter needs by type {}", type);
        new Select(visible(TYPE_FILTER)).selectByVisibleText(type);
    }

    /** Type written on each need card on screen, e.g. ["food", "shelter"]. */
    public List<String> shownTypes() {
        visible(TYPE_FILTER);
        List<String> types = new ArrayList<>();
        for (WebElement line : driver.findElements(CARD_TYPES)) {
            types.add(line.getText().replace("Type:", "").trim());
        }
        return types;
    }

    public boolean isEmptyMessageShown() {
        return isShown(EMPTY_MESSAGE);
    }
}
