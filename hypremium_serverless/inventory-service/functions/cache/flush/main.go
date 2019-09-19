package main

import (
	"github.com/HypremiumOfficial/hypremium_serverless/inventory-service/schema"
	"github.com/aws/aws-lambda-go/lambda"
)

func main() {
	ec := schema.NewElastiCache(false)
	lambda.Start(ec.Flush)
}
