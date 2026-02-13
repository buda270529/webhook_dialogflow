const express = require("express");
const app = express();

app.use(express.json());

app.post("/webhook", (req, res) => {

    const hariIni = new Date().toLocaleDateString("id-ID", {
        weekday: "long"
    });

    const jadwal = {
        Senin: "07.30 Bahasa bali, 08.50 Ipas, 09.30 Bahasa indonesia",
        Selasa: "07.00 Bahasa Inggris, 09.00 IPS",
        Rabu: "08.00 PPKN",
        Kamis: "07.00 Seni Budaya",
        Jumat: "07.00 Matematika, 09.00 Bahasa Indonesia"
    };

    let jawaban = `Hari ${hariIni}, jadwal pelajaran kamu ${jadwal[hariIni]}`;

    res.json({
        fulfillmentText: jawaban
    });

});

app.listen(3000, () => {
    console.log("Webhook aktif");
});
