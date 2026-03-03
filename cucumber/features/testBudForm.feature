Feature: testerbud

@testBudForm
Scenario: testerbudTest
    Given I navigate to the page using url 'https://testerbud.com/practice-forms'
    When I select country of residence 'United Kingdom'
    Then The selected value in country of residence dropdown is 'United Kingdom'
    When I select Title 'Mr.'
    Then The selected Title is 'Mr.'
    When I enter first name 'Munna'
    Then The selected first name is 'Munna'
    When I enter last name 'michael'
    Then The selected last name is 'michael'
    When I enter date of birth '2020-02-02'
    Then The selected date of birth is '2020-02-02'
    When I enter date of joining '32/13/2344'
    Then The selected date of joining is '32/13/2344'
    When I enter email address 'something@hotmail.com'
    Then The selected email address is 'something@hotmail.com'
    When I select phone country code '+91'
    Then The selected phone country code is '+91'
    When I enter phone number '999888222'
    Then The selected phone number is '999888222'
    When I select communication method
    Then The selected communication method is