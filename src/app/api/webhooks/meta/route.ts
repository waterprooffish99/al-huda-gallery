import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const mode = url.searchParams.get('hub.mode');
  const token = url.searchParams.get('hub.verify_token');
  const challenge = url.searchParams.get('hub.challenge');

  // Verify that the mode is subscribe and the token matches
  if (mode === 'subscribe' && token === process.env.META_VERIFY_TOKEN) {
    console.log('Webhook verified successfully');
    return new Response(challenge, { status: 200 });
  }

  console.error('Webhook verification failed');
  return new Response('Forbidden', { status: 403 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('Received webhook payload:', JSON.stringify(body, null, 2));

    // Process the webhook payload
    await processWebhookPayload(body);

    return new Response('EVENT_RECEIVED', { status: 200 });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return new Response('Error', { status: 500 });
  }
}

async function processWebhookPayload(payload: any) {
  // Extract messaging events
  if (payload.object === 'whatsapp_business_account') {
    for (const entry of payload.entry) {
      for (const change of entry.changes) {
        if (change.field === 'messages') {
          const messages = change.value.messages;
          if (messages) {
            for (const message of messages) {
              if (message.type === 'text') {
                await handleTextMessage(message, change.value);
              } else if (message.type === 'image') {
                await handleImageMessage(message, change.value);
              }
            }
          }
        }
      }
    }
  } else if (payload.object === 'instagram') {
    // Handle Instagram messages
    for (const entry of payload.entry) {
      for (const change of entry.changes) {
        if (change.field === 'messages') {
          const messages = change.value.messages;
          if (messages) {
            for (const message of messages) {
              if (message.type === 'text') {
                await handleTextMessage(message, change.value);
              } else if (message.type === 'image') {
                await handleImageMessage(message, change.value);
              }
            }
          }
        }
      }
    }
  } else if (payload.object === 'page') {
    // Handle Facebook Page messages
    for (const entry of payload.entry) {
      for (const messagingEvent of entry.messaging) {
        if (messagingEvent.message && messagingEvent.message.text) {
          await handleTextMessage(messagingEvent.message, { recipient: messagingEvent.recipient });
        }
      }
    }
  }
}

async function handleTextMessage(message: any, context: any) {
  const senderId = message.from || message.sender.id;
  const messageText = message.text.body;

  console.log(`Received text message from ${senderId}: ${messageText}`);

  // Process the message through the sales assistant agent
  const response = await processThroughSalesAgent(messageText, senderId, context);

  // Send response back to the user
  if (response) {
    await sendResponse(senderId, response, context);
  }
}

async function handleImageMessage(message: any, context: any) {
  const senderId = message.from;
  const imageUrl = message.image?.url || message.image?.media_url;

  console.log(`Received image message from ${senderId}: ${imageUrl}`);

  // Process the image message through the sales assistant agent
  const response = await processThroughSalesAgent(
    `User sent an image: ${imageUrl}. Process this accordingly.`,
    senderId,
    context
  );

  // Send response back to the user
  if (response) {
    await sendResponse(senderId, response, context);
  }
}

async function processThroughSalesAgent(message: string, senderId: string, context: any) {
  // Import and use the sales assistant agent
  // This would typically call the agent's processing function
  try {
    // Mock implementation - in real scenario, this would call the actual agent
    console.log(`Processing message through sales agent: ${message}`);

    // For now, return a mock response
    return `Thank you for your message: "${message}". Our team will get back to you shortly.`;
  } catch (error) {
    console.error('Error processing message through sales agent:', error);
    return 'Sorry, we encountered an issue processing your message. Please try again.';
  }
}

async function sendResponse(recipientId: string, response: string, context: any) {
  // Determine the platform and use the appropriate messaging skill
  if (context.recipient?.phone_number_id) {
    // This is a WhatsApp message
    await sendMessageToWhatsApp(recipientId, response, context.recipient.phone_number_id);
  } else if (context.recipient?.id) {
    // This is a Facebook message
    await sendMessageToFacebook(recipientId, response, context.recipient.id);
  }
  // Instagram would be handled similarly
}

async function sendMessageToWhatsApp(to: string, message: string, phoneNumberId: string) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: {
      body: message
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Failed to send WhatsApp message: ${await response.text()}`);
    }

    console.log('WhatsApp message sent successfully');
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
  }
}

async function sendMessageToFacebook(recipientId: string, message: string, pageId: string) {
  const accessToken = process.env.FACEBOOK_ACCESS_TOKEN;
  const url = `https://graph.facebook.com/v18.0/${pageId}/messages`;

  const payload = {
    recipient: {
      id: recipientId
    },
    message: {
      text: message
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Failed to send Facebook message: ${await response.text()}`);
    }

    console.log('Facebook message sent successfully');
  } catch (error) {
    console.error('Error sending Facebook message:', error);
  }
}
