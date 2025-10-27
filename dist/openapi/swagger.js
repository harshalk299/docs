export const openApiSpec = {
    openapi: '3.0.3',
};
tinfo: {
    title: 'TripMate API',
        version;
    '1.0.0',
        description;
    'Node.js Express API for a smart travel assistant with authentication, trip storage, and AI assistance.',
    ;
}
servers: [{ url: '/api' }],
    components;
{
    schemas: {
        User: {
            type: 'object',
                properties;
            {
                id: {
                    type: 'integer';
                }
                email: {
                    type: 'string';
                }
            }
        }
        Trip: {
            type: 'object',
                properties;
            {
                id: {
                    type: 'integer';
                }
                title: {
                    type: 'string';
                }
                start_date: {
                    type: 'string', nullable;
                    true;
                }
                end_date: {
                    type: 'string', nullable;
                    true;
                }
                description: {
                    type: 'string', nullable;
                    true;
                }
            }
        }
        Hotel: {
            type: 'object',
                properties;
            {
                id: {
                    type: 'integer';
                }
                name: {
                    type: 'string';
                }
                check_in: {
                    type: 'string', nullable;
                    true;
                }
                check_out: {
                    type: 'string', nullable;
                    true;
                }
                address: {
                    type: 'string', nullable;
                    true;
                }
                notes: {
                    type: 'string', nullable;
                    true;
                }
            }
        }
        Tour: {
            type: 'object',
                properties;
            {
                id: {
                    type: 'integer';
                }
                name: {
                    type: 'string';
                }
                date: {
                    type: 'string', nullable;
                    true;
                }
                operator: {
                    type: 'string', nullable;
                    true;
                }
                notes: {
                    type: 'string', nullable;
                    true;
                }
            }
        }
        ItineraryItem: {
            type: 'object',
                properties;
            {
                id: {
                    type: 'integer';
                }
                day: {
                    type: 'integer';
                }
                time: {
                    type: 'string', nullable;
                    true;
                }
                title: {
                    type: 'string';
                }
                details: {
                    type: 'string', nullable;
                    true;
                }
            }
        }
        AuthToken: {
            type: 'object',
                properties;
            {
                token: {
                    type: 'string';
                }
            }
        }
    }
    auth: {
        bearerAuth: {
            type: 'http', scheme;
            'bearer', bearerFormat;
            'JWT';
        }
    }
}
paths: {
    '/auth/register';
    {
        post: {
            summary: 'Register user',
                requestBody;
            {
                required: true,
                    content;
                {
                    'application/json';
                    {
                        schema: {
                            type: 'object', properties;
                            {
                                email: {
                                    type: 'string';
                                }
                                password: {
                                    type: 'string';
                                }
                            }
                        }
                    }
                }
            }
            responses: {
                '201';
                {
                    description: 'Created', content;
                    {
                        'application/json';
                        {
                            schema: {
                                $ref: '#/components/schemas/User';
                            }
                        }
                    }
                }
            }
        }
    }
    '/auth/login';
    {
        post: {
            summary: 'Login user',
                requestBody;
            {
                required: true,
                    content;
                {
                    'application/json';
                    {
                        schema: {
                            type: 'object', properties;
                            {
                                email: {
                                    type: 'string';
                                }
                                password: {
                                    type: 'string';
                                }
                            }
                        }
                    }
                }
            }
            responses: {
                '200';
                {
                    description: 'OK', content;
                    {
                        'application/json';
                        {
                            schema: {
                                $ref: '#/components/schemas/AuthToken';
                            }
                        }
                    }
                }
            }
        }
    }
    '/trips';
    {
        get: {
            summary: 'List trips', security;
            [{ bearerAuth: [] }], responses;
            {
                '200';
                {
                    description: 'OK';
                }
            }
        }
        post: {
            summary: 'Create trip',
                security;
            [{ bearerAuth: [] }],
                requestBody;
            {
                required: true;
            }
            responses: {
                '201';
                {
                    description: 'Created';
                }
            }
        }
    }
    '/trips/{tripId}';
    {
        get: {
            summary: 'Get trip details', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '200';
                {
                    description: 'OK';
                }
            }
        }
        put: {
            summary: 'Update trip', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '200';
                {
                    description: 'OK';
                }
            }
        }
        delete ;
        {
            summary: 'Delete trip', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '204';
                {
                    description: 'No Content';
                }
            }
        }
    }
    '/trips/{tripId}/hotels';
    {
        post: {
            summary: 'Add hotel to trip', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '201';
                {
                    description: 'Created';
                }
            }
        }
    }
    '/trips/{tripId}/tours';
    {
        post: {
            summary: 'Add tour to trip', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '201';
                {
                    description: 'Created';
                }
            }
        }
    }
    '/trips/{tripId}/itinerary';
    {
        post: {
            summary: 'Add itinerary item to trip', security;
            [{ bearerAuth: [] }], parameters;
            [{ name: 'tripId', in: 'path', required: true }], responses;
            {
                '201';
                {
                    description: 'Created';
                }
            }
        }
    }
    '/ai/assistant';
    {
        post: {
            summary: 'Ask TripMate AI',
                security;
            [{ bearerAuth: [] }],
                requestBody;
            {
                required: true, content;
                {
                    'application/json';
                    {
                        schema: {
                            type: 'object', properties;
                            {
                                prompt: {
                                    type: 'string';
                                }
                            }
                        }
                    }
                }
            }
            responses: {
                '200';
                {
                    description: 'OK';
                }
            }
        }
    }
}
;
//# sourceMappingURL=swagger.js.map