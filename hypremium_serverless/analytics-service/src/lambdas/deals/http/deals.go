package main

import (
	"github.com/HypremiumOfficial/hypremium_serverless/analytics-service/src/actions"
	"github.com/HypremiumOfficial/hypremium_serverless/analytics-service/src/apigateway"
	"github.com/HypremiumOfficial/hypremium_serverless/analytics-service/src/dynamodb"
	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
	router "github.com/mitchelljfs/lambdarouter"
)

func lambdaHandler(request events.APIGatewayProxyRequest) (events.APIGatewayProxyResponse, error) {
	var (
		ss  = dynamodb.NewStoreSession()
		dsc = actions.NewDealService(ss, ss)
		dh  = apigateway.NewDealsHandler(dsc)
		rtr = router.NewAPIGRouter(&router.APIGRouterConfig{
			Prefix:  "/analytics",
			Request: &request,
		})
	)

	rtr.Get("/deals", dh.GetDeals)

	return rtr.Respond(), nil
}

func main() {
	lambda.Start(lambdaHandler)
}
