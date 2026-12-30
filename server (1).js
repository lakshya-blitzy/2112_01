const _ = require('lodash');

require('http').createServer(
  /**
   * Handles every inbound HTTP request on this port, whatever its method, path
   * or headers, and ends the response with a fixed text body.
   * @param {http.IncomingMessage} req - The inbound request; never read.
   * @param {http.ServerResponse} res - The response, ended with "Hello, World!".
   */
  (req, res) => {
    res.end('Hello, World!\n');
  }
).listen(3000,
  /**
   * Logs the loopback URL once the listener has bound port 3000. The URL is
   * informational: the server binds all interfaces, not loopback alone.
   */
  () => console.log('Server running at http://127.0.0.1:3000/')
);
