import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DeutschebahnFahrplanApi implements ICredentialType {
        name = 'N8nDevDeutschebahnFahrplanApi';

        displayName = 'Deutschebahn Fahrplan API';

        icon: Icon = { light: 'file:../nodes/DeutschebahnFahrplan/deutschebahn-fahrplan.png', dark: 'file:../nodes/DeutschebahnFahrplan/deutschebahn-fahrplan.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Deutschebahn Fahrplan API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
