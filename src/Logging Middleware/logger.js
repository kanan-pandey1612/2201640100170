import axios from 'axios'; 

const LOG_API_URL = 'http://20.244.56.144/evaluation-service/logs';


async function Log(token, stack, level, packageName, message) {
  if (!token) {
    console.error("Auth Token is missing. Cannot send log.");
    return;
  }
  try {
    await axios.post(
      LOG_API_URL,
      { stack, level, package: packageName, message },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error(
      'Failed to send log:',
      error.response ? error.response.data : error.message
    );
  }
}

export { Log }; 