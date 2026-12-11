/* ============================================================
   INSTRUCTIFY KENYA — WHATSAPP CHANNEL CENTRAL CONFIGURATION
   Single source of truth for https://instructify.co.ke/whatsapp
   After creating your Channel in the WhatsApp Business app,
   paste your live invite link into `channelUrl` below OR run:
     node scripts/update-whatsapp-qr.cjs "https://whatsapp.com/channel/YOUR_CODE"
   ============================================================ */

(function () {
  'use strict';

  window.INSTRUCTIFY_WHATSAPP_CHANNEL = {
    name: 'Instructify Kenya | Education & Technology',
    description:
      'Practical education, technology and school-management insights for Kenyan teachers, parents and school leaders. Get CBC resources, teaching tips, digital-learning guidance and updates from Instructify Kenya.',
    // Set this to your live WhatsApp Channel invite URL once created in WhatsApp Business:
    // Example: 'https://whatsapp.com/channel/0029VaXXXXXXXXXXXXXX'
    channelUrl: 'https://whatsapp.com/channel/0029VbEMhnt3rZZUM540sJ3h',
    landingPageUrl: 'https://instructify.co.ke/whatsapp',
    supportPhone: '+254143024416',
    supportDisplayPhone: '+254 143 024 416',
    supportWhatsappUrl:
      'https://wa.me/254143024416?text=Hello%20Instructify%20Kenya%2C%20I%20would%20like%20assistance%20with%20school%20training%2C%20a%20demonstration%20or%20support.',
    channelInviteRequestUrl:
      'https://wa.me/254143024416?text=Hello%20Instructify%20Kenya%2C%20please%20share%20the%20direct%20invite%20link%20for%20the%20Instructify%20Kenya%20%7C%20Education%20%26%20Technology%20WhatsApp%20Channel.',
    qrSvgPath: 'assets/images/whatsapp-channel-qr.svg',
    qrPngPath: 'assets/images/whatsapp-channel-qr.png'
  };
})();
