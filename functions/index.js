const functions = require("firebase-functions");
const cors = require("cors")({ origin: true });
const { google } = require("googleapis");

const analytics = google.analyticsdata("v1beta");

const auth = new google.auth.GoogleAuth({
  keyFile: './service-account.json',
  scopes: 'https://www.googleapis.com/auth/analytics.readonly',
});

exports.getTrafficData = functions.https.onRequest(async (req, res) => {
  // ✅ Allow CORS (very important)
  cors(req, res, async () => {
    // ✅ Handle preflight (OPTIONS) request
    if (req.method === "OPTIONS") {
      res.set("Access-Control-Allow-Origin", "*");
      res.set("Access-Control-Allow-Methods", "GET, POST");
      res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
      return res.status(204).send("");
    }

    try {
      const client = await auth.getClient();
      const propertyId = "509288650"; // GA4 Property ID
      const response = await analytics.properties.runReport({
        auth: client,
        property: `properties/${propertyId}`,
        requestBody: {
          dateRanges: [{ startDate: "7daysAgo", endDate: "today" }], // 💡 Kumpirmado: TAMA na ang dimension na ito.
          dimensions: [{ name: "sessionSourceMedium" }],
          metrics: [{ name: "sessions" }], // Maaaring magdagdag ng limit: 50 para mas maraming data
          limit: 50,
        },
      });

      // 🛑 ITO ANG PINAKA-MAHALAGANG IDAGDAG: Ipi-print ang buong JSON sa Firebase Logs
      console.log(
        "✅ GA4 Report Data:",
        JSON.stringify(response.data, null, 2)
      );

      res.set("Access-Control-Allow-Origin", "*");
      res.json(response.data);
    } catch (error) {
      console.error("❌ GA4 Error:", error);
      res.status(500).send("Failed to get GA4 traffic data");
    }
  });
});
