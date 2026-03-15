@account
Feature: Account Management

  @account_01
  Scenario: Création d'un compte utilisateur
    Given I will use 'newCustomer' account
    And I am on the Petstore home page
    And I click on "Enter to the store"
    And I navigate to the Sign In page
    And I click on "Register Now"
    When I fill the registration form with valid data
    And I submit the registration form
    Then I navigate again to the home page
