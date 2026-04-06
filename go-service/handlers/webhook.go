package handlers

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"net/http"
	"os"

	"campus-connect/go-service/database"
	"campus-connect/go-service/models"
	"github.com/gin-gonic/gin"
)

func WebhookHandler(c *gin.Context) {
	secret := os.Getenv("WEBHOOK_SECRET")
	if secret == "" {
		secret = "campus_webhook_secret_key"
	}

	headerSignature := c.GetHeader("X-Webhook-Signature")
	if headerSignature == "" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Missing signature"})
		return
	}

	body, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Cannot read body"})
		return
	}

	// Verify signature
	h := hmac.New(sha256.New, []byte(secret))
	h.Write(body)
	expectedSignature := hex.EncodeToString(h.Sum(nil))

	if headerSignature != expectedSignature {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid signature"})
		return
	}

	var payload struct {
		Event string          `json:"event"`
		Data  json.RawMessage `json:"data"`
	}

	if err := json.Unmarshal(body, &payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid JSON"})
		return
	}

	log.Printf("Received webhook event: %s", payload.Event)

	// Log notification to DB
	notification := models.Notification{
		Type: payload.Event,
		Data: string(payload.Data),
	}

	if err := database.DB.Create(&notification).Error; err != nil {
		log.Printf("Failed to save notification: %v", err)
	}

	c.JSON(http.StatusOK, gin.H{"status": "received"})
}
