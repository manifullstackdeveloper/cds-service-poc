CDS Service — Deploy to AWS Lambda with API Gateway (SAM)

Prerequisites
- AWS CLI configured with credentials and default region
- AWS SAM CLI installed (https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/serverless-sam-cli-install.html)
- Node.js installed locally (for building and packaging)

Quick deploy (SAM)

1) From project root, install deps and build:

```bash
npm ci
sam build
```

2) Deploy (guided deploy will ask for an S3 bucket to store artifacts):

```bash
sam deploy --guided
```


After deploy, SAM will print the HTTP API endpoint URL (replace <HTTP_API_URL> in the examples below with the actual URL). You can also find the endpoint in the AWS Console under API Gateway > HTTP APIs.

```bash
curl <HTTP_API_URL>/
curl <HTTP_API_URL>/cds-services
curl -X POST -H "Content-Type: application/json" -d '{"hook":"patient-view","context":{}}' <HTTP_API_URL>/cds-services/patient-greeter
```

Notes
- The function handler is `lambda.handler` (file `lambda.js` exports `handler`).
- SAM uses Node 18.x by default here; ensure runtime supports ESM. If you see errors related to ES modules on Lambda, consider:
	- Converting your imports/exports to CommonJS
	- Or, using a bundler (like esbuild) in your build process
- For local testing, run `npm start` and open http://localhost:3000
- If prompted for an S3 bucket during `sam deploy --guided`, you can let SAM create one or specify an existing bucket for deployment artifacts.

# CI/CD
A GitHub Actions workflow is included (`.github/workflows/deploy-sam.yml`) for automated deployment.
You must set the following repository secrets: `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `S3_BUCKET`, `STACK_NAME`.
