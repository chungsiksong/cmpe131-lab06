const express = require('express');
const app = express();
const port = 3000;

// Tell Express to serve static files from the 'public' directory
app.use(express.static('.'));

// Note: We no longer need the app.get('/', ...) route for the homepage.
// Express will automatically serve the 'index.html' file from the 'public'
// folder when someone visits the root URL (/).

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});