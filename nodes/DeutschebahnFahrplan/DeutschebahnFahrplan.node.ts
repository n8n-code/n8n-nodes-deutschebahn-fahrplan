import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class DeutschebahnFahrplan implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Deutschebahn Fahrplan',
                name: 'N8nDevDeutschebahnFahrplan',
                icon: { light: 'file:./deutschebahn-fahrplan.png', dark: 'file:./deutschebahn-fahrplan.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'RESTful API for railway journeys. Free plan: 10 requests/minute. Ignore API Console token message.',
                defaults: { name: 'Deutschebahn Fahrplan' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDeutschebahnFahrplanApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
