# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

















# Sports Management System — Register Page

A production-ready React component for a registration page with:
- First/Last Name
- Email ID
- Mobile No.
- Role selection (User / Player / Coach)
- OTP verification (mocked on frontend for demo)
- Password + Confirm Password with strength meter
- Client-side validation and accessible markup

## Files
- `src/components/Register.jsx` — main React component
- `src/components/Styles/Register.css` — styles (imported by component)
- `src/components/utils/Validators.js` — reusable validators
- `src/components/service/otpService.js` — mocked OTP sender/verifier (console logs OTP)

## Quick Use (in your React app)
1. Copy the `src` files into your project (e.g., `src/components/Register.jsx`, etc.).
2. Import and render:
```jsx
import Register from "./src/components/Register";
function App(){ return <Register />; }
export default App;
```
3. Ensure CSS is imported: `import "./src/components/Styles/Register.css";`

## Notes
- OTP is simulated. In production, replace `otpService.js` with real API calls to your backend.
- Never store plaintext passwords. Send to backend over HTTPS and hash on server.
- Mobile validation accepts 10–15 digits to support multiple countries.

## Standalone Test (without build tools)
Use any modern React setup. If you need a pure HTML test, you can embed with React from CDN + Babel, but for brevity this repo focuses on module imports.

