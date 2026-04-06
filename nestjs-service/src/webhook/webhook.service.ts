import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import * as crypto from 'crypto';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);
  private readonly secret = process.env.WEBHOOK_SECRET || 'campus_webhook_secret_key';
  private readonly goServiceUrl = process.env.GO_SERVICE_URL || 'http://localhost:8080/api/v1/webhooks/events';

  async sendEventCreatedNotification(eventData: any) {
    const payload = {
      event: 'event.created',
      data: {
        id: eventData.id,
        title: eventData.title,
        date: eventData.date,
      },
    };

    const signature = crypto
      .createHmac('sha256', this.secret)
      .update(JSON.stringify(payload))
      .digest('hex');

    try {
      await axios.post(this.goServiceUrl, payload, {
        headers: {
          'X-Webhook-Signature': signature,
          'Content-Type': 'application/json',
        },
      });
      this.logger.log(`Webhook sent successfully for event ${eventData.id}`);
    } catch (error) {
      this.logger.error(`Failed to send webhook for event ${eventData.id}: ${error.message}`);
    }
  }
}
