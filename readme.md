# URL Shortener

A simple URL Shortener built with Node.js, Express.js, MongoDB, Mongoose, and EJS.

## Features

* Convert long URLs into short, shareable links.
* Redirect users from the short URL to the original URL.
* Track the total number of visits for each short URL.
* Display all generated URLs in a dashboard.
* Simple and responsive user interface using EJS.

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* EJS
* NanoID

## Project Structure

```text
urlShortner/
│
├── connection/
├── controller/
├── models/
├── router/
├── views/
├── index.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/urlShortner.git
```

Move into the project directory:

```bash
cd urlShortner
```

Install dependencies:

```bash
npm install
```

## Configure MongoDB

Start your local MongoDB server.

Update the MongoDB connection string if needed:

```javascript
mongodb://127.0.0.1:27017/short_url
```

## Run the Project

```bash
npm start
```

or

```bash
node index.js
```

The application will run at:

```text
http://localhost:8001
```

## How It Works

1. Enter a long URL.
2. Click the Shorten button.
3. A unique short ID is generated and stored in MongoDB.
4. Open the generated short URL.
5. The application redirects to the original website.
6. Every visit is recorded and displayed in the dashboard.



## Future Improvements

* Custom short URLs
* Copy to clipboard button
* QR code generation
* User authentication
* URL expiration
* Analytics dashboard
* Search and pagination

## License

This project is open source and available under the MIT License.
