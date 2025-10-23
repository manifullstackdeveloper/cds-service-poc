import express from 'express';
import cors from 'cors';
import bodyparse from 'body-parser';


const app = express();

app.use(cors());
app.use(bodyparse.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/cds-services', (req, res) => {
  res.json({
    services: [
      {
        hook: 'patient-view',
        title: 'CDS Service Example',
        description: 'An example of a CDS Service that returns a static set of cards',
        id: 'patient-greeter',
        prefetch: { patientToGreet: 'Patient/{{context.patientId}}' },
      }
    ],
  });
});


app.post('/cds-services/patient-greeter', (req, res)=>{
  const body = req.body
// patient comes from the CDS prefetch; avoid TypeScript annotations in a .js file
const patient = body?.prefetch?.patientToGreet ?? null;
  const name = patient?.name?.[0]?.given?.[0]
  const message = `Hello ${name}!`

  res.json({
    "cards": [
      {
        "summary": message,
        "indicator": "info",
        "detail": message,
        "source": {
          "label": "Medblocks CDS Demo Service",
          "url": "https://medblocks.com",
          "icon": 
          "https://cms.infra.medblocks.com/assets/2e0e885d-99dc-445f-8a89-fd910d3f7db8"
        },
        "links": [
          {
            "label": "Open Medblocks",
            "url": "https://medblocks.com" 
          }
        ],
      }
    ]
  })
})

export default app;
