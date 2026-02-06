import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { WebhookService } from './webhook.service';

@Controller()
export class WebhookController {
    constructor(private readonly webhookService: WebhookService) { }

    @Get('webhook')
    verifyWebhook(@Req() req: Request, @Res() res: Response) {
        const mode = req.query['hub.mode'] as string;
        const token = req.query['hub.verify_token'] as string;
        const challenge = req.query['hub.challenge'] as string;

        const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN || 'mi_token_secreto';

        // Debug: ver qué valores llegan
        console.log('=== Webhook Verification Debug ===');
        console.log('hub.mode:', mode);
        console.log('hub.verify_token (recibido):', token);
        console.log('hub.challenge:', challenge);
        console.log('WHATSAPP_VERIFY_TOKEN (env):', process.env.WHATSAPP_VERIFY_TOKEN ?? '(undefined)');
        console.log('verifyToken usado:', verifyToken);
        console.log('¿Coinciden?', token === verifyToken);
        console.log('===============================');

        if (mode === 'subscribe' && token === verifyToken && challenge) {
            return res.status(200).send(challenge);
        }
        return res.status(403).send('Forbidden');
    }

    @Post('webhook')
    handleWebhook(@Body() body: any, @Res() res: Response) {
        this.webhookService.processIncomingData(body);
        return res.status(200).send('EVENT_RECEIVED');
    }
}