# SauceDemo Checkout Workflow Test Plan

## Application Overview

The SauceDemo checkout workflow is a multi-step e-commerce transaction process that includes login, product selection, cart review, customer information entry, order overview, and order confirmation. This test plan covers comprehensive test scenarios including happy path, validation errors, edge cases, and navigation flows for the complete checkout process.

## Test Scenarios

### 1. Checkout Flow - Happy Path Scenarios

**Seed:** `tests/seed.spec.ts`

#### 1.1. Complete checkout with valid information

**File:** `tests/checkout/happy-path.spec.ts`

**Steps:**
  1. Login to SauceDemo with credentials: standard_user / secret_sauce
    - expect: User is authenticated and inventory page is displayed
  2. Add Sauce Labs Backpack to cart by clicking 'Add to cart' button
    - expect: Product is added to cart
    - expect: Cart badge shows '1'
    - expect: Button changes to 'Remove'
  3. Add Sauce Labs Bike Light to cart
    - expect: Cart badge updates to '2'
  4. Click on shopping cart icon/link
    - expect: Cart page displays with 2 items listed
    - expect: Item names, descriptions, and prices are visible
    - expect: Quantities are shown
  5. Verify cart totals are calculated correctly
    - expect: Subtotal is $39.98 (Backpack $29.99 + Bike Light $9.99)
  6. Click 'Checkout' button
    - expect: Checkout: Your Information page is displayed
  7. Enter First Name: 'John'
    - expect: First Name field displays 'John'
  8. Enter Last Name: 'Doe'
    - expect: Last Name field displays 'Doe'
  9. Enter Zip/Postal Code: '90210'
    - expect: Zip/Postal Code field displays '90210'
  10. Click 'Continue' button
    - expect: Checkout: Overview page is displayed
    - expect: All 2 cart items are visible in order summary
  11. Verify order overview displays correct information
    - expect: Item prices are correct
    - expect: Subtotal is displayed
    - expect: Tax amount is calculated and shown
    - expect: Total amount is displayed (Subtotal + Tax)
    - expect: Payment Information shows 'SauceCard #31337'
    - expect: Shipping Information shows 'Free Pony Express Delivery!'
  12. Click 'Finish' button to complete the order
    - expect: Checkout: Complete! page is displayed
    - expect: Success message 'Thank you for your order!' is visible
    - expect: Order dispatch confirmation message is shown
    - expect: 'Back Home' button is available

#### 1.2. Checkout with multiple items

**File:** `tests/checkout/happy-path-multiple-items.spec.ts`

**Steps:**
  1. Login with standard_user / secret_sauce
    - expect: User is logged in successfully
  2. Add 4 different products to cart: Backpack, Bike Light, Bolt T-Shirt, and Fleece Jacket
    - expect: Cart badge shows '4'
    - expect: All items are added successfully
  3. Navigate to cart page
    - expect: All 4 items are visible
    - expect: Item total reflects sum of all items: $105.96
  4. Proceed to checkout with valid information
    - expect: Order summary displays all 4 items
    - expect: Correct pricing for each item
  5. Complete the order
    - expect: Order confirmation page is displayed
    - expect: Success message appears

#### 1.3. Navigation with Continue Shopping button

**File:** `tests/checkout/navigation-continue-shopping.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Item is in cart
  2. Navigate to cart page
    - expect: Cart page is displayed
  3. Click 'Continue Shopping' button
    - expect: User is redirected back to inventory page
    - expect: Cart badge still shows the item count
  4. Add another item to cart
    - expect: Cart badge increments
    - expect: New item is added
  5. Return to cart
    - expect: Both items are in the cart

### 2. Checkout Flow - Validation Errors

**Seed:** `tests/seed.spec.ts`

#### 2.1. Empty First Name validation error

**File:** `tests/checkout/validation-first-name.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Item is in cart
  2. Navigate to checkout information page
    - expect: Checkout: Your Information page is displayed
  3. Leave First Name field empty and enter Last Name: 'Doe' and Zip Code: '90210'
    - expect: First Name field is empty
  4. Click 'Continue' button
    - expect: Error message appears indicating 'First Name is required'
    - expect: Page remains on checkout step 1
  5. Enter First Name: 'John' in the field
    - expect: Error message disappears
    - expect: First Name field displays 'John'
  6. Click 'Continue' button again
    - expect: User proceeds to checkout overview page

#### 2.2. Empty Last Name validation error

**File:** `tests/checkout/validation-last-name.spec.ts`

**Steps:**
  1. Login and proceed to checkout information page
    - expect: Checkout: Your Information page is displayed
  2. Enter First Name: 'John', leave Last Name empty, and enter Zip Code: '90210'
    - expect: First Name shows 'John'
    - expect: Last Name is empty
  3. Click 'Continue' button
    - expect: Error message indicates 'Last Name is required'
  4. Correct the Last Name field with value 'Smith'
    - expect: Error clears
    - expect: Last Name shows 'Smith'
  5. Click 'Continue' again
    - expect: Checkout proceeds successfully

#### 2.3. Empty Zip Code validation error

**File:** `tests/checkout/validation-zip-code.spec.ts`

**Steps:**
  1. Navigate to checkout information page
    - expect: Checkout information form is ready
  2. Enter First Name: 'Jane', Last Name: 'Smith', leave Zip Code empty
    - expect: First and Last names are filled
  3. Click 'Continue' button
    - expect: Error message appears: 'Zip/Postal Code is required'
    - expect: Form remains on step 1
  4. Enter Zip Code: '12345'
    - expect: Error disappears
  5. Click 'Continue' to proceed
    - expect: Checkout overview page appears

#### 2.4. All fields empty validation error

**File:** `tests/checkout/validation-all-empty.spec.ts`

**Steps:**
  1. Navigate to checkout step 1 with empty form
    - expect: All fields are empty
  2. Click 'Continue' button without filling any fields
    - expect: Error message displays for the first missing required field
    - expect: User remains on checkout step 1
  3. Fill in only First Name: 'Test'
    - expect: First Name is filled
  4. Click 'Continue'
    - expect: Next missing field error appears (Last Name)

#### 2.5. Special characters in name fields

**File:** `tests/checkout/validation-special-chars.spec.ts`

**Steps:**
  1. Enter First Name with special characters: 'John@#$%'
    - expect: Field accepts the input
  2. Enter Last Name: 'Doe-Smith'
    - expect: Hyphenated name is accepted
  3. Enter Zip Code: '12345'
    - expect: Valid zip code is entered
  4. Click 'Continue'
    - expect: Form is accepted with special characters
    - expect: Proceeds to overview page

### 3. Checkout Flow - Edge Cases and Boundary Conditions

**Seed:** `tests/seed.spec.ts`

#### 3.1. Very long name fields

**File:** `tests/checkout/edge-case-long-names.spec.ts`

**Steps:**
  1. Navigate to checkout information page
    - expect: Form is ready for input
  2. Enter a very long First Name (100+ characters): 'VeryLongFirstNameTestingBoundaryConditionsForTheCheckoutFormToEnsureItCanHandleExtremelyLongInputValuesWithoutBreaking'
    - expect: Field accepts the input or shows max length error
  3. Enter very long Last Name (100+ characters)
    - expect: Field handles the input appropriately
  4. Enter Zip Code: '90210'
    - expect: Zip code is accepted
  5. Click 'Continue'
    - expect: Form either accepts the long names or displays a reasonable error message

#### 3.2. Non-numeric zip code

**File:** `tests/checkout/edge-case-non-numeric-zip.spec.ts`

**Steps:**
  1. Enter First Name: 'John', Last Name: 'Doe'
    - expect: Names are entered
  2. Enter Zip Code with letters: 'ABC123' or 'SW1A1AA'
    - expect: Field accepts alphanumeric zip code (as some countries use this format)
  3. Click 'Continue'
    - expect: Form accepts the alphanumeric zip code
    - expect: Proceeds to overview or shows specific validation message

#### 3.3. Single character names

**File:** `tests/checkout/edge-case-single-char-names.spec.ts`

**Steps:**
  1. Enter single character First Name: 'J'
    - expect: Field accepts single character
  2. Enter single character Last Name: 'D'
    - expect: Field accepts single character
  3. Enter Zip Code: '12345'
    - expect: Zip code is entered
  4. Click 'Continue'
    - expect: Form accepts minimal character length or shows min length validation

#### 3.4. Numbers in name fields

**File:** `tests/checkout/edge-case-numbers-in-names.spec.ts`

**Steps:**
  1. Enter First Name with numbers: 'John123'
    - expect: Field accepts numeric characters in name
  2. Enter Last Name: 'Doe456'
    - expect: Last name with numbers is accepted
  3. Enter Zip Code: '12345'
    - expect: Valid zip code
  4. Click 'Continue'
    - expect: Form accepts names with numbers
    - expect: Proceeds to next step

#### 3.5. Whitespace-only entries

**File:** `tests/checkout/edge-case-whitespace.spec.ts`

**Steps:**
  1. Enter only spaces in First Name field: '     '
    - expect: Field contains whitespace
  2. Enter only spaces in Last Name field
    - expect: Field contains whitespace
  3. Enter Zip Code: '12345'
    - expect: Valid zip code
  4. Click 'Continue'
    - expect: System either rejects whitespace-only entries or trims and shows error
    - expect: Error message indicates 'Field is required' or similar

#### 3.6. Very long zip code

**File:** `tests/checkout/edge-case-long-zip.spec.ts`

**Steps:**
  1. Enter First Name: 'John', Last Name: 'Doe'
    - expect: Names entered correctly
  2. Enter very long Zip Code: '123456789012345'
    - expect: Field accepts or limits input
  3. Click 'Continue'
    - expect: Form either accepts or shows zip code format validation error

### 4. Checkout Flow - Navigation and UI Tests

**Seed:** `tests/seed.spec.ts`

#### 4.1. Cancel button on checkout step 1

**File:** `tests/checkout/navigation-cancel-step1.spec.ts`

**Steps:**
  1. Login and add item to cart
    - expect: Item is in cart
  2. Navigate to checkout information page
    - expect: Checkout: Your Information page is displayed
  3. Enter some information in the form
    - expect: Fields contain data
  4. Click 'Cancel' button
    - expect: User is redirected to cart page
    - expect: Entered information is not saved

#### 4.2. Cancel button on checkout overview

**File:** `tests/checkout/navigation-cancel-overview.spec.ts`

**Steps:**
  1. Complete checkout step 1 with valid information
    - expect: Checkout overview page is displayed
  2. Verify order summary is visible
    - expect: All items and prices are shown
  3. Click 'Cancel' button on overview page
    - expect: User returns to cart page
    - expect: Order is not placed
  4. Verify items are still in cart
    - expect: All previously added items remain in cart

#### 4.3. Direct URL access to checkout step 2 without completing step 1

**File:** `tests/checkout/navigation-direct-url-step2.spec.ts`

**Steps:**
  1. Login to the application
    - expect: User is authenticated
  2. Directly navigate to https://www.saucedemo.com/checkout-step-two.html
    - expect: Access is denied or error message appears
    - expect: User is redirected to checkout step 1 or login page

#### 4.4. Menu button visibility during checkout

**File:** `tests/checkout/navigation-menu-visibility.spec.ts`

**Steps:**
  1. Navigate to checkout information page
    - expect: Checkout page is displayed
  2. Verify menu button is visible in header
    - expect: Open Menu button is visible
  3. Click menu button
    - expect: Menu opens with options like Logout
  4. Navigate to overview page and verify menu is still visible
    - expect: Menu button appears on all checkout pages

#### 4.5. Cart badge update during checkout

**File:** `tests/checkout/navigation-cart-badge.spec.ts`

**Steps:**
  1. Add 3 items to cart and proceed to checkout
    - expect: Cart badge shows '3'
  2. Navigate through checkout step 1
    - expect: Cart badge still shows '3'
  3. Proceed to overview page
    - expect: Cart badge continues to display '3'
  4. Complete the order
    - expect: On success page, cart should be cleared or badge reset

#### 4.6. Back Home button functionality

**File:** `tests/checkout/navigation-back-home.spec.ts`

**Steps:**
  1. Complete a full checkout order successfully
    - expect: Order completion page is displayed
  2. Click 'Back Home' button
    - expect: User is redirected to inventory/products page
    - expect: Shopping session may be reset
  3. Verify cart is empty or reset
    - expect: Cart badge shows '0' or no badge

### 5. Checkout Flow - UI Element Validation

**Seed:** `tests/seed.spec.ts`

#### 5.1. Form field labels and placeholders

**File:** `tests/checkout/ui-form-labels.spec.ts`

**Steps:**
  1. Navigate to checkout information page
    - expect: Page title shows 'Checkout: Your Information'
  2. Verify all form field labels are present
    - expect: 'First Name' label/placeholder is visible
    - expect: 'Last Name' label/placeholder is visible
    - expect: 'Zip/Postal Code' label/placeholder is visible
  3. Verify form buttons are present
    - expect: 'Cancel' button is visible
    - expect: 'Continue' button is visible and enabled

#### 5.2. Order overview UI elements

**File:** `tests/checkout/ui-overview-elements.spec.ts`

**Steps:**
  1. Proceed to checkout overview page
    - expect: Page title shows 'Checkout: Overview'
  2. Verify all items are displayed with correct information
    - expect: Item names are visible
    - expect: Item descriptions are shown
    - expect: Item prices are displayed
    - expect: Quantity column shows quantities
  3. Verify pricing information is complete
    - expect: 'Item total' label and value visible
    - expect: 'Tax' label and value visible
    - expect: 'Total' label and final amount visible
  4. Verify payment and shipping information
    - expect: 'Payment Information' label with card details shown
    - expect: 'Shipping Information' label with delivery method shown
  5. Verify action buttons
    - expect: 'Cancel' button is visible and clickable
    - expect: 'Finish' button is visible and clickable

#### 5.3. Success page UI elements

**File:** `tests/checkout/ui-success-page.spec.ts`

**Steps:**
  1. Complete checkout and reach success page
    - expect: Page title shows 'Checkout: Complete!'
  2. Verify success message elements
    - expect: Pony Express icon or image is displayed
    - expect: 'Thank you for your order!' heading is visible
    - expect: Order dispatch message is displayed
  3. Verify action button
    - expect: 'Back Home' button is visible and clickable

#### 5.4. Error message display and styling

**File:** `tests/checkout/ui-error-messages.spec.ts`

**Steps:**
  1. Try to submit checkout form with missing required field
    - expect: Error message appears
    - expect: Error message is clearly visible (distinct styling/color)
  2. Verify error message contains field name
    - expect: Error indicates which field is missing
    - expect: Error message text is readable and understandable
  3. Fill the missing field
    - expect: Error message automatically clears
    - expect: Field styling returns to normal

#### 5.5. Footer visibility throughout checkout

**File:** `tests/checkout/ui-footer-visibility.spec.ts`

**Steps:**
  1. Navigate to each checkout page
    - expect: Footer is visible on checkout step 1
  2. Scroll to bottom of page on checkout step 1
    - expect: Social links (Twitter, Facebook, LinkedIn) are visible
  3. Navigate to overview page and scroll
    - expect: Footer with social links is visible
  4. Navigate to success page
    - expect: Footer is present on completion page

### 6. Checkout Flow - Data Persistence and State Management

**Seed:** `tests/seed.spec.ts`

#### 6.1. Cart persists after failed form submission

**File:** `tests/checkout/data-cart-persistence.spec.ts`

**Steps:**
  1. Add items to cart: Backpack ($29.99) and Bike Light ($9.99)
    - expect: Cart shows 2 items, total $39.98
  2. Proceed to checkout and attempt to submit with missing Last Name
    - expect: Validation error appears
  3. Return to cart without completing checkout
    - expect: Both items are still in cart
    - expect: Quantities and prices are unchanged

#### 6.2. Form data retention during navigation

**File:** `tests/checkout/data-form-retention.spec.ts`

**Steps:**
  1. Fill checkout form: First Name 'John', Last Name 'Doe', Zip '90210'
    - expect: All fields are filled
  2. Proceed to overview page
    - expect: Overview is displayed with order summary
  3. Click Cancel to return to checkout step 1
    - expect: Form fields are empty (not retaining data)
    - expect: User can start fresh or see clean form

#### 6.3. Order total calculation accuracy

**File:** `tests/checkout/data-order-total-calculation.spec.ts`

**Steps:**
  1. Add items with known prices: Backpack ($29.99), Bike Light ($9.99), Bolt T-Shirt ($15.99)
    - expect: Items are in cart
  2. Calculate expected subtotal: $29.99 + $9.99 + $15.99 = $55.97
    - expect: Calculation is correct
  3. Navigate to checkout overview
    - expect: Subtotal displays $55.97
  4. Verify tax calculation
    - expect: Tax is calculated as percentage of subtotal
    - expect: Tax displayed is approximately 8% ($4.48)
  5. Verify final total
    - expect: Total = Subtotal + Tax = $55.97 + $4.48 = $60.45

### 7. Checkout Flow - Cross-Browser and Responsiveness

**Seed:** `tests/seed.spec.ts`

#### 7.1. Checkout flow in headless Chrome

**File:** `tests/checkout/browser-headless-chrome.spec.ts`

**Steps:**
  1. Run complete checkout flow in headless Chrome mode
    - expect: Login successful
    - expect: Products load correctly
    - expect: Cart functions properly
    - expect: Checkout form renders without issues
    - expect: Order completes successfully
  2. Verify all form fields are accessible and functional
    - expect: All input fields are focusable
    - expect: All buttons are clickable
    - expect: All text is readable
  3. Verify error messages display properly
    - expect: Validation errors are clearly shown

#### 7.2. Form field focus and tab navigation

**File:** `tests/checkout/ui-tab-navigation.spec.ts`

**Steps:**
  1. Navigate to checkout form
    - expect: Form is displayed
  2. Tab through form fields: First Name -> Last Name -> Zip Code -> Cancel -> Continue
    - expect: Each field receives focus in logical order
    - expect: Tab navigation works smoothly
  3. Verify button focus states
    - expect: Buttons are reachable via Tab key
    - expect: Focus indicators are visible
