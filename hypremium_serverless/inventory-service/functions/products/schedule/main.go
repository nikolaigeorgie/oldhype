package main

import (
	"strings"

	"github.com/HypremiumOfficial/hypremium_serverless/inventory-service/schema"
	"github.com/HypremiumOfficial/hypremium_serverless/inventory-service/schema/product"
	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
)

func handler(schedule events.CloudWatchEvent) error {
	var (
		err error
		p   product.Product

		db = schema.ConnectDB()
	)

	defer db.Close()

	switch {

	case strings.Contains(schedule.Resources[0], "daily"):
		p.SetAllNewOrdersCount(db)
	}

	return err
}

func main() {
	lambda.Start(handler)
}
