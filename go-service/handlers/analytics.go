package handlers

import (
	"net/http"

	"campus-connect/go-service/database"
	"campus-connect/go-service/models"
	"github.com/gin-gonic/gin"
)

func GetEventStats(c *gin.Context) {
	var totalEvents int64
	database.DB.Model(&models.Event{}).Count(&totalEvents)

	var cityStats []struct {
		City  string `json:"city"`
		Count int64  `json:"count"`
	}

	database.DB.Model(&models.Event{}).Select("city, count(*) as count").Group("city").Find(&cityStats)

	var categoryStats []struct {
		Category string `json:"category"`
		Count    int64  `json:"count"`
	}

	database.DB.Model(&models.Event{}).Select("category, count(*) as count").Group("category").Find(&categoryStats)

	c.JSON(http.StatusOK, gin.H{
		"total_events": totalEvents,
		"by_city":      cityStats,
		"by_category":  categoryStats,
	})
}

func GetParticipationStats(c *gin.Context) {
	var totalParticipations int64
	database.DB.Model(&models.Participation{}).Count(&totalParticipations)

	var topEvents []struct {
		EventId uint  `json:"event_id"`
		Count   int64 `json:"count"`
	}

	database.DB.Model(&models.Participation{}).Select("event_id, count(*) as count").Group("event_id").Order("count desc").Limit(5).Find(&topEvents)

	c.JSON(http.StatusOK, gin.H{
		"total_participations": totalParticipations,
		"top_five_events":      topEvents,
	})
}
