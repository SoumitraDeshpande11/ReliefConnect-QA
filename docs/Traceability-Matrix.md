# Requirements Traceability Matrix

| Req ID | Requirement | Test case | Automated in | Result | Defects |
|---|---|---|---|---|---|
| REQ-01 | A registered user can log in with valid credentials | TC01 | Selenium `LoginTest` | Pass | - |
| REQ-02 | Login with invalid credentials is rejected with a message | TC02 | Selenium `LoginTest` | Pass with warning | DEF-01 |
| REQ-03 | A new user can register | TC03 | Selenium `RegisterTest` | Pass | - |
| REQ-04 | Registration fields change based on role | TC04 | Selenium `RegisterTest` | Pass | - |
| REQ-05 | Protected pages redirect to login | TC05 | Selenium `ProtectedPageTest` | Pass | - |
| REQ-06 | Relief needs can be filtered by type | TC06, CY01 | Selenium `NeedsFilterTest`, Cypress `filter-needs.cy.js` | Pass | - |
| REQ-07 | Login works with 50 users at once | LT01 | JMeter `01-login-load.jmx` | No errors, slow | DEF-04 |
| REQ-08 | Browsing needs works with 100 users at once | LT02 | JMeter `02-browse-needs.jmx` | Pass | - |
| REQ-09 | 200 new users can register within seconds | LT03 | JMeter `03-registration-spike.jmx` | No errors, slow | DEF-04 |

REQ-01 to REQ-06 are the six critical scenarios. REQ-07 to REQ-09 are load targets chosen for this project.

DEF-02, DEF-03 and DEF-05 to DEF-09 were found by extra checks outside these test cases.
