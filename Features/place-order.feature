@order
Feature: Order Management Example

  @order_01
  Scenario: I can login and place an order
    Given I will use 'existingCustomer' account
    And I access to the Petstore home page
    And I click on "Enter to the store"
    And I access to the sign in page
    When I login with my account
    And I select the "fish" category
    And I select a product
    And I add the product to the cart
    # And I access to the cart
    Then I finalize my order
