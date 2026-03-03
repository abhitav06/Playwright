Feature: HomePage functionality

@test
  Scenario: HomePage TesterBud
    Given I navigate to the E-commerce page using url 'https://testerbud.com/practice-ecommerece-website'
    When I scrolldown and click on Back to homepage CTA
    Then I should see TesterBud homepage and click fight CTA
