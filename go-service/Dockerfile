# Build stage
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Install build dependencies
RUN apk add --no-cache git

# Copy dependency manifests
COPY go.mod ./
# RUN go mod download 
# Not running go mod download here because I'm creating the files programmatically and dependencies might not be pre-resolved in this environment, 
# but the 'go build' will fetch them.

# Copy source code
COPY . .

# Build binary
RUN go build -o main .

# Run stage
FROM alpine:latest

WORKDIR /app

# Copy binary from builder stage
COPY --from=builder /app/main .

# Expose port
EXPOSE 8080

# Command to run (docker-compose will override envs)
CMD ["./main"]
