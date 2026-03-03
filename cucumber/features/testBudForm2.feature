Feature: testerbud

@testBud
Scenario: testerbudTest
    Given zI navigate to the page using url 'https://testerbud.com/practice-forms'
    When zI select country of residence 'United Kingdom'
    Then zThe value in country of residence dropdown is 'United Kingdom'
    When zI select title 'Mr.'
    Then zThe value in title dropdown is 'Mr.'
    When zI enter first name 'Digvijay'
    Then zThe value in first name field is 'Digvijay'
    When zI enter last name 'Thakur'
    Then zThe value in last name field is 'Thakur'
    When zI enter dob in format YYYY-MM-DD '1996-01-11'
    Then zThe value in DOB field is '1996-01-11'
    When zI enter doj in format dd slash mm slash yyyy '11/01/2021'
    Then zThe value in DOJ field is '11/01/2021'
    When zI enter email 'ab@gmail.com'
    Then zThe value in email field is 'ab@gmail.com'
    When zI select phone country code '+91'
    Then zThe value in phone country code field is '+91'
    When zI enter phone number '8989898989'
    Then zThe value in phone number field is '8989898989'
    When zI select radio email
    Then zradio email is selected