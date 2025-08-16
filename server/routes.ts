import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Only allow image files
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Handle file upload for payment screenshots
  app.post('/api/upload-screenshot', upload.single('screenshot'), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      // Convert file to base64 for storage/transmission
      const base64 = req.file.buffer.toString('base64');
      const mimeType = req.file.mimetype;
      const dataUrl = `data:${mimeType};base64,${base64}`;

      res.json({ 
        success: true, 
        imageUrl: dataUrl,
        size: req.file.size,
        mimetype: req.file.mimetype
      });
    } catch (error) {
      console.error('File upload error:', error);
      res.status(500).json({ error: 'File upload failed' });
    }
  });

  // Handle order submission to Discord webhook
  app.post('/api/submit-order', async (req, res) => {
    try {
      const { productName, price, duration, customerName, phone, email } = req.body;

      if (!productName || !price || !duration || !customerName || !phone || !email) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Prepare Discord webhook payload
      const webhookData = {
        embeds: [{
          title: "🛒 New Order Received",
          color: 0x0EA5E9, // Electric blue color
          fields: [
            { name: "Product", value: productName, inline: true },
            { name: "Price", value: `₹${price}`, inline: true },
            { name: "Duration", value: duration, inline: true },
            { name: "Customer Name", value: customerName, inline: true },
            { name: "Phone", value: phone, inline: true },
            { name: "Email", value: email, inline: true }
          ],
          timestamp: new Date().toISOString(),
          footer: {
            text: "AZRON Cheats Order System"
          }
        }],
        content: `**New Order Alert!** 🚨\n\`\`\`Product: ${productName}\nAmount: ₹${price}\nCustomer: ${customerName}\`\`\``
      };

      // Send to Discord webhook
      const webhookUrl = process.env.DISCORD_WEBHOOK_URL || 'https://discord.com/api/webhooks/1406133539992506398/tOHFo3_raBARGYPzT9xITJqzfOWL9tx9UBOgScflwQxeYs3LJsYtt9zOz3BYvBTUlr1A';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(webhookData)
      });

      if (response.ok) {
        res.json({ success: true, message: 'Order submitted successfully' });
      } else {
        throw new Error(`Discord webhook failed: ${response.status}`);
      }
    } catch (error) {
      console.error('Order submission error:', error);
      res.status(500).json({ error: 'Failed to submit order' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
