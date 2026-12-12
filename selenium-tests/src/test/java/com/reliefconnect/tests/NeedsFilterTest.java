package com.reliefconnect.tests;

import static org.testng.Assert.assertEquals;
import static org.testng.Assert.assertTrue;

import com.reliefconnect.base.BaseTest;
import com.reliefconnect.pages.DashboardPage;
import com.reliefconnect.pages.LoginPage;
import com.reliefconnect.pages.NeedsPage;
import com.reliefconnect.utils.Config;
import java.util.List;
import org.testng.annotations.Test;

public class NeedsFilterTest extends BaseTest {

    @Test(priority = 6, description = "Filter relief needs by type")
    public void TC06_filterNeedsByType() {
        new LoginPage(driver).open().loginAs(Config.get("volunteer.email"), Config.get("volunteer.password"));
        NeedsPage needsPage = new DashboardPage(driver).openNeeds();

        List<String> allTypes = needsPage.shownTypes();
        assertEquals(allTypes.size(), 5, "Seed data has 5 approved needs");
        step("All 5 approved needs are listed", "TC06_1_all");

        for (String type : new String[] {"Food", "Medicine", "Shelter"}) {
            needsPage.filterByType(type);
            assertEquals(needsPage.shownTypes(), List.of(type.toLowerCase()));
            step(type + " filter shows only " + type.toLowerCase() + " needs", "TC06_2_" + type.toLowerCase());
        }

        needsPage.filterByType("Clothing");
        assertTrue(needsPage.isEmptyMessageShown(), "Clothing has no approved needs");
        step("A type with no approved needs shows the empty message", "TC06_3_empty");

        needsPage.filterByType("All Types");
        assertEquals(needsPage.shownTypes(), allTypes);
        step("All Types brings the full list back", "TC06_4_reset");
    }
}
