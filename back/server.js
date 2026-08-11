const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const httpServer = createServer(app);

// Initialisation de Socket.io avec configuration CORS basique
const io = new Server(httpServer, {
    cors: {
        origin: "*", // À restreindre en production selon vos besoins
        methods: ["GET", "POST"]
    }
});

// Écoute des connexions des clients
io.on("connection", (socket) => {
    console.log(`Un utilisateur est connecté : ${socket.id}`);

    // Exemple de réception d'un événement personnalisé
    socket.on("message", (data) => {
        console.log("Message reçu :", data);
        // Renvoyer le message à tout le monde
        io.emit("message", data);
    });

    // Gestion de la déconnexion
    socket.on("disconnect", () => {
        console.log(`Utilisateur déconnecté : ${socket.id}`);
    });
});

// Lancement du serveur HTTP
httpServer.listen(3000, () => {
    console.log("Serveur en écoute sur le port 3000");
});
