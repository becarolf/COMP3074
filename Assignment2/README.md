# Assignment 2: React Native Pay Calculator

This is a pay calculator app built with React Native COMP3074. For Assignment 2, I rebuilt the calculator from Assignment 1 and tested it using the Android emulator. 
The app takes the number of hours worked, the hourly rate and the tax rate, then displays the calculated pay. It also has an About screen that can be opened from the navigation drawer.

## Features

- Enter hours worked, hourly rate and tax rate.
- Calculate regular pay, overtime pay, total pay and tax.
- Show an error message when a field is empty or contains an invalid value.
- Open the About screen using the navigation drawer and go back to the calculator.

## How the calculation works

- Up to 40 hours are paid at the regular hourly rate
- Hours over 40 are paid at 1.5 times the hourly rate
- Total pay is regular pay plus overtime pay
- Tax is calculated on regular pay
- Enter the tax rate as a percentage. For example, enter `20` for 20%.

For example, if someone works 45 hours at $20 per hour and enters a tax rate of 10%, the app will show:

| Result | Amount |
| --- | ---: |
| Pay | $800.00 |
| Overtime pay | $150.00 |
| Total pay | $950.00 |
| Tax | $80.00 |

## Run on Android

You'll need Node.js 22.11 or newer, Android Studio with an Android SDK and an Android emulator. Set up the Android development environment using the [React Native guide](https://reactnative.dev/docs/set-up-your-environment).

1. Open a terminal in the `Assignment2` folder and install the dependencies:

   ```sh
   npm ci
   ```

2. Start an Android emulator from Android Studio's Device Manager.

3. Start Metro and leave this terminal open:

   ```sh
   npm start
   ```

   Metro is the development server that sends the JavaScript code to the app.

4. Open another terminal in `Assignment2` and run:

   ```sh
   npm run android
   ```

The first Android build can take a few minutes. Once it finishes, the app should open in the emulator. If the Android SDK or Java is not found, check your development environment setup.

## How to use the app

1. Enter the hours worked, hourly rate and tax rate.
2. Tap **Calculate** to see the results.
3. Try entering more than 40 hours to see overtime pay.
4. Tap the menu icon at the top left and select **About** to see the student information.
5. Tap **Back to calculator** to return to the main screen.

If a field is empty or has an invalid value, the app shows an error message instead of calculating the pay.
