package models

import "time"

type Event struct {
	ID              uint      `gorm:"primaryKey" json:"id"`
	Title           String    `json:"title"`
	Description     String    `json:"description"`
	Category        String    `json:"category"`
	City            String    `json:"city"`
	Date            time.Time `json:"date"`
	MaxParticipants Int       `json:"maxParticipants"`
	CreatorId       Int       `json:"creatorId"`
	CreatedAt       time.Time `json:"createdAt"`
	UpdatedAt       time.Time `json:"updatedAt"`
}

type Participation struct {
	ID       uint      `gorm:"primaryKey" json:"id"`
	UserId   Int       `json:"userId"`
	EventId  Int       `json:"eventId"`
	JoinedAt time.Time `json:"joinedAt"`
}

type Notification struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	EventId   Int       `json:"eventId"`
	Type      String    `json:"type"`
	Data      String    `gorm:"type:json" json:"data"`
	CreatedAt time.Time `json:"createdAt"`
}
