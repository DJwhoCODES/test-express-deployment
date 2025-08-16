const axios = require("axios");

const url = "http://localhost:3030/health";
const totalRequests = 1000;

(async () => {
    try {
        console.time("Concurrent Requests");

        const requests = Array.from({ length: totalRequests }, () => axios.get(url));

        const responses = await Promise.all(requests);

        console.timeEnd("Concurrent Requests");
    } catch (err) {
        console.error("Error:", err.message);
    }
})();
