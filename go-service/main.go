package main

import (
	"log"
	"os"

	"campus-connect/go-service/database"
	"campus-connect/go-service/handlers"
	"github.com/gin-gonic/gin"
)

func main() {
	// Initialize Database
	database.InitDB()

	// Gin Engine
	r := gin.Default()

	// Middlewares
	r.Use(gin.Recovery())
	r.Use(gin.Logger())

	// API Groups
	v1 := r.Group("/api/v1")
	{
		// Webhook Receiver
		v1.POST("/webhooks/events", handlers.WebhookHandler)

		// Analytical Endpoints
		analytics := v1.Group("/analytics")
		{
			analytics.GET("/events", handlers.GetEventStats)
			analytics.GET("/participations", handlers.GetParticipationStats)
		}
	}

	// Health Check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "UP"})
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Go Analytical Service running on port %s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
