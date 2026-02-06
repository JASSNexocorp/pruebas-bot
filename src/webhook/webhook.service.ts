import { Injectable } from '@nestjs/common';

@Injectable()
export class WebhookService {
    processIncomingData(body: any): void {
        console.log('\n========== DATA COMPLETA RECIBIDA DE WHATSAPP ==========');
        console.log(JSON.stringify(body, null, 2));
        console.log('==========================================================\n');

        // Extraer mensajes si existen
        const value = body.entry?.[0]?.changes?.[0]?.value;
        const messages = value?.messages;

        if (messages) {
            console.log('--- Mensajes detectados ---');
            for (const msg of messages) {
                console.log(`De: ${msg.from}`);
                console.log(`Tipo: ${msg.type}`);
                if (msg.text) {
                    console.log(`Texto: ${msg.text.body}`);
                }
                console.log('---');
            }
        }
    }
}

// ecommerce_bot_token_04022026