package main

import (
	"strings"

	"github.com/HypremiumOfficial/hypremium_serverless/analytics-service/src/actions"
	"github.com/HypremiumOfficial/hypremium_serverless/analytics-service/src/dynamodb"
	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

func handler(schedule events.CloudWatchEvent) (err error) {
	var event int
	psc := actions.NewPurchaseService(dynamodb.NewStoreSession())

	switch {
	case strings.Contains(schedule.Resources[0], "weekly"):
		event = actions.Weekly
	case strings.Contains(schedule.Resources[0], "hourly"):
		event = actions.Hourly
	case strings.Contains(schedule.Resources[0], "daily"):
		event = actions.Daily
	}

	err = psc.IncrementAverages(event)

	return err
}

func main() {
	lambda.Start(handler)
}
