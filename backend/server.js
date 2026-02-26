const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/process", async (req, res) => {

    const userMessage = req.body.message.toLowerCase();

    console.log("Received:", userMessage);

    // ========== NAVIGATION ==========
    if (
        userMessage.includes("register") ||
        userMessage.includes("பதிவு")
    ) {
        return res.json({
            action: "NAVIGATE",
            page: "register"
        });
    }

    if (
        userMessage.includes("home") ||
        userMessage.includes("முகப்பு")
    ) {
        return res.json({
            action: "NAVIGATE",
            page: ""
        });
    }

    // ========== FORM FIELD DETECTION ==========
    if (
        userMessage.includes("name") ||
        userMessage.includes("பெயர்")
    ) {
        return res.json({
            action: "FILL_FIELD",
            field: "name"
        });
    }

    if (
        userMessage.includes("age") ||
        userMessage.includes("வயது")
    ) {
        return res.json({
            action: "FILL_FIELD",
            field: "age"
        });
    }

    // ========== VALUE EXTRACTION ==========
    const numberMatch = userMessage.match(/\d+/);

    if (numberMatch) {
        return res.json({
            action: "FILL_VALUE",
            field: "age",
            value: numberMatch[0]
        });
    }

    // ========== DEFAULT ==========
    return res.json({
        action: "UNKNOWN"
    });

});

app.listen(5000, () => {
    console.log("🚀 Backend running on http://localhost:5000");
});